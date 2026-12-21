"use client";

import type { RefObject } from "react";
import { motionStore } from "@/components/motion/motion-store";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";

export type Select = (selector: string) => Element[];
export type BuildTimeline = (tl: gsap.core.Timeline, q: Select, svg: SVGSVGElement) => void;

/**
 * Joue l'animation d'une illustration une fois, quand elle arrive à l'écran (moins de 5 s),
 * puis de nouveau quand la souris entre dans le bloc parent marqué [data-replay].
 * Avec data-replay="hover" (illustration en haut de page, visible dès le chargement), elle ne joue
 * qu'au survol : la jouer à l'arrivée effacerait l'image déjà affichée par le HTML pour la reconstruire.
 * L'animation n'est préparée qu'à l'approche de l'illustration : mesurer les tracés et préparer
 * les morphings coûte du calcul, inutile pendant le chargement de la page.
 * Animations réduites ou mises en pause : l'illustration reste dans son état final, celui du HTML.
 */
export function usePlayOnView(target: RefObject<SVGSVGElement | null>, build: BuildTimeline) {
  useGSAP(
    () => {
      const svg = target.current;
      if (!svg) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, (_context, contextSafe) => {
        if (!contextSafe) return;
        let tl: gsap.core.Timeline | null = null;
        let seen = false;

        // Les animations créées ici appartiennent au contexte : elles sont annulées au démontage.
        const prepare = contextSafe(() => {
          if (tl) return;
          tl = gsap.timeline({ paused: true, defaults: { duration: 0.6, ease: "expo.out" } });
          build(tl, gsap.utils.selector(svg), svg);
        });

        const play = () => {
          if (motionStore.isPaused()) {
            tl?.progress(1);
            return;
          }
          prepare();
          tl?.restart();
        };

        // À moins d'un demi-écran : on prépare (l'état de départ est posé avant que l'illustration soit visible).
        const approach = new IntersectionObserver(
          (entries) => {
            if (!entries[0]?.isIntersecting) return;
            approach.disconnect();
            if (!motionStore.isPaused()) prepare();
          },
          { rootMargin: "50% 0px" },
        );
        // Visible au tiers : on joue.
        const visible = new IntersectionObserver(
          (entries) => {
            if (!entries[0]?.isIntersecting) return;
            visible.disconnect();
            seen = true;
            play();
          },
          { threshold: 0.35 },
        );
        const trigger = svg.closest("[data-replay]") ?? svg;
        const replay = () => {
          if (seen && !tl?.isActive()) play();
        };
        trigger.addEventListener("pointerenter", replay);

        if (trigger.getAttribute("data-replay") === "hover") {
          // Rien n'est préparé d'avance : l'état final reste affiché jusqu'au premier survol.
          seen = true;
        } else {
          approach.observe(svg);
          visible.observe(svg);
        }

        return () => {
          approach.disconnect();
          visible.disconnect();
          trigger.removeEventListener("pointerenter", replay);
        };
      });
    },
    { scope: target, dependencies: [build], revertOnUpdate: true },
  );
}

/** Lit une couleur de la charte (variable CSS) pour l'animer avec GSAP. */
export function cssColor(element: Element, name: string): string {
  return getComputedStyle(element).getPropertyValue(name).trim();
}
