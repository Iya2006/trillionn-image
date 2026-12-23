import { X_POINTS } from "@/components/brand/x-mark";
import { NovaRoom } from "@/components/illustrations/nova-room";
import type { StyleWithVars } from "@/lib/css";
import { MORPH_CIRCLE } from "./shapes";

/**
 * Les scènes du film TrillionX, rendues côté serveur : du HTML et du SVG, sans image ni vidéo.
 * Toutes les mesures sont dans une « toile » de 1 280 × 720 où 1em vaut 10 px (voir film.css) :
 * le film garde ses proportions à toutes les tailles, comme une vidéo.
 * Les écrans montrés sont des maquettes de démonstration, pas des projets clients.
 */

const tone = (id: "web" | "app" | "mobile" | "gestion" | "motion"): StyleWithVars => ({
  "--c": `var(--${id})`,
  "--c-fg": `var(--${id}-fg)`,
  "--c-ink": `var(--${id}-ink)`,
  "--c-soft": `var(--${id}-soft)`,
  "--c-clair": `var(--${id}-clair)`,
});

function SceneCopy({
  label,
  lines,
  chips,
  className = "",
}: {
  label: string;
  lines: [string, string];
  chips?: string[];
  className?: string;
}) {
  return (
    <div className={`scn-copy ${className}`}>
      <p className="scn-label">{label}</p>
      <p className="scn-title">
        <span className="scn-line">
          <span>{lines[0]}</span>
        </span>
        <span className="scn-line scn-hl">
          <span>{lines[1]}</span>
        </span>
      </p>
      {chips && (
        <ul className="scn-chips">
          {chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Cursor({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 16 22" aria-hidden="true">
      <path d="M1 1v17.5l4.6-4.4 3 6.6 3-1.3-3-6.4h6.2Z" fill="#fff" stroke="var(--nuit)" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.4 3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---- 0. Ouverture : les six métiers se croisent au X ---- */

const RIBBONS = [
  { key: "mobile", d: "M83.1 493.2C235.3 369.7 404.7 270.3 556.9 146.8" },
  { key: "gestion", d: "M146.8 556.9C270.3 404.7 369.7 235.3 493.2 83.1" },
  { key: "web", d: "M65.4 164.4C225.6 280 414.4 360 574.6 475.6" },
  { key: "app", d: "M114.9 114.9C252.8 252.8 387.2 387.2 525.1 525.1" },
  { key: "motion", d: "M164.4 65.4C280 225.6 360 414.4 475.6 574.6" },
  { key: "auto", d: "M40 336C210 332 430 308 600 304" },
] as const;

function IntroScene() {
  return (
    <div className="scn scn-dark scn-intro" data-scene="intro">
      <svg className="intro-art" viewBox="0 0 640 640" aria-hidden="true">
        <defs>
          <linearGradient id="film-x-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#d9e2ea" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
          <radialGradient id="film-light">
            <stop offset="0" stopColor="#e1cbd7" stopOpacity="0.8" />
            <stop offset="0.3" stopColor="#c38eb4" stopOpacity="0.4" />
            <stop offset="0.62" stopColor="#86a8cf" stopOpacity="0.16" />
            <stop offset="1" stopColor="#86a8cf" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* La lumière du jour qui se lève, derrière les rubans et le X. */}
        <circle className="intro-light" cx="320" cy="320" r="300" fill="url(#film-light)" />
        <g className="intro-ribbons" fill="none" strokeLinecap="round" strokeWidth="13">
          {RIBBONS.map((ribbon) => (
            <path key={ribbon.key} className="intro-ribbon" d={ribbon.d} stroke={`var(--${ribbon.key}-clair)`} />
          ))}
        </g>
        <polygon className="intro-x" points={X_POINTS} transform="translate(226.4 241.7) scale(0.9)" fill="url(#film-x-fill)" />
      </svg>
      <p className="intro-tag">
        <span>Six métiers.</span> <span>Un seul studio.</span>
      </p>
    </div>
  );
}

/* ---- 1. Sites web ---- */

function WebScene() {
  return (
    <div className="scn scn-light scn-web" data-scene="web" style={tone("web")}>
      <SceneCopy
        label="Sites web"
        lines={["Des sites qui", "attirent vos clients."]}
        chips={["Rapides", "Adaptés au mobile", "Bien référencés"]}
      />

      <div className="web-stage">
        <div className="web-browser">
          <div className="br-bar">
            <i />
            <i />
            <i />
            <span className="br-url">votre-entreprise.fr</span>
          </div>
          <div className="br-page">
            <div className="br-nav">
              <span className="br-logo">
                <b />
                Atelier Nova
              </span>
              <span className="br-links">
                <i />
                <i />
                <i />
              </span>
              <span className="br-contact">Contact</span>
            </div>
            <div className="br-hero">
              <div className="br-copy">
                <span className="br-chip">Rénovation intérieure</span>
                <p className="br-title">
                  Votre intérieur,
                  <br />
                  rénové sans stress.
                </p>
                <span className="br-text">
                  <i />
                  <i />
                </span>
                <span className="br-btns">
                  <span className="br-btn">Demander un devis</span>
                  <span className="br-btn2">Nos chantiers</span>
                </span>
              </div>
              <div className="br-visual">
                <NovaRoom className="br-room" />
                <span className="br-badge">
                  <Check />
                  Devis sous 48 h
                </span>
              </div>
            </div>
            <div className="br-cards">
              {[0, 1, 2].map((card) => (
                <span key={card} className="br-card">
                  <b />
                  <i />
                  <i />
                </span>
              ))}
            </div>
          </div>
          <Cursor className="web-cursor" />
        </div>
        <div className="web-toast">
          <span className="toast-icon">
            <Check />
          </span>
          <span className="toast-text">
            <b>Nouvelle demande de devis</b>
            <small>Reçue à l’instant via votre site</small>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---- 2. Applications web ---- */

const CHART = "0,120 58,104 116,112 174,80 232,92 290,58 348,66 406,38 464,46 520,20";

function AppScene() {
  return (
    <div className="scn scn-dark scn-app" data-scene="app" style={tone("app")}>
      <SceneCopy label="Applications web" lines={["Vos équipes,", "un seul outil en ligne."]} className="scn-copy--center" />

      <div className="app-stage">
        <div className="app-win">
          <aside className="app-side">
            <span className="app-logo" />
            {[0, 1, 2, 3, 4].map((item) => (
              <span key={item} className={`app-item${item === 0 ? " is-on" : ""}`}>
                <b />
                <i />
              </span>
            ))}
          </aside>
          <div className="app-main">
            <div className="app-top">
              <span className="app-h">Tableau de bord</span>
              <span className="app-search" />
              <span className="app-avatar" />
            </div>
            <div className="app-kpis">
              {[
                { label: "Commandes", value: 128 },
                { label: "Clients actifs", value: 342 },
                { label: "Livraisons du jour", value: 57 },
              ].map((kpi) => (
                <div key={kpi.label} className="app-kpi">
                  <span className="kpi-label">{kpi.label}</span>
                  <b className="kpi-value" data-to={kpi.value}>
                    {kpi.value}
                  </b>
                  <svg className="kpi-spark" viewBox="0 0 60 20" aria-hidden="true">
                    <polyline points="0,16 12,12 24,14 36,7 48,9 60,3" fill="none" />
                  </svg>
                </div>
              ))}
            </div>
            <div className="app-row">
              <div className="app-chart">
                <span className="app-chart-h">Activité de la semaine</span>
                <svg viewBox="0 0 520 160" preserveAspectRatio="none" aria-hidden="true">
                  <g className="chart-grid">
                    <line x1="0" y1="40" x2="520" y2="40" />
                    <line x1="0" y1="80" x2="520" y2="80" />
                    <line x1="0" y1="120" x2="520" y2="120" />
                  </g>
                  <polygon className="chart-area" points={`${CHART} 520,160 0,160`} />
                  <polyline className="chart-line" points={CHART} fill="none" />
                  <circle className="chart-dot" cx="520" cy="20" r="6" />
                </svg>
              </div>
              <ul className="app-tasks">
                {["Valider le devis", "Préparer la livraison", "Relancer le client", "Clôturer la semaine"].map((task, index) => (
                  <li key={task} className={index === 0 ? "is-done" : index === 2 ? "is-done is-checking" : undefined}>
                    <span className="task-box">
                      <i className="task-fill" />
                      <Check />
                    </span>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- 3. Applications mobiles ---- */

function MobileScene() {
  return (
    <div className="scn scn-light scn-mobile" data-scene="mobile" style={tone("mobile")}>
      <SceneCopy
        label="Applications mobiles"
        lines={["Votre service,", "dans leur poche."]}
        chips={["Android", "iOS", "Même hors ligne"]}
      />

      <div className="mob-stage">
        <div className="mob-phone mob-phone--back">
          <div className="mob-screen">
            <p className="trk-title">Votre commande</p>
            <svg className="trk-map" viewBox="0 0 250 230" aria-hidden="true">
              <path
                className="trk-streets"
                d="M-6 60 256 26M-6 142 256 108M-6 214 256 180M52-6 80 236M148-6 176 236M98 56l72 128"
              />
              <path className="trk-route" d="M34 209 77 203 60 51 153 39 163 121" />
              <circle className="trk-start" cx="34" cy="209" r="8" />
              <circle className="trk-end" cx="163" cy="121" r="10" />
            </svg>
            <ul className="trk-steps">
              {["Commande reçue", "En préparation", "Prête au comptoir"].map((step) => (
                <li key={step}>
                  <b />
                  {step}
                </li>
              ))}
            </ul>
            <span className="trk-btn">Itinéraire</span>
          </div>
        </div>
        <div className="mob-phone">
          <div className="mob-screen">
            <div className="mob-status">
              <span>9:41</span>
              <i />
            </div>
            <p className="mob-hello">Bonjour,</p>
            <p className="mob-q">que voulez-vous faire ?</p>
            <div className="mob-tiles">
              {["Commander", "Suivre", "Payer", "Aide"].map((tile) => (
                <span key={tile} className="mob-tile">
                  <b />
                  {tile}
                </span>
              ))}
            </div>
            <p className="mob-sec">Commandes récentes</p>
            <ul className="mob-list">
              {[0, 1, 2].map((row) => (
                <li key={row}>
                  <b />
                  <span>
                    <i />
                    <i />
                  </span>
                  <em />
                </li>
              ))}
            </ul>
            <div className="mob-tabbar">
              <i className="is-on" />
              <i />
              <i />
              <i />
            </div>
            <div className="mob-notif">
              <span className="mob-notif-icon" />
              <span>
                <b>Commande prête</b>
                <small>Elle vous attend au comptoir.</small>
              </span>
            </div>
            <span className="mob-tap" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- 4. Logiciels de gestion ---- */

const STOCK = [
  { name: "Paracétamol 500 mg", cat: "Antalgique", q: 0.82 },
  { name: "Amoxicilline 1 g", cat: "Antibiotique", q: 0.86, alert: true },
  { name: "Vitamine C 1 000 mg", cat: "Complément", q: 0.64 },
  { name: "Ibuprofène 400 mg", cat: "Anti-inflammatoire", q: 0.47 },
  { name: "Sérum physiologique", cat: "Soin", q: 0.9 },
];

const SALES = [0.42, 0.6, 0.5, 0.78, 0.66, 0.92, 0.72];

function GestionScene() {
  return (
    <div className="scn scn-light scn-gestion" data-scene="gestion" style={tone("gestion")}>
      <SceneCopy label="Logiciels de gestion" lines={["Fini les cahiers.", "Tout est suivi."]} className="scn-copy--right" />

      <div className="st-stage">
        <div className="st-win">
          <div className="st-head">
            <b>Stock</b>
            <span className="st-filters">
              <i className="is-on">Tous</i>
              <i>Ruptures</i>
              <i>À commander</i>
            </span>
            <span className="st-search" />
          </div>
          <div className="st-row st-th">
            <span>Produit</span>
            <span>Catégorie</span>
            <span>Quantité</span>
            <span>État</span>
          </div>
          {STOCK.map((item) => (
            <div key={item.name} className={`st-row${item.alert ? " st-alert" : ""}`}>
              {item.alert && <i className="st-flag" />}
              <span className="st-name">{item.name}</span>
              <span className="st-cat">{item.cat}</span>
              <span className="st-qty">
                <i style={{ "--q": item.q } as StyleWithVars} />
              </span>
              <span className="st-state">
                {item.alert ? (
                  <>
                    <em className="st-pill st-pill--low">Stock bas</em>
                    <em className="st-pill st-pill--ordered">Commandé</em>
                  </>
                ) : (
                  <em className="st-pill">En stock</em>
                )}
              </span>
            </div>
          ))}
        </div>

        <div className="st-ticket">
          <b>Pharmacie du Centre</b>
          <span className="st-tline">
            <i />
            <i />
          </span>
          <span className="st-tline">
            <i />
            <i />
          </span>
          <span className="st-tline">
            <i />
            <i />
          </span>
          <span className="st-total">
            Total <strong>{"245\u202f000\u00a0GNF"}</strong>
          </span>
          <span className="st-barcode" />
        </div>

        <div className="st-sales">
          <span className="st-sales-h">Ventes du jour</span>
          <span className="st-bars">
            {SALES.map((value, index) => (
              <i key={index} style={{ "--v": value } as StyleWithVars} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---- 5. Motion design ---- */

const TRACKS = [
  { name: "Position", keys: [0.06, 0.3, 0.56, 0.84] },
  { name: "Échelle", keys: [0.12, 0.44, 0.72] },
  { name: "Rotation", keys: [0.2, 0.52, 0.9] },
  { name: "Couleur", keys: [0.08, 0.38, 0.64, 0.94] },
];

function MotionScene() {
  return (
    <div
      className="scn scn-deep scn-motion"
      data-scene="motion"
      style={{ ...tone("motion"), "--c": "var(--motion-clair)", "--c-fg": "var(--nuit)" } as StyleWithVars}
    >
      <div className="ed-win">
        <div className="ed-top">
          <i />
          <i />
          <i />
          <span className="ed-file">film-trillionx.anim</span>
          <span className="ed-render">Exporter</span>
        </div>
        <div className="ed-body">
          <div className="ed-canvas">
            <SceneCopy label="Motion design" lines={["Votre idée,", "en mouvement."]} />
            <div className="ed-art">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <path className="ed-shape" d={MORPH_CIRCLE} />
              </svg>
              <span className="ed-box">
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
          <div className="ed-curve">
            <span className="ed-panel-h">Courbe de vitesse</span>
            <svg viewBox="0 0 200 160" aria-hidden="true">
              <g className="ed-curve-grid">
                <line x1="20" y1="140" x2="180" y2="140" />
                <line x1="20" y1="20" x2="20" y2="140" />
              </g>
              <line className="ed-handle" x1="20" y1="140" x2="92" y2="140" />
              <line className="ed-handle" x1="180" y1="20" x2="128" y2="20" />
              <path className="ed-bezier" d="M20 140C92 140 128 20 180 20" />
              <circle className="ed-knob" cx="92" cy="140" r="5" />
              <circle className="ed-knob" cx="128" cy="20" r="5" />
              <circle className="ed-runner" cx="20" cy="140" r="6" />
            </svg>
          </div>
        </div>
        <div className="ed-timeline">
          <div className="ed-ruler">
            {Array.from({ length: 13 }, (_, tick) => (
              <i key={tick} />
            ))}
          </div>
          {TRACKS.map((track) => (
            <div key={track.name} className="ed-track">
              <span>{track.name}</span>
              <span className="ed-lane">
                {track.keys.map((key) => (
                  <i key={key} style={{ "--k": key } as StyleWithVars} />
                ))}
              </span>
            </div>
          ))}
          <span className="ed-playhead" />
        </div>
      </div>
    </div>
  );
}

/* ---- Fin : sur mesure, puis l'invitation ---- */

const OUTRO_WORD = "Sur mesure.";

function OutroScene() {
  return (
    <div className="scn scn-outro" data-scene="outro">
      <svg className="out-x" viewBox="0 0 208 174" aria-hidden="true">
        <polygon points={X_POINTS} />
      </svg>
      {/* « Sur mesure. », avec sa cote dessous, comme sur un plan. */}
      <div className="out-measure">
        <p className="out-word">
          {Array.from(OUTRO_WORD).map((char, index) => (
            <span key={index} className="out-char">
              {char === " " ? "\u00a0" : char}
            </span>
          ))}
        </p>
        <span className="out-line" />
      </div>
      <div className="out-end">
        <p className="out-title">
          <span className="scn-line">
            <span>Prêt à décoller ?</span>
          </span>
          <span className="scn-line scn-hl">
            <span>Écrivez-nous.</span>
          </span>
        </p>
        <span className="out-btn">
          Démarrer un projet
          <span className="out-arrow">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      </div>
    </div>
  );
}

export function FilmScenes() {
  return (
    <>
      <IntroScene />
      <WebScene />
      <AppScene />
      <MobileScene />
      <GestionScene />
      <MotionScene />
      <OutroScene />
    </>
  );
}
