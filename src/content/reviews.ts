/**
 * Les avis laissés sur le site : de quoi ils parlent, comment ils sont notés, et ce qu'on en montre.
 * Les avis eux-mêmes sont gardés dans la base de données (src/components/reviews/review-store.ts) :
 * ici, seulement le vocabulaire, partagé par le formulaire, les cartes et l'e-mail reçu par l'équipe.
 */

/** Ce dont parle un avis. L'ordre est celui des choix du formulaire. */
export const REVIEW_SUBJECTS = [
  { key: "boutikflow", label: "BoutikFlow" },
  { key: "ordivex", label: "OrdiveX" },
  { key: "smartschool", label: "SmartSchool" },
  { key: "autre-projet", label: "Un autre projet" },
  { key: "trillionx", label: "TrillionX en général" },
] as const;

export type ReviewSubject = (typeof REVIEW_SUBJECTS)[number]["key"];

/** Les logiciels qui ont leur propre page d'avis (/avis/ordivex). */
export const PRODUCT_SUBJECTS = ["boutikflow", "ordivex", "smartschool"] as const satisfies readonly ReviewSubject[];

/** Les cinq notes, de la moins bonne à la meilleure. */
export const REVIEW_RATINGS = [1, 2, 3, 4, 5] as const;

export type ReviewRating = (typeof REVIEW_RATINGS)[number];

/** Le mot qui dit chaque note : on la comprend sans compter les étoiles. */
export const RATING_WORDS: Record<ReviewRating, string> = {
  1: "Décevant",
  2: "Moyen",
  3: "Bien",
  4: "Très bien",
  5: "Excellent",
};

/** Un avis publié, tel que les visiteurs le lisent. */
export type Review = {
  id: string;
  subject: ReviewSubject;
  rating: ReviewRating;
  comment: string;
  name: string;
  profession: string;
  /** Le jour où il a été laissé, au format ISO. */
  receivedAt: string;
};

export function isReviewSubject(value: string): value is ReviewSubject {
  return REVIEW_SUBJECTS.some((subject) => subject.key === value);
}

export function isReviewRating(value: number): value is ReviewRating {
  return REVIEW_RATINGS.some((rating) => rating === value);
}

/** « 1 étoile », « 4 étoiles ». */
export function starCount(rating: number): string {
  return `${rating}\u00a0étoile${rating > 1 ? "s" : ""}`;
}
