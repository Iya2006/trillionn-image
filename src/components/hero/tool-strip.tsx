import { tools } from "@/content/tools";

/**
 * Sous le film : les outils que nous utilisons, en une rangée de logos d'une seule couleur.
 * Le nom écrit à côté de chaque logo dit de quel outil il s'agit : le logo est décoratif.
 * La phrase d'introduction nomme la liste pour les lecteurs d'écran. Elle précise qu'il s'agit
 * d'outils utilisés, pas de clients ni de partenaires.
 */
export function ToolStrip() {
  return (
    <div className="sh-tools">
      <p id="sh-tools-title" className="sh-tools-title">
        Les outils que nous utilisons
      </p>
      {/* role="list" : Safari retire la sémantique de liste quand les puces sont masquées. */}
      <ul className="sh-tools-list" role="list" aria-labelledby="sh-tools-title">
        {tools.map((tool) => (
          <li key={tool.name} className="sh-tool">
            {tool.logo && (
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">
                <path d={tool.logo} />
              </svg>
            )}
            {tool.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
