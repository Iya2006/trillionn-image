"use client";

import { useRef } from "react";
import { useLoops, type Pausable } from "@/components/motion/use-loops";
import { universeVars, type Universe } from "@/content/universes";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";

export type RotatingWordItem = { text: string; universe: Universe };

/** Secondes pendant lesquelles chaque mot reste affiché. */
const HOLD = 2.2;
/** Largeur de référence (px) du segment central du fond, étiré par transformation. */
const MID_BASE = 100;

/**
 * Pastille colorée dont le mot change : la couleur suit le métier affiché.
 * Le fond est fait de trois pièces (deux bouts ronds et un segment central étiré) pour
 * que le changement de largeur n'anime que des transformations, sans recalcul de mise en page.
 * Avant le chargement du JavaScript, le premier mot s'affiche seul avec son propre fond.
 */
export function RotatingWord({ words }: { words: readonly RotatingWordItem[] }) {
  const root = useRef<HTMLSpanElement>(null);
  const { register } = useLoops(root);

  useGSAP(
    (_context, contextSafe) => {
      const pill = root.current;
      if (!pill || !contextSafe || words.length < 2) return;

      const wordEls = gsap.utils.toArray<HTMLElement>(".pill-word", pill);
      const lettersOf = wordEls.map((word) => gsap.utils.toArray<HTMLElement>(".pill-char", word));
      const mid = pill.querySelector<HTMLElement>(".pill-mid");
      const capEnd = pill.querySelector<HTMLElement>(".pill-cap-end");
      if (!mid || !capEnd) return;

      const reduce = !window.matchMedia(MOTION_OK).matches;
      const colors = wordEls.map((word) => getComputedStyle(word).getPropertyValue("--u").trim());
      const bg = { w: 0 };
      let height = 0;
      let widths: number[] = [];
      let index = 0;
      let busy = false;

      const place = () => {
        const stretch = Math.max(bg.w - height, 0);
        gsap.set(mid, { scaleX: stretch / MID_BASE });
        gsap.set(capEnd, { x: stretch });
      };
      const measure = () => {
        height = wordEls[0]?.offsetHeight ?? 0;
        widths = wordEls.map((word) => word.offsetWidth);
      };
      const snap = () => {
        measure();
        if (busy) return;
        bg.w = widths[index] ?? 0;
        place();
      };

      const transition = (from: number, to: number) => {
        const out = lettersOf[from] ?? [];
        const incoming = lettersOf[to] ?? [];
        const tl = gsap.timeline({ paused: true });
        if (reduce) {
          tl.to(out, { autoAlpha: 0, duration: 0.3 })
            .to(bg, { w: widths[to] ?? 0, duration: 0.01, onUpdate: place })
            .to(pill, { "--pill-color": colors[to], duration: 0.3 }, "<")
            .to(incoming, { autoAlpha: 1, duration: 0.3 });
        } else {
          tl.to(out, { yPercent: -110, autoAlpha: 0, duration: 0.34, ease: "power2.in", stagger: 0.012 })
            .to(bg, { w: widths[to] ?? 0, duration: 0.62, ease: "expo.inOut", onUpdate: place }, 0.16)
            .to(pill, { "--pill-color": colors[to], duration: 0.5, ease: "sine.inOut" }, 0.16)
            .fromTo(
              incoming,
              { yPercent: 110, autoAlpha: 0 },
              { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out", stagger: 0.016 },
              0.44,
            );
        }
        return tl;
      };

      // Enchaînement : attente, transition, attente… Un seul maillon actif à la fois,
      // que useLoops met en pause hors écran ou à la demande du visiteur.
      let current: gsap.core.Animation | null = null;
      let running = false;

      const hold = contextSafe(() => {
        busy = false;
        snap();
        current = gsap.delayedCall(HOLD, advance);
        if (!running) current.pause();
      });
      const advance = contextSafe(() => {
        const next = (index + 1) % wordEls.length;
        busy = true;
        measure();
        current = transition(index, next).eventCallback("onComplete", hold);
        index = next;
        if (running) current.play();
      });

      // État de départ : premier mot visible, fond à sa largeur.
      lettersOf.forEach((letters, k) => gsap.set(letters, { yPercent: 0, autoAlpha: k === 0 ? 1 : 0 }));
      pill.style.setProperty("--pill-color", colors[0] ?? "");
      measure();
      bg.w = widths[0] ?? 0;
      place();
      pill.dataset.ready = "";

      const loop: Pausable = {
        pause: () => {
          running = false;
          current?.pause();
        },
        resume: () => {
          running = true;
          if (current) current.resume();
          else hold();
        },
      };
      const unregister = register(loop);

      // Les largeurs changent avec la taille d'écran et au chargement de la police.
      const resize = new ResizeObserver(contextSafe(snap));
      resize.observe(pill);
      void document.fonts.ready.then(contextSafe(snap));

      return () => {
        unregister();
        resize.disconnect();
      };
    },
    { scope: root, dependencies: [words, register], revertOnUpdate: true },
  );

  return (
    <span ref={root} className="pill">
      <span className="pill-bg" aria-hidden="true">
        <span className="pill-cap" />
        <span className="pill-mid" />
        <span className="pill-cap pill-cap-end" />
      </span>
      {words.map((word) => (
        <span key={word.text} className="pill-word" style={universeVars(word.universe)}>
          {[...word.text].map((letter, k) => (
            <span key={k} className="pill-char">
              {letter === " " ? " " : letter}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
