import type { Metadata, Viewport } from "next";
import { describeError } from "@/components/contact/contact-mail";
import { Moderation } from "@/components/reviews/moderation";
import { reviewByToken } from "@/components/reviews/review-store";
import { reviewVoice, voiceLooks } from "@/components/reviews/review-voices";

/** Lue dans la base à chaque visite : jamais gardée en mémoire. */
export const dynamic = "force-dynamic";

/**
 * Page privée : absente des moteurs, et son adresse n'est transmise à aucun autre site.
 * « same-origin » plutôt que « no-referrer » : avec ce dernier, un clic sur un bouton avant l'arrivée du script
 * partirait sans origine, et Next refuserait la décision.
 */
export const metadata: Metadata = {
  title: "Relire un avis",
  robots: { index: false, follow: false },
  referrer: "same-origin",
};

export const viewport: Viewport = { themeColor: "#0e2030" };

/**
 * Le lien reçu par e-mail avec chaque avis. L'ouvrir ne change rien (certaines messageries ouvrent les liens
 * toutes seules) : la décision se prend avec les boutons. Cette page servira jusqu'à l'administration.
 */
export default async function ModerationPage({ params }: PageProps<"/avis/valider/[jeton]">) {
  const { jeton } = await params;
  let found: Awaited<ReturnType<typeof reviewByToken>> = null;
  let unreachable = false;
  try {
    found = await reviewByToken(jeton);
  } catch (error) {
    unreachable = true;
    console.error("[avis] La relecture d’un avis a échoué.", describeError(error));
  }

  return (
    <Moderation
      token={jeton}
      voice={found && reviewVoice(found.review)}
      look={found ? voiceLooks[found.review.subject] : null}
      published={found?.published ?? false}
      unreachable={unreachable}
    />
  );
}
