import { PlayIcon } from "@/components/ui/icons";
import type { Project } from "@/content/projects";

/**
 * Pastille de lecture posée en bas de l'image d'aperçu, sans rien masquer du film.
 * Le nom du produit n'est lu que par les lecteurs d'écran.
 */
export function FilmLabel({ project }: { project: Project }) {
  return (
    <span className="rl-film-label">
      <span className="rl-play" aria-hidden="true">
        <PlayIcon />
      </span>
      <span className="rl-film-text">
        <span className="rl-film-cta">
          Voir le film<span className="sr-only"> de {project.name}</span>
        </span>
        <span className="rl-film-time">{project.film.duration}</span>
      </span>
    </span>
  );
}
