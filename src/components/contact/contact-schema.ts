import { site } from "@/config/site";
import { services } from "@/content/services";

/**
 * Le formulaire de contact : ses champs, ses règles et ses messages d'erreur.
 * Partagé par le navigateur (messages affichés sous les champs) et le serveur (qui revérifie tout :
 * une vérification dans le navigateur se contourne facilement).
 */

export const contactFields = ["name", "phone", "email", "company", "service", "budget", "message", "consent"] as const;

export type ContactField = (typeof contactFields)[number];

export type ContactValues = {
  name: string;
  phone: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  consent: boolean;
};

export type ContactErrors = Partial<Record<ContactField, string>>;

/** Réponse du serveur. « id » distingue deux réponses identiques qui se suivent. */
export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; id: number; values: ContactValues; errors: ContactErrors }
  /** « delivered » est faux en développement, quand aucune adresse de réception n'est configurée. */
  | { status: "sent"; id: number; delivered: boolean }
  | { status: "error"; id: number; values: ContactValues; message: string };

export const EMPTY_VALUES: ContactValues = {
  name: "",
  phone: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  consent: false,
};

export const SERVICE_OPTIONS = [...services.map((service) => service.title), "Plusieurs métiers", "Je ne sais pas encore"];
export const BUDGET_OPTIONS = site.budgets;

export const LIMITS = {
  name: { min: 2, max: 80 },
  company: { max: 120 },
  email: { max: 160 },
  message: { min: 10, max: 2000 },
} as const;

/** Chiffres, espaces, « + », points, tirets et parenthèses (syntaxe compatible avec le drapeau v des navigateurs). */
export const PHONE_PATTERN = String.raw`[0-9 +.\(\)\-]{8,24}`;

/** Le navigateur accepte « awa@exemple » : on exige en plus un nom de domaine complet, comme le serveur. */
export const EMAIL_PATTERN = String.raw`[^@\s]+@[^@\s]+\.[^@\s]{2,}`;

const MESSAGES = {
  name: {
    missing: "Indiquez votre nom.",
    short: `Votre nom doit compter au moins ${LIMITS.name.min} caractères.`,
    long: `Votre nom doit tenir en ${LIMITS.name.max} caractères.`,
  },
  phone: {
    missing: "Indiquez un numéro pour que nous puissions vous rappeler.",
    invalid: "Vérifiez le numéro : au moins 8 chiffres, avec l’indicatif si vous êtes hors de Guinée.",
  },
  email: {
    invalid: "Cette adresse e-mail n’est pas valide : vérifiez le @ et le nom de domaine.",
  },
  company: {
    long: `Le nom de l’entreprise doit tenir en ${LIMITS.company.max} caractères.`,
  },
  choice: "Choisissez une option de la liste.",
  message: {
    missing: "Décrivez votre projet en quelques mots.",
    short: `Encore quelques mots : ${LIMITS.message.min} caractères au minimum.`,
    long: "Votre message dépasse 2 000 caractères : raccourcissez-le un peu.",
  },
  consent: {
    missing: "Cochez cette case pour que nous puissions vous répondre.",
  },
} as const;

/** Nom de chaque champ dans les annonces faites aux lecteurs d'écran. */
export const FIELD_LABELS: Record<ContactField, string> = {
  name: "Nom",
  phone: "Téléphone",
  email: "E-mail",
  company: "Entreprise",
  service: "Métier",
  budget: "Budget",
  message: "Message",
  consent: "Accord",
};

/**
 * La demande mise en forme pour WhatsApp : si l'envoi échoue, le visiteur l'envoie d'un toucher,
 * sans rien retaper.
 */
export function whatsappDraft(values: ContactValues): string {
  const lines = ["Bonjour TrillionX, je vous écris depuis votre site.", ""];
  const shown: ContactField[] = ["name", "company", "phone", "email", "service", "budget"];
  for (const field of shown) {
    const value = values[field];
    if (typeof value === "string" && value) lines.push(`${FIELD_LABELS[field]}\u00a0: ${value}`);
  }
  lines.push("", values.message);
  return lines.join("\n");
}

/** Message d'erreur d'un champ, d'après l'état de validité calculé par le navigateur. */
export function messageFromValidity(field: ContactField, validity: ValidityState): string | undefined {
  if (validity.valid) return undefined;
  switch (field) {
    case "name":
      if (validity.valueMissing) return MESSAGES.name.missing;
      if (validity.tooLong) return MESSAGES.name.long;
      return MESSAGES.name.short;
    case "phone":
      return validity.valueMissing ? MESSAGES.phone.missing : MESSAGES.phone.invalid;
    case "email":
      return MESSAGES.email.invalid;
    case "company":
      return MESSAGES.company.long;
    case "service":
    case "budget":
      return MESSAGES.choice;
    case "message":
      if (validity.valueMissing) return MESSAGES.message.missing;
      if (validity.tooLong) return MESSAGES.message.long;
      return MESSAGES.message.short;
    case "consent":
      return MESSAGES.consent.missing;
  }
}

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function readValues(formData: FormData): ContactValues {
  return {
    name: text(formData, "name"),
    phone: text(formData, "phone"),
    email: text(formData, "email"),
    company: text(formData, "company"),
    service: text(formData, "service"),
    budget: text(formData, "budget"),
    message: text(formData, "message"),
    consent: formData.get("consent") === "on",
  };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS = /^[0-9 +.()-]+$/;

/** Les mêmes règles que dans le navigateur, appliquées par le serveur. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const nameLength = [...values.name].length;
  if (!values.name) errors.name = MESSAGES.name.missing;
  else if (nameLength < LIMITS.name.min) errors.name = MESSAGES.name.short;
  else if (nameLength > LIMITS.name.max) errors.name = MESSAGES.name.long;

  const digits = values.phone.replace(/\D/g, "").length;
  if (!values.phone) errors.phone = MESSAGES.phone.missing;
  else if (!PHONE_CHARS.test(values.phone) || digits < 8 || digits > 15) errors.phone = MESSAGES.phone.invalid;

  if (values.email && (values.email.length > LIMITS.email.max || !EMAIL.test(values.email))) {
    errors.email = MESSAGES.email.invalid;
  }
  if ([...values.company].length > LIMITS.company.max) errors.company = MESSAGES.company.long;
  if (values.service && !SERVICE_OPTIONS.includes(values.service)) errors.service = MESSAGES.choice;
  if (values.budget && !BUDGET_OPTIONS.includes(values.budget)) errors.budget = MESSAGES.choice;

  const messageLength = [...values.message].length;
  if (!values.message) errors.message = MESSAGES.message.missing;
  else if (messageLength < LIMITS.message.min) errors.message = MESSAGES.message.short;
  else if (messageLength > LIMITS.message.max) errors.message = MESSAGES.message.long;

  if (!values.consent) errors.consent = MESSAGES.consent.missing;
  return errors;
}
