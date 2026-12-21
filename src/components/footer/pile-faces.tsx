import type { ReactNode } from "react";
import { X_POINTS } from "@/components/brand/x-mark";
import type { StyleWithVars } from "@/lib/css";
import { sparkle } from "@/lib/shapes";

/**
 * Illustrations des cartes de la table du pied de page, toutes au format 200 × 320.
 * Au repos, seul le haut de chaque carte dépasse du bandeau ; la légende écrite à la main,
 * en bas, apparaît quand la carte est soulevée.
 */

const svgProps = { viewBox: "0 0 200 320", "aria-hidden": true, focusable: false } as const;

/** Tirage photo : cadre blanc, image à la couleur du métier, légende manuscrite. */
function Print({ color, caption, children }: { color: string; caption: string; children: ReactNode }) {
  return (
    <svg {...svgProps}>
      <rect width="200" height="320" fill="#ffffff" />
      <rect x="10" y="10" width="180" height="226" rx="2" fill={color} />
      {children}
      <text
        className="pile-hand"
        x="100"
        y="280"
        textAnchor="middle"
        fontSize="19"
        fill="var(--nuit)"
        transform="rotate(-2 100 280)"
      >
        {caption}
      </text>
    </svg>
  );
}

/** Applications web : un espace client dans un navigateur. */
export function AppPrint() {
  return (
    <Print color="var(--app)" caption="applications web">
      <rect x="22" y="26" width="156" height="124" rx="9" fill="#ffffff" />
      <circle cx="33" cy="37" r="2.6" fill="var(--mobile)" />
      <circle cx="42" cy="37" r="2.6" fill="var(--or)" />
      <circle cx="51" cy="37" r="2.6" fill="var(--gestion)" />
      <rect x="62" y="33" width="106" height="8" rx="4" fill="var(--givre)" />
      <rect x="30" y="50" width="34" height="92" rx="6" fill="var(--app-soft)" />
      <rect x="36" y="58" width="22" height="6" rx="3" fill="var(--app)" />
      <rect x="36" y="71" width="18" height="5" rx="2.5" fill="var(--ardoise-clair)" />
      <rect x="36" y="82" width="20" height="5" rx="2.5" fill="var(--ardoise-clair)" />
      <rect x="36" y="93" width="16" height="5" rx="2.5" fill="var(--ardoise-clair)" />
      <rect x="72" y="50" width="45" height="30" rx="6" fill="var(--givre)" />
      <rect x="78" y="57" width="20" height="5" rx="2.5" fill="var(--ardoise-clair)" />
      <rect x="78" y="67" width="30" height="7" rx="3.5" fill="var(--nuit)" />
      <rect x="123" y="50" width="45" height="30" rx="6" fill="var(--givre)" />
      <rect x="129" y="57" width="20" height="5" rx="2.5" fill="var(--ardoise-clair)" />
      <rect x="129" y="67" width="24" height="7" rx="3.5" fill="var(--app)" />
      <rect x="72" y="86" width="96" height="56" rx="6" fill="var(--givre)" />
      <polyline
        points="80,130 95,116 108,122 124,102 140,108 158,94"
        fill="none"
        stroke="var(--app)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="158" cy="94" r="4.5" fill="var(--or)" />
      <rect x="98" y="134" width="82" height="46" rx="10" fill="#ffffff" />
      <circle cx="116" cy="157" r="10" fill="var(--or)" />
      <rect x="132" y="149" width="38" height="6" rx="3" fill="var(--nuit)" />
      <rect x="132" y="160" width="26" height="5" rx="2.5" fill="var(--ardoise-clair)" />
      <rect x="26" y="192" width="88" height="26" rx="13" fill="var(--or)" />
      <rect x="42" y="202" width="56" height="6" rx="3" fill="var(--nuit)" />
      <path
        d="M104 198L104 222L110 216.5L114.5 226L119 224L114.6 214.6L122 214Z"
        fill="var(--nuit)"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d={sparkle(160, 206, 13)} fill="#ffffff" />
    </Print>
  );
}

