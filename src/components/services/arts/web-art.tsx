"use client";

import { useRef } from "react";
import { usePlayOnView, type BuildTimeline } from "../use-play-on-view";

const CARDS = [
  { x: 44, color: "var(--gestion)" },
  { x: 150, color: "var(--motion)" },
  { x: 256, color: "var(--web)" },
];

/** Sites web : une page se construit bloc par bloc, puis un visiteur clique sur le bouton de contact. */
const build: BuildTimeline = (tl, q) => {
  tl.from(q(".w-window"), { y: 26, autoAlpha: 0, duration: 0.7 })
    .from(q(".w-nav > *"), { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.06, duration: 0.45 }, "-=0.35")
    .from(q(".w-hero"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.7, ease: "expo.inOut" }, "-=0.3")
    .from(q(".w-line"), { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.08 }, "-=0.3")
    .from(q(".w-btn"), { scale: 0, transformOrigin: "50% 50%", ease: "back.out(2.6)" }, "-=0.35")
    .from(
      q(".w-shape"),
      { scale: 0, rotation: -30, transformOrigin: "50% 50%", stagger: 0.08, ease: "back.out(2.2)" },
      "-=0.45",
    )
    .from(q(".w-card"), { y: 22, autoAlpha: 0, stagger: 0.08 }, "-=0.4")
    .fromTo(
      q(".w-cursor"),
      { x: 380, y: 300, autoAlpha: 0 },
      { x: 108, y: 176, autoAlpha: 1, duration: 0.9, ease: "power3.inOut" },
      "-=0.2",
    )
    .to(q(".w-cursor"), { scale: 0.85, transformOrigin: "0% 0%", duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" })
    .to(q(".w-btn"), { scale: 1.12, duration: 0.14, yoyo: true, repeat: 1, ease: "power1.inOut" }, "<");
};

export function WebArt() {
  const ref = useRef<SVGSVGElement>(null);
  usePlayOnView(ref, build);

  return (
    <svg ref={ref} viewBox="0 0 400 320" className="svc-art" aria-hidden="true" focusable="false">
      <g className="w-window">
        <rect x="24" y="20" width="352" height="268" rx="20" fill="#ffffff" />
        <path d="M24 40a20 20 0 0 1 20-20h312a20 20 0 0 1 20 20v12H24Z" fill="var(--givre)" />
        <circle cx="46" cy="36" r="5" fill="var(--mobile)" />
        <circle cx="62" cy="36" r="5" fill="var(--or)" />
        <circle cx="78" cy="36" r="5" fill="var(--gestion)" />
        <rect x="112" y="29" width="176" height="14" rx="7" fill="#ffffff" />
      </g>
      <g className="w-nav">
        <rect x="44" y="70" width="58" height="12" rx="6" fill="var(--nuit)" />
        <rect x="224" y="73" width="30" height="7" rx="3.5" fill="var(--ligne)" />
        <rect x="262" y="73" width="30" height="7" rx="3.5" fill="var(--ligne)" />
        <rect x="304" y="69" width="52" height="15" rx="7.5" fill="var(--web)" />
      </g>
      <rect className="w-hero" x="44" y="98" width="312" height="104" rx="14" fill="var(--web-soft)" />
      <rect className="w-line" x="64" y="120" width="148" height="14" rx="7" fill="var(--nuit)" />
      <rect className="w-line" x="64" y="142" width="108" height="9" rx="4.5" fill="var(--ardoise-clair)" />
      <rect className="w-btn" x="64" y="164" width="76" height="22" rx="11" fill="var(--or)" />
      <circle className="w-shape" cx="300" cy="146" r="32" fill="var(--mobile)" />
      <rect className="w-shape" x="250" y="158" width="30" height="30" rx="8" fill="var(--app)" />
      <path className="w-shape" d="M322 124l13-22 13 22Z" fill="var(--gestion)" />
      {CARDS.map((card) => (
        <g className="w-card" key={card.x}>
          <rect x={card.x} y="216" width="100" height="52" rx="12" fill="var(--givre)" />
          <rect x={card.x + 12} y="229" width="26" height="26" rx="7" fill={card.color} />
          <rect x={card.x + 46} y="233" width="42" height="7" rx="3.5" fill="var(--ardoise-clair)" />
          <rect x={card.x + 46} y="246" width="28" height="6" rx="3" fill="var(--ligne)" />
        </g>
      ))}
      <g className="w-cursor" transform="translate(330 268)">
        <path
          d="M0 0v24l6.5-5.5 4.5 9.5 4.5-2-4.5-9.5H20Z"
          fill="var(--nuit)"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
