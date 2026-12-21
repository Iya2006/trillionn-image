import Image from "next/image";
import { AlertIcon, CheckIcon, CloseIcon } from "@/components/ui/icons";
import type {
  DetailGroup,
  DetailModule,
  DetailNote,
  DetailPart,
  DetailPoint,
  DetailShot,
  ProjectDetails,
} from "@/content/details";
import type { StyleWithVars } from "@/lib/css";

type Theme = StyleWithVars;

/**
 * Le détail d'un produit, d'après sa brochure : en bref, les difficultés ou les profils,
 * avant et après, le circuit, les modules (dépliables), puis l'accès et la sécurité.
 * Chaque bloc est une section de la page (.dt-sec), aux couleurs du produit (--p-…) ;
 * une section absente de la brochure n'est pas affichée. Tout le texte vient de la fiche
 * (src/content/details/) : rien n'est écrit ici.
 */
export function ProductDetails({ details, theme }: { details: ProjectDetails; theme: Theme }) {
  return (
    <>
      <Overview overview={details.overview} theme={theme} />
      {details.cards && <Cards cards={details.cards} theme={theme} />}
      {details.comparison && <Comparison comparison={details.comparison} theme={theme} />}
      {details.flow && <Flow flow={details.flow} theme={theme} />}
      <Modules modules={details.modules} theme={theme} />
      {details.access && <Access access={details.access} theme={theme} />}
    </>
  );
}

