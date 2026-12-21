import Link from "next/link";
import { Film } from "@/components/film/film";
import { FilmScenes } from "@/components/film/film-scenes";
import { ArrowUpRightIcon, PlayIcon, SparkIcon } from "@/components/ui/icons";
import { contactHref } from "@/config/site";
import type { StyleWithVars } from "@/lib/css";
import { HeroSky } from "./hero-sky";
import { ToolStrip } from "./tool-strip";

/**
 * Accueil « studio » : la promesse, centrée, entourée des six métiers en satellites,
 * puis le film qui montre nos métiers à l'œuvre et, dessous, les outils que nous utilisons.
 * Le titre lisible est donné une fois aux lecteurs d'écran ; sa version découpée en lettres est décorative.
 */

const LIFT = "décoller";

/** Un mot qui monte à son tour pendant l'entrée : « w » donne son rang. */
function Word({ w, children }: { w: number; children: string }) {
  return (
    <span className="sh-word" style={{ "--w": w } as StyleWithVars}>
      {children}
    </span>
  );
}

/** « décoller » : ses lettres sautent l'une après l'autre, puis sa trajectoire se trace. */
function Lift({ w }: { w: number }) {
  return (
    <span className="sh-word sh-lift" style={{ "--w": w } as StyleWithVars}>
      {Array.from(LIFT).map((char, index) => (
        <span key={index} className="sh-lift-char" style={{ "--i": index } as StyleWithVars}>
          {char}
        </span>
      ))}
      {/* La trajectoire du décollage, tracée sous le mot, et l'étincelle du logo à son bout. */}
      <svg className="sh-swoosh" viewBox="0 0 400 120" focusable="false">
        <path className="sh-swoosh-line" d="M13 105C80 111 230 113 319 104C336 102 350 82 357 60" pathLength={1} />
        <path
          className="sh-swoosh-spark"
          d="M372 25C373.07 34.64 377.36 38.93 387 40C377.36 41.07 373.07 45.36 372 55C370.93 45.36 366.64 41.07 357 40C366.64 38.93 370.93 34.64 372 25Z"
        />
      </svg>
    </span>
  );
}

export function StudioHero() {
  return (
    <section className="sh" aria-labelledby="sh-title" data-fab-hide>
      <div className="wrap sh-inner">
        <div className="sh-head">
          <HeroSky />

          <p className="sh-eyebrow">
            <SparkIcon />
            Studio digital à Conakry
          </p>
          <h1 id="sh-title" className="sh-title">
            <span className="sr-only">Faites décoller votre entreprise. On s’occupe du moteur.</span>
            <span className="sh-line" aria-hidden="true">
              <Word w={0}>Faites</Word> <Lift w={1} />
            </span>
            <span className="sh-line" aria-hidden="true">
              <Word w={2}>votre</Word> <Word w={3}>entreprise.</Word>
            </span>
            <span className="sh-line sh-line--accent" aria-hidden="true">
              <Word w={4}>On</Word> <Word w={5}>s’occupe</Word> <Word w={6}>du</Word> <Word w={7}>moteur.</Word>
            </span>
          </h1>
          <p className="sh-lead">
            Nous concevons vos <strong>sites web</strong>, vos <strong>applications web et mobiles</strong>, vos{" "}
            <strong>logiciels de gestion</strong> et vos <strong>automatisations</strong>, sur mesure. Et nous
            réalisons les <strong>vidéos en motion design</strong> qui les font connaître.
          </p>
          <div className="sh-actions">
            <Link className="btn btn-dark" href={contactHref}>
              Démarrer un projet
              <span className="btn-arrow" aria-hidden="true">
                <ArrowUpRightIcon />
              </span>
            </Link>
            <a className="btn btn-line" href="#film">
              Voir le film
              <PlayIcon />
            </a>
          </div>
        </div>

        <div className="sh-film">
          <Film id="film">
            <FilmScenes />
          </Film>
        </div>

        <ToolStrip />
      </div>
    </section>
  );
}
