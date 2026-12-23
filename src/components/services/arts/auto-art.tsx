"use client";

import { useRef } from "react";
import { usePlayOnView, type BuildTimeline } from "../use-play-on-view";

/** Les trois branches, du déclencheur vers chaque action. */
const LINKS = ["M156 160C196 160 194 68 230 68", "M156 160H230", "M156 160C196 160 194 252 230 252"];

/** Une facture, un carton de stock, un message : les tâches qui partent toutes seules. */
const ACTIONS = [
  {
    y: 36,
    icon: (y: number) => `M253 ${y + 22}h9l5 5v13h-14ZM262 ${y + 22}v5h5M256.5 ${y + 31}h7M256.5 ${y + 35}h5`,
  },
  {
    y: 128,
    icon: (y: number) => `M260 ${y + 21}l8 4.5v9l-8 4.5-8-4.5v-9ZM252 ${y + 25.5}l8 4.5 8-4.5M260 ${y + 30}v9`,
  },
  {
    y: 220,
    icon: (y: number) =>
      `M255 ${y + 21}h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5.5l-4.5 4v-4h0a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3Z`,
  },
];

/**
 * Automatisation : une commande arrive, le signal file dans les trois branches,
 * et chaque tâche se coche d'elle-même. L'état final (tout coché) est celui du HTML.
 */
const build: BuildTimeline = (tl, q) => {
  tl.from(q(".au-trigger"), { x: -18, autoAlpha: 0, duration: 0.6 })
    .from(q(".au-order"), { scale: 0.6, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.45 }, "-=0.25")
    .from(q(".au-new"), { scale: 0, transformOrigin: "50% 50%", duration: 0.4 }, "-=0.2")
    .from(q(".au-link"), { drawSVG: "0%", stagger: 0.08, duration: 0.5, ease: "power2.inOut" }, "-=0.1")
    .fromTo(
      q(".au-flow"),
      { strokeDashoffset: 0.16 },
      { strokeDashoffset: -1, stagger: 0.16, duration: 0.7, ease: "power1.inOut" },
      "-=0.2",
    )
    .from(q(".au-action"), { x: 14, autoAlpha: 0, stagger: 0.16, duration: 0.5 }, "<0.45")
    .from(q(".au-check"), { drawSVG: "0%", stagger: 0.16, duration: 0.35, ease: "power2.out" }, "<0.25");
};

export function AutoArt() {
  const ref = useRef<SVGSVGElement>(null);
  usePlayOnView(ref, build);

  return (
    <svg ref={ref} viewBox="0 0 400 320" className="svc-art" aria-hidden="true" focusable="false">
      {/* Le déclencheur : une nouvelle commande. */}
      <g className="au-trigger">
        <rect x="20" y="106" width="136" height="108" rx="18" fill="#ffffff" />
        <g className="au-order">
          <rect x="36" y="122" width="36" height="36" rx="11" fill="var(--auto)" />
          <path
            d="M46 134h4l2.6 11.5h9.6L65 137H51M54.5 150.5h.01M61 150.5h.01"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <circle className="au-new" cx="138" cy="126" r="6" fill="var(--auto)" />
        <rect x="36" y="172" width="88" height="8" rx="4" fill="var(--nuit)" fillOpacity="0.75" />
        <rect x="36" y="188" width="60" height="8" rx="4" fill="var(--ligne)" />
      </g>

      {/* Les branches, puis le signal qui les parcourt. */}
      {LINKS.map((d) => (
        <path
          key={`link-${d}`}
          className="au-link"
          d={d}
          fill="none"
          stroke="var(--auto-ink)"
          strokeOpacity="0.35"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}
      {LINKS.map((d) => (
        <path
          key={`flow-${d}`}
          className="au-flow"
          d={d}
          pathLength={1}
          fill="none"
          stroke="var(--auto)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="0.16 1.3"
          strokeDashoffset="0.16"
        />
      ))}
      <circle cx="156" cy="160" r="5" fill="var(--auto-ink)" />

      {/* Les actions, cochées une à une. */}
      {ACTIONS.map(({ y, icon }) => (
        <g className="au-action" key={y}>
          <rect x="230" y={y} width="150" height="64" rx="14" fill="#ffffff" />
          <rect x="242" y={y + 14} width="36" height="36" rx="10" fill="var(--givre)" />
          <path
            d={icon(y)}
            fill="none"
            stroke="var(--nuit)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="290" y={y + 20} width="50" height="7" rx="3.5" fill="var(--nuit)" fillOpacity="0.75" />
          <rect x="290" y={y + 35} width="34" height="7" rx="3.5" fill="var(--ligne)" />
          <circle cx="361" cy={y + 32} r="10" fill="var(--auto-soft)" />
          <path
            className="au-check"
            d={`M356 ${y + 32}l3.5 3.5 6.5-7`}
            fill="none"
            stroke="var(--auto-ink)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}
