import { DownloadIcon } from "@/components/ui/icons";
import type { ProjectDetails } from "@/content/details";
import { ofName } from "@/lib/text";

type Brochure = NonNullable<ProjectDetails["brochure"]>;

/**
 * Le lien qui télécharge la brochure complète d'un produit (public/fiches/), avec son poids :
 * on sait avant de toucher ce que l'on va charger. Un simple lien vers le PDF, que le navigateur
 * enregistre au lieu de l'ouvrir (download).
 */
export function BrochureLink({ brochure, name, className }: { brochure: Brochure; name: string; className: string }) {
  return (
    <a className={className} href={brochure.href} download type="application/pdf">
      <DownloadIcon />
      <span>
        Télécharger la fiche<span className="sr-only"> {ofName(name)}</span>
      </span>
      <span className="btn-meta">PDF, {brochure.size}</span>
    </a>
  );
}
