"use server";

import { whatsappHref } from "@/config/site";
import { describeError, mailSettings, sendContactEmail } from "./contact-mail";
import { readValues, validateContact, type ContactState, type ContactValues } from "./contact-schema";

/** En dessous de ce délai entre l'affichage et l'envoi, c'est un robot qui remplit le formulaire. */
const MIN_FILL_MS = 2500;

/**
 * Reçoit une demande de contact, la revérifie, puis la transmet par les voies configurées
 * (variables d'environnement du serveur, voir .env.example) :
 * - par e-mail, si SMTP_HOST, SMTP_USER et SMTP_PASS sont définis (la boîte Gmail de TrillionX) ;
 * - à un webhook, si CONTACT_WEBHOOK_URL est défini (Make, n8n, Google Sheets…), en JSON.
 * La demande est partie dès qu'une voie l'a acceptée. Sans aucune voie, rien n'est envoyé :
 * en développement la demande est seulement notée dans le terminal ; en production le visiteur
 * est invité à utiliser le téléphone ou l'e-mail, plutôt que de croire son message parti.
 * Dans les deux cas d'échec, le formulaire propose d'envoyer la demande sur WhatsApp, déjà rédigée.
 */
export async function sendContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const id = Date.now();

  // Pièges à robots : le champ invisible rempli, ou un envoi trop rapide. On répond comme si tout allait bien.
  const trap = formData.get("website");
  const startedAt = Number(formData.get("startedAt"));
  if ((typeof trap === "string" && trap !== "") || (startedAt > 0 && id - startedAt < MIN_FILL_MS)) {
    return { status: "sent", id, delivered: true };
  }

  const values = readValues(formData);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", id, values, errors };

  const mail = mailSettings();
  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!mail && !webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Demande valide, non transmise : aucune réception configurée (SMTP_* ou CONTACT_WEBHOOK_URL).", {
        service: values.service || "non précisé",
        budget: values.budget || "non précisé",
      });
      return { status: "sent", id, delivered: false };
    }
    return {
      status: "error",
      id,
      values,
      message:
        whatsappHref()
          ? "Le formulaire n’est pas encore relié à notre messagerie : votre message n’est pas parti. Envoyez-le-nous sur WhatsApp en un clic, ou appelez-nous : nos numéros sont juste à côté."
          : "Le formulaire n’est pas encore relié à notre messagerie : votre message n’est pas parti. Appelez-nous ou écrivez-nous par e-mail, les coordonnées sont juste à côté.",
    };
  }

  const receivedAt = new Date(id);
  const deliveries: Promise<void>[] = [];
  if (mail) deliveries.push(sendContactEmail(mail, values, receivedAt));
  if (webhook) deliveries.push(postToWebhook(webhook, values, receivedAt));

  const results = await Promise.allSettled(deliveries);
  for (const result of results) {
    if (result.status === "rejected") console.error("[contact] Une transmission a échoué.", describeError(result.reason));
  }
  if (results.some((result) => result.status === "fulfilled")) return { status: "sent", id, delivered: true };

  return {
    status: "error",
    id,
    values,
    message:
      whatsappHref()
        ? "Votre message n’a pas pu partir. Envoyez-le-nous sur WhatsApp en un clic, ou réessayez dans un instant."
        : "Votre message n’a pas pu partir. Réessayez dans un instant, ou contactez-nous par téléphone ou par e-mail.",
  };
}

async function postToWebhook(url: string, values: ContactValues, receivedAt: Date): Promise<void> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...values, source: "site TrillionX", receivedAt: receivedAt.toISOString() }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Le webhook a répondu ${response.status}.`);
}
