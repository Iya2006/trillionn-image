import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { contactHref } from "@/config/site";
import { projectThemeVars, projects, type Project } from "@/content/projects";
import type { StyleWithVars } from "@/lib/css";
import { FilmLabel } from "./film-label";
import { FilmPlayer } from "./film-player";
import { ProjectProof } from "./project-proof";

/** En haut de page, l'image principale est chargée d'emblée et en priorité (c'est elle que l'on voit en premier). */
const EAGER = { loading: "eager", fetchPriority: "high" } as const;

/**
 * Le visuel d'un logiciel : sa capture (et sa capture sur téléphone, s'il en a une) et sa vidéo,
 * ou la vidéo seule. Sert aux cartes de l'accueil et à l'en-tête de la page du projet (priority).
 * La vidéo garde son format : vertical, ou paysage (SmartSchool).
 */
export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { film, shot, phone } = project;
  const wide = film.width > film.height;

  if (!shot) {
    return (
      <div className="rl-visual">
        <FilmPlayer film={film} name={project.name} className="rl-screen">
          <Image
            src={film.poster}
            alt=""
            width={film.width}
            height={film.height}
            sizes="(min-width: 82rem) 44rem, (min-width: 64rem) 52vw, 90vw"
            className="rl-screen-img"
            {...(priority && EAGER)}
          />
          <FilmLabel project={project} />
        </FilmPlayer>
      </div>
    );
  }

  return (
    <div className={`rl-visual rl-visual--shot${phone ? " rl-visual--phone" : ""}`}>
      <figure className="rl-shot">
        <div className="rl-shot-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes="(min-width: 82rem) 44rem, (min-width: 64rem) 52vw, 90vw"
          style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
          {...(priority && EAGER)}
        />
      </figure>
      {phone && (
        <div className="rl-phone">
          <Image
            src={phone.src}
            alt={phone.alt}
            width={phone.width}
            height={phone.height}
            sizes="(min-width: 64rem) 8rem, 5rem"
            className="rl-phone-img"
            {...(priority && { loading: "eager" })}
          />
        </div>
      )}
      <FilmPlayer film={film} name={project.name} className={`rl-reel${wide ? " rl-reel--wide" : ""}`}>
        <Image
          src={film.poster}
          alt=""
          width={film.width}
          height={film.height}
          sizes={wide ? "(min-width: 64rem) 15rem, 10rem" : "(min-width: 64rem) 12rem, 8rem"}
          className="rl-reel-img"
        />
        <FilmLabel project={project} />
      </FilmPlayer>
    </div>
  );
}

export function Projects() {
  return (
    <section id="realisations" className="sec rl" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="projects-title" className="sec-title">
            <span>Des preuves.</span> <span>Pas des promesses.</span>
          </h2>
        </div>

        <ul className="rl-deck" role="list" style={{ "--n": projects.length } as StyleWithVars}>
          {projects.map((project, index) => (
            <li key={project.slug} className="rl-item" style={{ "--i": index } as StyleWithVars}>
              <article
                className="rl-card"
                style={projectThemeVars(project.theme)}
                aria-labelledby={`rl-${project.slug}`}
              >
                <div className="rl-text">
                  <p className="rl-sector">{project.sector}</p>
                  <h3 id={`rl-${project.slug}`} className="rl-name">
                    {project.name}
                  </h3>
                  <p className="rl-promise">{project.promise}</p>
                  {/* Le lien vers la page du projet tient sur la ligne de la preuve : la carte ne grandit pas,
                      elle doit rester entière à l'écran quand les cartes s'empilent. */}
                  <div className="rl-meta">
                    <ProjectProof project={project} />
                    <Link className="btn-link rl-more" href={`/realisations/${project.slug}`}>
                      Découvrir<span className="sr-only"> {project.name}</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                  <ul className="rl-features" role="list">
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <CheckIcon />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <ProjectVisual project={project} />
              </article>
            </li>
          ))}
        </ul>

        <div className="rl-next">
          <p>Un logiciel pour votre activité, ou un film pour le présenter&#8239;?</p>
          <div className="rl-next-actions">
            <Link href="/realisations" className="btn btn-line">
              Toutes nos réalisations
            </Link>
            <Link href={contactHref} className="btn btn-dark">
              Démarrer un projet
              <span className="btn-arrow" aria-hidden="true">
                <ArrowUpRightIcon />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
