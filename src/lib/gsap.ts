/**
 * Point d'entrée unique de GSAP : les extensions sont enregistrées une seule fois,
 * et les composants importent gsap et useGSAP d'ici.
 * Réservé aux composants client.
 */
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);
}

/** Requêtes média partagées par toutes les animations. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(pointer: fine)";

export { gsap, useGSAP };
