import { X_POINTS } from "@/components/brand/x-mark";
import type { StyleWithVars } from "@/lib/css";

/**
 * Le remerciement aux partenaires : la phrase en grand et, dessous, l'annonce de leurs témoignages.
 * Bleu TrillionX par défaut ; aux couleurs du produit quand son thème est passé dans style.
 */
export function Thanks({ text, style }: { text: string; style?: StyleWithVars }) {
  return (
    <div className="pa-thanks" style={style}>
      <svg className="pa-x" viewBox="0 0 208 174" aria-hidden="true" focusable="false">
        <polygon points={X_POINTS} />
      </svg>
      <p className="pa-thanks-title">
        <span>Merci à ceux</span> <span>qui nous font confiance.</span>
      </p>
      <p className="pa-thanks-text">{text}</p>
    </div>
  );
}
