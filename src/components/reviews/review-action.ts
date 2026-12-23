"use server";

import { headers } from "next/headers";
import { describeError } from "@/components/contact/contact-mail";
import { deliverRequest, looksLikeBot } from "@/components/contact/delivery";
import { whatsappHref } from "@/config/site";
import { siteUrl } from "@/config/site-url";
import { composeReviewEmail } from "./review-mail";
import { checkedReview, readReviewValues, subjectName, validateReview, type ReviewState } from "./review-rules";
import { deleteReview, keepsReviews, saveReview } from "./review-store";

const elsewhere = whatsappHref() ? "Envoyez-le-nous sur WhatsApp en un clic, ou réessayez" : "Réessayez";
const FAILED = `Votre avis n’a pas pu partir. ${elsewhere} dans un instant.`;
const CROWDED = `Beaucoup d’avis arrivent en ce moment, et le vôtre n’est pas parti. ${elsewhere} dans une heure.`;

/** Cet ordinateur ou son réseau : la seule adresse lue dans la requête à laquelle on se fie. */
const LOCAL_HOST = /^(?:localhost|127\.0\.0\.1|10(?:\.\d{1,3}){3}|192\.168(?:\.\d{1,3}){2}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2})(?::\d+)?$/;

/**
 * L'adresse du site pour le lien privé : en ligne, celle que donne l'hébergeur ; en local, celle de la page.
 * Un visiteur peut annoncer n'importe quel « Host » : une autre adresse est ignorée, sinon le lien partirait chez lui.
 */
async function origin(): Promise<string> {
  const host = (await headers()).get("host") ?? "";
  return LOCAL_HOST.test(host) ? `http://${host}` : siteUrl;
}

/**
 * Reçoit un avis, le revérifie, le garde en attente et prévient l'équipe par e-mail. Il ne paraît sur le site
 * qu'après une relecture. Si l'e-mail ne part pas, l'avis n'est pas gardé : personne ne saurait qu'il attend.
 */
export async function sendReview(_previous: ReviewState, formData: FormData): Promise<ReviewState> {
  const id = Date.now();
  const values = readReviewValues(formData);
  const errors = validateReview(values);
  const review = checkedReview(values);
  if (!review || Object.keys(errors).length > 0) return { status: "invalid", id, values, errors };

  // À un robot, on répond comme si tout allait bien.
  const kept = keepsReviews();
  if (looksLikeBot(formData)) return { status: "sent", id, delivered: true, kept, review };

  const receivedAt = new Date(id);
  let token: string | null = null;
  if (kept) {
    try {
      token = await saveReview(review, receivedAt);
    } catch (error) {
      console.error("[avis] L’avis n’a pas pu être gardé.", describeError(error));
      return { status: "error", id, values, message: FAILED };
    }
    if (!token) {
      console.warn("[avis] Avis refusé : trop d’avis attendent déjà une relecture depuis une heure.");
      return { status: "error", id, values, message: CROWDED };
    }
  }

  const publishHref = token ? `${await origin()}/avis/valider/${token}` : "";
  const result = await deliverRequest(
    composeReviewEmail(review, publishHref, receivedAt),
    { type: "avis", ...review, subject: subjectName(review.subject), publishHref },
    receivedAt,
    { unconfigured: FAILED, failed: FAILED },
  );
  if (!result.ok) {
    if (token) {
      await deleteReview(token).catch((error) => console.error("[avis] Avis non transmis, resté en attente.", describeError(error)));
    }
    return { status: "error", id, values, message: result.message };
  }
  // En développement, sans e-mail configuré : le lien de relecture s'écrit dans le terminal.
  if (!result.delivered && publishHref) console.info(`[avis] À relire : ${publishHref}`);
  return { status: "sent", id, delivered: result.delivered, kept, review };
}
