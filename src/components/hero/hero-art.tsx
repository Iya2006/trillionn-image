"use client";

import { useRef } from "react";
import { motionStore } from "@/components/motion/motion-store";
import { useLoops } from "@/components/motion/use-loops";
import { FINE_POINTER, MOTION_OK, gsap, useGSAP } from "@/lib/gsap";
import { sparkle } from "@/lib/shapes";

/**
 * « Tout se croise au X » : les cinq métiers, en rubans de couleur, se croisent au centre
 * où s'allume l'étincelle du logo. Chaque ruban passe exactement par le centre (320, 320).
 */
const RIBBONS = [
  { key: "mobile", d: "M83.1 493.2C235.3 369.7 404.7 270.3 556.9 146.8" },
  { key: "gestion", d: "M146.8 556.9C270.3 404.7 369.7 235.3 493.2 83.1" },
  { key: "web", d: "M65.4 164.4C225.6 280 414.4 360 574.6 475.6" },
  { key: "app", d: "M114.9 114.9C252.8 252.8 387.2 387.2 525.1 525.1" },
  { key: "motion", d: "M164.4 65.4C280 225.6 360 414.4 475.6 574.6" },
] as const;

const round = (value: number) => Math.round(value * 100) / 100;

const RAYS = Array.from({ length: 8 }, (_, k) => {
  const angle = (k * Math.PI) / 4 + Math.PI / 8;
  return {
    x1: round(Math.cos(angle) * 48),
    y1: round(Math.sin(angle) * 48),
    x2: round(Math.cos(angle) * 72),
    y2: round(Math.sin(angle) * 72),
  };
});

