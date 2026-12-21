import Image from "next/image";
import { projectThemeVars, projects } from "@/content/projects";
import type { StyleWithVars } from "@/lib/css";

/** Du fond vers l'avant : le dernier écran posé est celui du premier projet de la galerie. */
const STACK = [...projects].reverse();

/**
 * En-tête des réalisations : les écrans des logiciels, posés les uns sur les autres comme sur un bureau,
 * chacun avec son nom. Décoratif : la galerie juste en dessous donne les mêmes images avec leur description.
 * Caché sur téléphone, où la galerie commence aussitôt.
 */
export function WorkStack() {
  return (
    <div className="ws" aria-hidden="true">
      {STACK.map((project, index) => {
        const image = project.shot ?? { src: project.film.poster, width: project.film.width, height: project.film.height };
        // L'écran du premier plan est la plus grande image de l'en-tête (LCP) : chargé tout de suite, en priorité.
        const front = index === STACK.length - 1;
        return (
          <div
            key={project.slug}
            className={`ws-win ws-win--${index + 1}`}
            style={{ ...projectThemeVars(project.theme), "--i": index } as StyleWithVars}
          >
            <div className="wk-screen-bar">
              <i />
              <i />
              <i />
            </div>
            <Image
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              // Pile cachée sous 48rem : le téléphone ne télécharge que la plus petite version de l'image.
              sizes="(width < 48rem) 1px, 28rem"
              loading={front ? "eager" : undefined}
              fetchPriority={front ? "high" : undefined}
            />
          </div>
        );
      })}
      {STACK.map((project, index) => (
        <span
          key={project.slug}
          className={`ws-tag ws-tag--${index + 1}`}
          style={{ ...projectThemeVars(project.theme), "--i": STACK.length + index } as StyleWithVars}
        >
          {project.name}
        </span>
      ))}
    </div>
  );
}
