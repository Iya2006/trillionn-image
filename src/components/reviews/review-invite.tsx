import Link from "next/link";
import { RevealOnView } from "@/components/motion/reveal-on-view";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { reviewsHref } from "@/config/site";
import { REVIEW_RATINGS, starCount } from "@/content/reviews";
import type { Project } from "@/content/projects";
import { projectThemeVars } from "@/content/projects";
import type { StyleWithVars } from "@/lib/css";
import { SkyLight } from "./sky-light";
import { Star } from "./stars";

/**
 * L'invitation à laisser un avis, à côté des noms de nos partenaires : cinq étoiles qui s'allument au passage de
 * la souris et font lever le jour. En choisir une ouvre la page « Avis », la note déjà donnée.
 * Bleu TrillionX par défaut ; aux couleurs du logiciel sur sa propre page.
 */
export function ReviewInvite({ project }: { project?: Project }) {
  const href = project ? `${reviewsHref}/${project.slug}` : reviewsHref;
  return (
    <div className="rv-night rv-invite" data-themed={project && ""} style={project && projectThemeVars(project.theme)}>
      <SkyLight />
      <p className="rv-invite-title">
        <span>Et vous&#8239;?</span> <span>Donnez votre note.</span>
      </p>
      <RevealOnView className="rv-invite-stars" introMs={1900} threshold={1}>
        <ul className="rv-row" role="list">
          {REVIEW_RATINGS.map((value) => (
            <li key={value} className="rv-star" style={{ "--n": value } as StyleWithVars}>
              <Link href={`${href}#note-${value}`} aria-label={`Donner ${starCount(value)}`}>
                <Star />
              </Link>
            </li>
          ))}
        </ul>
      </RevealOnView>
      <div className="rv-invite-foot">
        <p>Quelques mots, votre nom, votre profession. Aucun compte à créer.</p>
        <Link className="btn btn-light" href={href}>
          Donner mon avis
          <span className="btn-arrow" aria-hidden="true">
            <ArrowUpRightIcon />
          </span>
        </Link>
      </div>
    </div>
  );
}
