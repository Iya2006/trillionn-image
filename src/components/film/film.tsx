"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useMotionPaused } from "@/components/motion/motion-store";
import { CheckIcon, PauseIcon, PlayIcon } from "@/components/ui/icons";
import { UniverseIcon } from "@/components/ui/universe-icon";
import type { StyleWithVars } from "@/lib/css";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/use-media-query";
import { FILM_CHAPTERS, type FilmChapterId } from "./chapters";
import { CHAPTER_SETTLE, FILM_LENGTH, FIRST_PLAY_FROM, POSTER_TIME, buildFilmTimeline } from "./film-timeline";

/** « auto » : le film suit les préférences du visiteur ; les deux autres viennent de son bouton. */
type Choice = "auto" | "playing" | "paused";

const CHAPTER_IDS = FILM_CHAPTERS.map((chapter) => chapter.id);

/**
 * Le lecteur du film : un cadre de studio, la scène animée et, posée dessus, une barre
 * de commandes en verre (lecture, chapitre en cours, un repère par chapitre).
 * Deux notifications débordent du cadre, comme sorties de nos logiciels.
 * Le film joue quand il est visible, sauf si le visiteur préfère réduire les animations
 * ou les a mises en pause ; son bouton lecture l'emporte alors, puisque c'est sa demande.
 * La scène est décorative pour les lecteurs d'écran : la légende, masquée à l'écran, la décrit.
 */
