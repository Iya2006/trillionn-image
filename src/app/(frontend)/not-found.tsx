import type { Metadata } from "next";
import Link from "next/link";
import { EclipseNotice } from "@/components/not-found/eclipse-notice";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "Cette adresse ne mène à aucune page du site TrillionX.",
};

/** Page « introuvable » (erreur 404) : une éclipse, et deux chemins pour repartir. */
export default function NotFoundPage() {
  return (
    <EclipseNotice
      title={["Cette page s’est éclipsée.", "Pas nous."]}
      text="Erreur 404 : l’adresse a changé, ou une lettre s’est perdue en route. Tout le reste est à sa place."
    >
      <Link className="btn btn-light" href="/">
        Retour à l’accueil
        <span className="btn-arrow" aria-hidden="true">
          <ArrowUpRightIcon />
        </span>
      </Link>
      <Link className="btn btn-veil" href="/realisations">
        Voir nos réalisations
      </Link>
    </EclipseNotice>
  );
}
