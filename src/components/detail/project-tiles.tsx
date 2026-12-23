import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { projectThemeVars, type Project } from "@/content/projects";

/**
 * Des réalisations en tuiles, aux couleurs de chaque produit : son écran (ou l'image de son film),
 * son nom et ce qu'il est. Le nom est le lien vers la page du projet ; il s'étend sur toute la tuile.
 */
export function ProjectTiles({ projects }: { projects: Project[] }) {
  // Deux tuiles prennent chacune la moitié de la page : leur image doit être plus grande qu'à trois.
  const wide = projects.length < 3 ? "35rem" : "23rem";
  return (
    <ul className="pt-grid" role="list">
      {projects.map((project) => {
        const image = project.shot ?? { src: project.film.poster, width: project.film.width, height: project.film.height };
        return (
          <li key={project.slug} className="pt-item">
            <article className="pt-card">
              <div className="pt-visual" style={projectThemeVars(project.theme)}>
                <span className="pt-sector">{project.sector}</span>
                <div className="pt-screen">
                  <div className="wk-screen-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                  <Image
                    src={image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    sizes={`(min-width: 82rem) ${wide}, (min-width: 48rem) 42vw, 80vw`}
                  />
                </div>
              </div>
              <h3 className="pt-name">
                <Link className="pt-link" href={`/realisations/${project.slug}`}>
                  {project.name}
                  <ArrowRightIcon />
                </Link>
              </h3>
              <p className="pt-kind">{project.kind}</p>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