/** Applications mobiles : un écran qui se remplit et une notification qui arrive. */
export function MobilePrint() {
  const rows = [
    { y: 64, color: "var(--web)" },
    { y: 98, color: "var(--gestion)" },
    { y: 132, color: "var(--motion)" },
  ];

  return (
    <Print color="var(--mobile)" caption="applications mobiles">
      <rect x="54" y="22" width="92" height="190" rx="18" fill="var(--nuit)" />
      <rect x="59" y="27" width="82" height="180" rx="14" fill="#ffffff" />
      <rect x="86" y="32" width="28" height="7" rx="3.5" fill="var(--nuit)" />
      <rect x="68" y="47" width="42" height="8" rx="4" fill="var(--nuit)" />
      <circle cx="130" cy="51" r="5.5" fill="var(--givre)" />
      {rows.map((row) => (
        <g key={row.y}>
          <rect x="66" y={row.y} width="68" height="28" rx="8" fill="var(--givre)" />
          <circle cx="78" cy={row.y + 14} r="6.5" fill={row.color} />
          <rect x="89" y={row.y + 8} width="36" height="5" rx="2.5" fill="var(--nuit)" fillOpacity="0.78" />
          <rect x="89" y={row.y + 17} width="24" height="4" rx="2" fill="var(--ardoise-clair)" />
        </g>
      ))}
      <circle cx="124" cy="186" r="10" fill="var(--or)" />
      <path d="M124 180.5v11M118.5 186h11" stroke="var(--nuit)" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="112" y="104" width="72" height="34" rx="10" fill="#ffffff" />
      <circle cx="129" cy="121" r="8" fill="var(--gestion)" />
      <path
        d="M125 121l3 3 5-6"
        fill="none"
        stroke="var(--nuit)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="142" y="114" width="34" height="5.5" rx="2.75" fill="var(--nuit)" />
      <rect x="142" y="124" width="22" height="4.5" rx="2.25" fill="var(--ardoise-clair)" />
      <path d={sparkle(34, 66, 11)} fill="#ffffff" />
      <path d={sparkle(166, 204, 8)} fill="var(--or)" />
    </Print>
  );
}

/**
 * La note : une page de carnet dorée. Le texte reste dans le haut de la page,
 * car l'enveloppe qu'elle cache vient se poser sur le bas quand on la soulève.
 */
