import Link from "next/link";
import { Fragment } from "react";
import { BrochureLink } from "@/components/detail/brochure-link";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { contactHref, phoneHref } from "@/config/site";
import type { ProjectDetails } from "@/content/details";
import { universeKeys } from "@/content/universes";

type CtaBandProps = {
  /** Le titre en deux phrases ; la seconde est mise en couleur. */
  title: [string, string];
  text: string;
  /** Seconde piste, à côté de l'action principale. */
  secondary: { label: string; href: string };
  /** Le texte du bouton principal (le contact), « Démarrer un projet » par défaut. */
  primaryLabel?: string;
  /** Une adresse extérieure pour le bouton principal (le produit lui-même), ouverte dans un nouvel onglet. */
  primaryHref?: string;
  /** La brochure d'un produit : son téléchargement prend la place de la seconde piste. */
  brochure?: { file: NonNullable<ProjectDetails["brochure"]>; name: string };
  /** Des numéros à appeler, affichés sous les boutons. */
  phones?: readonly string[];
};

/** Les six rubans des métiers, qui se rejoignent dans l'étincelle du logo. */
const RIBBONS = universeKeys.map((key, index) => {
  const y = 40 + index * 64;
  return { key, d: `M0 ${y}C220 ${y} 300 200 520 200` };
});

/**
 * Bandeau de fin de page : une phrase, l'action principale (le contact) et une seconde piste.
 * Les rubans se dessinent quand le bandeau arrive à l'écran, au rythme du défilement.
 */
export function CtaBand({
  title,
  text,
  secondary,
  primaryLabel = "Démarrer un projet",
  primaryHref,
  brochure,
  phones = [],
}: CtaBandProps) {
  const arrow = (
    <span className="btn-arrow" aria-hidden="true">
      <ArrowUpRightIcon />
    </span>
  );

  return (
    <section className="cb" aria-labelledby="cb-title">
      <div className="wrap">
        <div className="cb-panel">
          <svg className="cb-ribbons" viewBox="0 0 560 400" aria-hidden="true" focusable="false">
            {RIBBONS.map((ribbon) => (
              <path
                key={ribbon.key}
                className="cb-ribbon"
                d={ribbon.d}
                pathLength={1}
                stroke={`var(--${ribbon.key})`}
              />
            ))}
            <path
              className="cb-spark"
              d="M532 176C534 192 540 198 556 200C540 202 534 208 532 224C530 208 524 202 508 200C524 198 530 192 532 176Z"
            />
          </svg>
          <div className="cb-copy">
            <h2 id="cb-title" className="cb-title">
              <span>{title[0]}</span> <span>{title[1]}</span>
            </h2>
            <p className="cb-text">{text}</p>
            <div className="cb-actions">
              {primaryHref ? (
                <a className="btn btn-light" href={primaryHref} target="_blank" rel="noopener">
                  {primaryLabel}
                  <span className="sr-only"> (nouvel onglet)</span>
                  {arrow}
                </a>
              ) : (
                <Link className="btn btn-light" href={contactHref}>
                  {primaryLabel}
                  {arrow}
                </Link>
              )}
              {brochure ? (
                <BrochureLink brochure={brochure.file} name={brochure.name} className="btn btn-veil" />
              ) : (
                <Link className="btn btn-veil" href={secondary.href}>
                  {secondary.label}
                </Link>
              )}
            </div>
            {phones.length > 0 && (
              <p className="cb-phones">
                Ou appelez le{" "}
                {phones.map((phone, index) => (
                  <Fragment key={phone}>
                    {index > 0 && " ou le "}
                    <a href={phoneHref(phone)}>{phone}</a>
                  </Fragment>
                ))}
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
