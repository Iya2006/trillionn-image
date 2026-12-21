import { CheckIcon } from "@/components/ui/icons";
import { processSteps } from "@/content/process";
import type { StyleWithVars } from "@/lib/css";

/**
 * Moments d'une animation, en pourcentage du temps où la section reste épinglée :
 * l'élément apparaît entre a et b, puis disparaît entre c et d.
 * dx, dy et s règlent d'où il arrive (décalage et échelle de départ).
 */
type Moment = { a?: number; b?: number; c?: number; d?: number; dx?: string; dy?: string; s?: number };

/** Classe et variables CSS d'un élément animé au défilement (voir process.css). */
function moment({ a, b, c, d, dx, dy, s }: Moment, className: string, extra: StyleWithVars = {}) {
  const style: StyleWithVars = { ...extra };
  if (a !== undefined) style["--a"] = `${a}%`;
  if (b !== undefined) style["--b"] = `${b}%`;
  if (c !== undefined) style["--c"] = `${c}%`;
  if (d !== undefined) style["--d"] = `${d}%`;
  if (dx !== undefined) style["--dx"] = dx;
  if (dy !== undefined) style["--dy"] = dy;
  if (s !== undefined) style["--s"] = s;
  const kind = a === undefined ? "pc-o" : c === undefined ? "pc-a" : "pc-ao";
  return { className: `${className} ${kind}`, style };
}

/** Un trait de maquette fil de fer, tracé de gauche à droite entre a et a + 4 %. */
function sketch(a: number, className: string) {
  return { className: `${className} pc-d`, style: { "--a": `${a}%`, "--b": `${a + 4}%` } as StyleWithVars };
}

/** Chaque étape occupe un quart du parcours ; son texte se fond à l'entrée et à la sortie. */
function stepMoment(index: number, count: number) {
  const slot = 100 / count;
  const start = index * slot;
  const end = start + slot;
  const fade = slot * 0.24;
  return {
    a: index === 0 ? undefined : start,
    b: index === 0 ? undefined : start + fade,
    c: index === count - 1 ? undefined : end - fade,
    d: index === count - 1 ? undefined : end,
  };
}

const NOTES = [
  { text: "Photos des chantiers", color: "var(--or)", rotate: "-5deg" },
  { text: "Devis en ligne", color: "var(--motion)", rotate: "3deg" },
  { text: "Avis des clients", color: "var(--gestion)", rotate: "-2deg" },
];

const TASKS = ["Mise en page", "Formulaire de devis", "Tests sur téléphone"];

const CARD_COLORS = ["var(--gestion)", "var(--motion)", "var(--web)"];

