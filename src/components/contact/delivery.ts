import "server-only";

import { whatsappHref } from "@/config/site";
import { describeError, mailSettings, sendRequestEmail, type RequestEmail } from "./contact-mail";

/**
 * La transmission d'une demande (projet ou démonstration) par les voies configurées
 * (variables d'environnement du serveur, voir .env.example) :
 * - par e-mail, si SMTP_HOST, SMTP_USER et SMTP_PASS sont définis (la boîte Gmail de TrillionX) ;
 * - à un webhook, si CONTACT_WEBHOOK_URL est défini (Make, n8n, Google Sheets…), en JSON.
 * La demande est partie dès qu'une voie l'a acceptée.
 */

/** En dessous de ce délai entre l'affichage et l'envoi, c'est un robot qui remplit le formulaire. */
const MIN_FILL_MS = 2500;

/** Pièges à robots : le champ invisible rempli, ou un envoi trop rapide. */
export function looksLikeBot(formData: FormData, now: number): boolean {
  const trap = formData.get("website");
  const startedAt = Number(formData.get("startedAt"));
  return (typeof trap === "string" && trap !== "") || (startedAt > 0 && now - startedAt < MIN_FILL_MS);
}

export type Delivery =
  | { ok: true; delivered: boolean }
  /** Rien n'est parti : ce qu'on dit au visiteur (le formulaire lui propose aussi WhatsApp). */
  | { ok: false; message: string };

type Payload = Record<string, unknown> & { type: "projet" | "demonstration" };

/**
 * Sans aucune voie configurée, rien n'est envoyé : en développement la demande est seulement notée
 * dans le terminal ; en production le visiteur est invité à utiliser WhatsApp, le téléphone ou l'e-mail,
 * plutôt que de croire sa demande partie.
 */
export async function deliverRequest(email: RequestEmail, payload: Payload, receivedAt: Date): Promise<Delivery> {
  const mail = mailSettings();
  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!mail && !webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `[contact] Demande valide (${payload.type}), non transmise : aucune réception configurée (SMTP_* ou CONTACT_WEBHOOK_URL).`,
      );
      return { ok: true, delivered: false };
    }
    return {
      ok: false,
      message: whatsappHref()
        ? "Le formulaire n’est pas encore relié à notre messagerie : votre demande n’est pas partie. Envoyez-la-nous sur WhatsApp en un clic, ou appelez-nous : nos numéros sont sur cette page."
        : "Le formulaire n’est pas encore relié à notre messagerie : votre demande n’est pas partie. Appelez-nous ou écrivez-nous par e-mail, les coordonnées sont sur cette page.",
    };
  }

  const deliveries: Promise<void>[] = [];
  if (mail) deliveries.push(sendRequestEmail(mail, email));
  if (webhook) deliveries.push(postToWebhook(webhook, payload, receivedAt));

  const results = await Promise.allSettled(deliveries);
  for (const result of results) {
    if (result.status === "rejected") console.error("[contact] Une transmission a échoué.", describeError(result.reason));
  }
  if (results.some((result) => result.status === "fulfilled")) return { ok: true, delivered: true };

  return {
    ok: false,
    message: whatsappHref()
      ? "Votre demande n’a pas pu partir. Envoyez-la-nous sur WhatsApp en un clic, ou réessayez dans un instant."
      : "Votre demande n’a pas pu partir. Réessayez dans un instant, ou contactez-nous par téléphone ou par e-mail.",
  };
}

async function postToWebhook(url: string, payload: Payload, receivedAt: Date): Promise<void> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, source: "site TrillionX", receivedAt: receivedAt.toISOString() }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Le webhook a répondu ${response.status}.`);
}
