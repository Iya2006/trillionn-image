import Link from "next/link";
import type { ReactNode } from "react";
import { RevealOnView } from "@/components/motion/reveal-on-view";
import { contactHref } from "@/config/site";
import { services } from "@/content/services";
import type { Universe } from "@/content/universes";
import type { StyleWithVars } from "@/lib/css";
import { AppFace, AutoFace, ContactFace, GestionFace, MobileFace, MotionFace, WebFace } from "./pile-faces";

/**
 * Le jeu de cartes du studio, en pied de page : une carte par métier, glissées derrière le bandeau
 * du bas, et une dernière pour nous écrire. Chacune mène à sa page.
 * D'après le modèle references/footers/tuck-pile-footer.tsx.
 *
 * Au survol ou au clavier, une carte sort de la pile et se redresse : le mouvement est décrit en CSS
 * (footer.css). Seule l'entrée des cartes, une par une, passe par le navigateur (reveal-on-view.tsx).
 */

type CardId = Universe | "contact";

type Placement = {
  /** Centre de la carte, en fraction de la largeur de la table : grand écran, puis petit écran. */
  cx: number;
  ncx: number;
  /** Hauteur qui dépasse du bandeau, au repos, en largeurs de carte : grand écran, puis petit écran. */
  rest: number;
  nrest: number;
  /** Inclinaison au repos, en degrés. Soulevée, la carte est droite. */
  tilt: number;
  /** Ordre d'empilement sur petit écran, où les cartes se rangent sur deux rangs. */
  nz: number;
};

/**
 * Grand écran : les sept cartes de gauche à droite, chacune par-dessus la précédente, dont le nom
 * reste lisible. Petit écran : quatre cartes au fond, trois devant.
 */
const PLACEMENTS: Record<CardId, Placement> = {
  web: { cx: 0.087, ncx: 0.155, rest: 0.74, nrest: 1.42, tilt: -3, nz: 1 },
  app: { cx: 0.2247, ncx: 0.385, rest: 0.9, nrest: 1.52, tilt: 2, nz: 2 },
  mobile: { cx: 0.3623, ncx: 0.615, rest: 0.7, nrest: 1.44, tilt: -1.5, nz: 3 },
  gestion: { cx: 0.5, ncx: 0.19, rest: 0.94, nrest: 0.76, tilt: 2.5, nz: 5 },
  auto: { cx: 0.6377, ncx: 0.5, rest: 0.76, nrest: 0.68, tilt: -2.5, nz: 6 },
  motion: { cx: 0.7753, ncx: 0.845, rest: 0.88, nrest: 1.5, tilt: 1.5, nz: 4 },
  contact: { cx: 0.913, ncx: 0.81, rest: 0.8, nrest: 0.8, tilt: -2, nz: 7 },
};

const FACES: Record<CardId, ReactNode> = {
  web: <WebFace />,
  app: <AppFace />,
  mobile: <MobileFace />,
  gestion: <GestionFace />,
  auto: <AutoFace />,
  motion: <MotionFace />,
  contact: <ContactFace />,
};

const CARDS: { id: CardId; name: string; href: string }[] = [
  ...services.map((service) => ({ id: service.universe, name: service.title, href: `/services/${service.slug}` })),
  { id: "contact", name: "Parlons de votre projet", href: contactHref },
];

/** Durée de l'entrée : 7 cartes décalées de 80 ms, 0,9 s chacune, plus une marge. */
const INTRO_MS = 1600;

function placementVars({ cx, ncx, rest, nrest, tilt, nz }: Placement, index: number): StyleWithVars {
  return {
    "--wcx": cx,
    "--ncx": ncx,
    "--wrest": rest,
    "--nrest": nrest,
    "--tilt": `${tilt}deg`,
    "--wz": index + 1,
    "--nz": nz,
    "--i": index,
  };
}

export function FooterPile() {
  return (
    <RevealOnView className="pile" introMs={INTRO_MS} threshold={0.35}>
      <ul className="pile-stage" role="list" aria-label="Nos services">
        {CARDS.map((card, index) => (
          <li key={card.id}>
            <Link
              className={`pile-card pile-card--${card.id}`}
              style={placementVars(PLACEMENTS[card.id], index)}
              href={card.href}
            >
              <span className="pile-face">
                <span className="pile-name">{card.name}</span>
                {FACES[card.id]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </RevealOnView>
  );
}
