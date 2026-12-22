"use client";

import { ArrowUpRightIcon } from "@/components/ui/icons";
import { whatsappHref } from "@/config/site";
import { EclipseNotice } from "./eclipse-notice";

/**
 * L'écran affiché quand une page tombe en panne dans le navigateur, à la place du message anglais de Next.js.
 * Le bouton recharge vraiment la page : c'est aussi le remède quand le site vient d'être mis à jour.
 */
export function Incident() {
  const whatsapp = whatsappHref("Bonjour TrillionX, une page de votre site ne s’affiche pas chez moi.");

  return (
    <EclipseNotice
      title={["Courte éclipse.", "La lumière revient."]}
      text={
        <>
          Un incident a interrompu l’affichage de cette page. Rechargez-la
          {whatsapp ? (
            <>
              {" "}
              et, si elle reste dans le noir, <a href={whatsapp}>écrivez-nous sur WhatsApp</a>.
            </>
          ) : (
            "."
          )}
        </>
      }
    >
      <button type="button" className="btn btn-light" onClick={() => window.location.reload()}>
        Recharger la page
        <span className="btn-arrow" aria-hidden="true">
          <ArrowUpRightIcon />
        </span>
      </button>
      {/* Un lien simple, qui recharge tout : après une panne, la navigation interne peut être coupée elle aussi. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="btn btn-veil" href="/">
        Retour à l’accueil
      </a>
    </EclipseNotice>
  );
}
