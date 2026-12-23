import Link from "next/link";
import { Fragment } from "react";
import { X_POINTS } from "@/components/brand/x-mark";
import { BrochureLink } from "@/components/detail/brochure-link";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { contactHref, phoneHref } from "@/config/site";
import type { ProjectDetails } from "@/content/details";

type CtaBandProps = {
  /** Le titre en deux phrases ; la seconde est mise en couleur. */
  title: [string, string];
  text: string;
  /** Seconde piste, à côté de l'action principale. */
  secondary: { label: string; href: string };
  /** Le texte du bouton principal (le contact), « Démarrer un projet » par défaut. */
  primaryLabel?: string;
  /** Une autre page que le contact pour le bouton principal (la démonstration d'un logiciel). */
  primaryHref?: string;
  /** La brochure d'un produit : son téléchargement prend la place de la seconde piste. */
  brochure?: { file: NonNullable<ProjectDetails["brochure"]>; name: string };
  /** Des numéros à appeler, affichés sous les boutons. */
  phones?: readonly string[];
};

/**
 * Bandeau de fin de page : une phrase, l'action principale (le contact) et une seconde piste.
 * Le fond reprend celui de l'accueil : la nuit, la lumière du matin à l'horizon et le X du logo, ton sur ton.
 */
export function CtaBand({
  title,
  text,
  secondary,
  primaryLabel = "Démarrer un projet",
  primaryHref = contactHref,
  brochure,
  phones = [],
}: CtaBandProps) {
  return (
    <section className="cb" aria-labelledby="cb-title">
      <div className="wrap">
        <div className="cb-panel">
          <svg className="cb-x" viewBox="0 0 208 174" aria-hidden="true" focusable="false">
            <polygon points={X_POINTS} />
          </svg>
          <div className="cb-copy">
            <h2 id="cb-title" className="cb-title">
              <span>{title[0]}</span> <span>{title[1]}</span>
            </h2>
            <p className="cb-text">{text}</p>
            <div className="cb-actions">
              <Link className="btn btn-light" href={primaryHref}>
                {primaryLabel}
                <span className="btn-arrow" aria-hidden="true">
                  <ArrowUpRightIcon />
                </span>
              </Link>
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
