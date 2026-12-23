import "server-only";

import nodemailer from "nodemailer";
import { site } from "@/config/site";

/**
 * Envoi des demandes et des avis par e-mail, via un serveur SMTP (la boîte Gmail de TrillionX).
 * Leur contenu est composé dans request-mail.ts (projet et démonstration) et ../reviews/review-mail.ts (avis).
 * Réglages lus dans les variables d'environnement du serveur (en local : le fichier .env.local) :
 *   SMTP_HOST   serveur d'envoi : smtp.gmail.com pour Gmail
 *   SMTP_PORT   465 (chiffré d'emblée, par défaut) ou 587 (chiffrement négocié)
 *   SMTP_USER   compte d'envoi : l'adresse Gmail
 *   SMTP_PASS   mot de passe d'application Google (16 lettres ; exige la validation en deux étapes)
 *   SMTP_FROM   facultatif : adresse d'expédition, si elle diffère de SMTP_USER
 *   CONTACT_TO  facultatif : destinataire des demandes ; par défaut, l'e-mail affiché sur le site
 * Tant que SMTP_HOST, SMTP_USER ou SMTP_PASS manque, l'envoi par e-mail est désactivé.
 * Les mêmes réglages serviront à Payload pour ses propres e-mails (adaptateur nodemailer).
 */

export type MailSettings = { host: string; port: number; user: string; pass: string; from: string; to: string };

/** Délais courts : le visiteur attend la réponse du formulaire (par défaut, nodemailer patiente jusqu'à 10 minutes). */
const TIMEOUTS = { connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000 } as const;

export function mailSettings(): MailSettings | null {
  const host = process.env.SMTP_HOST?.trim() ?? "";
  const user = process.env.SMTP_USER?.trim() ?? "";
  const rawPass = process.env.SMTP_PASS ?? "";
  // Google affiche le mot de passe d'application en quatre groupes : les espaces copiés avec lui sont retirés.
  const pass = /(^|\.)(gmail|googlemail)\.com$/i.test(host) ? rawPass.replace(/\s+/g, "") : rawPass.trim();
  if (!host || !user || !pass) return null;
  const to = process.env.CONTACT_TO?.trim() || site.email;
  if (!to) return null;
  return {
    host,
    port: Number(process.env.SMTP_PORT) || 465,
    user,
    pass,
    from: process.env.SMTP_FROM?.trim() || user,
    to,
  };
}

/** Un e-mail prêt à partir, et l'adresse du visiteur pour « Répondre » (s'il l'a laissée). */
export type RequestEmail = {
  subject: string;
  text: string;
  html: string;
  /** Les images JPEG de la version mise en page, jointes à l'e-mail : elles s'affichent sans rien télécharger. */
  images: { cid: string; filename: string; base64: string }[];
  replyTo?: { name: string; address: string };
};

export async function sendRequestEmail(settings: MailSettings, email: RequestEmail): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.port === 465,
    auth: { user: settings.user, pass: settings.pass },
    ...TIMEOUTS,
  });
  const info = await transporter.sendMail({
    from: { name: `Site ${site.name}`, address: settings.from },
    to: settings.to,
    // « Répondre » écrit directement au visiteur.
    ...(email.replyTo ? { replyTo: email.replyTo } : {}),
    subject: email.subject,
    text: email.text,
    html: email.html,
    attachments: email.images.map(({ cid, filename, base64 }) => ({
      cid,
      filename,
      content: base64,
      encoding: "base64",
      contentType: "image/jpeg",
      contentDisposition: "inline",
    })),
  });
  if (info.rejected.length > 0) throw new Error("Le serveur d’envoi a refusé l’adresse de destination.");
}

/** Résumé d'une erreur pour le journal du serveur : jamais les réglages, donc jamais le mot de passe. */
export function describeError(error: unknown): Record<string, unknown> {
  if (!(error instanceof Error)) return { error: String(error) };
  const { code, responseCode } = error as Error & { code?: unknown; responseCode?: unknown };
  return {
    message: error.message,
    ...(typeof code === "string" ? { code } : {}),
    ...(typeof responseCode === "number" ? { responseCode } : {}),
  };
}
