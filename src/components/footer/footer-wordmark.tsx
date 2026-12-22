import { WORDMARK_LETTERS, WORDMARK_VIEWBOX, WORDMARK_X_CORE } from "@/components/brand/wordmark-paths";
import { RevealOnView } from "@/components/motion/reveal-on-view";
import type { StyleWithVars } from "@/lib/css";

/** Durée de l'entrée (footer.css) : 9 lettres décalées de 60 ms, 1 s chacune, puis l'étincelle. */
const INTRO_MS = 1800;

/** Hauteur des capitales dans le cadre du mot. */
const CAP = Number(WORDMARK_VIEWBOX.split(" ")[3]);

/**
 * Zone de survol de chaque lettre : de la moitié de l'espace qui la précède à la moitié de celui
 * qui la suit, un peu plus haute que la lettre. Elle ne bouge pas quand la lettre saute :
 * la souris ne la quitte pas, la lettre ne tremble pas.
 */
const KEYS = WORDMARK_LETTERS.map((letter, index) => {
  const previous = WORDMARK_LETTERS[index - 1];
  const next = WORDMARK_LETTERS[index + 1];
  const left = previous ? (previous.x1 + letter.x0) / 2 : letter.x0 - 6;
  const right = next ? (letter.x1 + next.x0) / 2 : letter.x1 + 6;
  return { ...letter, left, width: right - left };
});

/**
 * La signature du pied de page : TRILLIONX sur toute la largeur, posé sur le filet des mentions.
 * Décoratif (le nom de la marque figure déjà dans le logo et les mentions) : masqué aux lecteurs d'écran.
 * Le SVG est rendu côté serveur ; seul le déclenchement de l'entrée passe par le navigateur.
 */
export function FooterWordmark() {
  const last = KEYS.length - 1;

  return (
    <RevealOnView className="ftr-word" introMs={INTRO_MS} threshold={0.5}>
      <svg className="ftr-word-svg" viewBox={WORDMARK_VIEWBOX} focusable="false">
        <defs>
          <radialGradient id="ftr-word-core">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="0.18" stopColor="#ffe3a3" />
            <stop offset="0.45" stopColor="#f5b443" stopOpacity="0.55" />
            <stop offset="1" stopColor="#f5b443" stopOpacity="0" />
          </radialGradient>
        </defs>
        {KEYS.map((key, index) => (
          <g
            key={index}
            className={index === last ? "ftr-key ftr-key--x" : "ftr-key"}
            style={{ "--i": index } as StyleWithVars}
          >
            <rect className="ftr-hit" x={key.left} y={-CAP * 0.1} width={key.width} height={CAP * 1.2} />
            <path className="ftr-letter" d={key.d} fillRule="evenodd" />
          </g>
        ))}
        {/* Après les lettres dans le code : l'étincelle passe devant le X et réagit à son survol (~). */}
        <g className="ftr-spark">
          <circle cx={WORDMARK_X_CORE.cx} cy={WORDMARK_X_CORE.cy} r="28" fill="url(#ftr-word-core)" />
          <circle cx={WORDMARK_X_CORE.cx} cy={WORDMARK_X_CORE.cy} r="3.6" fill="#fffaf0" />
        </g>
      </svg>
    </RevealOnView>
  );
}