export function NoteSheet() {
  const holes = Array.from({ length: 9 }, (_, index) => 20 + index * 20);
  const rules = Array.from({ length: 10 }, (_, index) => 64 + index * 26);

  return (
    <svg {...svgProps}>
      <rect width="200" height="320" fill="var(--or-clair)" />
      {rules.map((y) => (
        <rect key={y} y={y} width="200" height="1.2" fill="var(--or)" />
      ))}
      <rect x="24" width="1.4" height="320" fill="var(--mobile)" fillOpacity="0.5" />
      {holes.map((x) => (
        <circle key={x} cx={x} cy="18" r="4.2" fill="var(--nuit)" />
      ))}
      <g className="pile-hand" fill="var(--nuit)" fontSize="18" transform="rotate(-2 32 60)">
        <text x="32" y="60">Psst&#8239;!</text>
        <text x="32" y="86">Soulevez-moi&#8239;:</text>
        <text x="32" y="112">un mot vous attend</text>
        <text x="32" y="138">juste en dessous.</text>
      </g>
      <path
        d="M168 150C172 170 164 186 148 196M146 183L146 198L160 199"
        fill="none"
        stroke="var(--nuit)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Sites web : le croquis d'une page d'accueil, à la craie sur papier calque bleu. */
export function WebSketch() {
  const grid = [
    ...Array.from({ length: 9 }, (_, index) => `M${(index + 1) * 20} 0V320`),
    ...Array.from({ length: 15 }, (_, index) => `M0 ${(index + 1) * 20}H200`),
  ].join("");

  return (
    <svg {...svgProps}>
      <rect width="200" height="320" fill="var(--web)" />
      <path d={grid} stroke="#ffffff" strokeOpacity="0.13" strokeWidth="1" />
      <g fill="none" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
        <path d="M22 26L177 24L178 150L24 152Z" />
        <path d="M22 42L177 40" />
        <circle cx="31" cy="33" r="2" />
        <circle cx="39" cy="33" r="2" />
        <circle cx="47" cy="33" r="2" />
        <path d="M36 62L120 60M36 77L102 76" strokeWidth="4" />
        <path d="M36 93L112 92M36 102L96 101" strokeWidth="1.6" />
        <path d="M44 114H72A8 8 0 0 1 72 130H44A8 8 0 0 1 44 114Z" />
        <path d="M130 58L166 57L167 134L132 135ZM132 135L166 57M130 58L167 134" strokeWidth="1.8" />
        <path d="M98 162C96 178 100 190 96 204M88 194L96 206L105 195" />
        <ellipse cx="66" cy="246" rx="46" ry="21" strokeWidth="2" transform="rotate(-5 66 246)" />
        <path d="M134 292H164M156 285L164 292L156 299" strokeWidth="2.4" />
      </g>
      <g fill="none" stroke="var(--or)" strokeLinecap="round" strokeWidth="2.4">
        <ellipse cx="152" cy="236" rx="24" ry="17" strokeWidth="2.2" />
        <path d="M133 222L171 250M171 222L133 250" />
      </g>
      <g className="pile-hand" fill="#ffffff">
        <text x="108" y="187" fontSize="13">défilement</text>
        <text x="30" y="252" fontSize="17" transform="rotate(-5 66 246)">
          accueil v3
        </text>
        <text x="144" y="242" fontSize="15">
          v2
        </text>
        <text x="28" y="298" fontSize="20" transform="rotate(-3 28 298)">
          on lance&#8239;!
        </text>
      </g>
    </svg>
  );
}

/** Logiciels de gestion : un tableau de bord, un ticket de caisse et une alerte de stock. */
export function GestionPrint() {
  const bars = [
    { h: 26, color: "var(--web)" },
    { h: 40, color: "var(--app)" },
    { h: 32, color: "var(--motion)" },
    { h: 52, color: "var(--mobile)" },
    { h: 46, color: "var(--gestion)" },
    { h: 64, color: "var(--or)" },
  ];
  const zigzag = Array.from({ length: 12 }, (_, index) => `L${102 - (index + 1) * 6} ${index % 2 === 0 ? 216 : 222}`).join("");

  return (
    <Print color="var(--gestion)" caption="logiciels de gestion">
      <rect x="22" y="24" width="156" height="118" rx="10" fill="#ffffff" />
      <rect x="32" y="35" width="50" height="7" rx="3.5" fill="var(--nuit)" />
      <rect x="136" y="35" width="32" height="7" rx="3.5" fill="var(--gestion-soft)" />
      {bars.map((bar, index) => (
        <rect key={index} x={58 + index * 19} y={130 - bar.h} width="12" height={bar.h} rx="3.5" fill={bar.color} />
      ))}
      <rect x="32" y="130" width="136" height="2" rx="1" fill="var(--ligne)" />
      <g transform="rotate(-7 66 176)">
        <path d={`M30 128H102V222${zigzag}Z`} fill="#ffffff" />
        <rect x="40" y="140" width="34" height="6" rx="3" fill="var(--nuit)" />
        <rect x="40" y="155" width="44" height="4" rx="2" fill="var(--ardoise-clair)" />
        <rect x="40" y="165" width="36" height="4" rx="2" fill="var(--ardoise-clair)" />
        <rect x="40" y="175" width="40" height="4" rx="2" fill="var(--ardoise-clair)" />
        <rect x="40" y="188" width="52" height="9" rx="4.5" fill="var(--or)" />
        <path
          d="M44 203v8M48 203v8M53 203v8M56 203v8M61 203v8M65 203v8M70 203v8M74 203v8M79 203v8M84 203v8"
          stroke="var(--nuit)"
          strokeWidth="1.6"
        />
      </g>
      <rect x="112" y="156" width="70" height="30" rx="10" fill="#ffffff" />
      <circle cx="127" cy="171" r="8" fill="var(--or)" />
      <rect x="125.8" y="165" width="2.4" height="7" rx="1.2" fill="var(--nuit)" />
      <circle cx="127" cy="175.6" r="1.4" fill="var(--nuit)" />
      <rect x="140" y="165" width="34" height="5" rx="2.5" fill="var(--nuit)" />
      <rect x="140" y="174" width="24" height="4" rx="2" fill="var(--ardoise-clair)" />
      <path d={sparkle(160, 214, 12)} fill="#ffffff" />
    </Print>
  );
}

/** Les trois branches du scénario, du déclencheur vers chaque tâche. */
const AUTO_LINKS = ["M94 81C106 81 104 39 116 39", "M94 81H116", "M94 81C106 81 104 123 116 123"];

/** Une facture, un carton de stock, un message : les tâches qui partent toutes seules. */
const AUTO_TASKS = [
  { y: 22, icon: (y: number) => `M128 ${y + 11}h6l3 3v9h-9ZM134 ${y + 11}v3h3M129.5 ${y + 18.5}h5M129.5 ${y + 21.5}h3.5` },
  {
    y: 64,
    icon: (y: number) => `M132 ${y + 11}l5.5 3v6.5l-5.5 3-5.5-3v-6.5ZM126.5 ${y + 14}l5.5 3 5.5-3M132 ${y + 17}v6.5`,
  },
  {
    y: 106,
    icon: (y: number) =>
      `M128.5 ${y + 12}h8a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-2.5 2.5h-4l-3.5 3v-3h-.5a2.5 2.5 0 0 1-2.5-2.5v-5a2.5 2.5 0 0 1 2.5-2.5Z`,
  },
];

/**
 * Automatisation et CRM : une commande arrive, le signal file dans les trois branches, chaque tâche
 * est cochée et le client reçoit sa relance. Le signal court pour de vrai quand la carte est soulevée.
 */
export function AutoPrint() {
  return (
    <Print color="var(--auto)" caption="automatisation">
      <rect x="18" y="52" width="76" height="58" rx="10" fill="#ffffff" />
      <rect x="26" y="60" width="22" height="22" rx="6" fill="var(--nuit)" />
      <path d="M39.5 63.5L32 73H37L35 79.5L42.5 70H37.5Z" fill="var(--or)" />
      <rect x="54" y="63" width="32" height="6" rx="3" fill="var(--nuit)" fillOpacity="0.78" />
      <rect x="54" y="74" width="22" height="5" rx="2.5" fill="var(--ardoise-clair)" />
      <rect x="26" y="92" width="36" height="9" rx="4.5" fill="var(--or)" />
      <rect x="66" y="94" width="20" height="5" rx="2.5" fill="var(--ardoise-clair)" />
      <circle cx="91" cy="55" r="5.5" fill="var(--or)" stroke="#ffffff" strokeWidth="2" />

      {AUTO_LINKS.map((d) => (
        <path
          key={`link-${d}`}
          d={d}
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.85"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ))}
      {AUTO_LINKS.map((d, index) => (
        <path
          key={`flow-${d}`}
          className="pile-flow"
          style={{ "--d": index } as StyleWithVars}
          d={d}
          pathLength={1}
          fill="none"
          stroke="var(--nuit)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ))}
      <circle cx="94" cy="81" r="4" fill="var(--nuit)" stroke="#ffffff" strokeWidth="2" />

      {AUTO_TASKS.map(({ y, icon }) => (
        <g key={y}>
          <rect x="116" y={y} width="66" height="34" rx="9" fill="#ffffff" />
          <rect x="122" y={y + 7} width="20" height="20" rx="6" fill="var(--givre)" />
          <path d={icon(y)} fill="none" stroke="var(--nuit)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="147" y={y + 10} width="18" height="5" rx="2.5" fill="var(--nuit)" fillOpacity="0.78" />
          <rect x="147" y={y + 19} width="12" height="4" rx="2" fill="var(--ardoise-clair)" />
          <circle cx="172" cy={y + 17} r="6.5" fill="var(--auto-soft)" />
          <path
            d={`M168.8 ${y + 17}l2.3 2.3 4.2-4.6`}
            fill="none"
            stroke="var(--auto-ink)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}

      <rect x="22" y="150" width="128" height="46" rx="12" fill="#ffffff" />
      <path d="M30 194L25 207L42 195Z" fill="#ffffff" />
      <circle cx="40" cy="173" r="10" fill="var(--gestion)" />
      <rect x="56" y="164" width="60" height="6" rx="3" fill="var(--nuit)" fillOpacity="0.78" />
      <rect x="56" y="176" width="44" height="5" rx="2.5" fill="var(--ardoise-clair)" />
      <path
        d="M120 183l3 3 5-6M126 183l3 3 5-6"
        fill="none"
        stroke="var(--auto-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d={sparkle(166, 168, 10)} fill="var(--or)" />
      <path d={sparkle(172, 214, 7)} fill="#ffffff" />
    </Print>
  );
}

/**
 * Étude de rebond, image par image : le premier exercice de tout animateur.
 * Positions calculées sur deux paraboles (vitesse horizontale constante), mêmes points
 * que l'animation de la balle dans footer.css (pile-ball-*). La balle attend au départ ;
 * les images suivantes s'estompent le long de sa trajectoire.
 */
const GHOSTS = [
  { x: 40, y: 50 },
  { x: 52.6, y: 72.5 },
  { x: 61, y: 112.4 },
  { x: 68, y: 161, squash: true },
  { x: 79.9, y: 125.8 },
  { x: 91.8, y: 105.5 },
  { x: 102, y: 100 },
  { x: 114.8, y: 109.8 },
  { x: 126, y: 134.3 },
  { x: 134, y: 161, squash: true },
];

/** Images clés sur la barre de temps : départ, rebond, sommet, rebond, arrivée. */
const KEYS = [
  { x: 52, color: "var(--web)" },
  { x: 81, color: "var(--mobile)" },
  { x: 116, color: "var(--gestion)" },
  { x: 149, color: "var(--app)" },
  { x: 164, color: "var(--or)" },
];

/** Motion design : la balle rebondit pour de vrai quand la carte est soulevée. */
export function MotionPrint() {
  return (
    <Print color="var(--motion)" caption="motion design">
      <rect x="24" y="171" width="152" height="2" rx="1" fill="var(--nuit)" fillOpacity="0.4" />
      {GHOSTS.map((ghost, index) =>
        ghost.squash ? (
          <ellipse key={index} cx={ghost.x} cy="165" rx="13" ry="7" fill="#ffffff" fillOpacity={0.66 - index * 0.055} />
        ) : (
          <circle key={index} cx={ghost.x} cy={ghost.y} r="10" fill="#ffffff" fillOpacity={0.66 - index * 0.055} />
        ),
      )}
      <g className="pile-ball-x">
        <g className="pile-ball-y">
          <circle className="pile-ball" cx="40" cy="50" r="10" fill="var(--nuit)" />
        </g>
      </g>
      <rect x="24" y="190" width="152" height="32" rx="9" fill="#ffffff" />
      <circle cx="38" cy="206" r="8" fill="var(--nuit)" />
      <path d="M35.5 201.5v9l7-4.5Z" fill="#ffffff" />
      <rect x="52" y="204" width="112" height="4" rx="2" fill="var(--ligne)" />
      {KEYS.map((key) => (
        <rect
          key={key.x}
          x={key.x - 4}
          y="202"
          width="8"
          height="8"
          rx="1.5"
          fill={key.color}
          transform={`rotate(45 ${key.x} 206)`}
        />
      ))}
      <g className="pile-play">
        <rect x="50.7" y="196" width="2.6" height="20" rx="1.3" fill="var(--motion-ink)" />
        <path d="M47 193h10l-5 5.5Z" fill="var(--motion-ink)" />
      </g>
      <path d={sparkle(168, 40, 9)} fill="#ffffff" />
      <path d={sparkle(28, 140, 6)} fill="var(--or)" />
    </Print>
  );
}

/** L'autocollant caché sous la note : une enveloppe scellée par le X, bord blanc découpé. */
export function StickerArt() {
  return (
    <svg viewBox="0 0 150 150" aria-hidden="true" focusable="false">
      <g fill="#ffffff" stroke="#ffffff" strokeWidth="14" strokeLinejoin="round">
        <rect x="16" y="38" width="118" height="80" rx="9" />
        <circle cx="75" cy="88" r="21" />
        <path d={sparkle(124, 30, 13)} />
      </g>
      <rect x="16" y="38" width="118" height="80" rx="9" fill="#ffffff" stroke="var(--nuit)" strokeWidth="3.4" />
      <path
        d="M18 114L58 80M132 114L92 80"
        fill="none"
        stroke="var(--nuit)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <path
        d="M19 44L75 88L131 44"
        fill="none"
        stroke="var(--nuit)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="75" cy="88" r="19" fill="var(--or)" stroke="var(--nuit)" strokeWidth="3" />
      <polygon points={X_POINTS} fill="var(--nuit)" transform="translate(64 78.8) scale(0.106)" />
      <path d={sparkle(124, 30, 13)} fill="var(--or)" stroke="var(--nuit)" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}
