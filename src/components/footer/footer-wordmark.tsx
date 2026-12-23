import { WORDMARK_LETTERS, WORDMARK_VIEWBOX } from "@/components/brand/wordmark-paths";
import { RevealOnView } from "@/components/motion/reveal-on-view";
import type { StyleWithVars } from "@/lib/css";

/** Durée de l'entrée (footer.css) : 9 lettres décalées de 60 ms, 1 s chacune, plus une marge. */
const INTRO_MS = 1600;

/**
 * La signature du pied de page : TRILLIONX sur toute la largeur, posé sur le filet des mentions.
 * Décoratif (le nom de la marque figure déjà dans le logo et les mentions) : masqué aux lecteurs d'écran.
 * Le SVG est rendu côté serveur ; seul le déclenchement de l'entrée passe par le navigateur.
 */
export function FooterWordmark() {
  return (
    <RevealOnView className="ftr-word" introMs={INTRO_MS} threshold={0.5} decorative>
      <svg className="ftr-word-svg" viewBox={WORDMARK_VIEWBOX} focusable="false">
        {WORDMARK_LETTERS.map((letter, index) => (
          <path
            key={letter.x0}
            className="ftr-letter"
            style={{ "--i": index } as StyleWithVars}
            d={letter.d}
            fillRule="evenodd"
          />
        ))}
      </svg>
    </RevealOnView>
  );
}
