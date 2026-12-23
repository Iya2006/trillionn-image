"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";

type ReviewStripProps = {
  /** Le nom de la rangée, pour les lecteurs d'écran. */
  label: string;
  /** Ce qui s'affiche à gauche des flèches : la note moyenne. */
  head?: ReactNode;
  children: ReactNode;
};

/**
 * Une rangée de cartes qu'on fait défiler : au doigt, au pavé tactile, au clavier, ou avec les deux flèches.
 * Le défilement est celui du navigateur ; ce composant n'ajoute que les flèches, éteintes au bout de la rangée.
 */
export function ReviewStrip({ label, head, children }: ReviewStripProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const start = track.scrollLeft <= 4;
        const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
        setEnds((previous) => (previous.start === start && previous.end === end ? previous : { start, end }));
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, []);

  /** D'une flèche : autant de cartes entières qu'il en tient à l'écran. */
  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;
    const step = card.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
    const count = Math.max(1, Math.floor((track.clientWidth + 1) / step));
    track.scrollBy({ left: direction * count * step });
  };

  return (
    <div className="rv-strip" role="region" aria-label={label}>
      <div className="rv-strip-head">
        {head}
        <div className="rv-arrows" hidden={ends.start && ends.end}>
          {/* aria-disabled, pas disabled : au bout de la rangée, la flèche garde le focus du clavier. */}
          <button type="button" className="rv-arrow" aria-disabled={ends.start} onClick={() => move(-1)}>
            <ArrowRightIcon />
            <span className="sr-only">Avis précédents</span>
          </button>
          <button type="button" className="rv-arrow" aria-disabled={ends.end} onClick={() => move(1)}>
            <ArrowRightIcon />
            <span className="sr-only">Avis suivants</span>
          </button>
        </div>
      </div>
      {/* Une zone qui défile doit pouvoir recevoir le focus, pour les flèches du clavier. */}
      <ul ref={trackRef} className="rv-track" role="list" tabIndex={0} aria-label={label}>
        {children}
      </ul>
    </div>
  );
}
