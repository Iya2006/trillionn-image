import Link from "next/link";
import { X_POINTS } from "@/components/brand/x-mark";
import { Film } from "@/components/film/film";
import { FilmScenes } from "@/components/film/film-scenes";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { contactHref } from "@/config/site";
import type { StyleWithVars } from "@/lib/css";
import { ToolStrip } from "./tool-strip";

/**
 * Accueil « studio » : la promesse, centrée, puis le film qui montre nos métiers à l'œuvre
 * et, dessous, les outils que nous utilisons.
 * Le fond est un ciel, de la nuit au lever du jour, aux couleurs de la palette. Son seul décor est le X
 * du logo, très grand et ton sur ton, qui s'ouvre derrière le titre et dont le film cache le centre.
 */

/** Le titre, une phrase par ligne. La dernière est écrite en bleu clair. */
const TITLE = ["Faites décoller", "votre entreprise.", "On s’occupe du moteur."];

export function StudioHero() {
  return (
    <section className="sh" aria-labelledby="sh-title" data-fab-hide>
      <div className="wrap sh-inner">
        <div className="sh-head">
          <p className="sh-eyebrow">Studio digital à Conakry</p>
          <h1 id="sh-title" className="sh-title">
            {TITLE.map((line, index) => (
              <span key={line} className="sh-line" style={{ "--i": index } as StyleWithVars}>
                {/* L'espace sépare les phrases pour les lecteurs d'écran et la copie du texte. */}
                <span>{line} </span>
              </span>
            ))}
          </h1>
          <p className="sh-lead">
            Nous concevons vos sites web, vos applications, vos logiciels de gestion et vos automatisations, sur mesure.
            Et nous réalisons les films qui les font connaître.
          </p>
          <div className="sh-actions">
            <Link className="btn btn-light" href={contactHref}>
              Démarrer un projet
              <span className="btn-arrow" aria-hidden="true">
                <ArrowUpRightIcon />
              </span>
            </Link>
          </div>
        </div>

        <div className="sh-film">
          <div className="sh-field" aria-hidden="true">
            <svg className="sh-x" viewBox="0 0 208 174" focusable="false">
              <defs>
                {/* Net au-dessus du film, effacé en haut et dans la lumière de l'horizon : les bras montent
                    comme deux faisceaux. */}
                <linearGradient id="sh-x-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--pervenche)" stopOpacity="0" />
                  <stop offset="0.27" stopColor="var(--pervenche)" stopOpacity="0.2" />
                  <stop offset="0.42" stopColor="var(--pervenche)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={X_POINTS} fill="url(#sh-x-fill)" />
            </svg>
          </div>
          <Film>
            <FilmScenes />
          </Film>
        </div>

        <ToolStrip />
      </div>
    </section>
  );
}
