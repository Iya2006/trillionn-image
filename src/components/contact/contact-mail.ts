import "server-only";

import nodemailer from "nodemailer";
import { phoneHref, site } from "@/config/site";
import { ofName } from "@/lib/text";
import { summaryRows, type ContactValues } from "./contact-schema";
import { demoRows, type DemoValues } from "./demo-schema";

/**
 * Envoi des demandes (projet et démonstration) par e-mail, via un serveur SMTP (la boîte Gmail de TrillionX).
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

const COLORS = { nuit: "#0f1c27", accent: "#2448e0", voile: "#dfe5ff", ardoise: "#586675", whatsapp: "#25d366" } as const;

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

type Action = { label: string; href: string; background: string; color: string };

type Request = {
  subject: string;
  /** Au-dessus du nom, dans le bandeau de l'e-mail. */
  kicker: string;
  /** La première ligne de la version texte. */
  intro: string;
  /** L'objet de la réponse, quand on clique sur « Répondre par e-mail ». */
  replySubject: string;
  /** Les réponses, dans l'ordre du formulaire (le message vient à part). */
  rows: { label: string; value: string }[];
  name: string;
  phone: string;
  email: string;
  message: string;
};

/** L'e-mail d'une demande de projet. */
export function composeContactEmail(values: ContactValues, receivedAt: Date): RequestEmail {
  const name = oneLine(values.name);
  return composeRequestEmail(
    {
      subject: `Nouvelle demande\u00a0: ${name}${values.service ? ` (${oneLine(values.service)})` : ""}`,
      kicker: "Nouvelle demande depuis le site",
      intro: "Nouvelle demande reçue par le formulaire du site.",
      replySubject: `Votre demande à ${site.name}`,
      rows: summaryRows(values),
      name,
      phone: values.phone,
      email: values.email,
      message: values.message,
    },
    receivedAt,
  );
}

/** L'e-mail d'une demande de démonstration ; « product » est le nom du logiciel. */
export function composeDemoEmail(values: DemoValues, product: string, receivedAt: Date): RequestEmail {
  const name = oneLine(values.name);
  const demo = `Démonstration ${ofName(product)}`;
  return composeRequestEmail(
    {
      subject: `${demo}\u00a0: ${name}`,
      kicker: "Demande de démonstration",
      intro: `Demande de démonstration ${ofName(product)}, reçue par le formulaire du site.`,
      replySubject: `Votre démonstration ${ofName(product)}`,
      rows: demoRows(values, product),
      name,
      phone: values.phone,
      email: values.email,
      message: values.message,
    },
    receivedAt,
  );
}

/** L'e-mail reçu par TrillionX : objet, version texte et version mise en page. */
function composeRequestEmail(request: Request, receivedAt: Date): RequestEmail {
  const { subject, name, phone, email, message } = request;
  const when = new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Africa/Conakry",
  }).format(receivedAt);

  const rows = request.rows.map((row) => ({ label: row.label, value: oneLine(row.value) }));

  const international = internationalDigits(phone);
  const actions: Action[] = [];
  if (email) {
    actions.push({
      label: "Répondre par e-mail",
      href: `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(request.replySubject)}`,
      background: COLORS.accent,
      color: "#ffffff",
    });
  }
  actions.push({
    label: "Appeler",
    href: international ? `tel:+${international}` : phoneHref(phone),
    background: COLORS.nuit,
    color: "#ffffff",
  });
  if (international) {
    actions.push({ label: "WhatsApp", href: `https://wa.me/${international}`, background: COLORS.whatsapp, color: COLORS.nuit });
  }

  const footnote = email
    ? "Pour lui répondre par e-mail, utilisez simplement «\u00a0Répondre\u00a0»."
    : "Aucun e-mail laissé : répondez par téléphone ou sur WhatsApp.";

  const text = [
    request.intro,
    "",
    ...rows.map((row) => `${row.label}\u00a0: ${row.value}`),
    "",
    ...(message ? ["Message\u00a0:", message, ""] : []),
    ...actions.map((action) => `${action.label}\u00a0: ${action.href}`),
    "",
    `Reçue le ${when} (heure de Conakry). ${footnote}`,
  ].join("\n");

  const tableRows = rows
    .map(
      (row) =>
        `<tr><td style="padding:7px 16px 7px 0;color:${COLORS.ardoise};white-space:nowrap;vertical-align:top">${escapeHtml(row.label)}</td>` +
        `<td style="padding:7px 0;vertical-align:top">${escapeHtml(row.value)}</td></tr>`,
    )
    .join("\n");
  const buttons = actions
    .map(
      (action) =>
        `<a href="${escapeHtml(action.href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 18px;border-radius:999px;` +
        `background:${action.background};color:${action.color};font-size:14px;font-weight:bold;text-decoration:none">${escapeHtml(action.label)}</a>`,
    )
    .join("");

  const messageBlock = message
    ? `<p style="margin:20px 0 8px;font-size:14px;color:${COLORS.ardoise}">Message</p>
<div style="padding:14px 16px;background:#f6f8fa;border-left:3px solid ${COLORS.accent};border-radius:8px;font-size:15px;line-height:1.6">${escapeHtml(message).replace(/\r?\n/g, "<br>")}</div>`
    : "";

  const html = `<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:24px 12px;background:#eef1f4;font-family:Arial,Helvetica,sans-serif;color:${COLORS.nuit}">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden">
<div style="padding:22px 24px;background:${COLORS.accent};color:#ffffff">
<p style="margin:0 0 6px;font-size:14px;color:${COLORS.voile}">${escapeHtml(request.kicker)}</p>
<h1 style="margin:0;font-size:22px;line-height:1.3">${escapeHtml(name)}</h1>
</div>
<div style="padding:20px 24px 24px">
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:15px;line-height:1.45">
${tableRows}
</table>
${messageBlock}
<p style="margin:22px 0 0">${buttons}</p>
<p style="margin:14px 0 0;font-size:13px;line-height:1.5;color:${COLORS.ardoise}">Reçue le ${escapeHtml(when)} (heure de Conakry). ${escapeHtml(footnote)}</p>
</div>
</div>
</body>
</html>`;

  return { subject, text, html, ...(email ? { replyTo: { name, address: email } } : {}) };
}

/** Une valeur placée dans un en-tête de l'e-mail (objet, nom) doit tenir sur une seule ligne. */
function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

const HTML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Ce que le visiteur a écrit s'affiche tel quel : jamais interprété comme du code HTML. */
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}

/**
 * Numéro du visiteur au format international (chiffres seuls), pour WhatsApp et l'appel depuis l'étranger.
 * « +224 627… » ou « 00224 627… » : repris tel quel. « 627 17 13 97 » : mobile guinéen (9 chiffres
 * commençant par 6), on ajoute 224. Toute autre forme : null, le numéro reste tel qu'il a été saisi.
 */
function internationalDigits(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (phone.trim().startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.length === 12 && digits.startsWith("224")) return digits;
  if (digits.length === 9 && digits.startsWith("6")) return `224${digits}`;
  return null;
}
