"use client";

import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { PlayIcon } from "@/components/ui/icons";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/use-media-query";
import { FILM_LENGTH, FIRST_PLAY_FROM, POSTER_TIME, buildFilmTimeline } from "./film-timeline";

/** « auto » : le film suit les préférences du visiteur ; les deux autres viennent de son clic. */
type Choice = "auto" | "playing" | "paused";

/**
 * Le film : un cadre, la scène animée, et rien d'autre à l'écran.
 * Il joue tout seul dès qu'il est visible, sauf si le visiteur préfère réduire les animations.
 * L'image entière est un bouton : un clic, ou Entrée au clavier, l'arrête puis le relance
 * (critère WCAG 2.2.2). Le signe « lecture » n'apparaît que lorsque le film est arrêté.
 * La scène est décorative pour les lecteurs d'écran : la légende, masquée à l'écran, la décrit.
 */
export function Film({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const inViewRef = useRef(false);
  const startedRef = useRef(false);
  const wantsRef = useRef(false);

  const motionOk = useMediaQuery(MOTION_OK, true);
  const [choice, setChoice] = useState<Choice>("auto");
  const playing = choice === "playing" || (choice === "auto" && motionOk);

  /** Lance ou arrête le film selon le souhait du visiteur et la visibilité du cadre. */
  const sync = useCallback(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    if (wantsRef.current && inViewRef.current) {
      startedRef.current = true;
      timeline.play();
      return;
    }
    timeline.pause();
    // Jamais lancé et pas souhaité : on montre l'affiche (l'ouverture complète).
    if (!startedRef.current && !wantsRef.current) timeline.seek(POSTER_TIME);
  }, []);

  // Déclaré avant useGSAP : le souhait est connu quand le film se construit.
  useLayoutEffect(() => {
    wantsRef.current = playing;
    sync();
  }, [playing, sync]);

  useGSAP(
    () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const timeline = buildFilmTimeline(canvas);
      timelineRef.current = timeline;

      // Visible dès le chargement : on garde l'affiche et le film enchaîne à partir d'elle.
      // Encore hors de l'écran : il attend au début de l'ouverture, qui se jouera à l'arrivée du visiteur.
      const box = canvas.getBoundingClientRect();
      const visible = box.top < window.innerHeight && box.bottom > 0;
      timeline.pause(wantsRef.current && !visible ? FIRST_PLAY_FROM : POSTER_TIME);

      const observer = new IntersectionObserver(
        (entries) => {
          // Un téléphone chargé peut livrer « sorti » et « revenu » d'un coup : seul le dernier avis compte.
          inViewRef.current = entries.at(-1)?.isIntersecting ?? false;
          sync();
        },
        { threshold: 0.25 },
      );
      observer.observe(canvas);
      return () => {
        observer.disconnect();
        timelineRef.current = null;
      };
    },
    { scope: frameRef },
  );

  return (
    <figure className="film">
      <figcaption className="sr-only">
        Le film TrillionX, {Math.round(FILM_LENGTH)} secondes, sans son. Ce que montre le film : un site web reçoit une
        demande de devis ; le tableau de bord d’une application web se remplit ; une application mobile annonce une
        commande prête ; un logiciel de gestion de pharmacie commande un produit presque épuisé ; dans un logiciel
        d’animation, une forme devient le X de TrillionX. Il se termine sur « Prêt à décoller ? Écrivez-nous. »
      </figcaption>

      <div ref={frameRef} className="film-frame">
        <div className="film-stage" aria-hidden="true">
          <div ref={canvasRef} className="film-canvas">
            {children}
          </div>
        </div>
        <button
          type="button"
          className="film-toggle"
          data-playing={playing || undefined}
          onClick={() => setChoice(playing ? "paused" : "playing")}
          aria-label={playing ? "Mettre le film en pause" : "Lire le film"}
        >
          <span className="film-toggle-icon" aria-hidden="true">
            <PlayIcon />
          </span>
        </button>
      </div>
    </figure>
  );
}
