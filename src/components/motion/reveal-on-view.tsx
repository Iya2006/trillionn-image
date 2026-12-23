"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealOnViewProps = {
  className: string;
  /** Durée de l'entrée décrite en CSS, en millisecondes. */
  introMs: number;
  /** Part du bloc à l'écran pour que l'entrée joue (0,5 : la moitié). */
  threshold: number;
  /** Un pur dessin : caché aux lecteurs d'écran. */
  decorative?: boolean;
  children: ReactNode;
};

/**
 * Un bloc qui joue son entrée une fois, quand il arrive à l'écran (les cartes et le grand mot du pied de page).
 * Le mouvement est décrit en CSS ; ce composant ne fait que poser data-phase : « wait » tant que le bloc n'est
 * pas vu, « intro » pendant l'entrée, puis « in ». Avant le script, data-phase est absent : le CSS cache alors
 * le bloc avec @media (scripting), que Safari 16 ne connaît pas, d'où « wait ».
 * Animations réduites : l'état final est affiché d'emblée.
 */
export function RevealOnView({ className, introMs, threshold, decorative, children }: RevealOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = ref.current;
    if (!block) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
    <div ref={ref} className={className} aria-hidden={decorative || undefined}>
      {children}
    </div>
  );
}
