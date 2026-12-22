"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motionStore } from "./motion-store";

type RevealOnViewProps = {
  className: string;
  /** Durée de l'entrée décrite en CSS, en millisecondes. */
  introMs: number;
  /** Part du bloc à l'écran pour que l'entrée joue (0,5 : la moitié). */
  threshold: number;
  children: ReactNode;
};

/**
 * Un dessin décoratif qui joue son entrée une fois, quand il arrive à l'écran (le grand mot du pied de page,
 * le « Merci » des partenaires). Le mouvement est décrit en CSS ; ce composant ne fait que poser data-phase :
 * « wait » tant que le bloc n'est pas vu, « intro » pendant l'entrée, puis « in ». Avant le script, data-phase
 * est absent : le CSS cache alors le dessin avec @media (scripting), que Safari 16 ne connaît pas, d'où « wait ».
 * Animations réduites ou en pause : l'état final est affiché d'emblée.
 */
export function RevealOnView({ className, introMs, threshold, children }: RevealOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = ref.current;
    if (!block) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || motionStore.isPaused()) {
      block.dataset.phase = "in";
      return;
    }

    block.dataset.phase = "wait";
    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        block.dataset.phase = "intro";
        timer = window.setTimeout(() => {
          block.dataset.phase = "in";
        }, introMs);
      },
      { threshold },
    );
    observer.observe(block);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [introMs, threshold]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
