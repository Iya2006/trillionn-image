import "server-only";

import { whatsappHref } from "@/config/site";
import { describeError, mailSettings, sendRequestEmail, type RequestEmail } from "./contact-mail";
import { BOT_FIELDS } from "./form-rules";

/**
 * La transmission d'une demande (projet ou démonstration) ou d'un avis par les voies configurées
 * (variables d'environnement du serveur, voir .env.example) :
 * - par e-mail, si SMTP_HOST, SMTP_USER et SMTP_PASS sont définis (la boîte Gmail de TrillionX) ;
 * - à un webhook, si CONTACT_WEBHOOK_URL est défini (Make, n8n, Google Sheets…), en JSON.
 * La demande est partie dès qu'une voie l'a acceptée.
 */

/** Trois étapes remplies en moins de temps : c'est un robot. */
const MIN_FILL_MS = 2500;

/**
 * Pièges à robots : le champ invisible rempli, ou un envoi trop rapide (sans JavaScript, le temps n'est pas
 * mesuré et ne compte pas). La demande ignorée laisse une trace dans les journaux du serveur, sans aucune
 * donnée du visiteur : c'est là qu'il faut regarder si un message attendu n'arrive pas.
 */
export function looksLikeBot(formData: FormData): boolean {
  const trapped = Boolean(formData.get(BOT_FIELDS.trap));
  const elapsed = formData.get(BOT_FIELDS.elapsed);
  const tooFast = elapsed !== null && Number(elapsed) < MIN_FILL_MS;
  if (!trapped && !tooFast) return false;
  console.warn(`[contact] Demande ignorée, robot probable : ${trapped ? "champ invisible rempli" : `remplie en ${Number(elapsed)} ms`}.`);
  return true;
}

export type Delivery =
  | { ok: true; delivered: boolean }
  /** Rien n'est parti : ce qu'on dit au visiteur (le formulaire lui propose aussi WhatsApp). */
  | { ok: false; message: string };

type Payload = Record<string, unknown> & { type: "projet" | "demonstration" | "avis" };

/** Ce qu'on dit au visiteur quand rien n'est parti : aucune voie configurée, ou toutes en échec. */
type FailureMessages = { unconfigured: string; failed: string };

/** Le formulaire propose WhatsApp dès que le numéro est connu ; sinon, il reste le téléphone et l'e-mail. */
const REQUEST_FAILURE: FailureMessages = whatsappHref()
  ? {
      unconfigured: "Le formulaire n’est pas encore relié à notre messagerie : votre demande n’est pas partie. Envoyez-la-nous sur WhatsApp en un clic, ou appelez-nous : nos numéros sont sur cette page.",
      failed: "Votre demande n’a pas pu partir. Envoyez-la-nous sur WhatsApp en un clic, ou réessayez dans un instant.",
    }
  : {
      unconfigured: "Le formulaire n’est pas encore relié à notre messagerie : votre demande n’est pas partie. Appelez-nous ou écrivez-nous par e-\u2060mail, les coordonnées sont sur cette page.",
      failed: "Votre demande n’a pas pu partir. Réessayez dans un instant, ou contactez-nous par téléphone ou par e-\u2060mail.",
    };

/**
 * Sans aucune voie configurée, rien n'est envoyé : en développement la demande est seulement notée
 * dans le terminal ; en production le visiteur est invité à utiliser WhatsApp, le téléphone ou l'e-mail,
 * plutôt que de croire sa demande partie.
 */
export async function deliverRequest(
  email: RequestEmail,
  payload: Payload,
  receivedAt: Date,
  failure: FailureMessages = REQUEST_FAILURE,
): Promise<Delivery> {
  const mail = mailSettings();
  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!mail && !webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `[contact] Demande valide (${payload.type}), non transmise : aucune réception configurée (SMTP_* ou CONTACT_WEBHOOK_URL).`,
      );
      return { ok: true, delivered: false };
    }
    return { ok: false, message: failure.unconfigured };
  }

  const deliveries: Promise<void>[] = [];
  if (mail) deliveries.push(sendRequestEmail(mail, email));
  if (webhook) deliveries.push(postToWebhook(webhook, payload, receivedAt));

  const results = await Promise.allSettled(deliveries);
  for (const result of results) {
    if (result.status === "rejected") console.error("[contact] Une transmission a échoué.", describeError(result.reason));
  }
  if (results.some((result) => result.status === "fulfilled")) return { ok: true, delivered: true };

  return { ok: false, message: failure.failed };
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
