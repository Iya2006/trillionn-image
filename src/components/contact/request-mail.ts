import "server-only";

import { phoneHref, site } from "@/config/site";
import { services } from "@/content/services";
import { lowerFirst, ofName } from "@/lib/text";
import type { RequestEmail } from "./contact-mail";
import { FIELD_LABELS, REFERENCE_LABEL, SEVERAL_SERVICES, UNSURE_SERVICE, type ContactValues } from "./contact-schema";
import {
  DEMO_PRODUCTS,
  demoLabels,
  isDemoProduct,
  type DemoValues,
  type PLACE_OPTIONS,
  type SLOT_OPTIONS,
} from "./demo-schema";
import type { Row } from "./form-rules";
import { MAIL_BANDS } from "./mail-bands";

/**
 * Les deux e-mails que reçoit l'équipe TrillionX : une demande de projet, une demande de démonstration.
 * Chacun dit d'abord qui demande quoi, puis range les réponses par sujet : le projet ou le rendez-vous, la
 * structure à équiper, le message, les coordonnées. Ils sont écrits pour l'équipe (« Sa pharmacie », « Dans ses
 * locaux ») et chaque nom de ligne se comprend seul : jamais une « taille » sans dire ce qu'elle compte.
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

/** Une étiquette et une lumière par type de demande : on les distingue avant même de lire. */
const KINDS = {
  projet: { tag: "Demande de projet", form: "Démarrer un projet", band: MAIL_BANDS.projet, fill: "#e6effc", ink: "#315ea1" },
  demonstration: {
    tag: "Demande de démonstration",
    form: "Demander une démonstration",
    band: MAIL_BANDS.demonstration,
    fill: "#fae9f1",
    ink: "#803e62",
  },
} as const;

type Line = Row & { href?: string; /** Une précision, pas une réponse : écrite plus doucement. */ quiet?: boolean };
type Section = { title: string; lines: Line[] };

type Mail = {
  kind: keyof typeof KINDS;
  subject: string;
  /** Qui demande quoi, en une phrase. */
  title: string;
  /** La ligne affichée sous l'objet dans la boîte de réception. */
  preview: string;
  sections: Section[];
  /** Ce que le visiteur a écrit, tel quel. */
  message: { title: string; text: string };
  person: { name: string; company?: string; phone: string; email: string };
  /** L'objet et la première phrase des réponses déjà préparées (e-mail et WhatsApp). */
  reply: { subject: string; opening: string };
};

/** L'e-mail d'une demande de projet. */
export function composeContactEmail(values: ContactValues, receivedAt: Date): RequestEmail {
  const name = oneLine(values.name);
  const one = services.find((service) => service.title === values.service)?.one;
  const title = one
    ? `${name} demande ${one}`
    : values.service === SEVERAL_SERVICES
      ? `${name} demande plusieurs services`
      : `${name} ne sait pas encore quel service choisir`;
  const facts = [values.goal, lowerFirst(values.timeline), values.budget && `budget\u00a0: ${lowerFirst(values.budget)}`];

  return compose(
    {
      kind: "projet",
      subject: `Nouveau projet\u00a0: ${title}`,
      title,
      preview: [facts.filter(Boolean).join(", "), oneLine(values.message)].filter(Boolean).join(". "),
      sections: [
        {
          title: "Le projet",
          lines: [
            {
              label: FIELD_LABELS.service,
              value: values.service === UNSURE_SERVICE ? "À choisir ensemble" : values.service,
            },
            ...(values.reference ? [{ label: REFERENCE_LABEL, value: values.reference }] : []),
            ...answers([
              { label: FIELD_LABELS.goal, value: values.goal, missing: "le travail à faire" },
              { label: FIELD_LABELS.timeline, value: values.timeline, missing: "le délai" },
              { label: FIELD_LABELS.budget, value: values.budget, missing: "le budget" },
            ]),
          ],
        },
      ],
      message: { title: "Son message", text: values.message },
      person: { name, company: oneLine(values.company), phone: values.phone, email: values.email },
      reply: {
        subject: `Votre projet avec ${site.name}`,
        opening: `Nous avons bien reçu votre demande${one ? ` pour ${one}` : ""}.`,
      },
    },
    receivedAt,
  );
}

const PLACES: Record<(typeof PLACE_OPTIONS)[number], string> = {
  "Dans mes locaux": "Dans ses locaux",
  "En appel vidéo": "En appel vidéo",
  "Les deux me conviennent": "Dans ses locaux ou en appel vidéo, au choix",
};

