"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { useMotionPaused } from "./motion-store";

/** Tout ce qui peut être mis en pause puis relancé (animation GSAP, enchaînement maison…). */
export type Pausable = { pause(): unknown; resume(): unknown };

/**
 * Pilote les animations en boucle d'un bloc : elles tournent seulement quand le bloc
 * est visible à l'écran et que le visiteur n'a pas mis les animations en pause.
 */
export function useLoops(target: RefObject<Element | null>) {
  const paused = useMotionPaused();
  const pausedRef = useRef(paused);
  const inViewRef = useRef(false);
  const loops = useRef(new Set<Pausable>());

  const shouldRun = useCallback(() => inViewRef.current && !pausedRef.current, []);

  const sync = useCallback(() => {
    const run = shouldRun();
    loops.current.forEach((loop) => {
      if (run) loop.resume();
      else loop.pause();
    });
  }, [shouldRun]);

  useEffect(() => {
    pausedRef.current = paused;
    sync();
  }, [paused, sync]);

  useEffect(() => {
    const element = target.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry?.isIntersecting ?? false;
      sync();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [target, sync]);

  /** Ajoute une boucle et l'aligne aussitôt sur l'état courant ; renvoie la fonction qui la retire. */
  const register = useCallback(
    (loop: Pausable) => {
      loops.current.add(loop);
      if (shouldRun()) loop.resume();
      else loop.pause();
      return () => {
        loops.current.delete(loop);
      };
    },
    [shouldRun],
  );

  return { register, shouldRun };
}
