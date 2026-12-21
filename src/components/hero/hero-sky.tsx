"use client";

import { useEffect, useRef } from "react";
import { motionStore } from "@/components/motion/motion-store";
import { UniverseIcon } from "@/components/ui/universe-icon";
import type { Universe } from "@/content/universes";
import type { StyleWithVars } from "@/lib/css";
import { FINE_POINTER, MOTION_OK } from "@/lib/gsap";

/**
 * Les six métiers en satellites autour de la promesse.
 * Au chargement, ils décollent du centre et prennent leur place sur les orbites (une seule fois) ;
 * ensuite ils ne bougent que sous l'action du visiteur : la souris les déplace un peu, selon
 * leur profondeur, et le défilement les fait s'éloigner. Purement décoratif.
 */

type Satellite = {
  universe: Universe;
  label: string;
  /** Position dans le bloc du titre, en pourcentage. */
  x: number;
  y: number;
  side: "left" | "right";
  /** Inclinaison, en degrés. */
  tilt: number;
  /** Profondeur : plus elle est grande, plus la souris et le défilement déplacent le satellite. */
  depth: number;
};

const SATELLITES: Satellite[] = [
  { universe: "web", label: "Sites web", x: 9, y: 8, side: "left", tilt: -6, depth: 1.2 },
  { universe: "app", label: "Applications web", x: 0, y: 40, side: "left", tilt: 4, depth: 0.7 },
  { universe: "mobile", label: "Applications mobiles", x: 3, y: 70, side: "left", tilt: -3, depth: 1 },
  { universe: "gestion", label: "Logiciels de gestion", x: 4, y: 6, side: "right", tilt: 5, depth: 0.9 },
  { universe: "auto", label: "Automatisation", x: 1, y: 38, side: "right", tilt: -4, depth: 1.3 },
  { universe: "motion", label: "Motion design", x: 8, y: 74, side: "right", tilt: 3, depth: 0.8 },
];

const ORBITS = [230, 380, 540, 720];

export function HeroSky() {
  const skyRef = useRef<HTMLDivElement>(null);

  // Parallaxe à la souris : la position du pointeur devient --px et --py (de -1 à 1), lissée.
  useEffect(() => {
    const sky = skyRef.current;
    const zone = sky?.closest("section");
    if (!sky || !zone) return;
    if (!window.matchMedia(MOTION_OK).matches || !window.matchMedia(FINE_POINTER).matches) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;

    const tick = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      sky.style.setProperty("--px", x.toFixed(3));
      sky.style.setProperty("--py", y.toFixed(3));
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || motionStore.isPaused()) return;
      const box = zone.getBoundingClientRect();
      targetX = ((event.clientX - box.left) / box.width) * 2 - 1;
      targetY = ((event.clientY - box.top) / Math.min(box.height, window.innerHeight)) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    return () => {
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={skyRef} className="sh-sky" aria-hidden="true">
      <svg className="sh-orbits" viewBox="0 0 1600 1000" focusable="false">
        <defs>
          <radialGradient id="sh-core">
            <stop offset="0" stopColor="#fff3d3" stopOpacity="0.9" />
            <stop offset="0.35" stopColor="#ffe3a3" stopOpacity="0.45" />
            <stop offset="1" stopColor="#f5b443" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle className="sh-core" cx="800" cy="430" r="260" fill="url(#sh-core)" />
        <g className="sh-rings" fill="none" stroke="var(--filet)" strokeWidth="1.5">
          {ORBITS.map((r, index) => (
            <circle key={r} cx="800" cy="430" r={r} strokeDasharray={index === 2 ? "3 9" : undefined} />
          ))}
        </g>
      </svg>

      <ul className="sh-sats" role="list">
        {SATELLITES.map((sat, index) => (
          <li
            key={sat.universe}
            className={`sh-sat sh-sat--${sat.side}`}
            style={
              {
                "--x": `${sat.x}%`,
                "--y": `${sat.y}%`,
                "--yn": sat.y,
                "--tilt": `${sat.tilt}deg`,
                "--depth": sat.depth,
                "--i": index,
                "--u": `var(--${sat.universe})`,
                "--u-fg": `var(--${sat.universe}-fg)`,
                "--u-soft": `var(--${sat.universe}-soft)`,
                "--u-ink": `var(--${sat.universe}-ink)`,
              } as StyleWithVars
            }
          >
            <span className="sh-sat-drift">
              <span className="sh-sat-card">
                <span className="sh-sat-ico">
                  <UniverseIcon universe={sat.universe} />
                </span>
                <span className="sh-sat-label">{sat.label}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
