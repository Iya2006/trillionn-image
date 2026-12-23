"use server";

import { updateTag } from "next/cache";
import { describeError } from "@/components/contact/contact-mail";
import { text } from "@/components/contact/form-rules";
import { REVIEWS_TAG, deleteReview, setReviewPublished } from "./review-store";

/** Ce qui vient d'être fait, affiché sur la page privée. « missing » : le lien ne mène plus à aucun avis. */
export type ModerationState = { status: "idle" | "published" | "withdrawn" | "deleted" | "missing" | "failed" };

/**
 * La décision prise depuis le lien privé d'un avis : le publier, le retirer du site ou l'effacer.
 * La clé du lien est vérifiée à chaque fois ; les pages qui montrent des avis sont mises à jour aussitôt.
 */
export async function moderateReview(_previous: ModerationState, formData: FormData): Promise<ModerationState> {
  const token = text(formData, "cle");
  const decision = text(formData, "decision");
  try {
    let done = false;
    if (decision === "effacer") done = await deleteReview(token);
    else if (decision === "publier" || decision === "retirer") done = await setReviewPublished(token, decision === "publier");
    if (!done) return { status: "missing" };
  } catch (error) {
    console.error("[avis] La décision n’a pas pu être enregistrée.", describeError(error));
    return { status: "failed" };
  }
  updateTag(REVIEWS_TAG);
  return { status: decision === "publier" ? "published" : decision === "retirer" ? "withdrawn" : "deleted" };
}
