"use client";

import { Fragment, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { motionStore, useMotionPaused } from "@/components/motion/motion-store";
import type { StyleWithVars } from "@/lib/css";

/**
 * La table du studio, en pied de page : des cartes glissées derrière le bandeau du bas.
 * D'après le modèle references/footers/tuck-pile-footer.tsx.
 *
 * - Survol, focus clavier ou clic : la carte sort de la pile, se redresse et penche vers la souris.
 *   Le soulèvement est décrit en CSS (footer.css) ; ce composant gère l'entrée des cartes,
 *   l'épinglage au clic et l'inclinaison.
 * - Un clic épingle la carte en l'air, jusqu'au clic suivant. Sur écran tactile, c'est le seul geste.
 * - Soulever la note découvre une enveloppe : un lien pour nous écrire.
 */

export type PileCardId = "app" | "auto" | "mobile" | "note" | "web" | "gestion" | "motion";

export type PileCardContent = {
  id: PileCardId;
  /** Nom accessible de la carte. */
  label: string;
  /** Illustration, rendue côté serveur. */
  face: ReactNode;
};

type Placement = {
  /** Centre de la carte, en fraction de la largeur de la table : grand écran, puis petit écran. */
  cx: number;
  ncx: number;
  /** Hauteur qui dépasse du bandeau, au repos puis soulevée, en largeurs de carte. */
  rest: number;
  nrest: number;
  lift: number;
  nlift: number;
  /** Inclinaison au repos, puis soulevée, en degrés. */
  rr: number;
  lr: number;
  /** Glissement de côté une fois soulevée, en largeurs de carte. */
  dx: number;
  /** Ordre d'empilement au repos. */
  z: number;
};

/**
 * Disposition partie du modèle (six cartes), resserrée pour faire une place à l'automatisation,
 * glissée entre les applications web et mobiles. La note reste au centre et passe au-dessus du croquis,
 * pour que son texte reste lisible.
 */
const PLACEMENTS: Record<PileCardId, Placement> = {
  app: { cx: 0.105, ncx: 0.15, rest: 0.75, nrest: 0.62, lift: 1.56, nlift: 1.45, rr: 3, lr: -3, dx: 0, z: 1 },
  auto: { cx: 0.215, ncx: 0.27, rest: 0.62, nrest: 0.74, lift: 1.6, nlift: 1.42, rr: -6, lr: -2, dx: 0, z: 2 },
  mobile: { cx: 0.33, ncx: 0.38, rest: 0.42, nrest: 0.38, lift: 1.5, nlift: 1.4, rr: -14, lr: -5, dx: 0, z: 3 },
  note: { cx: 0.455, ncx: 0.5, rest: 0.82, nrest: 0.98, lift: 1.52, nlift: 1.55, rr: 3, lr: 4, dx: 0, z: 6 },
  web: { cx: 0.575, ncx: 0.62, rest: 0.54, nrest: 0.46, lift: 1.72, nlift: 1.5, rr: -3, lr: 5, dx: 0.02, z: 5 },
  gestion: { cx: 0.71, ncx: 0.73, rest: 1.02, nrest: 0.86, lift: 2, nlift: 1.62, rr: -4, lr: 5, dx: 0.17, z: 4 },
  motion: { cx: 0.875, ncx: 0.845, rest: 0.72, nrest: 0.6, lift: 1.55, nlift: 1.45, rr: 9, lr: 13, dx: -0.05, z: 7 },
};

/** Durée de l'entrée : 7 cartes décalées de 95 ms, 0,78 s chacune, plus une marge. */
const INTRO_MS = 1500;

function placementVars(place: Placement, index: number): StyleWithVars {
  return {
    "--wcx": place.cx,
    "--ncx": place.ncx,
    "--wrest": place.rest,
    "--nrest": place.nrest,
    "--wlift": place.lift,
    "--nlift": place.nlift,
    "--rr": place.rr,
    "--lr": place.lr,
    "--dx": place.dx,
    "--z": place.z,
    "--i": index,
  };
}

type Sticker = { href: string; label: string; art: ReactNode };

export function FooterPile({ cards, sticker }: { cards: PileCardContent[]; sticker: Sticker }) {
  const pileRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useRef<MediaQueryList | null>(null);
  const lean = useRef({ card: null as HTMLElement | null, x: 0, frame: 0 });
  const [pinned, setPinned] = useState<PileCardId | null>(null);
  const paused = useMotionPaused();

  // Entrée : les cartes sortent de la poche une à une quand la table arrive à l'écran.
  // L'état est porté par data-phase, hors de React, pour ne pas redessiner la pile.
  useEffect(() => {
    const pile = pileRef.current;
    if (!pile) return;
    // À la première image, Chrome dessine tout le pied de page avant de le mettre de côté
    // (content-visibility). Sans data-hand, le CSS s'en tient à une police du système : la police
    // manuscrite n'est donc pas téléchargée au chargement, mais à l'approche du pied de page.
    pile.dataset.hand = "";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.current = reduce;
    const state = lean.current;

    if (reduce.matches || motionStore.isPaused()) {
      pile.dataset.phase = "in";
      return () => cancelAnimationFrame(state.frame);
    }

    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        pile.dataset.phase = "intro";
        timer = window.setTimeout(() => {
          pile.dataset.phase = "in";
        }, INTRO_MS);
      },
      { threshold: 0.35 },
    );
    observer.observe(pile);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(state.frame);
    };
  }, []);

  /** Remet droite une carte qui n'est plus sous la souris. */
  const straighten = (card: HTMLElement | null) => {
    card?.style.removeProperty("--tilt");
    card?.style.removeProperty("--shift");
  };

  /** La carte soulevée penche vers la souris ; sa transition CSS adoucit le mouvement. */
  const applyLean = () => {
    const state = lean.current;
    state.frame = 0;
    const card = state.card;
    if (!card) return;
    const box = card.getBoundingClientRect();
    const width = card.offsetWidth;
    const offset = Math.max(-1, Math.min(1, (state.x - (box.left + box.width / 2)) / width));
    card.style.setProperty("--tilt", `${(offset * 2.4).toFixed(2)}deg`);
    card.style.setProperty("--shift", `${(offset * width * 0.035).toFixed(1)}px`);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reducedMotion.current?.matches) return;
    const state = lean.current;
    const card = (event.target as Element).closest<HTMLElement>(".pile-card");
    if (card !== state.card) {
      straighten(state.card);
      state.card = card;
    }
    state.x = event.clientX;
    if (card && !state.frame) state.frame = requestAnimationFrame(applyLean);
  };

  const onPointerLeave = () => {
    const state = lean.current;
    straighten(state.card);
    state.card = null;
  };

  return (
    <div ref={pileRef} className="pile" data-still={paused ? "" : undefined}>
      <div
        className="pile-stage"
        role="group"
        aria-label="La table du studio"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {cards.map((card, index) => {
          const place = PLACEMENTS[card.id];
          return (
            <Fragment key={card.id}>
              <button
                type="button"
                className={`pile-card pile-card--${card.id}`}
                style={placementVars(place, index)}
                aria-pressed={pinned === card.id}
                aria-label={card.label}
                onClick={() => setPinned((current) => (current === card.id ? null : card.id))}
              >
                <span className="pile-face">{card.face}</span>
              </button>
              {/* Juste après la note dans le code : au clavier, Tab passe de la note à l'enveloppe. */}
              {card.id === "note" && (
                <a
                  className="pile-sticker"
                  href={sticker.href}
                  aria-label={sticker.label}
                  style={{ "--wcx": place.cx, "--ncx": place.ncx } as StyleWithVars}
                >
                  {sticker.art}
                </a>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
