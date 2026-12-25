import type { Partner } from "@/content/partners";
import { projects, projectThemeVars } from "@/content/projects";
import { REVIEW_SUBJECTS, type Review, type ReviewRating, type ReviewSubject } from "@/content/reviews";
import type { StyleWithVars } from "@/lib/css";
import { monthOf } from "@/lib/text";
import { asPrinted } from "./review-rules";

/**
 * Une voix : les mots d'un client, qu'il les ait laissés sur le site (avec sa note) ou confiés à TrillionX
 * (le témoignage d'un partenaire, sans note). Les deux se lisent sur les mêmes cartes.
 */
export type Voice = {
  key: string;
  subject: ReviewSubject;
  quote: string;
  name: string;
  /** Sa profession, ou sa fonction et sa structure. */
  detail: string;
  rating?: ReviewRating;
  /** « décembre 2026 ». */
  date?: string;
};

/** Les couleurs d'une carte et le nom de ce dont elle parle : celles du logiciel, sinon celles de TrillionX. */
export type VoiceLook = { label: string; tone: "product" | "studio" | "custom"; style?: StyleWithVars };

export const voiceLooks = Object.fromEntries(
  REVIEW_SUBJECTS.map(({ key }): [ReviewSubject, VoiceLook] => {
    const project = projects.find((candidate) => candidate.slug === key);
    if (project) return [key, { label: project.name, tone: "product", style: projectThemeVars(project.theme) }];
    return [key, key === "trillionx" ? { label: "TrillionX", tone: "studio" } : { label: "Projet sur mesure", tone: "custom" }];
  }),
) as Record<ReviewSubject, VoiceLook>;

export function reviewVoice(review: Review): Voice {
  const { id, subject, rating, receivedAt } = review;
  return { key: id, subject, ...asPrinted(review), rating, date: monthOf(new Date(receivedAt)) };
}

/** Les témoignages confiés par les partenaires (src/content/partners.ts), d'abord, puis les avis laissés sur le site. */
export function allVoices(partners: readonly Partner[], reviews: readonly Review[]): Voice[] {
  const testimonials = partners.flatMap(({ name, product, place, testimonial }): Voice[] => {
    if (!testimonial) return [];
    const detail = [testimonial.role, testimonial.author ? name : place].filter(Boolean).join(", ");
    return [{ key: name, subject: product, quote: testimonial.quote, name: testimonial.author ?? name, detail }];
  });
  return [...testimonials, ...reviews.map(reviewVoice)];
}

/** Une moyenne ne veut rien dire sur un ou deux avis : on la montre à partir de trois. */
const MIN_FOR_AVERAGE = 3;

/** « 4,8 » et le nombre d'avis dont elle vient ; null tant qu'il y en a trop peu. */
export function averageOf(reviews: readonly Review[]): { value: string; count: number } | null {
  if (reviews.length < MIN_FOR_AVERAGE) return null;
  const mean = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  return { value: mean.toLocaleString("fr-FR", { maximumFractionDigits: 1 }), count: reviews.length };
}
