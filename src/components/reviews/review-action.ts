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

/** Cet ordinateur ou son réseau, avec le port de la page. */
const LOCAL_HOST = /^(?:localhost|127\.0\.0\.1|10(?:\.\d{1,3}){3}|192\.168(?:\.\d{1,3}){2}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2})(?::(\d{1,5}))?$/;

/**
 * Ce que dit la requête, et ce qu'on en croit. Un visiteur peut annoncer n'importe quel « Host » : le lien privé,
 * qui permet de publier, partirait alors chez lui.
 * - En ligne, l'adresse du site vient de l'hébergeur, jamais de la requête. L'adresse IP aussi : Vercel réécrit cet en-tête.
 * - Sur cet ordinateur, on ne lit que le port. L'adresse IP n'y est garantie par personne : on s'en passe.
 */
async function readRequest(): Promise<{ origin: string; sender: string | null }> {
  const sent = await headers();
  if (process.env.VERCEL) return { origin: siteUrl, sender: sent.get("x-real-ip") };
  const local = LOCAL_HOST.exec(sent.get("host") ?? "");
  return { origin: local ? `http://localhost:${local[1] ?? "80"}` : siteUrl, sender: null };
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
  const { origin, sender } = await readRequest();
  let token: string | null = null;
  if (kept) {
    try {
      token = await saveReview(review, receivedAt, sender);
    } catch (error) {
      console.error("[avis] L’avis n’a pas pu être gardé.", describeError(error));
      return { status: "error", id, values, message: FAILED };
    }
    if (!token) {
      console.warn("[avis] Avis refusé : trop d’avis reçus en une heure attendent déjà une relecture, en tout ou de la même connexion.");
      return { status: "error", id, values, message: CROWDED };
    }
  }

  const publishHref = token ? `${origin}/avis/valider/${token}` : "";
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