export function Film({ id, children }: { id?: string; children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const segmentRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const reportRef = useRef<() => void>(() => {});
  const inViewRef = useRef(false);
  const startedRef = useRef(false);
  const wantsRef = useRef(false);

  const motionOk = useMediaQuery(MOTION_OK, true);
  const globallyPaused = useMotionPaused();
  const [choice, setChoice] = useState<Choice>("auto");
  const [chapter, setChapter] = useState<FilmChapterId | null>(null);

  const wantsMotion = choice === "playing" || (choice === "auto" && motionOk && !globallyPaused);

  /** Lance ou arrête le film selon le souhait du visiteur et la visibilité du lecteur. */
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
    if (!startedRef.current && !wantsRef.current) {
      timeline.seek(POSTER_TIME);
      reportRef.current();
    }
  }, []);

  // Déclaré avant useGSAP : le souhait est connu quand le film se construit.
  useLayoutEffect(() => {
    wantsRef.current = wantsMotion;
    sync();
  }, [wantsMotion, sync]);

  useGSAP(
    () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const timeline = buildFilmTimeline(canvas);
      timelineRef.current = timeline;

      // Chaque chapitre court de son repère au suivant ; le dernier s'arrête à la fin.
      const bounds = CHAPTER_IDS.map((chapterId, index) => {
        const next = CHAPTER_IDS[index + 1] ?? "outro";
        return [timeline.labels[chapterId] ?? 0, timeline.labels[next] ?? timeline.duration()] as const;
      });
      let last: FilmChapterId | null = null;
      const report = () => {
        const time = timeline.time();
        bounds.forEach(([start, end], index) => {
          const progress = gsap.utils.clamp(0, 1, (time - start) / (end - start));
          segmentRefs.current[index]?.style.setProperty("--seg", progress.toFixed(4));
        });
        const index = bounds.findIndex(([start, end]) => time >= start && time < end);
        const current = CHAPTER_IDS[index] ?? null;
        if (current !== last) {
          last = current;
          setChapter(current);
        }
      };
      reportRef.current = report;
      timeline.eventCallback("onUpdate", report);

      // Visible dès le chargement : on garde l'affiche et le film enchaîne à partir d'elle.
      // Encore hors de l'écran : il attend au début de l'ouverture, qui se jouera à l'arrivée du visiteur.
      const box = canvas.getBoundingClientRect();
      const visible = box.top < window.innerHeight && box.bottom > 0;
      timeline.pause(wantsRef.current && !visible ? FIRST_PLAY_FROM : POSTER_TIME);
      report();

      const observer = new IntersectionObserver(
        ([entry]) => {
          inViewRef.current = entry?.isIntersecting ?? false;
          sync();
        },
        { threshold: 0.25 },
      );
      observer.observe(canvas);
      return () => {
        observer.disconnect();
        timelineRef.current = null;
        reportRef.current = () => {};
      };
    },
    { scope: frameRef },
  );

  // Les liens « Voir le film » (href="#film") lancent le film depuis le début.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest('a[href="#film"]')) return;
      const timeline = timelineRef.current;
      if (timeline) {
        startedRef.current = true;
        timeline.pause(0);
        reportRef.current();
      }
      setChoice("playing");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const goTo = (chapterId: FilmChapterId) => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    startedRef.current = true;
    if (wantsRef.current) timeline.play(chapterId);
    else timeline.pause(`${chapterId}+=${CHAPTER_SETTLE[chapterId]}`);
    reportRef.current();
  };

  const current = FILM_CHAPTERS.find((item) => item.id === chapter);

  return (
    <figure className="film" id={id}>
      <figcaption className="sr-only">
        Le film TrillionX, {Math.round(FILM_LENGTH)} secondes, sans son. Ce que montre le film : un site web reçoit une
        demande de devis ; le tableau de bord d’une application web se remplit ; une application mobile annonce une
        commande prête ; un logiciel de gestion de pharmacie commande un produit presque épuisé ; dans un logiciel
        d’animation, une forme devient le X de TrillionX. Il se termine sur « Prêt à décoller ? Écrivez-nous. »
      </figcaption>

      <div ref={frameRef} className="film-frame">
        <span className="film-mark film-mark--tl" aria-hidden="true" />
        <span className="film-mark film-mark--tr" aria-hidden="true" />
        <span className="film-mark film-mark--bl" aria-hidden="true" />
        <span className="film-mark film-mark--br" aria-hidden="true" />

        <div className="film-stage" aria-hidden="true">
          <div ref={canvasRef} className="film-canvas">
            {children}
          </div>
        </div>

        {/* Posée sur l'image, hors de la scène masquée aux lecteurs d'écran. */}
        <div className="film-bar">
          <button
            type="button"
            className="film-play"
            onClick={() => setChoice(wantsMotion ? "paused" : "playing")}
            aria-label={wantsMotion ? "Mettre le film en pause" : "Lire le film"}
          >
            {wantsMotion ? <PauseIcon /> : <PlayIcon />}
          </button>
          <span
            className="film-now"
            aria-hidden="true"
            style={current ? ({ "--c": `var(--${current.id})` } as StyleWithVars) : undefined}
          >
            {current?.label}
          </span>
          <ol className="film-dots" aria-label="Chapitres du film">
            {FILM_CHAPTERS.map((item, index) => (
              <li key={item.id} style={{ "--c": `var(--${item.id})` } as StyleWithVars}>
                <button
                  type="button"
                  className="film-dot"
                  aria-label={item.label}
                  aria-current={chapter === item.id ? "true" : undefined}
                  onClick={() => goTo(item.id)}
                >
                  <span
                    className="film-seg"
                    ref={(element) => {
                      segmentRefs.current[index] = element;
                    }}
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Deux notifications qui débordent du cadre : ce que nos logiciels font pour vous. */}
      <span className="film-note film-note--a" aria-hidden="true" style={{ "--u": "var(--web)", "--u-fg": "var(--web-fg)" } as StyleWithVars}>
        <span className="film-note-ico">
          <UniverseIcon universe="web" />
        </span>
        <span className="film-note-text">
          <span className="film-note-title">Nouvelle demande de devis</span>
          <span className="film-note-sub">Depuis votre site, à l’instant</span>
        </span>
      </span>
      <span className="film-note film-note--b" aria-hidden="true" style={{ "--u": "var(--auto)", "--u-fg": "var(--auto-fg)" } as StyleWithVars}>
        <span className="film-note-ico">
          <UniverseIcon universe="auto" />
        </span>
        <span className="film-note-text">
          <span className="film-note-title">Relance envoyée</span>
          <span className="film-note-sub">Automatiquement, sans un clic</span>
        </span>
        <span className="film-note-check">
          <CheckIcon />
        </span>
      </span>
    </figure>
  );
}
