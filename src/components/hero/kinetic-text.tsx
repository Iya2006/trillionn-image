import { Fragment, type ReactNode } from "react";
import type { StyleWithVars } from "@/lib/css";

/**
 * Découpe un texte en lettres animables en CSS (indice --i pour le décalage).
 * Purement visuel : le parent doit être masqué aux lecteurs d'écran et fournir le texte lisible.
 */
export function KineticText({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = text.split(" ");
  const nodes: ReactNode[] = [];
  let index = offset;

  for (let w = 0; w < words.length; w++) {
    const letters: ReactNode[] = [];
    for (const letter of words[w] ?? "") {
      letters.push(
        <span key={index} className="kt-char" style={{ "--i": index } as StyleWithVars}>
          {letter}
        </span>,
      );
      index++;
    }
    if (w > 0) nodes.push(<Fragment key={`space-${w}`}> </Fragment>);
    nodes.push(
      <span key={`word-${w}`} className="kt-word">
        {letters}
      </span>,
    );
  }

  return <>{nodes}</>;
}
