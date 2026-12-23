"use client";

import { useId, useRef } from "react";
import { usePlayOnView, type BuildTimeline } from "../use-play-on-view";

const ROWS = [
  { qty: 36 },
  { qty: 52 },
  { qty: 28 },
  { qty: 44 },
  { qty: 38 },
];

/** Dents du bas du ticket de caisse, de droite à gauche. */
const RECEIPT = `M274 50H378V238${"l-6.5 8l-6.5-8".repeat(8)}Z`;

/** Logiciels de gestion : les lignes se valident une à une, le ticket s'imprime. */
const build: BuildTimeline = (tl, q) => {
  tl.from(q(".g-table"), { y: 26, autoAlpha: 0, duration: 0.7 })
    .from(q(".g-printer"), { scaleX: 0, transformOrigin: "50% 50%", duration: 0.5 }, 0.25)
    .from(q(".g-row"), { x: -16, autoAlpha: 0, stagger: 0.08, duration: 0.45 }, "-=0.3")
    .from(q(".g-check"), { drawSVG: "0%", stagger: 0.12, duration: 0.35, ease: "power2.out" }, "-=0.2")
    .from(q(".g-receipt"), { y: -196, duration: 1.4, ease: "steps(12)" }, "-=0.9")
    .from(q(".g-total"), { scale: 0, transformOrigin: "50% 50%", ease: "back.out(1.6)" }, "-=0.1");
};

export function GestionArt() {
  const ref = useRef<SVGSVGElement>(null);
  const clipId = `ticket-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  usePlayOnView(ref, build);

  return (
    <svg ref={ref} viewBox="0 0 400 320" className="svc-art" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>
          <rect x="262" y="50" width="128" height="220" />
        </clipPath>
      </defs>
      <g className="g-table">
        <rect x="20" y="30" width="258" height="252" rx="18" fill="#ffffff" />
        <path d="M38 30h222a18 18 0 0 1 18 18v20H20V48a18 18 0 0 1 18-18Z" fill="var(--nuit)" />
        <rect x="40" y="45" width="50" height="8" rx="4" fill="#ffffff" fillOpacity="0.85" />
        <rect x="120" y="45" width="40" height="8" rx="4" fill="#ffffff" fillOpacity="0.5" />
        <rect x="196" y="45" width="40" height="8" rx="4" fill="#ffffff" fillOpacity="0.5" />
      </g>
      {ROWS.map((row, k) => {
        const y = 80 + k * 40;
        return (
          <g className="g-row" key={k}>
            <rect x="40" y={y + 10} width="64" height="8" rx="4" fill="var(--nuit)" fillOpacity="0.75" />
            <rect x="120" y={y + 10} width={row.qty} height="8" rx="4" fill="var(--ligne)" />
            <circle cx="236" cy={y + 14} r="11" fill="var(--gestion-soft)" />
            <path
              className="g-check"
              d={`M230.5 ${y + 14}l4 4 7.5-8`}
              fill="none"
              stroke="var(--gestion-ink)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {k < ROWS.length - 1 && <rect x="36" y={y + 32} width="226" height="1.5" fill="var(--ligne)" />}
          </g>
        );
      })}
      {/* Le ticket sort devant la fenêtre ; un liseré à la couleur du fond l'en détache. */}
      <g transform="translate(-12 44)">
        <g clipPath={`url(#${clipId})`}>
          <g className="g-receipt">
            <path d={RECEIPT} fill="#ffffff" stroke="var(--gestion-soft)" strokeWidth="8" paintOrder="stroke" />
            <rect x="288" y="72" width="60" height="6" rx="3" fill="var(--ardoise-clair)" />
            <rect x="288" y="90" width="72" height="6" rx="3" fill="var(--ligne)" />
            <rect x="288" y="108" width="48" height="6" rx="3" fill="var(--ligne)" />
            <rect x="288" y="126" width="66" height="6" rx="3" fill="var(--ligne)" />
            <path d="M288 146h76" stroke="var(--ligne)" strokeWidth="2" strokeDasharray="4 4" />
            <rect x="288" y="160" width="44" height="10" rx="5" fill="var(--nuit)" />
            <rect className="g-total" x="340" y="158" width="26" height="14" rx="5" fill="var(--gestion)" />
            {[288, 294, 298, 306, 310, 316, 324, 328, 336, 342, 350, 356].map((x, k) => (
              <rect key={x} x={x} y="190" width={k % 3 === 0 ? 3 : 2} height="24" fill="var(--nuit)" />
            ))}
          </g>
        </g>
        <rect
          className="g-printer"
          x="266"
          y="42"
          width="120"
          height="16"
          rx="8"
          fill="var(--nuit)"
          stroke="var(--gestion-soft)"
          strokeWidth="8"
          paintOrder="stroke"
        />
      </g>
    </svg>
  );
}
