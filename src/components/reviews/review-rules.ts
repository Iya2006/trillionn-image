import { choiceError, text, type Row } from "@/components/contact/form-rules";
import {
  RATING_WORDS,
  REVIEW_SUBJECTS,
  isReviewRating,
  isReviewSubject,
  starCount,
  type ReviewRating,
  type ReviewSubject,
} from "@/content/reviews";
import { curlApostrophes, properName, upperFirst } from "@/lib/text";

/**
 * Les règles d'un avis, partagées par le navigateur et le serveur : une note, un sujet, un commentaire,
 * un nom et une profession. Rien d'autre n'est demandé, et tout ce qui est demandé paraît sur le site.
 */

export const reviewFields = ["rating", "subject", "comment", "name", "profession"] as const;
export type ReviewField = (typeof reviewFields)[number];
export type ReviewValues = Record<ReviewField, string>;
export type ReviewErrors = Partial<Record<ReviewField, string>>;

export const EMPTY_REVIEW: ReviewValues = { rating: "", subject: "", comment: "", name: "", profession: "" };

export const REVIEW_LIMITS = {
  comment: { min: 10, max: 300 },
  name: { min: 2, max: 60 },
  profession: { min: 2, max: 60 },
} as const;

/** Le nom de chaque champ, lu avant son erreur par les lecteurs d'écran. */
export const REVIEW_LABELS: Record<ReviewField, string> = {
  rating: "Votre note",
  subject: "De quoi parlez-vous",
  comment: "Votre commentaire",
  name: "Votre nom",
  profession: "Votre profession",
};

const MESSAGES = {
  rating: "Donnez une note, de une à cinq étoiles.",
  subject: "Choisissez de quoi vous parlez.",
  comment: {
    missing: "Écrivez quelques mots sur votre expérience.",
    short: `Encore quelques mots\u202f: au moins ${REVIEW_LIMITS.comment.min} caractères.`,
    long: `Votre commentaire doit tenir en ${REVIEW_LIMITS.comment.max} caractères.`,
    link: "Votre commentaire paraîtra sur le site\u202f: retirez l’adresse web qu’il contient.",
  },
  name: {
    missing: "Indiquez votre nom.",
    short: `Votre nom doit compter au moins ${REVIEW_LIMITS.name.min} caractères.`,
    long: `Votre nom doit tenir en ${REVIEW_LIMITS.name.max} caractères.`,
    link: "Écrivez seulement votre nom, sans adresse web.",
  },
  profession: {
    missing: "Indiquez votre profession.",
    short: `Votre profession doit compter au moins ${REVIEW_LIMITS.profession.min} caractères.`,
    long: `Votre profession doit tenir en ${REVIEW_LIMITS.profession.max} caractères.`,
    link: "Écrivez seulement votre profession, sans adresse web.",
  },
} as const;

/** Message d'erreur d'un champ, d'après l'état de validité calculé par le navigateur. */
export function reviewMessageFromValidity(field: ReviewField, validity: ValidityState): string | undefined {
  if (validity.valid) return undefined;
  if (field === "rating" || field === "subject") return MESSAGES[field];
  if (validity.valueMissing) return MESSAGES[field].missing;
  if (validity.tooLong) return MESSAGES[field].long;
  return MESSAGES[field].short;
}

/** Une adresse web : dans un avis public, c'est presque toujours de la publicité. */
const LINK = /https?:\/\/|\bwww\.|\b[\w-]+\.(?:com|net|org|info|biz|shop|site|online|xyz|ru|cn|top|gn)\b/i;

function textError(field: "comment" | "name" | "profession", value: string): string | undefined {
  const { min, max } = REVIEW_LIMITS[field];
  const length = [...value].length;
  if (!value) return MESSAGES[field].missing;
  if (length < min) return MESSAGES[field].short;
  if (length > max) return MESSAGES[field].long;
  return LINK.test(value) ? MESSAGES[field].link : undefined;
}

