import type { ReactNode } from "react";
import { X_POINTS } from "@/components/brand/x-mark";
import { NovaRoom } from "@/components/illustrations/nova-room";
import type { StyleWithVars } from "@/lib/css";

/**
 * Les dessins des cartes du pied de page, au format 200 × 320 : un objet par métier, aux couleurs de
 * la palette. Le nom du métier est écrit au-dessus (footer.css) : les dessins commencent à 84.
 * Au repos, seul le haut de chaque carte dépasse du bandeau ; le reste se découvre au survol.
 */

const BLANC = "#ffffff";
const BRUME = "#e6ecf6";
const CIEL = "#c3d3e8";
const AZUR = "#9ab6da";
const VIF = "#5a86c2";
const BLEU = "var(--accent)";
const NUIT = "var(--nuit)";

function Face({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 320" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** Une coche, centrée en (x, y). */
function Check({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <path
      d={`M${x - 4} ${y}l2.8 2.8 5.4-5.8`}
      fill="none"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Sites web : la page d'accueil d'un site, coupée par le bord de la carte. */
export function WebFace() {
  return (
    <Face>
      <rect x="18" y="84" width="260" height="212" rx="12" fill={BLANC} />
      <g fill={CIEL}>
        <circle cx="33" cy="98" r="3" />
        <circle cx="43" cy="98" r="3" />
        <circle cx="53" cy="98" r="3" />
        <rect x="70" y="92" width="150" height="12" rx="6" fill={BRUME} />
      </g>
      <rect x="32" y="122" width="118" height="13" rx="4" fill={NUIT} />
      <rect x="32" y="141" width="82" height="13" rx="4" fill={NUIT} />
      <rect x="32" y="166" width="66" height="20" rx="10" fill={BLEU} />
      <rect x="44" y="174" width="42" height="4" rx="2" fill={BLANC} />
      <NovaRoom x={32} y={202} width={246} height={80} />
    </Face>
  );
}

/** Applications web : un espace client, avec son activité et ses dossiers. */
export function AppFace() {
  const rows = [246, 270, 294];

  return (
    <Face>
      <rect x="18" y="84" width="164" height="136" rx="12" fill={BLANC} />
      <rect x="32" y="99" width="46" height="6" rx="3" fill={AZUR} />
      <rect x="32" y="112" width="84" height="14" rx="4" fill={NUIT} />
      <rect x="138" y="99" width="30" height="14" rx="7" fill={BRUME} />
      <path d="M32 190L56 174L80 181L106 157L132 164L168 138V204H32Z" fill={BRUME} />
      <path
        d="M32 190L56 174L80 181L106 157L132 164L168 138"
        fill="none"
        stroke={BLEU}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="168" cy="138" r="5" fill={BLEU} stroke={BLANC} strokeWidth="2.5" />

      <rect x="18" y="230" width="164" height="110" rx="12" fill={BLANC} />
      {rows.map((y) => (
        <g key={y}>
          <circle cx="40" cy={y + 5} r="7" fill={CIEL} />
          <rect x="54" y={y} width="56" height="5" rx="2.5" fill={NUIT} />
          <rect x="54" y={y + 8} width="36" height="4" rx="2" fill={CIEL} />
          <rect x="140" y={y - 1} width="28" height="12" rx="6" fill={BRUME} />
        </g>
      ))}
    </Face>
  );
}

/** Applications mobiles : une commande suivie sur la carte, jusqu'au bouton. */
export function MobileFace() {
  return (
    <Face>
      <rect x="38" y="84" width="124" height="270" rx="24" fill={NUIT} />
      <rect x="44" y="90" width="112" height="258" rx="18" fill={BLANC} />
      <rect x="84" y="97" width="32" height="8" rx="4" fill={NUIT} />
      <rect x="52" y="116" width="96" height="92" rx="12" fill={BRUME} />
      <path d="M52 156H148M92 116V208M52 192L148 134" fill="none" stroke={BLANC} strokeWidth="7" />
      <path
        d="M68 190V156H124V136"
        fill="none"
        stroke={BLEU}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="68" cy="190" r="5" fill={BLANC} stroke={BLEU} strokeWidth="3" />
      <path d="M124 142c-7-7-10-11-10-16a10 10 0 0 1 20 0c0 5-3 9-10 16Z" fill={BLEU} />
      <circle cx="124" cy="126" r="3.6" fill={BLANC} />
      <rect x="54" y="220" width="64" height="8" rx="4" fill={NUIT} />
      <rect x="54" y="234" width="44" height="6" rx="3" fill={CIEL} />
      <path d="M56 256H144" stroke={CIEL} strokeWidth="3" strokeLinecap="round" />
      <path d="M56 256H112" stroke={BLEU} strokeWidth="3" strokeLinecap="round" />
      <circle cx="112" cy="256" r="5" fill={BLEU} stroke={BLANC} strokeWidth="2" />
      <rect x="54" y="272" width="92" height="24" rx="12" fill={BLEU} />
      <rect x="78" y="282" width="44" height="4" rx="2" fill={BLANC} />
    </Face>
  );
}

/** Logiciels de gestion : les ventes de la semaine, et le stock en dessous. */
export function GestionFace() {
  const bars = [30, 46, 38, 60, 52, 78];
  const stock = [
    { y: 246, fill: 92 },
    { y: 268, fill: 60 },
    { y: 290, fill: 24 },
  ];

  return (
    <Face>
      <rect x="18" y="84" width="164" height="140" rx="12" fill={BRUME} />
      <rect x="32" y="99" width="40" height="6" rx="3" fill={AZUR} />
      <rect x="32" y="111" width="70" height="13" rx="4" fill={NUIT} />
      {bars.map((height, index) => (
        <rect
          key={height}
          x={32 + index * 23.6}
          y={212 - height}
          width="18"
          height={height}
          rx="4"
          fill={index === bars.length - 1 ? BLEU : AZUR}
        />
      ))}
      {stock.map((line) => (
        <g key={line.y}>
          <rect x="18" y={line.y} width="46" height="6" rx="3" fill={NUIT} />
          <rect x="80" y={line.y} width="102" height="6" rx="3" fill={BRUME} />
          <rect x="80" y={line.y} width={line.fill} height="6" rx="3" fill={line.fill < 30 ? NUIT : BLEU} />
        </g>
      ))}
    </Face>
  );
}

/** Les trois branches du scénario : du déclencheur vers chaque tâche. */
const AUTO_TASKS = [150, 202, 254];

/** Automatisation et CRM : une commande arrive, trois tâches partent. Le signal court au survol. */
export function AutoFace() {
  return (
    <Face>
      <path d={AUTO_TASKS.map((y) => `M36 128V${y + 20}H52`).join("")} fill="none" stroke={VIF} strokeWidth="2.5" />
      {AUTO_TASKS.map((y, index) => (
        <path
          key={y}
          className="pile-flow"
          style={{ "--d": index } as StyleWithVars}
          d={`M36 128V${y + 20}H52`}
          pathLength={1}
          fill="none"
          stroke={BLANC}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}

      <rect x="18" y="84" width="164" height="46" rx="12" fill={BLANC} />
      <rect x="28" y="95" width="24" height="24" rx="7" fill={BRUME} />
      <path
        d="M33 102h3l1.6 9h8.4l1.8-6.4H37"
        fill="none"
        stroke={BLEU}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="62" y="98" width="72" height="7" rx="3.5" fill={NUIT} />
      <rect x="62" y="110" width="46" height="5" rx="2.5" fill={AZUR} />

      {AUTO_TASKS.map((y, index) => (
        <g key={y}>
          <rect x="52" y={y} width="130" height="40" rx="11" fill={BLANC} />
          <rect x="64" y={y + 12} width={[58, 48, 64][index]} height="6" rx="3" fill={NUIT} />
          <rect x="64" y={y + 23} width={[36, 42, 30][index]} height="5" rx="2.5" fill={CIEL} />
          <circle cx="164" cy={y + 20} r="9" fill={BLEU} />
          <Check x={164} y={y + 20} color={BLANC} />
        </g>
      ))}
    </Face>
  );
}

/**
 * Étude de rebond, image par image : le premier exercice de tout animateur.
 * Positions calculées sur deux paraboles (vitesse horizontale constante), mêmes points que l'animation
 * de la balle dans footer.css (pile-ball-*). La balle attend au départ ; les images suivantes
 * s'estompent le long de sa trajectoire.
 */
const GHOSTS = [
  { x: 52.6, y: 72.5 },
  { x: 61, y: 112.4 },
  { x: 68, y: 161, squash: true },
  { x: 79.9, y: 125.8 },
  { x: 102, y: 100 },
  { x: 126, y: 134.3 },
  { x: 134, y: 161, squash: true },
  { x: 148, y: 132 },
];

/** Images clés sur la barre de temps : départ, rebond, sommet, rebond, arrivée. */
const KEYS = [52, 81, 116, 149, 164];

/** Motion design : la balle rebondit pour de vrai quand la carte est survolée. */
export function MotionFace() {
  return (
    <Face>
      <g transform="translate(6 46)">
        <rect x="12" y="171" width="164" height="2" rx="1" fill={BLANC} fillOpacity={0.7} />
        {GHOSTS.map((ghost, index) =>
          ghost.squash ? (
            <ellipse key={index} cx={ghost.x} cy="165" rx="13" ry="7" fill={BLANC} fillOpacity={0.95 - index * 0.08} />
          ) : (
            <circle key={index} cx={ghost.x} cy={ghost.y} r="10" fill={BLANC} fillOpacity={0.95 - index * 0.08} />
          ),
        )}
        <g className="pile-ball-x">
          <g className="pile-ball-y">
            <circle className="pile-ball" cx="40" cy="50" r="10" fill="var(--marine)" />
          </g>
        </g>
      </g>

      <rect x="18" y="236" width="164" height="46" rx="12" fill={BLANC} />
      <circle cx="37" cy="259" r="9" fill={NUIT} />
      <path d="M34.6 254.8v8.4l6.6-4.2Z" fill={BLANC} />
      <rect x="54" y="257.5" width="114" height="3" rx="1.5" fill={CIEL} />
      {KEYS.map((x) => (
        <rect key={x} x={x - 1.5} y="255.5" width="7" height="7" rx="1.4" fill={BLEU} transform={`rotate(45 ${x + 2} 259)`} />
      ))}
      <g className="pile-play">
        <rect x="52.8" y="245" width="2.4" height="28" rx="1.2" fill={NUIT} />
      </g>
    </Face>
  );
}

/** La dernière carte mène au contact : le X de la marque, en grand. */
export function ContactFace() {
  return (
    <Face>
      <polygon points={X_POINTS} fill={VIF} transform="translate(18 86) scale(0.788)" />
      <circle cx="164" cy="262" r="19" fill={BLANC} />
      <path
        d="M157.5 268.5L170.5 255.5M160 255.5H170.5V266"
        fill="none"
        stroke={BLEU}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Face>
  );
}