/** L'e-mail d'une demande de démonstration ; « product » est le nom du logiciel. */
export function composeDemoEmail(values: DemoValues, product: string, receivedAt: Date): RequestEmail {
  const name = oneLine(values.name);
  const organization = oneLine(values.organization);
  const city = oneLine(values.city);
  const place = PLACES[values.place as keyof typeof PLACES] ?? "";
  const slot = slotDates(receivedAt)[values.slot as (typeof SLOT_OPTIONS)[number]] ?? "";
  const labels = demoLabels(values.product);
  const count = lowerFirst(labels.size);
  const demo = `démonstration ${ofName(product)}`;

  return compose(
    {
      kind: "demonstration",
      subject: `Démonstration ${product}\u00a0: ${[name, organization].filter(Boolean).join(", ")}`,
      title: `${name} demande une ${demo}`,
      preview: [
        [organization, city].filter(Boolean).join(", "),
        values.size && `${labels.size}\u00a0: ${lowerFirst(values.size)}`,
        [place, place ? lowerFirst(values.slot) : values.slot].filter(Boolean).join(", "),
        oneLine(values.message),
      ]
        .filter(Boolean)
        .join(". "),
      sections: [
        {
          title: "Le rendez-vous",
          lines: [
            { label: labels.product, value: product },
            ...answers([
              { label: "Lieu", value: place, missing: "le lieu" },
              { label: "Date", value: slot, missing: "la date" },
            ]),
          ],
        },
        {
          title: isDemoProduct(values.product) ? DEMO_PRODUCTS[values.product].owned : "Sa structure",
          lines: answers([
            { label: "Nom", value: organization, missing: "le nom" },
            { label: labels.city, value: city, missing: "la ville" },
            { label: labels.size, value: values.size, missing: `le ${count}` },
          ]),
        },
      ],
      message: { title: "Sa question", text: values.message },
      person: { name, phone: values.phone, email: values.email },
      reply: {
        subject: `Votre ${demo}`,
        opening: `Nous avons bien reçu votre demande de ${demo}.`,
      },
    },
    receivedAt,
  );
}

const LIST = new Intl.ListFormat("fr", { type: "conjunction" });

/** Les réponses données, une par ligne, puis ce qu'il reste à demander au client, sur une seule ligne. */
function answers(items: (Row & { missing: string })[]): Line[] {
  const given: Line[] = items.filter((item) => item.value).map(({ label, value }) => ({ label, value }));
  const missing = items.filter((item) => !item.value).map((item) => item.missing);
  return missing.length > 0 ? [...given, { label: "À préciser", value: LIST.format(missing), quiet: true }] : given;
}

