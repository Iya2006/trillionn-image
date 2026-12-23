import "server-only";

import { site } from "@/config/site";
import type { RequestEmail } from "./contact-mail";
import type { Row } from "./form-rules";
import { MAIL_BANDS } from "./mail-bands";

/**
 * La mise en page commune des e-mails que reçoit l'équipe TrillionX : un bandeau, une étiquette, une phrase qui dit
 * qui fait quoi, les actions, puis les réponses rangées par sujet. Le contenu de chacun est écrit ailleurs :
 * request-mail.ts (projet et démonstration) et ../reviews/review-mail.ts (avis).
 *
 * Mise en page en tableaux, styles écrits dans les balises : la seule forme que toutes les messageries respectent.
 * En mode sombre, Gmail inverse lui-même les fonds et les textes, mais jamais les images : le logo est donc dans
 * une image (mail-bands.ts), et les couleurs restent lisibles une fois inversées. Apple Mail suit DARK, plus bas.
 */

const C = {
  page: "#eef2f8",
  card: "#ffffff",
  block: "#f4f7fb",
  line: "#e2e8f0",
  edge: "#c9d3df",
  text: "#0e2030",
  soft: "#556270",
  link: "#315ea1",
  marine: "#0f1f47",
  /** Plus profond que le vert de WhatsApp : le texte blanc s'y lit bien, et les deux s'inversent ensemble. */
  whatsapp: "#0b7d5c",
} as const;

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

/** Une étiquette et une lumière par type d'e-mail : on les distingue avant même de lire. */
const KINDS = {
  projet: { tag: "Demande de projet", band: MAIL_BANDS.projet, fill: "#e6effc", ink: "#315ea1" },
  demonstration: { tag: "Demande de démonstration", band: MAIL_BANDS.demonstration, fill: "#fae9f1", ink: "#803e62" },
  avis: { tag: "Avis client", band: MAIL_BANDS.avis, fill: "#ededfc", ink: "#544e8d" },
} as const;

export type Line = Row & { href?: string; /** Une précision, pas une réponse : écrite plus doucement. */ quiet?: boolean };

/** Des réponses, une par ligne ; ou ce que le visiteur a écrit, tel quel. */
export type Block = { title: string; lines: Line[] } | { title: string; words: string };

/** Les trois rangs de boutons : l'action principale, WhatsApp, puis l'action discrète. */
const BUTTONS = {
  dark: { className: "bouton", colors: `background:${C.marine};border-color:${C.marine};color:#ffffff` },
  whatsapp: { className: "bouton-vert", colors: `background:${C.whatsapp};border-color:${C.whatsapp};color:#ffffff` },
  light: { className: "bouton-clair", colors: `background:${C.card};border-color:${C.edge};color:${C.text}` },
} as const;

export type Mail = {
  kind: keyof typeof KINDS;
  subject: string;
  /** Qui fait quoi, en une phrase. */
  title: string;
  /** La ligne affichée sous l'objet dans la boîte de réception. */
  preview: string;
  buttons: { label: string; href: string; look: keyof typeof BUTTONS }[];
  blocks: Block[];
  /** Les liens que la version texte doit écrire en toutes lettres. */
  links?: string[];
  /** Quand et par où c'est arrivé, tout en bas. */
  closing: string;
};

/** L'objet, la version texte et la version mise en page, qui disent exactement la même chose. */
export function layOutMail(mail: Mail): RequestEmail {
  const kind = KINDS[mail.kind];

  const text = [
    kind.tag,
    `${mail.title}.`,
    ...mail.blocks.flatMap(textBlock),
    ...(mail.links ?? []),
    "",
    mail.closing,
  ].join("\n");

  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escapeHtml(mail.subject)}</title>
<style>${DARK}</style>
</head>
<body class="fond" style="margin:0;padding:0;background:${C.page}">
${mail.preview ? `<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(shorten(mail.preview))}</div>` : ""}
<table role="presentation" class="fond" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page}">
<tr><td align="center" style="padding:20px 10px 28px">
<table role="presentation" class="carte" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;border-radius:18px;background:${C.card};font-family:${FONT}">
<tr><td><img src="cid:${BAND_ID}" width="600" alt="${escapeHtml(site.name)}" class="fort" style="display:block;width:100%;height:auto;border:0;border-radius:18px 18px 0 0;color:${C.marine};font-size:20px;font-weight:700;line-height:64px;text-align:center"></td></tr>
<tr><td class="marge" align="left" style="padding:28px 20px 28px">
<span class="puce-${mail.kind}" style="display:inline-block;padding:5px 12px;border-radius:999px;background:${kind.fill};color:${kind.ink};font-size:13px;font-weight:600;line-height:18px">${kind.tag}</span>
<h1 class="fort" style="margin:14px 0 18px;font-size:24px;font-weight:700;line-height:1.28;color:${C.text};${WRAP}">${escapeHtml(mail.title)}</h1>
<div style="font-size:0">${mail.buttons.map(({ label, href, look }) => button(label, href, BUTTONS[look].className, BUTTONS[look].colors)).join("")}</div>
${mail.blocks.map(htmlBlock).join("\n")}
<p class="doux ligne" style="margin:26px 0 0;padding:16px 0 0;border-top:1px solid ${C.line};font-size:13px;line-height:1.55;color:${C.soft}">${escapeHtml(mail.closing)}</p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return {
    subject: mail.subject,
    text,
    html,
    images: [{ cid: BAND_ID, filename: "trillionx.jpg", base64: kind.band }],
  };
}

