"use client";

import { useRef } from "react";
import { sparkle } from "@/lib/shapes";
import { usePlayOnView, type BuildTimeline } from "../use-play-on-view";

const CARDS = [
  { y: 78, color: "var(--web)", tap: false },
  { y: 134, color: "var(--gestion)", tap: true },
  { y: 190, color: "var(--motion)", tap: false },
];

/** Applications mobiles : l'écran se remplit, un doigt touche une carte, une notification arrive. */
const build: BuildTimeline = (tl, q) => {
  tl.from(q(".m-phone"), { y: 40, autoAlpha: 0, duration: 0.8 })
    .from(q(".m-head"), { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.08 }, "-=0.4")
    .from(q(".m-card"), { y: 30, autoAlpha: 0, stagger: 0.1 }, "-=0.35")
    .from(q(".m-fab"), { scale: 0, rotation: -90, transformOrigin: "50% 50%", ease: "back.out(2.4)" }, "-=0.3")
    .fromTo(
      q(".m-ripple"),
      { scale: 0.4, opacity: 0.6 },
      { scale: 1.8, opacity: 0, transformOrigin: "50% 50%", duration: 0.7, ease: "power2.out" },
    )
    .to(q(".m-card-tap"), { scale: 0.96, transformOrigin: "50% 50%", duration: 0.12, yoyo: true, repeat: 1 }, "<")
    .from(q(".m-notif"), { x: 70, autoAlpha: 0, duration: 0.7, ease: "back.out(1.6)" }, "-=0.2")
    .from(q(".m-spark"), { scale: 0, rotation: 90, transformOrigin: "50% 50%", ease: "back.out(3)" }, "-=0.3");
};

export function MobileArt() {
  const ref = useRef<SVGSVGElement>(null);
  usePlayOnView(ref, build);

  return (
    <svg ref={ref} viewBox="0 0 400 320" className="svc-art" aria-hidden="true" focusable="false">
      <g className="m-phone">
        <rect x="122" y="10" width="156" height="300" rx="30" fill="var(--nuit)" />
        <rect x="132" y="20" width="136" height="280" rx="22" fill="#ffffff" />
        <rect x="176" y="27" width="48" height="10" rx="5" fill="var(--nuit)" />
      </g>
      <rect className="m-head" x="146" y="52" width="74" height="11" rx="5.5" fill="var(--nuit)" />
      <circle className="m-head" cx="246" cy="57" r="9" fill="var(--givre)" />
      {CARDS.map((card) => (
        <g className={card.tap ? "m-card m-card-tap" : "m-card"} key={card.y}>
          <rect x="144" y={card.y} width="112" height="46" rx="12" fill="var(--givre)" />
          <circle cx="164" cy={card.y + 23} r="11" fill={card.color} />
          <rect x="183" y={card.y + 14} width="56" height="7" rx="3.5" fill="var(--nuit)" fillOpacity="0.78" />
          <rect x="183" y={card.y + 27} width="38" height="6" rx="3" fill="var(--ardoise-clair)" />
        </g>
      ))}
      <g className="m-fab">
        <circle cx="242" cy="270" r="16" fill="var(--or)" />
        <path d="M242 263v14M235 270h14" stroke="var(--nuit)" strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle className="m-ripple" cx="200" cy="157" r="22" fill="none" stroke="var(--nuit)" strokeWidth="3" opacity="0" />
      <g className="m-notif">
        <rect x="236" y="64" width="150" height="54" rx="16" fill="#ffffff" />
        <circle cx="260" cy="91" r="12" fill="var(--gestion)" />
        <path
          d="M254.5 91l4 4 7-8"
          fill="none"
          stroke="var(--nuit)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="280" y="81" width="88" height="8" rx="4" fill="var(--nuit)" />
        <rect x="280" y="95" width="60" height="6" rx="3" fill="var(--ardoise-clair)" />
      </g>
      <path className="m-spark" d={sparkle(372, 46, 11)} fill="var(--or)" />
      <path className="m-spark" d={sparkle(96, 252, 9)} fill="#ffffff" />
    </svg>
  );
}