function Overview({ overview, theme }: { overview: ProjectDetails["overview"]; theme: Theme }) {
  return (
    <section className="dt-sec" aria-labelledby="dt-bref" style={theme}>
      <div className="wrap">
        <h2 id="dt-bref" className="dt-title">
          {overview.title}
        </h2>
        <p className="pd-brief">{overview.text}</p>
        {overview.pillars && (
          <ul className="pd-pillars" role="list">
            {overview.pillars.map((pillar) => (
              <li key={pillar.title}>
                <h3 className="pd-pillar-title">{pillar.title}</h3>
                <p>{pillar.text}</p>
              </li>
            ))}
          </ul>
        )}
        <ul className="pd-facts" role="list">
          {overview.facts.map((fact) => (
            <li key={fact}>
              <span className="pd-tick" aria-hidden="true">
                <CheckIcon />
              </span>
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Des cartes titrées, à côté du titre de la section : les difficultés du quotidien, les profils. */
function Cards({ cards, theme }: { cards: NonNullable<ProjectDetails["cards"]>; theme: Theme }) {
  return (
    <section className="dt-sec" aria-labelledby="dt-cartes" style={theme}>
      <div className="wrap dt-split">
        <div className="dt-head">
          <h2 id="dt-cartes" className="dt-title">
            {cards.title}
          </h2>
          {cards.lead && <p className="dt-lead">{cards.lead}</p>}
        </div>
        <ul className="pd-access" role="list">
          {cards.items.map((item) => (
            <li key={item.title}>
              <h3 className="pd-access-title">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Avant et après, dans un vrai tableau ; sur petit écran, chaque ligne devient une carte. */
function Comparison({ comparison, theme }: { comparison: NonNullable<ProjectDetails["comparison"]>; theme: Theme }) {
  // Les titres des colonnes, repris en étiquette dans chaque carte quand l'en-tête est masqué.
  const labels: StyleWithVars = {
    "--pd-before": JSON.stringify(comparison.before),
    "--pd-after": JSON.stringify(comparison.after),
  };

  return (
    <section className="dt-sec" aria-labelledby="dt-pourquoi" style={theme}>
      <div className="wrap">
        <div className="dt-head dt-head--row">
          <h2 id="dt-pourquoi" className="dt-title">
            {comparison.title}
          </h2>
          {comparison.lead && <p className="dt-lead">{comparison.lead}</p>}
        </div>
        <div className="pd-compare-wrap">
          <table className="pd-compare" aria-labelledby="dt-pourquoi" style={labels}>
            <thead>
              <tr>
                <th scope="col">{comparison.before}</th>
                <th scope="col">{comparison.after}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.before}>
                  <th scope="row">
                    <span className="pd-cell">
                      <span className="pd-mark pd-mark--no" aria-hidden="true">
                        <CloseIcon />
                      </span>
                      <span>{row.before}</span>
                    </span>
                  </th>
                  <td>
                    <span className="pd-cell">
                      <span className="pd-mark pd-mark--yes" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <span>{row.after}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/**
 * Le circuit, en boucle : trois étapes en haut, trois en bas dans l'autre sens, la dernière
 * ramenant à la première. Sur un écran étroit, les étapes se suivent de haut en bas.
 * La boucle n'est dessinée que pour six étapes ; sinon la liste reste verticale.
 */
function Flow({ flow, theme }: { flow: NonNullable<ProjectDetails["flow"]>; theme: Theme }) {
  const loop = flow.steps.length === 6;

  return (
    <section className="dt-sec pd-flow" aria-labelledby="dt-circuit" style={theme}>
      <div className="wrap">
        <div className="dt-head dt-head--row">
          <h2 id="dt-circuit" className="dt-title">
            {flow.title}
          </h2>
          <p className="dt-lead">{flow.lead}</p>
        </div>
        <div className="pd-circuit">
          <ol className={`pd-loop${loop ? " pd-loop--6" : ""}`} role="list" data-core={flow.core}>
            {flow.steps.map((step, index) => (
              <li key={step.title} className="pd-step">
                <div className="pd-node">
                  <span className="pd-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <p className="pd-node-title">{step.title}</p>
                  <p className="pd-node-text">{step.text}</p>
                </div>
                {step.via && <p className="pd-via">{step.via}</p>}
                {step.branch && (
                  <div className="pd-branch">
                    <p className="pd-via">{step.branch.via}</p>
                    <div className="pd-node pd-node--branch">
                      <p className="pd-node-title">{step.branch.title}</p>
                      <p className="pd-node-text">{step.branch.text}</p>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
        <p className="pd-flow-caption">{flow.caption}</p>
        <div className="pd-strengths">
          <h3 className="pd-strengths-title">{flow.strengths.title}</h3>
          <ul className="pd-strengths-list" role="list">
            {flow.strengths.items.map((item) => (
              <li key={item.title}>
                <p className="pd-strength-title">{item.title}</p>
                <p className="pd-strength-text">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Modules({ modules, theme }: { modules: ProjectDetails["modules"]; theme: Theme }) {
  const [one, many] = modules.unit ?? ["module", "modules"];

  return (
    <section className="dt-sec" aria-labelledby="dt-modules" style={theme}>
      <div className="wrap">
        <div className="dt-head dt-head--row">
          <h2 id="dt-modules" className="dt-title">
            {modules.title}
          </h2>
          <p className="dt-lead">{modules.lead}</p>
        </div>
        <div className="pd-families">
          {modules.families.map((family) => (
            <div key={family.title} className="pd-family">
              <div className="pd-family-head">
                <h3 className="pd-family-title">{family.title}</h3>
                <p className="pd-family-count">
                  {family.modules.length} {family.modules.length > 1 ? many : one}
                </p>
                {family.lead && <p className="pd-family-lead">{family.lead}</p>}
              </div>
              <div className="faq">
                {family.modules.map((module) => (
                  <Module key={module.number} module={module} unit={one} />
                ))}
              </div>
            </div>
          ))}
        </div>
        {modules.note && <p className="pd-note">{modules.note}</p>}
      </div>
    </section>
  );
}

/** « fiche » devient « Fiche », pour annoncer le numéro aux lecteurs d'écran. */
function upperFirst(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Une capture en hauteur : un téléphone, un panier, un reçu. */
function isTall(shot: DetailShot) {
  return shot.height > shot.width * 1.2;
}

/** Un module : son nom et sa ligne de sommaire ; ouvert, son détail, ses captures et ses pages « suite ». */
function Module({ module, unit }: { module: DetailModule; unit: string }) {
  const shots = module.shots ?? [];
  // Plusieurs captures en hauteur se rangent côte à côte plutôt que l'une sous l'autre.
  const pair = shots.length > 1 && shots.every(isTall);

  return (
    <details className="faq-item pd-mod">
      {/* Les espaces entre les éléments séparent les mots lus par les lecteurs d'écran ; la mise en page les ignore. */}
      <summary className="faq-q pd-q">
        <span className="pd-q-num">
          <span className="sr-only">{upperFirst(unit)} </span>
          {module.number}
        </span>{" "}
        <span className="pd-q-text">
          <span className="pd-q-title">
            {module.title}
            {module.badge && (
              <>
                {" "}
                <span className="pd-badge">{module.badge}</span>
              </>
            )}
          </span>{" "}
          <span className="pd-q-sum">{module.summary}</span>
        </span>
      </summary>
      <div className={`faq-a pd-a${shots.length > 0 ? " pd-a--shots" : ""}`}>
        <div className="pd-a-copy">
          {module.intro && <p className="pd-intro">{module.intro}</p>}
          {module.groups.map((group, index) => (
            <Group key={group.title ?? index} group={group} />
          ))}
          {module.steps && (
            <ol className="pd-steps" role="list">
              {module.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="pd-step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <p className="pd-key-title">{step.title}</p>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          )}
          {module.keyPoints && (
            <div className="pd-keys">
              <p className="pd-keys-title">{module.keyTitle ?? "À retenir"}</p>
              <Points points={module.keyPoints} />
            </div>
          )}
          {module.notes?.map((note) => <Note key={note.title} note={note} />)}
        </div>
        {shots.length > 0 && (
          <div className={`pd-a-shots${pair ? " pd-a-shots--pair" : ""}`}>
            {shots.map((shot) => (
              <Shot
                key={shot.src}
                shot={shot}
                sizes={pair ? "(min-width: 64rem) 18rem, 45vw" : "(min-width: 82rem) 38rem, (min-width: 64rem) 46vw, 90vw"}
              />
            ))}
          </div>
        )}
        {module.parts?.map((part) => <Part key={part.title} part={part} />)}
      </div>
    </details>
  );
}

/** Le repère d'un bloc : la croix pour l'avant, l'alerte pour les risques, la coche pour l'après. */
const TONE_MARK = {
  before: { className: "pd-mark--no", icon: <CloseIcon /> },
  risk: { className: "pd-mark--risk", icon: <AlertIcon /> },
  after: { className: "pd-mark--yes", icon: <CheckIcon /> },
} as const;

function Group({ group }: { group: DetailGroup }) {
  const mark = group.tone && TONE_MARK[group.tone];

  return (
    <div className={`pd-group${group.tone ? ` pd-group--${group.tone}` : ""}`}>
      {group.title && (
        <p className="pd-group-title">
          {mark && (
            <span className={`pd-mark ${mark.className}`} aria-hidden="true">
              {mark.icon}
            </span>
          )}
          {group.title}
        </p>
      )}
      {group.text && <p className="pd-group-text">{group.text}</p>}
      {group.items && (
        <ul className="pd-items" role="list">
          {group.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Points({ points }: { points: DetailPoint[] }) {
  return (
    <ul className="pd-keys-list" role="list">
      {points.map((point) => (
        <li key={point.title}>
          <p className="pd-key-title">
            {point.tag && (
              <>
                <span className="pd-tag">{point.tag}</span>{" "}
              </>
            )}
            {point.title}
          </p>
          <p>{point.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Note({ note }: { note: DetailNote }) {
  return (
    <div className="pd-callout">
      <p className="pd-callout-title">{note.title}</p>
      <p>{note.text}</p>
    </div>
  );
}

/**
 * Une page « suite » de la brochure : ses captures côte à côte, puis ses points, son tableau, son encadré.
 * Une capture seule se place à côté de ce qui l'accompagne, comme dans la brochure.
 */
function Part({ part }: { part: DetailPart }) {
  const shots = part.shots ?? [];
  const single = shots.length === 1 && Boolean(part.points || part.table || part.note);
  // Sur grand écran, les captures partagent une rangée à la même hauteur (32rem au plus) :
  // chacune y prend une largeur proportionnelle à son format. Sur téléphone, deux captures
  // en hauteur par ligne, une capture large sur toute la ligne.
  const total = shots.reduce((sum, shot) => sum + shot.width / shot.height, 0);
  const rowHeight = Math.min(32, (80 - 1.5 * (shots.length - 1)) / total);
  const sizesOf = (shot: DetailShot) => {
    if (single) return "(min-width: 82rem) 38rem, (min-width: 64rem) 46vw, 92vw";
    const format = shot.width / shot.height;
    return `(min-width: 82rem) ${Math.ceil(format * rowHeight)}rem, (min-width: 48rem) ${Math.ceil((92 * format) / total)}vw, ${isTall(shot) ? 46 : 92}vw`;
  };

  return (
    <div className={`pd-part${single ? " pd-part--single" : ""}`}>
      <h4 className="pd-part-title">{part.title}</h4>
      {shots.length > 0 && (
        <div className="pd-part-shots">
          {shots.map((shot) => (
            <Shot key={shot.src} shot={shot} sizes={sizesOf(shot)} />
          ))}
        </div>
      )}
      {part.points && (
        <div className="pd-part-points">
          <Points points={part.points} />
        </div>
      )}
      {part.table && (
        <div className="pd-table-wrap">
          <table className="pd-table">
            <thead>
              <tr>
                <th scope="col">{part.table.head[0]}</th>
                <th scope="col">{part.table.head[1]}</th>
              </tr>
            </thead>
            <tbody>
              {part.table.rows.map(([name, text]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {part.note && <Note note={part.note} />}
    </div>
  );
}

function Access({ access, theme }: { access: NonNullable<ProjectDetails["access"]>; theme: Theme }) {
  return (
    <section className="dt-sec" aria-labelledby="dt-acces" style={theme}>
      <div className="wrap dt-split">
        <div className="dt-head">
          <h2 id="dt-acces" className="dt-title">
            {access.title}
          </h2>
          <p className="dt-lead">{access.lead}</p>
          {access.shot && <Shot shot={access.shot} sizes="(min-width: 82rem) 30rem, (min-width: 64rem) 36vw, 90vw" />}
        </div>
        <ul className="pd-access" role="list">
          {access.items.map((item) => (
            <li key={item.title}>
              <h3 className="pd-access-title">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Une capture, dans une fenêtre de logiciel (sauf gros plan), chargée seulement quand on l'approche.
 * Une capture en hauteur (un téléphone, un reçu) garde une largeur raisonnable.
 */
function Shot({ shot, sizes }: { shot: DetailShot; sizes: string }) {
  const tall = isTall(shot);
  // Le format de la capture, pour les rangées de captures de même hauteur.
  const format: StyleWithVars = { "--r": Number((shot.width / shot.height).toFixed(3)) };
  const image = (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
    />
  );

  return (
    <figure
      className={`pd-shot${shot.bare ? " pd-shot--bare" : ""}${shot.compact ? " pd-shot--compact" : ""}${tall ? " pd-shot--tall" : ""}`}
      style={format}
    >
      {shot.bare ? (
        <div className="pd-shot-frame">{image}</div>
      ) : (
        <div className="rl-shot">
          <div className="rl-shot-bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          {image}
        </div>
      )}
      {shot.caption && <figcaption className="pd-shot-caption">{shot.caption}</figcaption>}
    </figure>
  );
}
