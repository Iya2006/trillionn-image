"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FilmLabel } from "@/components/projects/film-label";
import { FilmPlayer } from "@/components/projects/film-player";
import { ProjectProof } from "@/components/projects/project-proof";
import { ArrowRightIcon } from "@/components/ui/icons";
import { projectCategories, projectThemeVars, projects, type Project, type ProjectCategory } from "@/content/projects";
import { universeLabels, universeVars } from "@/content/universes";

type Filter = ProjectCategory | "all";

/** Seuls les secteurs qui ont au moins une réalisation deviennent des filtres. */
const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Tous les projets" },
  ...projectCategories.filter((category) => projects.some((project) => project.category === category.key)),
];

function count(n: number) {
  return `${n} réalisation${n > 1 ? "s" : ""} affichée${n > 1 ? "s" : ""}`;
}

/** Le logiciel à l'écran, en perspective sur un fond à ses couleurs. Sans capture, l'image de son film. */
function WorkScreen({ project, featured }: { project: Project; featured: boolean }) {
  const { shot, film } = project;
  const image = shot ?? { src: film.poster, width: film.width, height: film.height, alt: "" };
  return (
    <div className="wk-screen">
      <div className="wk-screen-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={featured ? "(min-width: 82rem) 56rem, 90vw" : "(min-width: 82rem) 34rem, (min-width: 48rem) 45vw, 90vw"}
      />
    </div>
  );
}

/**
 * Les réalisations, classées par secteur : des filtres (boutons à bascule) et une grille de grandes cartes.
 * Quand le nombre de cartes affichées est impair, la première prend toute la largeur.
 * Le nombre de résultats est annoncé aux lecteurs d'écran après chaque filtre.
 */
export function WorkGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  // Les cartes ne s'animent qu'après un choix du visiteur, jamais au chargement.
  const [filtered, setFiltered] = useState(false);
  const shown = filter === "all" ? projects : projects.filter((project) => project.category === filter);
  const odd = shown.length % 2 === 1;

  return (
    <section className="wk" aria-labelledby="wk-title">
      <div className="wrap">
        <div className="wk-head">
          <h2 id="wk-title" className="wk-title">
            Nos logiciels en service
          </h2>
          <div className="wk-filters" role="group" aria-label="Filtrer par secteur">
            {FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                className="wk-chip"
                aria-pressed={filter === item.key}
                onClick={() => {
                  setFilter(item.key);
                  setFiltered(true);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">
          {count(shown.length)}
        </p>

        <ul className="wk-grid" role="list" data-filtered={filtered || undefined}>
          {shown.map((project, index) => {
            const featured = odd && index === 0;
            return (
              <li key={project.slug} className={`wk-item${featured ? " wk-item--featured" : ""}`}>
                <article className="wk-card" aria-labelledby={`wk-${project.slug}`}>
                  <div className="wk-visual" style={projectThemeVars(project.theme)}>
                    <span className="wk-sector">{project.sector}</span>
                    <WorkScreen project={project} featured={featured} />
                    <FilmPlayer film={project.film} name={project.name} className="wk-film">
                      <FilmLabel project={project} />
                    </FilmPlayer>
                  </div>
                  <div className="wk-text">
                    <div>
                      <h3 id={`wk-${project.slug}`} className="wk-name">
                        {project.name}
                      </h3>
                      <p className="wk-kind">{project.kind}</p>
                    </div>
                    <p className="wk-promise">{project.promise}</p>
                    <ProjectProof project={project} />
                    <ul className="wk-tags" role="list" aria-label="Métiers mobilisés">
                      {project.universes.map((universe) => (
                        <li key={universe} style={universeVars(universe)}>
                          {universeLabels[universe]}
                        </li>
                      ))}
                    </ul>
                    <Link className="btn-link wk-more" href={`/realisations/${project.slug}`}>
                      Découvrir {project.name}
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