/** Les mêmes règles, appliquées par le serveur. */
export function validateReview(values: ReviewValues): ReviewErrors {
  const errors: ReviewErrors = {};
  if (!isReviewRating(Number(values.rating))) errors.rating = MESSAGES.rating;
  const subjects = REVIEW_SUBJECTS.map((subject) => subject.key);
  if (!values.subject || choiceError(values.subject, subjects)) errors.subject = MESSAGES.subject;
  for (const field of ["comment", "name", "profession"] as const) {
    const error = textError(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

/** Les réponses, nettoyées : un nom et une profession tiennent sur une ligne, un commentaire garde ses paragraphes. */
export function readReviewValues(formData: FormData): ReviewValues {
  return {
    rating: text(formData, "rating"),
    subject: text(formData, "subject"),
    comment: text(formData, "comment")
      .replace(/\r\n?/g, "\n")
      .replace(/[^\S\n]+/g, " ")
      .replace(/ ?\n ?/g, "\n")
      .replace(/\n{3,}/g, "\n\n"),
    name: text(formData, "name").replace(/\s+/g, " "),
    profession: text(formData, "profession").replace(/\s+/g, " "),
  };
}

/** Un avis vérifié : la note est un nombre, le sujet est l'un des nôtres. */
export type CheckedReview = Omit<ReviewValues, "rating" | "subject"> & { rating: ReviewRating; subject: ReviewSubject };

export function checkedReview(values: ReviewValues): CheckedReview | null {
  const rating = Number(values.rating);
  if (!isReviewRating(rating) || !isReviewSubject(values.subject)) return null;
  return { ...values, rating, subject: values.subject };
}

/**
 * L'avis tel qu'il se lit sur sa carte. Au téléphone, on écrit souvent sans majuscule et avec l'apostrophe droite :
 * on les arrange. Les mots, eux, restent ceux du visiteur, et la base garde ce qu'il a écrit.
 */
export function asPrinted({ comment, name, profession }: Pick<ReviewValues, "comment" | "name" | "profession">) {
  return {
    quote: curlApostrophes(upperFirst(comment)),
    name: curlApostrophes(properName(name)),
    detail: curlApostrophes(upperFirst(profession)),
  };
}

/** Le nom du sujet, tel qu'il se lit dans une phrase : « 5 étoiles pour OrdiveX ». */
export function subjectName(subject: ReviewSubject): string {
  if (subject === "trillionx") return "TrillionX";
  if (subject === "autre-projet") return "un autre projet";
  return REVIEW_SUBJECTS.find((item) => item.key === subject)?.label ?? "";
}

/** L'avis déjà rédigé, prêt à partir sur WhatsApp quand le site n'a pas pu l'envoyer. */
export function reviewWhatsappDraft(values: ReviewValues): string {
  const review = checkedReview(values);
  if (!review) return "Bonjour TrillionX, je voudrais vous laisser un avis.";
  const rows: Row[] = [
    { label: "Note", value: `${starCount(review.rating)} sur 5 (${RATING_WORDS[review.rating].toLowerCase()})` },
    { label: "Commentaire", value: review.comment },
    { label: "Nom", value: review.name },
    { label: "Profession", value: review.profession },
  ];
  return [
    `Bonjour TrillionX, voici mon avis sur ${subjectName(review.subject)}.`,
    "",
    ...rows.map((row) => `${row.label}\u00a0: ${row.value}`),
  ].join("\n");
}

/**
 * La réponse du serveur, lue par le formulaire. « kept » : l'avis est gardé dans la base de données et paraîtra
 * après une relecture ; faux quand le site n'en a pas encore, l'avis part alors seulement par e-mail à l'équipe.
 */
export type ReviewState =
  | { status: "idle" }
  | { status: "invalid"; id: number; values: ReviewValues; errors: ReviewErrors }
  | { status: "sent"; id: number; delivered: boolean; kept: boolean; review: CheckedReview }
  | { status: "error"; id: number; values: ReviewValues; message: string };
