"use client";

import { useRef } from "react";
import { usePlayOnView, type BuildTimeline } from "../use-play-on-view";

const KPIS = [
  { width: 44, color: "var(--app)" },
  { width: 34, color: "var(--gestion)" },
  { width: 50, color: "var(--mobile)" },
];

const BARS = [
  { h: 24, color: "var(--app)" },
  { h: 38, color: "var(--web)" },
  { h: 30, color: "var(--app)" },
  { h: 48, color: "var(--web)" },
  { h: 40, color: "var(--app)" },
  { h: 58, color: "var(--or)" },
  { h: 46, color: "var(--web)" },
];

/** Applications web : un tableau de bord s'ouvre, les indicateurs se remplissent, la courbe se trace. */
const build: BuildTimeline = (tl, q) => {
  tl.from(q(".a-window"), { y: 26, autoAlpha: 0, duration: 0.7 })
    .from(q(".a-side"), { x: -30, autoAlpha: 0 }, "-=0.4")
    .from(q(".a-icon"), { scale: 0, transformOrigin: "50% 50%", stagger: 0.06, ease: "back.out(2)" }, "-=0.35")
    .from(q(".a-kpi"), { y: 16, autoAlpha: 0, stagger: 0.08 }, "-=0.45")
    .from(q(".a-kpi-bar"), { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.08, ease: "expo.inOut" }, "-=0.3")
    .from(q(".a-chart"), { scaleX: 0, transformOrigin: "0% 50%", ease: "expo.inOut" }, "-=0.5")
    .from(q(".a-line"), { drawSVG: "0%", duration: 1.1, ease: "power2.inOut" }, "-=0.2")
    .from(q(".a-dot"), { scale: 0, transformOrigin: "50% 50%", ease: "back.out(3)" }, "-=0.15")
    .fromTo(
      q(".a-ring"),
      { scale: 1, opacity: 0.9 },
      { scale: 2.6, opacity: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "power2.out" },
      "<",
    )
    .from(q(".a-bar"), { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.06 }, "-=1.2");
};

export function AppArt() {
  const ref = useRef<SVGSVGElement>(null);
  usePlayOnView(ref, build);

  return (
    <svg ref={ref} viewBox="0 0 400 320" className="svc-art" aria-hidden="true" focusable="false">
      <rect className="a-window" x="24" y="20" width="352" height="268" rx="20" fill="#ffffff" />
      <g className="a-side">
        <path d="M44 20h44v268H44a20 20 0 0 1-20-20V40a20 20 0 0 1 20-20Z" fill="var(--nuit)" />
        <rect className="a-icon" x="42" y="42" width="28" height="28" rx="8" fill="var(--or)" />
        <rect className="a-icon" x="46" y="90" width="20" height="20" rx="6" fill="#ffffff" fillOpacity="0.22" />
        <rect className="a-icon" x="46" y="126" width="20" height="20" rx="6" fill="#ffffff" fillOpacity="0.22" />
        <rect className="a-icon" x="46" y="162" width="20" height="20" rx="6" fill="#ffffff" fillOpacity="0.22" />
      </g>
      {KPIS.map((kpi, k) => (
        <g className="a-kpi" key={k}>
          <rect x={106 + k * 90} y="38" width="74" height="54" rx="12" fill="var(--givre)" />
          <rect x={118 + k * 90} y="52" width="30" height="6" rx="3" fill="var(--ardoise-clair)" />
          <rect className="a-kpi-bar" x={118 + k * 90} y="66" width={kpi.width} height="12" rx="6" fill={kpi.color} />
        </g>
      ))}
      <rect className="a-chart" x="106" y="106" width="254" height="96" rx="12" fill="var(--givre)" />
      <path
        className="a-line"
        d="M120 182C146 176 152 146 178 150S220 178 244 162S286 118 308 124S340 140 348 120"
        fill="none"
        stroke="var(--app)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle className="a-ring" cx="348" cy="120" r="7" fill="none" stroke="var(--app)" strokeWidth="2.5" opacity="0" />
      <circle className="a-dot" cx="348" cy="120" r="7" fill="var(--app)" />
      {BARS.map((bar, k) => (
        <rect
          className="a-bar"
          key={k}
          x={112 + k * 36}
          y={272 - bar.h}
          width="22"
          height={bar.h}
          rx="6"
          fill={bar.color}
        />
      ))}
    </svg>
  );
}
