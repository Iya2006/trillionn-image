import { site } from "@/config/site";
import { services } from "@/content/services";
import {
  PERSON_LIMITS,
  PERSON_MESSAGES,
  choiceError,
  emailError,
  nameError,
  nameMessage,
  phoneError,
  phoneMessage,
  text,
} from "./form-rules";

/**
 * Le formulaire « Démarrer un projet », en trois étapes : ses champs, ses règles et ses messages d'erreur.
 * Partagé par le navigateur (messages affichés sous les champs) et le serveur (qui revérifie tout :
 * une vérification dans le navigateur se contourne facilement).
 */

/** Les champs, dans l'ordre de l'assistant : le premier en erreur est celui qu'on montre. */
export const contactFields = [
  "service",
  "goal",
  "timeline",
  "budget",
  "message",
  "name",
  "phone",
  "email",
  "company",
  "consent",
] as const;

export type ContactField = (typeof contactFields)[number];

/** Les étapes de l'assistant, et l'étape où se trouve chaque champ. */
export const CONTACT_STEPS = ["Le projet", "Le contexte", "Vos coordonnées"] as const;

export const CONTACT_STEP_OF: Record<ContactField, number> = {
  service: 0,
  goal: 1,
  timeline: 1,
  budget: 1,
  message: 1,
  name: 2,
  phone: 2,
  email: 2,
  company: 2,
  consent: 2,
};

export type ContactValues = {
  service: string;
  goal: string;
  timeline: string;
  budget: string;
  message: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  consent: boolean;
  /** La réalisation dont le projet s'inspire (lien « Un projet similaire ? »), ou vide. */
  reference: string;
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
  service: "",
  goal: "",
  timeline: "",
  budget: "",
  message: "",
  name: "",
  phone: "",
  email: "",
  company: "",
  consent: false,
  reference: "",
};

/** Les deux réponses hors métiers : un projet qui en mêle plusieurs, ou un besoin encore à préciser. */
export const SEVERAL_SERVICES = "Plusieurs métiers";
export const UNSURE_SERVICE = "Je ne sais pas encore";

export const SERVICE_OPTIONS = [...services.map((service) => service.title), SEVERAL_SERVICES, UNSURE_SERVICE];
export const GOAL_OPTIONS = ["Tout est à créer", "Un existant à refaire", "Un outil à faire évoluer"];
export const TIMELINE_OPTIONS = ["Dès que possible", "Dans 1 à 3 mois", "Plus tard", "Pas de date fixée"];
export const BUDGET_OPTIONS: readonly string[] = site.budgets;

export const LIMITS = {
  ...PERSON_LIMITS,
  company: { max: 120 },
  message: { min: 10, max: PERSON_LIMITS.message.max },
  reference: { max: 80 },
} as const;

const MESSAGES = {
  service: "Choisissez ce que vous voulez construire.",
  company: `Le nom de l’entreprise doit tenir en ${LIMITS.company.max} caractères.`,
  message: {
    missing: "Décrivez votre projet en quelques mots.",
    short: `Encore quelques mots : ${LIMITS.message.min} caractères au minimum.`,
  },
} as const;

/** Nom de chaque champ dans les annonces faites aux lecteurs d'écran, l'e-mail reçu et le brouillon WhatsApp. */
export const FIELD_LABELS: Record<ContactField, string> = {
  service: "Métier",
  goal: "Point de départ",
  timeline: "Délai",
  budget: "Budget",
  message: "Message",
  name: "Nom",
  phone: "Téléphone",
  email: "E-mail",
  company: "Entreprise",
  consent: "Accord",
};

export const REFERENCE_LABEL = "Sur le modèle de";

type Row = { label: string; value: string };

function rowsOf(values: ContactValues, fields: ContactField[]): Row[] {
  return fields.flatMap((field) => {
    const value = values[field];
    return typeof value === "string" && value ? [{ label: FIELD_LABELS[field], value }] : [];
  });
}

/** Les réponses sur le projet, rappelées à la dernière étape. */
export function projectRows(values: ContactValues): Row[] {
  const rows = rowsOf(values, ["service", "goal", "timeline", "budget"]);
  if (values.reference) rows.push({ label: REFERENCE_LABEL, value: values.reference });
  return rows;
}

/** Les valeurs reprises dans l'e-mail et dans le brouillon WhatsApp, dans cet ordre (le message vient à part). */
export function summaryRows(values: ContactValues): Row[] {
  return [...rowsOf(values, ["name", "company", "phone", "email"]), ...projectRows(values)];
}

/**
 * La demande mise en forme pour WhatsApp : si l'envoi échoue, le visiteur l'envoie d'un toucher,
 * sans rien retaper.
 */
export function whatsappDraft(values: ContactValues): string {
  const lines = ["Bonjour TrillionX, je vous écris depuis votre site.", ""];
  for (const row of summaryRows(values)) lines.push(`${row.label}\u00a0: ${row.value}`);
  lines.push("", values.message);
  return lines.join("\n");
}

/** Message d'erreur d'un champ, d'après l'état de validité calculé par le navigateur. */
export function messageFromValidity(field: ContactField, validity: ValidityState): string | undefined {
  if (validity.valid) return undefined;
  switch (field) {
    case "service":
      return validity.valueMissing ? MESSAGES.service : PERSON_MESSAGES.choice;
    case "goal":
    case "timeline":
    case "budget":
      return PERSON_MESSAGES.choice;
    case "message":
      if (validity.valueMissing) return MESSAGES.message.missing;
      if (validity.tooLong) return PERSON_MESSAGES.messageLong;
      return MESSAGES.message.short;
    case "name":
      return nameMessage(validity);
    case "phone":
      return phoneMessage(validity);
    case "email":
      return PERSON_MESSAGES.email.invalid;
    case "company":
      return MESSAGES.company;
    case "consent":
      return PERSON_MESSAGES.consent.missing;
  }
}

export function readValues(formData: FormData): ContactValues {
  return {
    service: text(formData, "service"),
    goal: text(formData, "goal"),
    timeline: text(formData, "timeline"),
    budget: text(formData, "budget"),
    message: text(formData, "message"),
    name: text(formData, "name"),
    phone: text(formData, "phone"),
    email: text(formData, "email"),
    company: text(formData, "company"),
    consent: formData.get("consent") === "on",
    reference: text(formData, "reference").slice(0, LIMITS.reference.max),
  };
}

/** Les mêmes règles que dans le navigateur, appliquées par le serveur. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const set = (field: ContactField, message: string | undefined) => {
    if (message) errors[field] = message;
  };

  set("service", values.service ? choiceError(values.service, SERVICE_OPTIONS) : MESSAGES.service);
  set("goal", choiceError(values.goal, GOAL_OPTIONS));
  set("timeline", choiceError(values.timeline, TIMELINE_OPTIONS));
  set("budget", choiceError(values.budget, BUDGET_OPTIONS));

  const messageLength = [...values.message].length;
  if (!values.message) set("message", MESSAGES.message.missing);
  else if (messageLength < LIMITS.message.min) set("message", MESSAGES.message.short);
  else if (messageLength > LIMITS.message.max) set("message", PERSON_MESSAGES.messageLong);

  set("name", nameError(values.name));
  set("phone", phoneError(values.phone));
  set("email", emailError(values.email));
  if ([...values.company].length > LIMITS.company.max) set("company", MESSAGES.company);
  if (!values.consent) set("consent", PERSON_MESSAGES.consent.missing);
  return errors;
}
