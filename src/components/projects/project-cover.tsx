import type { StyleWithVars } from "@/lib/css";
import { sparkle } from "@/lib/shapes";

/**
 * Illustrations des réalisations, en attendant les vraies captures d'écran.
 * Plus utilisées depuis l'arrivée des vraies captures : à retirer une fois la nouvelle section validée.
 * Les pièces marquées cv-rise / cv-grow / cv-pop s'assemblent au défilement (CSS natif),
 * dans l'ordre donné par --k.
 */
type CoverKind = "pharmacie" | "ecole" | "ventes";

const k = (index: number) => ({ "--k": index }) as StyleWithVars;

/** Couleur de fond de chaque illustration. Son cadre la reprend, pour des bords nets. */
export const coverColor: Record<CoverKind, string> = {
  pharmacie: "var(--gestion)",
  ecole: "var(--web)",
  ventes: "var(--mobile)",
};

function PharmacieCover() {
  const shelves = [
    {
      base: 250,
      boxes: [
        { x: 52, w: 52, h: 76, color: "var(--web)" },
        { x: 112, w: 40, h: 56, color: "var(--mobile)" },
        { x: 160, w: 58, h: 88, color: "var(--app)" },
        { x: 226, w: 44, h: 62, color: "var(--or)" },
        { x: 278, w: 36, h: 48, color: "var(--motion)" },
        { x: 322, w: 34, h: 70, color: "var(--web)" },
      ],
    },
    {
      base: 380,
      boxes: [
        { x: 52, w: 44, h: 62, color: "var(--or)" },
        { x: 104, w: 60, h: 84, color: "var(--motion)" },
        { x: 172, w: 38, h: 52, color: "var(--web)" },
        { x: 218, w: 50, h: 72, color: "var(--mobile)" },
        { x: 276, w: 80, h: 58, color: "var(--app)" },
      ],
    },
  ];
  // Ordre d'apparition des boîtes : après la croix et l'alerte, rayon par rayon.
  const firstOrder = (shelfIndex: number) =>
    2 + shelves.slice(0, shelfIndex).reduce((total, shelf) => total + shelf.boxes.length, 0);
  const lastOrder = firstOrder(shelves.length);

  return (
    <svg viewBox="0 0 400 480" aria-hidden="true" focusable="false">
      <rect width="400" height="480" fill={coverColor.pharmacie} />
      <g className="cv-pop" style={k(0)}>
        <circle cx="94" cy="92" r="48" fill="#ffffff" />
        <rect x="83" y="64" width="22" height="56" rx="6" fill="var(--gestion-ink)" />
        <rect x="66" y="81" width="56" height="22" rx="6" fill="var(--gestion-ink)" />
      </g>
      <g className="cv-pop" style={k(1)}>
        <circle cx="318" cy="92" r="30" fill="var(--or)" />
        <rect x="315" y="74" width="6" height="22" rx="3" fill="var(--nuit)" />
        <circle cx="318" cy="105" r="3.5" fill="var(--nuit)" />
      </g>
      <rect className="cv-grow" style={k(1)} x="164" y="84" width="112" height="16" rx="8" fill="#ffffff" fillOpacity="0.45" />
      <rect className="cv-grow" style={k(2)} x="164" y="84" width="72" height="16" rx="8" fill="#ffffff" />
      {shelves.map((shelf, shelfIndex) => (
        <g key={shelf.base}>
          {shelf.boxes.map((box, boxIndex) => (
            <g key={box.x} className="cv-rise" style={k(firstOrder(shelfIndex) + boxIndex)}>
              <rect x={box.x} y={shelf.base - box.h} width={box.w} height={box.h} rx="7" fill="#ffffff" />
              <rect x={box.x} y={shelf.base - box.h} width={box.w} height="13" rx="6" fill={box.color} />
              <rect x={box.x + 8} y={shelf.base - box.h + 24} width={box.w - 16} height="5" rx="2.5" fill="var(--ligne)" />
            </g>
          ))}
          <rect x="36" y={shelf.base} width="328" height="10" rx="5" fill="#ffffff" fillOpacity="0.6" />
        </g>
      ))}
      <path className="cv-pop" style={k(lastOrder)} d={sparkle(338, 436, 16)} fill="var(--or)" />
    </svg>
  );
}