/** L'image du bandeau, jointe à l'e-mail et appelée dans la page par « cid: ». */
const BAND_ID = "bandeau@trillionx.com";

/** Un mot ou une adresse très longue passe à la ligne au lieu d'élargir l'e-mail. */
const WRAP = "word-break:break-word;overflow-wrap:anywhere";

/** Le mode sombre d'Apple Mail, et la marge des grands écrans. Gmail ignore la première partie et inverse lui-même. */
const DARK = `
@media (min-width:560px){.marge{padding:32px 36px 34px !important}}
@media (prefers-color-scheme:dark){
.fond{background:#081523 !important}
.carte{background:#0e2030 !important}
.bloc{background:#172c40 !important}
.fort{color:#f0f3f8 !important}
.doux{color:#a9b6c5 !important}
.lien{color:#a7c4e6 !important}
.ligne{border-color:#26394c !important}
.bouton{background:#a7c4e6 !important;border-color:#a7c4e6 !important;color:#0e2030 !important}
.bouton-vert{background:#7fd6b8 !important;border-color:#7fd6b8 !important;color:#0e2030 !important}
.bouton-clair{background:#0e2030 !important;border-color:#4a5f75 !important;color:#f0f3f8 !important}
.puce-projet{background:#1b3558 !important;color:#c5dbf5 !important}
.puce-demonstration{background:#472a3b !important;color:#f0cddd !important}
.puce-avis{background:#332f57 !important;color:#d5d1f5 !important}
}`;

function heading(title: string): string {
  return `<h2 class="fort" style="margin:30px 0 10px;font-size:17px;font-weight:700;line-height:1.35;color:${C.text}">${escapeHtml(title)}</h2>`;
}

function button(label: string, href: string, className: string, colors: string): string {
  return `<a href="${escapeHtml(href)}" class="${className}" style="display:inline-block;margin:0 6px 6px 0;padding:11px 16px;border:1px solid;border-radius:999px;${colors};font-size:15px;font-weight:600;line-height:20px;text-decoration:none;white-space:nowrap">${label}</a>`;
}

function htmlBlock(block: Block): string {
  if ("words" in block) {
    return `${heading(block.title)}
<div class="bloc fort" style="padding:16px 18px;border-radius:14px;background:${C.block};font-size:16px;line-height:1.6;color:${C.text};${WRAP}">${escapeHtml(block.words).replace(/\r?\n/g, "<br>")}</div>`;
  }
  const rows = block.lines
    .map(({ label, value, href, quiet }) => {
      const cell = `border-top:1px solid ${C.line};font-size:15px;line-height:1.45;vertical-align:top`;
      const content = href
        ? `<a href="${escapeHtml(href)}" class="lien" style="color:${C.link};text-decoration:underline">${escapeHtml(value)}</a>`
        : escapeHtml(oneLine(value));
      return `<tr><td class="doux ligne" width="40%" style="padding:11px 14px 11px 0;${cell};color:${C.soft}">${escapeHtml(label)}</td><td class="${quiet ? "doux" : "fort"} ligne" style="padding:11px 0;${cell};color:${quiet ? C.soft : C.text};${quiet ? "" : "font-weight:600;"}${WRAP}">${content}</td></tr>`;
    })
    .join("\n");
  return `${heading(block.title)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${rows}
</table>`;
}

function textBlock(block: Block): string[] {
  const title = ["", block.title.toUpperCase()];
  if ("words" in block) return [...title, block.words];
  return [...title, ...block.lines.map((line) => `${line.label}\u00a0: ${oneLine(line.value)}`)];
}

export const ZONE = "Africa/Conakry";

/** « dimanche 27 décembre » (et « vendredi 1er janvier »), sans coupure entre le jour et le mois. */
export function dayName(day: Date, options: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC", ...options })
    .format(day)
    .replace(/\b1 /, "1er ")
    .replace(/(\d(?:er)?) /, "$1\u00a0");
}

/** « mercredi 23 décembre 2026 à 19 h 02 », à l'heure de Conakry. */
export function dayAndTime(date: Date): string {
  const time = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: ZONE }).format(date);
  return `${dayName(date, { year: "numeric", timeZone: ZONE })} à ${time.replace(/^0/, "").replace(":", "\u00a0h\u00a0")}`;
}

/** Une valeur placée dans un en-tête de l'e-mail (objet, nom) ou dans une ligne tient sur une seule ligne. */
export function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function shorten(value: string, max = 160): string {
  const letters = [...value];
  return letters.length > max ? `${letters.slice(0, max).join("").trimEnd()}…` : value;
}

const HTML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Ce que le visiteur a écrit s'affiche tel quel : jamais interprété comme du code HTML. */
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}
