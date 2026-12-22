import { RevealOnView } from "@/components/motion/reveal-on-view";
import { sparkle } from "@/lib/shapes";
import type { StyleWithVars } from "@/lib/css";

/**
 * « Merci » en écriture liée, d'un seul trait, dans l'ordre où la main l'écrit : dessiné pour TrillionX,
 * dans un cadre de 694 × 246. Le trait repasse exactement sur lui-même au sommet du « c ».
 */
const WORD =
  "M39.1 182.7C26.6 203 32.8 215.8 48.6 212.2C69.3 207.6 90.4 149.6 108.1 109.1C125.7 68.6 141.4 31.8 155.2 31.8C169 31.8 151.7 74.2 139.3 109.1C127 144.1 115.6 179 107.8 211.2C128.9 162.5 158.5 103.6 185.5 68.6C203.7 44.7 216.8 31.8 227.8 31.8C242.6 31.8 224.2 77.8 209.3 118.3C193.3 162.5 173.2 214 197.1 214C211.8 214 224.5 208.5 237.8 201.1C270.9 182.7 308.1 175.4 316.9 145.9C321.6 130.3 314.9 122 303.8 122C282.7 122 262.6 145.9 254.9 171.7C247.2 197.4 256.9 214 278.1 214C298.3 214 317.8 201.1 335.6 181.8C352.1 163.4 368.1 134.9 379.6 111.9C378.2 125.7 389.4 131.2 404 128.4C417.7 125.7 412.4 140.4 402.3 158.8C389.6 182.7 375.6 214 396.8 214C409.6 214 422 206.6 434.5 195.6C449.1 183.6 474.3 153.7 498.3 132.4C505.6 125.9 513.8 122 521.9 122C533.8 122 541.1 128.4 536.6 140.4C541.1 128.4 533.8 122 521.9 122C502.6 122 483.1 144.1 475.1 170.8C466.8 198.4 473.1 214 493.4 214C511.8 214 530.6 200.2 547.5 180.9C564 162.5 578 140.4 589.6 120.2C583 142.2 572.7 164.3 566.3 185.5C560.5 204.8 567 214 580.8 214C603.8 214 633.8 193.8 664.5 158.8";

/** Le bond de l'étincelle : du bout du trait jusqu'au point du « i », où elle reste. */
const HOP = "C698.5 112.8 670.5 8.5 627.4 24.5C609.4 32.5 605.4 52.5 605.4 70.5";

/** Part du trajet de l'étincelle passée à écrire (longueur du mot : 2 161, du bond : 221). */
const WRITTEN = "90.73%";

/** Durée de l'entrée (partners.css) : le mot s'écrit, l'étincelle bondit, puis s'allume. */
const INTRO_MS = 2700;

/**
 * Le remerciement aux partenaires : l'étincelle du logo écrit « Merci » et devient le point du « i ».
 * Bleu TrillionX par défaut ; aux couleurs du produit quand son thème est passé dans style.
 */
export function Thanks({ text, style }: { text: string; style?: StyleWithVars }) {
  return (
    <div className="pa-thanks" style={style}>
      <RevealOnView className="pa-merci" introMs={INTRO_MS} threshold={0.6}>
        <svg className="pa-merci-svg" viewBox="0 0 694 246" focusable="false">
          <path className="pa-ink" d={WORD} pathLength={1} />
          {/* La pointe encore chaude du trait : un court segment doré, juste derrière l'étincelle. */}
          <path className="pa-ink pa-ink--hot" d={WORD} pathLength={1} />
          <g className="pa-pen" style={{ offsetPath: `path("${WORD}${HOP}")`, "--written": WRITTEN } as StyleWithVars}>
            <path className="pa-spark" d={sparkle(0, 0, 27)} />
          </g>
        </svg>
      </RevealOnView>
      <div>
        <p className="pa-thanks-title">
          <span className="sr-only">Merci </span>à ceux qui nous font confiance.
        </p>
        <p className="pa-thanks-text">{text}</p>
      </div>
    </div>
  );
}
