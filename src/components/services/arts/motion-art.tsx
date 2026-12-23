"use client";

import { useRef } from "react";
import { cssColor, usePlayOnView, type BuildTimeline } from "../use-play-on-view";

const CIRCLE = "M200 76C223.2 76 242 94.8 242 118C242 141.2 223.2 160 200 160C176.8 160 158 141.2 158 118C158 94.8 176.8 76 200 76Z";
const SQUARE = "M168 78H232Q240 78 240 86V150Q240 158 232 158H168Q160 158 160 150V86Q160 78 168 78Z";
/** Le X de TrillionX, à la même échelle que le cercle. */
const CROSS = "M152 82H179L200 105.6L221 82H248L213.6 118L248 154H221L200 130.4L179 154H152L186.4 118Z";

/** Images clés sur la barre de temps, dans l'ordre où la tête de lecture les atteint. */
const KEYS = [110, 215, 320];

/** Motion design : la tête de lecture avance ; à chaque image clé la forme change, jusqu'au X. */
const build: BuildTimeline = (tl, q, svg) => {
  const shape = q(".v-shape");
  // Le HTML montre l'état final, le X : l'animation repart du cercle rose.
  tl.set(shape, { morphSVG: CIRCLE, fill: cssColor(svg, "--motion") }, 0)
    .from(q(".v-screen"), { y: 24, autoAlpha: 0, duration: 0.7 }, 0)
    .from(q(".v-bar"), { y: 24, autoAlpha: 0 }, "-=0.45")
    .from(q(".v-key"), { scale: 0, transformOrigin: "50% 50%", stagger: 0.07, ease: "back.out(1.8)" }, "-=0.3")
    .from(shape, { scale: 0, transformOrigin: "50% 50%", ease: "back.out(1.6)" }, "-=0.2")
    .addLabel("play")
    .fromTo(q(".v-head"), { x: 0 }, { x: 252, duration: 2.4, ease: "none" }, "play")
    .fromTo(
      q(".v-key"),
      { scale: 1 },
      { scale: 1.6, transformOrigin: "50% 50%", duration: 0.15, yoyo: true, repeat: 1, stagger: 1, ease: "power1.out" },
      "play+=0.06",
    )
    .to(shape, { morphSVG: SQUARE, duration: 0.7, ease: "expo.inOut" }, "play+=0.75")
    .to(shape, { morphSVG: CROSS, fill: "#ffffff", duration: 0.8, ease: "expo.inOut" }, "play+=1.7");
};

export function MotionArt() {
  const ref = useRef<SVGSVGElement>(null);
  usePlayOnView(ref, build);

  return (
    <svg ref={ref} viewBox="0 0 400 320" className="svc-art" aria-hidden="true" focusable="false">
      <g className="v-screen">
        <rect x="24" y="16" width="352" height="196" rx="18" fill="var(--nuit)" />
        <rect x="44" y="176" width="312" height="2" rx="1" fill="#ffffff" fillOpacity="0.14" />
      </g>
      <path className="v-shape" d={CROSS} fill="#ffffff" />
      <g className="v-bar">
        <rect x="24" y="226" width="352" height="78" rx="16" fill="#ffffff" />
        <circle cx="58" cy="265" r="16" fill="var(--nuit)" />
        <path d="M53 257v16l13-8Z" fill="#ffffff" />
        <rect x="90" y="262" width="262" height="6" rx="3" fill="var(--ligne)" />
        {KEYS.map((x) => (
          <rect
            className="v-key"
            key={x}
            x={x - 6}
            y="259"
            width="12"
            height="12"
            rx="2.5"
            fill="var(--motion)"
            transform={`rotate(45 ${x} 265)`}
          />
        ))}
        <g className="v-head">
          <rect x="96" y="244" width="3" height="42" rx="1.5" fill="var(--motion-ink)" />
          <path d="M91.5 240h12l-6 7Z" fill="var(--motion-ink)" />
        </g>
      </g>
    </svg>
  );
}
