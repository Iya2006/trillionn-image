"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motionStore } from "@/components/motion/motion-store";

/** Durée de l'entrée : 9 lettres décalées de 60 ms, 1 s chacune, puis l'étincelle. */
const INTRO_MS = 1800;

/**
 * Le grand mot du pied de page : les lettres montent une à une quand il arrive à l'écran,
 * puis l'étincelle s'allume au cœur du X. Le mouvement est décrit en CSS (footer.css) ;
 * ce composant ne fait que poser data-phase, comme la pile de cartes au-dessus.
 * Animations réduites ou en pause : le mot est affiché d'emblée.
 */
export function WordmarkReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const word = ref.current;
    if (!word) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || motionStore.isPaused()) {
      word.dataset.phase = "in";
      return;
    }

    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        word.dataset.phase = "intro";
        timer = window.setTimeout(() => {
          word.dataset.phase = "in";
        }, INTRO_MS);
      },
      { threshold: 0.5 },
    );
    observer.observe(word);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} className="ftr-word" aria-hidden="true">
      {children}
    </div>
  );
}