function EcoleCover() {
  const courses = [
    { c: 0, r: 0, color: "var(--app)" },
    { c: 1, r: 0, color: "var(--mobile)" },
    { c: 3, r: 0, color: "var(--gestion)" },
    { c: 2, r: 1, color: "var(--or)" },
    { c: 4, r: 1, color: "var(--app)" },
    { c: 0, r: 2, color: "var(--motion)" },
    { c: 1, r: 2, color: "var(--gestion)" },
    { c: 3, r: 2, color: "var(--mobile)" },
    { c: 2, r: 3, color: "var(--app)" },
    { c: 4, r: 3, color: "var(--or)" },
  ];
  const grades = [
    { w: 86, color: "var(--web)" },
    { w: 64, color: "var(--app)" },
    { w: 98, color: "var(--gestion)" },
    { w: 72, color: "var(--mobile)" },
  ];

  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" focusable="false">
      <rect width="480" height="300" fill={coverColor.ecole} />
      <rect x="28" y="26" width="300" height="248" rx="18" fill="#ffffff" />
      {[0, 1, 2, 3, 4].map((c) => (
        <rect key={`d${c}`} x={48 + c * 54} y="44" width="30" height="8" rx="4" fill="var(--nuit)" />
      ))}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}-${c}`} x={44 + c * 54} y={66 + r * 50} width="46" height="42" rx="9" fill="var(--givre)" />
        )),
      )}
      {courses.map((course, index) => (
        <rect
          key={`${course.r}-${course.c}`}
          className="cv-pop"
          style={k(index)}
          x={44 + course.c * 54}
          y={66 + course.r * 50}
          width="46"
          height="42"
          rx="9"
          fill={course.color}
        />
      ))}
      <g transform="rotate(5 384 170)">
        <rect x="312" y="70" width="142" height="194" rx="16" fill="#ffffff" />
        <rect x="330" y="92" width="72" height="10" rx="5" fill="var(--nuit)" />
        {grades.map((grade, index) => (
          <g key={index}>
            <rect x="330" y={126 + index * 30} width="108" height="12" rx="6" fill="var(--givre)" />
            <rect
              className="cv-grow"
              style={k(index + 4)}
              x="330"
              y={126 + index * 30}
              width={grade.w}
              height="12"
              rx="6"
              fill={grade.color}
            />
          </g>
        ))}
      </g>
      <path className="cv-pop" style={k(9)} d={sparkle(446, 58, 16)} fill="var(--or)" />
    </svg>
  );
}

function VentesCover() {
  const items = ["var(--web)", "var(--app)", "var(--gestion)", "var(--motion)", "var(--or)"];
  const bars = [
    { h: 44, color: "var(--web)" },
    { h: 62, color: "var(--app)" },
    { h: 52, color: "var(--motion)" },
    { h: 88, color: "var(--mobile)" },
    { h: 104, color: "var(--gestion)" },
    { h: 132, color: "var(--or)" },
  ];
  const trend = bars.map((bar, index) => `${243 + index * 34},${218 - bar.h - 14}`).join(" ");

  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" focusable="false">
      <rect width="480" height="300" fill={coverColor.ventes} />
      <rect x="44" y="24" width="136" height="264" rx="26" fill="var(--nuit)" />
      <rect x="54" y="34" width="116" height="244" rx="18" fill="#ffffff" />
      {items.map((color, index) => (
        <g key={index} className="cv-pop" style={k(index)}>
          <rect x="66" y={58 + index * 34} width="20" height="20" rx="6" fill={color} />
          <rect x="94" y={62 + index * 34} width="44" height="7" rx="3.5" fill="var(--nuit)" fillOpacity="0.75" />
          <rect x="144" y={62 + index * 34} width="16" height="7" rx="3.5" fill="var(--ardoise-clair)" />
        </g>
      ))}
      <rect className="cv-grow" style={k(5)} x="66" y="236" width="92" height="26" rx="13" fill="var(--or)" />
      <rect x="206" y="52" width="250" height="196" rx="18" fill="#ffffff" />
      {bars.map((bar, index) => (
        <rect
          key={index}
          className="cv-rise"
          style={k(index + 2)}
          x={232 + index * 34}
          y={218 - bar.h}
          width="22"
          height={bar.h}
          rx="6"
          fill={bar.color}
        />
      ))}
      <polyline
        className="cv-pop"
        style={k(8)}
        points={trend}
        fill="none"
        stroke="var(--nuit)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="cv-pop" style={k(9)}>
        <circle cx="432" cy="40" r="22" fill="var(--or)" />
        <circle cx="432" cy="40" r="13" fill="none" stroke="var(--nuit)" strokeWidth="2.5" strokeOpacity="0.4" />
      </g>
    </svg>
  );
}

export function ProjectCover({ kind }: { kind: CoverKind }) {
  if (kind === "pharmacie") return <PharmacieCover />;
  if (kind === "ecole") return <EcoleCover />;
  return <VentesCover />;
}
