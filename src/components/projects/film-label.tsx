import { PlayIcon } from "@/components/ui/icons";
import type { Project } from "@/content/projects";

/**
 * Pastille de lecture de la vidéo d'un produit : un triangle et la durée.
 * Ce que fait le bouton est lu par les lecteurs d'écran.
 */
export function FilmLabel({ project }: { project: Project }) {
  return (
    <span className="rl-film-label">
      <span className="rl-play" aria-hidden="true">
        <PlayIcon />
      </span>
      <span className="rl-film-time">
        <span className="sr-only">Regarder la présentation vidéo de {project.name}, </span>
        {project.film.duration}
      </span>
    </span>
  );
}
