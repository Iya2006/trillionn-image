import { ofName } from "@/lib/text";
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
 * Le formulaire « Demander une démonstration », en trois étapes : le logiciel, l'activité, les
 * coordonnées. Différent du formulaire de projet : ni budget ni délai, mais la structure à équiper.
 * Partagé par le navigateur et le serveur, qui revérifie tout.
 */

/** Les champs, dans l'ordre de l'assistant : le premier en erreur est celui qu'on montre. */
export const demoFields = [
  "product",
  "organization",
  "city",
  "size",
  "place",
  "slot",
  "name",
  "phone",
  "email",
  "message",
  "consent",
] as const;

export type DemoField = (typeof demoFields)[number];

export const DEMO_STEPS = ["Le logiciel", "Votre activité", "Vos coordonnées"] as const;

export const DEMO_STEP_OF: Record<DemoField, number> = {
  product: 0,
  organization: 1,
  city: 1,
  size: 1,
  place: 1,
  slot: 1,
  name: 2,
  phone: 2,
  email: 2,
  message: 2,
  consent: 2,
};

type ProductQuestions = { organization: string; size: { label: string; options: readonly string[] } };

/** Pour chaque logiciel : comment s'appelle la structure à équiper, et sa taille. */
export const DEMO_PRODUCTS = {
  boutikflow: {
    organization: "Nom de votre boutique",
    size: { label: "Combien de points de vente ?", options: ["Un seul", "2 ou 3", "4 ou plus"] },
  },
  ordivex: {
    organization: "Nom de votre pharmacie",
    size: { label: "Combien de pharmacies ?", options: ["Une seule", "2 ou 3", "4 ou plus"] },
  },
  smartschool: {
    organization: "Nom de votre école",
    size: { label: "Combien d’élèves ?", options: ["Moins de 300", "300 à 1\u202f000", "Plus de 1\u202f000"] },
  },
} as const satisfies Record<string, ProductQuestions>;

export type DemoProduct = keyof typeof DEMO_PRODUCTS;

export function isDemoProduct(slug: string): slug is DemoProduct {
  return Object.hasOwn(DEMO_PRODUCTS, slug);
}

export const PLACE_OPTIONS = ["Dans mes locaux", "En appel vidéo", "Peu importe"];
export const SLOT_OPTIONS = ["Cette semaine", "La semaine prochaine", "Plus tard"];

export const DEMO_LIMITS = {
  ...PERSON_LIMITS,
  organization: { max: 120 },
  city: { max: 80 },
} as const;

export type DemoValues = {
  product: string;
  organization: string;
  city: string;
  size: string;
  place: string;
  slot: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
};

export type DemoErrors = Partial<Record<DemoField, string>>;

export type DemoState =
  | { status: "idle" }
  | { status: "invalid"; id: number; values: DemoValues; errors: DemoErrors }
  | { status: "sent"; id: number; delivered: boolean; product: string }
  | { status: "error"; id: number; values: DemoValues; message: string };

export const EMPTY_DEMO: DemoValues = {
  product: "",
  organization: "",
  city: "",
  size: "",
  place: "",
  slot: "",
  name: "",
  phone: "",
  email: "",
  message: "",
  consent: false,
};

const MESSAGES = {
  product: "Choisissez le logiciel à découvrir.",
  organization: `Ce nom doit tenir en ${DEMO_LIMITS.organization.max} caractères.`,
  city: `Le lieu doit tenir en ${DEMO_LIMITS.city.max} caractères.`,
} as const;

export const DEMO_LABELS: Record<DemoField, string> = {
  product: "Logiciel",
  organization: "Structure",
  city: "Ville",
  size: "Taille",
  place: "Lieu souhaité",
  slot: "Disponibilité",
  name: "Nom",
  phone: "Téléphone",
  email: "E-mail",
  message: "Message",
  consent: "Accord",
};

type Row = { label: string; value: string };

function rowsOf(values: DemoValues, fields: DemoField[]): Row[] {
  return fields.flatMap((field) => {
    const value = values[field];
    return typeof value === "string" && value ? [{ label: DEMO_LABELS[field], value }] : [];
  });
}

/** Les réponses sur la démonstration, rappelées à la dernière étape ; « product » est le nom affiché. */
export function demoRequestRows(values: DemoValues, product: string): Row[] {
  const rows = rowsOf(values, ["organization", "city", "size", "place", "slot"]);
  return product ? [{ label: DEMO_LABELS.product, value: product }, ...rows] : rows;
}

/** Les valeurs reprises dans l'e-mail et le brouillon WhatsApp, dans cet ordre (le message vient à part). */
export function demoRows(values: DemoValues, product: string): Row[] {
  return [...rowsOf(values, ["name", "phone", "email"]), ...demoRequestRows(values, product)];
}

export function demoWhatsappDraft(values: DemoValues, product: string): string {
  const lines = [`Bonjour TrillionX, je voudrais une démonstration ${ofName(product)}.`, ""];
  for (const row of demoRows(values, "")) lines.push(`${row.label}\u00a0: ${row.value}`);
  if (values.message) lines.push("", values.message);
  return lines.join("\n");
}

export function demoMessageFromValidity(field: DemoField, validity: ValidityState): string | undefined {
  if (validity.valid) return undefined;
  switch (field) {
    case "product":
      return validity.valueMissing ? MESSAGES.product : PERSON_MESSAGES.choice;
    case "organization":
      return MESSAGES.organization;
    case "city":
      return MESSAGES.city;
    case "size":
    case "place":
    case "slot":
      return PERSON_MESSAGES.choice;
    case "name":
      return nameMessage(validity);
    case "phone":
      return phoneMessage(validity);
    case "email":
      return PERSON_MESSAGES.email.invalid;
    case "message":
      return PERSON_MESSAGES.messageLong;
    case "consent":
      return PERSON_MESSAGES.consent.missing;
  }
}

export function readDemoValues(formData: FormData): DemoValues {
  return {
    product: text(formData, "product"),
    organization: text(formData, "organization"),
    city: text(formData, "city"),
    size: text(formData, "size"),
    place: text(formData, "place"),
    slot: text(formData, "slot"),
    name: text(formData, "name"),
    phone: text(formData, "phone"),
    email: text(formData, "email"),
    message: text(formData, "message"),
    consent: formData.get("consent") === "on",
  };
}

export function validateDemo(values: DemoValues): DemoErrors {
  const errors: DemoErrors = {};
  const set = (field: DemoField, message: string | undefined) => {
    if (message) errors[field] = message;
  };

  if (!values.product) set("product", MESSAGES.product);
  else if (!isDemoProduct(values.product)) set("product", PERSON_MESSAGES.choice);
  if ([...values.organization].length > DEMO_LIMITS.organization.max) set("organization", MESSAGES.organization);
  if ([...values.city].length > DEMO_LIMITS.city.max) set("city", MESSAGES.city);
  const sizes = isDemoProduct(values.product) ? DEMO_PRODUCTS[values.product].size.options : [];
  set("size", choiceError(values.size, sizes));
  set("place", choiceError(values.place, PLACE_OPTIONS));
  set("slot", choiceError(values.slot, SLOT_OPTIONS));
  set("name", nameError(values.name));
  set("phone", phoneError(values.phone));
  set("email", emailError(values.email));
  if ([...values.message].length > DEMO_LIMITS.message.max) set("message", PERSON_MESSAGES.messageLong);
  if (!values.consent) set("consent", PERSON_MESSAGES.consent.missing);
  return errors;
}
