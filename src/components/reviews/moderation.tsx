"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { focusAnswer } from "@/components/contact/use-wizard";
import { AlertIcon, ArrowUpRightIcon, SpinnerIcon } from "@/components/ui/icons";
import { reviewsHref } from "@/config/site";
import { moderateReview, type ModerationState } from "./moderation-action";
import { ReviewCard } from "./review-card";
import type { Voice, VoiceLook } from "./review-voices";
import { SkyLight } from "./sky-light";

const INITIAL: ModerationState = { status: "idle" };

type ModerationProps = {
  token: string;
  /** Null si le lien ne mène à aucun avis. */
  voice: Voice | null;
  look: VoiceLook | null;
  published: boolean;
  /** La base de données n'a pas répondu. */
  unreachable: boolean;
};

/** Ce que dit la page, selon l'avis et ce qu'on vient d'en faire. */
function wording(state: ModerationState["status"], { voice, published, unreachable }: ModerationProps): { title: [string, string]; lead: string } {
  if (state === "deleted") return { title: ["L’avis est effacé.", "Il n’en reste rien."], lead: "Il n’est ni sur le site, ni dans la base de données." };
  if (unreachable) return { title: ["L’avis ne s’affiche pas.", "Réessayez dans un instant."], lead: "La base de données du site n’a pas répondu." };
  if (!voice) return { title: ["Cet avis est introuvable.", "Il a sans doute été effacé."], lead: "Si vous venez de recevoir l’e-\u2060mail, son bouton « Lire et publier » mène au bon endroit." };
  if (published) {
    return state === "published"
      ? { title: ["C’est publié.", "L’avis est sur le site."], lead: "Les visiteurs le lisent dès maintenant sur la page « Avis », sur l’accueil et avec nos réalisations." }
      : { title: ["Cet avis est publié.", "Les visiteurs le lisent."], lead: "Vous pouvez le retirer du site à tout moment avec cette page." };
  }
  return state === "withdrawn"
    ? { title: ["L’avis est retiré.", "Il n’est plus sur le site."], lead: "Il reste ici : vous pouvez le publier de nouveau, ou l’effacer." }
    : { title: ["Un avis à relire.", "C’est vous qui décidez."], lead: "Il n’est pas encore visible sur le site. Publié, il ressemblera exactement à cette carte." };
}

/** La relecture d'un avis, depuis le lien privé reçu par e-mail : le publier, le retirer ou l'effacer. */
export function Moderation(props: ModerationProps) {
  const { token, voice, look, published } = props;
  const [state, action, pending] = useActionState(moderateReview, INITIAL);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { title, lead } = wording(state.status, props);
  const gone = !voice || !look || state.status === "deleted";

  useEffect(() => {
    if (state.status !== "idle") focusAnswer(titleRef.current);
  }, [state]);

  const decide = (decision: "publier" | "retirer" | "effacer", className: string, label: string, icon?: ReactNode) => (
    <button type="submit" name="decision" value={decision} className={`btn ${className}`} disabled={pending}>
      {label}
      {icon && (
        <span className="btn-arrow" aria-hidden="true">
          {pending ? <SpinnerIcon /> : icon}
        </span>
      )}
    </button>
  );

  return (
    // Le jour se lève quand l'avis paraît : la nuit tant qu'il attend.
    <section className="rv-night rv-sky rv-sky--alone" data-level={published && !gone ? voice.rating : 0} aria-labelledby="moderation-title" data-fab-hide>
      <SkyLight />
      <div className="wrap rv-desk">
        <div className="rv-side">
          <h1 id="moderation-title" ref={titleRef} className="rv-title" tabIndex={-1}>
            <span>{title[0]}</span> <span>{title[1]}</span>
          </h1>
          <p className="rv-lead">{lead}</p>
          {state.status === "failed" && (
            <p className="rv-dev rv-dev--error" role="alert">
              <AlertIcon />
              Votre décision n’a pas été enregistrée. Réessayez dans un instant.
            </p>
          )}
          {gone ? (
            <div className="rv-actions">
              <Link className="btn btn-light" href={reviewsHref}>
                Voir la page « Avis »
              </Link>
            </div>
          ) : (
            <form action={action} className="rv-actions">
              <input type="hidden" name="cle" value={token} />
              {published ? (
                <>
                  <Link className="btn btn-light" href={`${reviewsHref}#lire`}>
                    Voir l’avis sur le site
                    <span className="btn-arrow" aria-hidden="true">
                      <ArrowUpRightIcon />
                    </span>
                  </Link>
                  {decide("retirer", "btn-veil", "Retirer du site")}
                </>
              ) : (
                <>
                  {decide("publier", "btn-light", "Publier sur le site", <ArrowUpRightIcon />)}
                  <details className="rv-erase">
                    <summary className="btn btn-veil">Effacer cet avis</summary>
                    <p>Il disparaîtra pour de bon, sans retour possible.</p>
                    {decide("effacer", "btn-veil", "Oui, l’effacer")}
                  </details>
                </>
              )}
            </form>
          )}
        </div>
        {!gone && (
          <div className="rv-paper">
            <span className="rv-halo" aria-hidden="true" />
            <ReviewCard voice={voice} look={look} />
          </div>
        )}
      </div>
    </section>
  );
}