/** La page d'accueil du site d'exemple, version finale. */
function NovaPage() {
  return (
    <div className="nv-ui">
      <div {...moment({ a: 50, b: 53, dy: "0" }, "nv-nav")}>
        <span className="nv-logo">
          <b />
          Atelier Nova
        </span>
        <span className="nv-links">
          <i />
          <i />
          <i />
        </span>
        <span className="nv-contact">Contact</span>
      </div>
      <div {...moment({ a: 50, b: 54, dy: "0", s: 0.97 }, "nv-hero")}>
        <div className="nv-copy">
          <span {...moment({ a: 53, b: 56 }, "nv-chip")}>Rénovation intérieure</span>
          <span {...moment({ a: 54, b: 58 }, "nv-title")}>Votre intérieur, rénové sans stress.</span>
          <span {...moment({ a: 56, b: 60 }, "nv-cta")}>
            <span className="nv-cta-btn">Demander un devis</span>
          </span>
        </div>
        <span {...moment({ a: 52, b: 56, dy: "0", s: 0.9 }, "nv-photo")}>
          <i className="nv-sun" />
          <i className="nv-hill" />
        </span>
      </div>
      <div className="nv-cards">
        {CARD_COLORS.map((color, k) => (
          <span key={color} {...moment({ a: 58 + k, b: 61 + k }, "nv-card", { "--k": color })}>
            <b />
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

/** La même page en maquette fil de fer, tracée trait par trait. */
function NovaWireframe() {
  return (
    <div {...moment({ c: 52, d: 58, dy: "0" }, "nv-wire")}>
      <div className="nv-nav">
        <span {...sketch(27, "nv-w nv-w-logo")} />
        <span className="nv-links">
          <i {...sketch(28, "nv-w")} />
          <i {...sketch(28.5, "nv-w")} />
          <i {...sketch(29, "nv-w")} />
        </span>
        <span {...sketch(29.5, "nv-w nv-w-pill")} />
      </div>
      <div {...sketch(30, "nv-hero nv-w-hero")}>
        <div className="nv-copy">
          <span {...sketch(31, "nv-w nv-w-chip")} />
          <span {...sketch(32, "nv-w nv-w-line")} />
          <span {...sketch(33, "nv-w nv-w-line nv-w-line--short")} />
          <span {...sketch(34, "nv-w nv-w-btn")} />
        </div>
        <span {...sketch(32.5, "nv-w-photo")} />
      </div>
      <div className="nv-cards">
        {[0, 1, 2].map((k) => (
          <span key={k} {...sketch(35 + k * 1.5, "nv-w-card")} />
        ))}
      </div>
    </div>
  );
}

/**
 * Le projet d'exemple, de la première conversation à la première demande de devis.
 * Sans animation, seul l'état final est montré : le site en ligne, sur ordinateur et téléphone.
 */
function ProjectStory() {
  return (
    <div className="pc-visual" aria-hidden="true">
      <div className="pc-canvas">
        {/* Écouter : la conversation et les premières notes */}
        <div {...moment({ c: 19, d: 24 }, "pc-brief")}>
          <p className="pc-bubble pc-bubble--client">
            <small>Atelier Nova</small>
            On veut plus de demandes de devis.
          </p>
          <p {...moment({ a: 3, b: 7 }, "pc-bubble pc-bubble--studio")}>
            <small>TrillionX</small>
            Qui sont vos clients, et où vous cherchent-ils&#8239;?
          </p>
          <ul className="pc-notes">
            {NOTES.map((note, k) => (
              <li
                key={note.text}
                {...moment({ a: 8 + k * 2.5, b: 12 + k * 2.5, s: 0.6 }, "pc-note", {
                  "--note": note.color,
                  "--r": note.rotate,
                })}
              >
                {note.text}
              </li>
            ))}
          </ul>
        </div>

        {/* Concevoir, réaliser, lancer : le site prend forme */}
        <div {...moment({ a: 22, b: 30, dy: "1.5em", s: 0.94 }, "pc-browser")}>
          <div className="pc-bar">
            <i />
            <i />
            <i />
            <span className="pc-url">
              <span {...moment({ c: 49, d: 52 }, "pc-url-draft")}>Maquette</span>
              <span {...moment({ a: 51, b: 54, c: 76, d: 79 }, "pc-url-draft")}>Version de travail</span>
              <span {...moment({ a: 78, b: 82 }, "pc-url-live")}>
                <b />
                votre-entreprise.fr
              </span>
            </span>
          </div>
          <div className="pc-page">
            <NovaPage />
            <NovaWireframe />
          </div>
        </div>

        <span {...moment({ a: 40, b: 43, s: 1.8, dy: "0", c: 50, d: 53 }, "pc-stamp")}>
          <CheckIcon />
          Maquette validée
        </span>

        <div {...moment({ a: 55, b: 59, dy: "1em", c: 75, d: 78 }, "pc-progress")}>
          <b>Avancement</b>
          <ul>
            {TASKS.map((task, k) => (
              <li key={task}>
                <span {...moment({ a: 61 + k * 5, b: 63 + k * 5, dy: "0", s: 0.3 }, "pc-done")}>
                  <CheckIcon />
                </span>
                {task}
              </li>
            ))}
          </ul>
          <span className="pc-meter">
            <i className="pc-fill" style={{ "--a": "58%", "--b": "73%" } as StyleWithVars} />
          </span>
        </div>

        <div {...moment({ a: 61, b: 64, c: 75, d: 78 }, "pc-comment")}>
          <span className="pc-avatar">AN</span>
          <p>
            <small>Atelier Nova</small>
            Le bouton devis, un peu plus grand&#8239;?
          </p>
          <span {...moment({ a: 67, b: 70, dy: "0", s: 0.5 }, "pc-fixed")}>
            <CheckIcon />
            Fait
          </span>
        </div>

        <div {...moment({ a: 79, b: 87, dx: "4em", dy: "0" }, "pc-phone")}>
          <div className="pc-phone-screen">
            <span className="nv-logo">
              <b />
              Atelier Nova
            </span>
            <span className="nv-photo">
              <i className="nv-sun" />
              <i className="nv-hill" />
            </span>
            <span className="pc-phone-title">Votre intérieur, rénové sans stress.</span>
            <span className="nv-cta-btn">Demander un devis</span>
          </div>
        </div>

        <div {...moment({ a: 88, b: 93, dy: "1em", s: 0.92 }, "pc-toast")}>
          <span className="pc-toast-icon">
            <CheckIcon />
          </span>
          <span className="pc-toast-text">
            <b>Nouvelle demande de devis</b>
            <small>Reçue à l’instant via votre site</small>
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * La méthode en quatre étapes. Sur un écran assez haut, la section s'épingle : le défilement fait
 * avancer les étapes, et un projet d'exemple se construit à côté, de la première conversation à la
 * première demande de devis. Sans animations au défilement (navigateur ancien, animations réduites,
 * écran bas), les étapes s'affichent en liste, à côté du projet terminé.
 */
export function Process() {
  return (
    <section id="methode" className="sec pc" aria-labelledby="process-title" data-fab-hide>
      <div className="wrap">
        <div className="sec-head">
          <h2 id="process-title" className="sec-title">
            <span>Du premier échange</span> <span>à la mise en ligne.</span>
          </h2>
          <p className="sec-lead">
            Quatre étapes, avec des points réguliers&#8239;: vous savez toujours où en est votre projet.
          </p>
        </div>
      </div>

      <div className="pc-track">
        <div className="wrap pc-stage">
          <div className="pc-side">
            <ol className="pc-tabs" aria-hidden="true">
              {processSteps.map((step, index) => {
                const slot = 100 / processSteps.length;
                return (
                  <li
                    key={step.title}
                    className="pc-tab"
                    style={{ "--a": `${index * slot}%`, "--d": `${(index + 1) * slot}%` } as StyleWithVars}
                  >
                    <span className="pc-tab-n">{String(index + 1).padStart(2, "0")}</span>
                    <span className="pc-tab-label">{step.title}</span>
                    <i className="pc-tab-bar" />
                  </li>
                );
              })}
            </ol>

            <ol className="pc-steps" role="list">
              {processSteps.map((step, index) => (
                <li key={step.title} {...moment(stepMoment(index, processSteps.length), "pc-step")}>
                  <span className="pc-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3 className="pc-title">{step.title}</h3>
                  <p className="pc-text">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="pc-show">
            <ProjectStory />
            <p className="pc-caption">
              Illustration&#8239;: le site d’une entreprise de rénovation, de la première conversation à la première
              demande de devis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