/** L'objet, la version texte et la version mise en page, qui disent exactement la même chose. */
function compose(mail: Mail, receivedAt: Date): RequestEmail {
  const { person, message } = mail;
  const kind = KINDS[mail.kind];
  const international = internationalDigits(person.phone);
  const phone = international ? readablePhone(international, person.phone) : person.phone;
  const greeting = `Bonjour ${person.name}, ici l’équipe ${site.name}. ${mail.reply.opening}`;

  const links = {
    phone: international ? `tel:+${international}` : phoneHref(person.phone),
    whatsapp: international ? `https://wa.me/${international}?text=${encodeURIComponent(greeting)}` : "",
    email: person.email
      ? `mailto:${encodeURIComponent(person.email).replace("%40", "@")}?subject=${encodeURIComponent(mail.reply.subject)}&body=${encodeURIComponent(greeting)}`
      : "",
  };

  const contact: Section = {
    title: "Ses coordonnées",
    lines: [
      { label: "Nom", value: person.name },
      ...(person.company ? [{ label: "Entreprise", value: person.company }] : []),
      { label: "Téléphone", value: phone, href: links.phone },
      person.email
        ? { label: "E-mail", value: person.email, href: links.email }
        : { label: "E-mail", value: "Non renseigné", quiet: true },
    ],
  };
  const received = `Reçu le ${dayAndTime(receivedAt)} (heure de Conakry), par le formulaire «\u00a0${kind.form}\u00a0» du site.`;

  const text = [
    kind.tag,
    `${mail.title}.`,
    ...mail.sections.flatMap(textSection),
    ...(message.text ? ["", message.title.toUpperCase(), message.text] : []),
    ...textSection(contact),
    ...(international ? [`WhatsApp\u00a0: https://wa.me/${international}`] : []),
    "",
    received,
  ].join("\n");

  const buttons = [
    button("Appeler", links.phone, "bouton", `background:${C.marine};border-color:${C.marine};color:#ffffff`),
    links.whatsapp && button("WhatsApp", links.whatsapp, "bouton-vert", `background:${C.whatsapp};border-color:${C.whatsapp};color:#ffffff`),
    links.email && button("E-mail", links.email, "bouton-clair", `background:${C.card};border-color:${C.edge};color:${C.text}`),
  ].join("");
  const messageBlock = message.text
    ? `${heading(message.title)}
<div class="bloc fort" style="padding:16px 18px;border-radius:14px;background:${C.block};font-size:16px;line-height:1.6;color:${C.text};${WRAP}">${escapeHtml(message.text).replace(/\r?\n/g, "<br>")}</div>`
    : "";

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
<div style="font-size:0">${buttons}</div>
${mail.sections.map(htmlSection).join("\n")}
${messageBlock}
${htmlSection(contact)}
<p class="doux ligne" style="margin:26px 0 0;padding:16px 0 0;border-top:1px solid ${C.line};font-size:13px;line-height:1.55;color:${C.soft}">${escapeHtml(received)}</p>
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
    ...(person.email ? { replyTo: { name: person.name, address: person.email } } : {}),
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
}`;

function heading(title: string): string {
  return `<h2 class="fort" style="margin:30px 0 10px;font-size:17px;font-weight:700;line-height:1.35;color:${C.text}">${escapeHtml(title)}</h2>`;
}

function button(label: string, href: string, className: string, colors: string): string {
  return `<a href="${escapeHtml(href)}" class="${className}" style="display:inline-block;margin:0 6px 6px 0;padding:11px 16px;border:1px solid;border-radius:999px;${colors};font-size:15px;font-weight:600;line-height:20px;text-decoration:none;white-space:nowrap">${label}</a>`;
}

function htmlSection({ title, lines }: Section): string {
  const rows = lines
    .map(({ label, value, href, quiet }) => {
      const cell = `border-top:1px solid ${C.line};font-size:15px;line-height:1.45;vertical-align:top`;
      const content = href
        ? `<a href="${escapeHtml(href)}" class="lien" style="color:${C.link};text-decoration:underline">${escapeHtml(value)}</a>`
        : escapeHtml(oneLine(value));
      return `<tr><td class="doux ligne" width="40%" style="padding:11px 14px 11px 0;${cell};color:${C.soft}">${escapeHtml(label)}</td><td class="${quiet ? "doux" : "fort"} ligne" style="padding:11px 0;${cell};color:${quiet ? C.soft : C.text};${quiet ? "" : "font-weight:600;"}${WRAP}">${content}</td></tr>`;
    })
    .join("\n");
  return `${heading(title)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${rows}
</table>`;
}

function textSection({ title, lines }: Section): string[] {
  return ["", title.toUpperCase(), ...lines.map((line) => `${line.label}\u00a0: ${oneLine(line.value)}`)];
}

const ZONE = "Africa/Conakry";
const DAY_MS = 86_400_000;

/** « dimanche 27 décembre » (et « vendredi 1er janvier »), sans coupure entre le jour et le mois. */
function dayName(day: Date, options: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC", ...options })
    .format(day)
    .replace(/\b1 /, "1er ")
    .replace(/(\d(?:er)?) /, "$1\u00a0");
}

/** « mercredi 23 décembre 2026 à 19 h 02 », à l'heure de Conakry. */
function dayAndTime(date: Date): string {
  const time = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: ZONE }).format(date);
  return `${dayName(date, { year: "numeric", timeZone: ZONE })} à ${time.replace(/^0/, "").replace(":", "\u00a0h\u00a0")}`;
}

/**
 * « Cette semaine » ne veut plus rien dire quand on relit l'e-mail huit jours après : chaque réponse est
 * complétée par sa date, comptée depuis le jour où la demande est arrivée (la semaine commence le lundi).
 */
function slotDates(receivedAt: Date): Record<(typeof SLOT_OPTIONS)[number], string> {
  const today = new Date(new Intl.DateTimeFormat("en-CA", { timeZone: ZONE }).format(receivedAt));
  const daysSinceMonday = (today.getUTCDay() + 6) % 7;
  const sunday = new Date(today.getTime() + (6 - daysSinceMonday) * DAY_MS);
  const nextMonday = new Date(sunday.getTime() + DAY_MS);
  return {
    // Un dimanche, « cette semaine » peut vouloir dire la suivante : on le signale au lieu de choisir.
    "Cette semaine": daysSinceMonday === 6 ? "Cette semaine (demande envoyée un dimanche)" : `Cette semaine, d’ici au ${dayName(sunday)}`,
    "La semaine prochaine": `La semaine prochaine, à partir du ${dayName(nextMonday)}`,
    "Plus tard": "Plus tard, à convenir",
  };
}

/** Une valeur placée dans un en-tête de l'e-mail (objet, nom) ou dans une ligne tient sur une seule ligne. */
function oneLine(value: string): string {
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

/** Un numéro guinéen s'écrit toujours « +224 6xx xx xx xx » ; un autre reste comme le visiteur l'a tapé. */
function readablePhone(digits: string, typed: string): string {
  const guinean = /^224(\d{3})(\d{2})(\d{2})(\d{2})$/.exec(digits);
  return guinean ? `+224\u00a0${guinean.slice(1).join("\u00a0")}` : typed;
}
