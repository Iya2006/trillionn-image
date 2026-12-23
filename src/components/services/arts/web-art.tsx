"use client";

import { useId, useRef } from "react";
import { usePlayOnView, type BuildTimeline } from "../use-play-on-view";

const CARDS = [44, 150, 256];

/** Sites web : une page se construit bloc par bloc, puis un visiteur clique sur le bouton de contact. */
const build: BuildTimeline = (tl, q) => {
  tl.from(q(".w-window"), { y: 26, autoAlpha: 0, duration: 0.7 })
    .from(q(".w-nav > *"), { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.06, duration: 0.45 }, "-=0.35")
    .from(q(".w-hero"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.7, ease: "expo.inOut" }, "-=0.3")
    .from(q(".w-line"), { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.08 }, "-=0.3")
    .from(q(".w-btn"), { scale: 0, transformOrigin: "50% 50%", ease: "back.out(2.6)" }, "-=0.35")
    .from(q(".w-photo"), { scale: 0.9, autoAlpha: 0, transformOrigin: "50% 50%" }, "-=0.45")
    .from(q(".w-relief"), { y: 24, autoAlpha: 0, stagger: 0.08 }, "<0.1")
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
  const photoId = `photo-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  usePlayOnView(ref, build);

  return (
    <svg ref={ref} viewBox="0 0 400 320" className="svc-art" aria-hidden="true" focusable="false">
      <g className="w-window">
        <rect x="24" y="20" width="352" height="268" rx="20" fill="#ffffff" />
        <path d="M24 40a20 20 0 0 1 20-20h312a20 20 0 0 1 20 20v12H24Z" fill="var(--givre)" />
        <circle cx="46" cy="36" r="4.5" fill="var(--ligne)" />
        <circle cx="61" cy="36" r="4.5" fill="var(--ligne)" />
        <circle cx="76" cy="36" r="4.5" fill="var(--ligne)" />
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
      <rect className="w-btn" x="64" y="164" width="76" height="22" rx="11" fill="var(--web)" />
      {/* La photo de la page : deux plans, sans soleil. */}
      <clipPath id={photoId}>
        <rect x="236" y="110" width="108" height="80" rx="11" />
      </clipPath>
      <g className="w-photo" clipPath={`url(#${photoId})`}>
        <rect x="236" y="110" width="108" height="80" fill="#e1cbd7" />
        <path className="w-relief" d="M226 176l42-40 26 24 22-18 40 40v24H226Z" fill="#86a8cf" />
        <path className="w-relief" d="M226 192c30-22 60-26 130-6v20H226Z" fill="var(--web)" />
      </g>
      {CARDS.map((x) => (
        <g className="w-card" key={x}>
          <rect x={x} y="216" width="100" height="52" rx="12" fill="var(--givre)" />
          <rect x={x + 12} y="229" width="26" height="26" rx="7" fill="#b5cae8" />
          <rect x={x + 46} y="233" width="42" height="7" rx="3.5" fill="var(--ardoise-clair)" />
          <rect x={x + 46} y="246" width="28" height="6" rx="3" fill="var(--ligne)" />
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
