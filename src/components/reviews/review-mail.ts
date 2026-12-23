import "server-only";

import type { RequestEmail } from "@/components/contact/contact-mail";
import { dayAndTime, layOutMail, oneLine } from "@/components/contact/mail-layout";
import { RATING_WORDS, starCount } from "@/content/reviews";
import { subjectName, type CheckedReview } from "./review-rules";

/**
 * L'e-mail que reçoit l'équipe quand quelqu'un laisse un avis : qui, combien d'étoiles, pour quoi, ses mots,
 * et le bouton qui mène à la page privée où l'on décide de le publier.
 * « publishHref » est vide quand le site n'a pas encore de base de données : l'e-mail le dit alors clairement.
 */
export function composeReviewEmail(review: CheckedReview, publishHref: string, receivedAt: Date): RequestEmail {
  const name = oneLine(review.name);
  const subject = subjectName(review.subject);
  const stars = starCount(review.rating);
  const received = `Reçu le ${dayAndTime(receivedAt)} (heure de Conakry), par la page «\u00a0Avis\u00a0» du site.`;

  return layOutMail({
    kind: "avis",
    subject: `Nouvel avis\u00a0: ${stars} pour ${subject}, ${name}`,
    title: `${name} donne ${stars} à ${subject}`,
    preview: oneLine(review.comment),
    buttons: publishHref ? [{ label: "Lire et publier", href: publishHref, look: "dark" }] : [],
    blocks: [
      { title: "Son commentaire", words: review.comment },
      {
        title: "L’avis en bref",
        lines: [
          { label: "Note", value: `${review.rating} sur 5, ${RATING_WORDS[review.rating].toLowerCase()}` },
          { label: "Concerne", value: subject },
          { label: "Nom", value: name },
          { label: "Profession", value: oneLine(review.profession) },
        ],
      },
    ],
    links: publishHref ? ["", `Lire et publier\u00a0: ${publishHref}`] : [],
    closing: publishHref
      ? `${received} Cet avis n’est pas encore visible sur le site\u00a0: c’est vous qui décidez de le publier ou de l’effacer. Gardez cet e-mail pour vous, car son lien permet de publier l’avis.`
      : `${received} Le site ne garde pas encore les avis\u00a0: gardez cet e-mail, l’avis pourra être publié quand la base de données sera reliée.`,
  });
}
