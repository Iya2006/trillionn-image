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
import { ZONE, dayAndTime, dayName, layOutMail, oneLine, type Block, type Line, type Mail } from "./mail-layout";

/**
 * Les deux e-mails que reçoit l'équipe TrillionX : une demande de projet, une demande de démonstration.
 * Chacun dit d'abord qui demande quoi, puis range les réponses par sujet : le projet ou le rendez-vous, la
 * structure à équiper, le message, les coordonnées. Ils sont écrits pour l'équipe (« Sa pharmacie », « Dans ses
 * locaux ») et chaque nom de ligne se comprend seul : jamais une « taille » sans dire ce qu'elle compte.
 * La mise en page est commune à tous les e-mails du site : voir mail-layout.ts.
 */

/** Le formulaire d'où vient la demande, tel qu'il s'appelle sur le site. */
const FORMS = { projet: "Démarrer un projet", demonstration: "Demander une démonstration" } as const;

/** Qui demande quoi (title), les réponses, et de quoi rappeler la personne d'un geste. */
type Request = Pick<Mail, "subject" | "title" | "preview"> & {
  kind: keyof typeof FORMS;
  sections: Block[];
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

/** La demande mise en page : les boutons pour répondre, les réponses, le message, puis les coordonnées. */
function compose(request: Request, receivedAt: Date): RequestEmail {
  const { person, message, reply } = request;
  const international = internationalDigits(person.phone);
  const phone = international ? readablePhone(international, person.phone) : person.phone;
  const greeting = `Bonjour ${person.name}, ici l’équipe ${site.name}. ${reply.opening}`;

  const links = {
    phone: international ? `tel:+${international}` : phoneHref(person.phone),
    whatsapp: international ? `https://wa.me/${international}?text=${encodeURIComponent(greeting)}` : "",
    email: person.email
      ? `mailto:${encodeURIComponent(person.email).replace("%40", "@")}?subject=${encodeURIComponent(reply.subject)}&body=${encodeURIComponent(greeting)}`
      : "",
  };

  const contact: Block = {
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

  return {
    ...layOutMail({
      kind: request.kind,
      subject: request.subject,
      title: request.title,
      preview: request.preview,
      buttons: [
        { label: "Appeler", href: links.phone, look: "dark" },
        ...(links.whatsapp ? [{ label: "WhatsApp", href: links.whatsapp, look: "whatsapp" as const }] : []),
        ...(links.email ? [{ label: "E-mail", href: links.email, look: "light" as const }] : []),
      ],
      blocks: [...request.sections, ...(message.text ? [{ title: message.title, words: message.text }] : []), contact],
      links: international ? [`WhatsApp\u00a0: https://wa.me/${international}`] : [],
      closing: `Reçu le ${dayAndTime(receivedAt)} (heure de Conakry), par le formulaire «\u00a0${FORMS[request.kind]}\u00a0» du site.`,
    }),
    ...(person.email ? { replyTo: { name: person.name, address: person.email } } : {}),
  };
}

const DAY_MS = 86_400_000;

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