export function HeroArt() {
  const root = useRef<SVGSVGElement>(null);
  const { register, shouldRun } = useLoops(root);

  useGSAP(
    () => {
      const svg = root.current;
      if (!svg) return;
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION_OK, fine: FINE_POINTER }, (context) => {
        const { motion, fine } = context.conditions as { motion: boolean; fine: boolean };
        if (!motion) {
          svg.dataset.ready = "";
          return;
        }

        const q = gsap.utils.selector(svg);
        const ribbons = gsap.utils.toArray<SVGPathElement>(".hx-ribbon", svg);
        const cleanups: Array<() => void> = [];

        // 1. Ouverture : les rubans se tracent, se croisent, l'étincelle s'allume, les formes surgissent.
        const intro = gsap.timeline({ paused: true });
        intro
          .from(ribbons, { drawSVG: "0% 0%", duration: 1.15, ease: "power3.inOut", stagger: 0.09 })
          .from(q(".hx-glow"), { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(2)" }, 0.9)
          .from(q(".hx-flare"), { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.7, ease: "expo.out", stagger: 0.06 }, 0.95)
          .from(q(".hx-core"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" }, 0.95)
          .fromTo(
            q(".hx-rays"),
            { scale: 0.5, opacity: 0 },
            { scale: 1.15, opacity: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "power2.out" },
            1,
          )
          .to(q(".hx-rays"), { scale: 1.5, opacity: 0, duration: 0.55, ease: "power2.in" }, 1.3)
          .from(
            q(".hx-shape"),
            {
              scale: 0,
              rotation: -45,
              transformOrigin: "50% 50%",
              duration: 0.75,
              ease: "back.out(2)",
              stagger: { each: 0.06, from: "random" },
            },
            1.1,
          );

        // 2. Boucles discrètes : les formes flottent, des impulsions parcourent les rubans.
        const loops: gsap.core.Animation[] = [];
        q(".hx-float").forEach((element, k) => {
          loops.push(
            gsap.to(element, {
              y: k % 2 ? 11 : -11,
              rotation: k % 2 ? -9 : 9,
              transformOrigin: "50% 50%",
              duration: 2.8 + (k % 4) * 0.45,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              paused: true,
            }),
          );
        });
        q(".hx-pulse").forEach((dot, k) => {
          const path = ribbons[k];
          if (!path) return;
          loops.push(
            gsap
              .timeline({ repeat: -1, repeatDelay: 1.4 + k * 0.35, delay: k * 0.55, paused: true })
              .fromTo(dot, { opacity: 0 }, { opacity: 0.95, duration: 0.25 })
              .to(
                dot,
                { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 2.6, ease: "power1.inOut" },
                0,
              )
              .to(dot, { opacity: 0, duration: 0.3 }, 2.3),
          );
        });
        const startLoops = () => loops.forEach((loop) => cleanups.push(register(loop)));

        svg.dataset.ready = "";
        if (motionStore.isPaused()) {
          intro.progress(1);
          startLoops();
        } else {
          intro.eventCallback("onComplete", startLoops).play();
        }

        // 3. Parallaxe : les formes suivent légèrement la souris, chacune à sa profondeur.
        if (fine) {
          const stage = svg.closest(".hero") ?? svg;
          const movers = gsap.utils.toArray<SVGGElement>(".hx-shape", svg).map((element) => ({
            depth: Number(element.dataset.depth ?? 1),
            x: gsap.quickTo(element, "x", { duration: 0.9, ease: "power3" }),
            y: gsap.quickTo(element, "y", { duration: 0.9, ease: "power3" }),
          }));
          const onMove = (event: Event) => {
            if (!shouldRun()) return;
            const { clientX, clientY } = event as PointerEvent;
            const box = stage.getBoundingClientRect();
            const nx = (clientX - box.left) / box.width - 0.5;
            const ny = (clientY - box.top) / box.height - 0.5;
            movers.forEach((mover) => {
              mover.x(nx * 44 * mover.depth);
              mover.y(ny * 44 * mover.depth);
            });
          };
          const onLeave = () =>
            movers.forEach((mover) => {
              mover.x(0);
              mover.y(0);
            });
          stage.addEventListener("pointermove", onMove);
          stage.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            stage.removeEventListener("pointermove", onMove);
            stage.removeEventListener("pointerleave", onLeave);
          });
        }

        return () => cleanups.forEach((cleanup) => cleanup());
      });
    },
    { scope: root, dependencies: [register, shouldRun], revertOnUpdate: true },
  );

  return (
    <svg ref={root} viewBox="0 0 640 640" className="hx" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="hx-glow-fill">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.2" stopColor="#ffe3a3" />
          <stop offset="0.5" stopColor="#f5b443" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f5b443" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g fill="none" strokeLinecap="round" strokeWidth="28">
        {RIBBONS.map((ribbon) => (
          <path key={ribbon.key} className="hx-ribbon" d={ribbon.d} stroke={`var(--${ribbon.key})`} />
        ))}
      </g>

      <g fill="#ffffff">
        {RIBBONS.map((ribbon) => (
          <circle key={ribbon.key} className="hx-pulse" r="5" opacity="0" />
        ))}
      </g>

      <g className="hx-spark" transform="translate(320 320)">
        <g className="hx-rays" stroke="var(--or)" strokeWidth="5" strokeLinecap="round" opacity="0">
          {RAYS.map((ray, k) => (
            <line key={k} {...ray} />
          ))}
        </g>
        <circle className="hx-glow" r="96" fill="url(#hx-glow-fill)" />
        <ellipse className="hx-flare" rx="132" ry="2.4" fill="#fff3d3" />
        <ellipse className="hx-flare" rx="2.4" ry="78" fill="#fff3d3" opacity="0.8" />
        <circle className="hx-core" r="11" fill="#fffdf7" />
      </g>

      <g className="hx-shapes">
        <g className="hx-shape" data-depth="1">
          <g className="hx-float">
            <circle cx="322" cy="94" r="27" fill="var(--mobile)" />
          </g>
        </g>
        <g className="hx-shape" data-depth="0.7">
          <g className="hx-float">
            <rect x="512" y="272" width="56" height="56" rx="15" fill="var(--web)" transform="rotate(14 540 300)" />
          </g>
        </g>
        <g className="hx-shape" data-depth="0.9">
          <g className="hx-float">
            <rect x="266" y="548" width="104" height="36" rx="18" fill="var(--gestion)" transform="rotate(-12 318 566)" />
          </g>
        </g>
        <g className="hx-shape" data-depth="0.6">
          <g className="hx-float">
            <path
              d="M94 296L124 350H64Z"
              fill="var(--app)"
              stroke="var(--app)"
              strokeWidth="10"
              strokeLinejoin="round"
            />
          </g>
        </g>
        <g className="hx-shape" data-depth="1.2">
          <g className="hx-float">
            <path
              d="M512 398q10-14 20 0t20 0t20 0"
              fill="none"
              stroke="var(--motion)"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
        </g>
        <g className="hx-shape" data-depth="1.4">
          <g className="hx-float">
            <circle cx="222" cy="104" r="13" fill="none" stroke="var(--motion)" strokeWidth="6" />
          </g>
        </g>
        <g className="hx-shape" data-depth="0.5">
          <g className="hx-float">
            <circle cx="420" cy="566" r="9" fill="var(--app)" />
          </g>
        </g>
        <g className="hx-shape" data-depth="1.1">
          <g className="hx-float">
            <path d={sparkle(432, 120, 17)} fill="var(--or)" />
          </g>
        </g>
        <g className="hx-shape" data-depth="0.8">
          <g className="hx-float">
            <path d={sparkle(58, 598, 13)} fill="var(--or)" />
          </g>
        </g>
        <g className="hx-shape" data-depth="1.3">
          <g className="hx-float">
            <path d={sparkle(598, 50, 11)} fill="var(--or)" />
          </g>
        </g>
      </g>
    </svg>
  );
}
