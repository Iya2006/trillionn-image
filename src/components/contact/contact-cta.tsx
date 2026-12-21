import { phoneHref, site, whatsappHref } from "@/config/site";

/** Rubans qui convergent vers l'étincelle, côté droit. Ils se tracent au défilement. */
const RIBBONS = [
  { key: "web", d: "M-20 70C300 40 700 250 1010 250" },
  { key: "app", d: "M-20 170C320 150 700 250 1010 250" },
  { key: "motion", d: "M-20 265C300 262 700 250 1010 250" },
  { key: "mobile", d: "M-20 360C320 380 700 250 1010 250" },
  { key: "gestion", d: "M-20 455C300 480 700 250 1010 250" },
];

export function ContactCta() {
  return (
    <section id="contact" className="cta" aria-labelledby="cta-title">
      <div className="wrap cta-in">
        <h2 id="cta-title" className="cta-title">
          Un projet en tête&#8239;?
          <br />
          Parlons-en.
        </h2>
        <p className="cta-lead">
          Racontez-nous ce que vous voulez construire. Nous revenons vers vous avec des questions précises et une
          première piste.
        </p>
        <div className="cta-actions">
          <a className="btn btn-primary" href={`mailto:${site.email}?subject=${encodeURIComponent("Nouveau projet")}`}>
            Écrire un e-mail
          </a>
          <a className="btn btn-ghost" href={phoneHref(site.phones[0])}>
            Appeler
          </a>
          {site.whatsapp && (
            <a className="btn btn-ghost" href={whatsappHref()} rel="noopener">
              WhatsApp
            </a>
          )}
        </div>
      </div>

      {/* Après le texte dans le code : sur petit écran, l'illustration passe sous les boutons. */}
      <svg
        className="cta-art"
        viewBox="0 0 1200 500"
        preserveAspectRatio="xMaxYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="cta-glow">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="0.18" stopColor="#ffe3a3" />
            <stop offset="0.45" stopColor="#f5b443" stopOpacity="0.5" />
            <stop offset="1" stopColor="#f5b443" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g fill="none" strokeLinecap="round" strokeWidth="9">
          {RIBBONS.map((ribbon) => (
            <path key={ribbon.key} className="cta-ribbon" d={ribbon.d} stroke={`var(--${ribbon.key})`} pathLength={1} />
          ))}
          <path className="cta-ribbon" d="M1010 250H1220" stroke="var(--or)" pathLength={1} />
        </g>
        <circle className="cta-spark" cx="1010" cy="250" r="120" fill="url(#cta-glow)" />
        <circle cx="1010" cy="250" r="9" fill="#fffdf7" />
      </svg>
    </section>
  );
}
