import { PauseButton } from "@/components/motion/pause-button";
import { HeroArt } from "./hero-art";
import { KineticText } from "./kinetic-text";
import { RotatingWord, type RotatingWordItem } from "./rotating-word";

const WORDS: RotatingWordItem[] = [
  { text: "site web", universe: "web" },
  { text: "application web", universe: "app" },
  { text: "application mobile", universe: "mobile" },
  { text: "logiciel de gestion", universe: "gestion" },
  { text: "vidéo motion design", universe: "motion" },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            <span className="sr-only">
              Nous créons votre site web, votre application web ou mobile, votre logiciel de gestion et votre vidéo en
              motion design.
            </span>
            <span className="hero-title-visual" aria-hidden="true">
              <span className="hero-line">
                <KineticText text="Nous créons votre" />
              </span>
              <RotatingWord words={WORDS} />
            </span>
          </h1>
          <p className="hero-lead">
            TrillionX conçoit, développe et anime les outils numériques des entreprises, du premier croquis à la mise en
            ligne.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">
              Démarrer un projet
            </a>
            <a className="btn btn-ghost" href="#realisations">
              Voir nos réalisations
            </a>
          </div>
        </div>

        <div className="hero-stage">
          <HeroArt />
          <PauseButton className="hero-pause" />
        </div>
      </div>
    </section>
  );
}
