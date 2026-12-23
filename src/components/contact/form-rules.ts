/**
 * Les règles communes aux deux formulaires (« Démarrer un projet » et « Demander une démonstration ») :
 * le nom, le téléphone, l'e-mail et l'accord. Partagées par le navigateur et le serveur.
 */

export const PERSON_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 160 },
  message: { max: 2000 },
} as const;

/** Chiffres, espaces, « + », points, tirets et parenthèses (syntaxe compatible avec le drapeau v des navigateurs). */
export const PHONE_PATTERN = String.raw`[0-9 +.\(\)\-]{8,24}`;

/** Le navigateur accepte « awa@exemple » : on exige en plus un nom de domaine complet, comme le serveur. */
export const EMAIL_PATTERN = String.raw`[^@\s]+@[^@\s]+\.[^@\s]{2,}`;

export const PERSON_MESSAGES = {
  name: {
    missing: "Indiquez votre nom.",
    short: `Votre nom doit compter au moins ${PERSON_LIMITS.name.min} caractères.`,
    long: `Votre nom doit tenir en ${PERSON_LIMITS.name.max} caractères.`,
  },
  phone: {
    missing: "Indiquez un numéro pour que nous puissions vous rappeler.",
    invalid: "Vérifiez le numéro : au moins 8 chiffres, avec l’indicatif si vous êtes hors de Guinée.",
  },
  email: {
    invalid: "Cette adresse e-\u2060mail n’est pas valide : vérifiez le @ et le nom de domaine.",
  },
  choice: "Choisissez une option de la liste.",
  messageLong: "Votre message dépasse 2 000 caractères : raccourcissez-le un peu.",
  consent: {
    missing: "Cochez cette case pour que nous puissions vous répondre.",
  },
} as const;

/**
 * Pièges à robots, lus par le serveur (delivery.ts) : un champ invisible qui doit rester vide, et le temps passé
 * sur le formulaire, en millisecondes. Le nom du champ est neutre exprès : sous un nom comme « website », un
 * gestionnaire de mots de passe pourrait le remplir, et la demande d'un vrai client serait ignorée.
 */
export const BOT_FIELDS = { trap: "cf_note", elapsed: "cf_elapsed" } as const;

/** Message d'erreur du nom, d'après l'état de validité calculé par le navigateur. */
export function nameMessage(validity: ValidityState): string {
  if (validity.valueMissing) return PERSON_MESSAGES.name.missing;
  if (validity.tooLong) return PERSON_MESSAGES.name.long;
  return PERSON_MESSAGES.name.short;
}

export function phoneMessage(validity: ValidityState): string {
  return validity.valueMissing ? PERSON_MESSAGES.phone.missing : PERSON_MESSAGES.phone.invalid;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS = /^[0-9 +.()-]+$/;

/** Les mêmes règles, appliquées par le serveur. Renvoient le message d'erreur, ou undefined. */
export function nameError(name: string): string | undefined {
  const length = [...name].length;
  if (!name) return PERSON_MESSAGES.name.missing;
  if (length < PERSON_LIMITS.name.min) return PERSON_MESSAGES.name.short;
  if (length > PERSON_LIMITS.name.max) return PERSON_MESSAGES.name.long;
  return undefined;
}

export function phoneError(phone: string): string | undefined {
  const digits = phone.replace(/\D/g, "").length;
  if (!phone) return PERSON_MESSAGES.phone.missing;
  if (!PHONE_CHARS.test(phone) || digits < 8 || digits > 15) return PERSON_MESSAGES.phone.invalid;
  return undefined;
}

export function emailError(email: string): string | undefined {
  if (email && (email.length > PERSON_LIMITS.email.max || !EMAIL.test(email))) return PERSON_MESSAGES.email.invalid;
  return undefined;
}

/** Une réponse et son nom, tels qu'on les montre dans le rappel, l'e-mail et le brouillon WhatsApp. */
export type Row = { label: string; value: string };

/** Une valeur choisie dans une liste : vide, ou l'une des options proposées. */
export function choiceError(value: string, options: readonly string[]): string | undefined {
  return value && !options.includes(value) ? PERSON_MESSAGES.choice : undefined;
}

export function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}
