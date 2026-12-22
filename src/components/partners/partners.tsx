import Image from "next/image";
import { type Partner, partners as published } from "@/content/partners";
import { type Project, projects, projectThemeVars } from "@/content/projects";
import type { StyleWithVars } from "@/lib/css";
import { Thanks } from "./thanks";

/** Sous le « Merci » : la place des témoignages, avant et après les premiers. */
const COMING = "Leurs témoignages arrivent : ce qui a changé dans leur travail, raconté avec leurs mots.";
const SPEAKING = "Ils racontent ce qui a changé dans leur travail, avec leurs mots.";

/** La couleur du logiciel, pour ses pastilles et ses guillemets ; le texte reste nuit et ardoise. */
function accent(project: Project): StyleWithVars {
  return { "--p-accent": project.theme.accent };
}

/** Les partenaires d'un logiciel ; tant qu'aucun n'est publié, leur place est annoncée. */
function Names({ partners }: { partners: readonly Partner[] }) {
  if (partners.length === 0) return <p className="pa-soon">Premiers noms à venir</p>;

  return (
    <ul className="pa-names" role="list">
      {partners.map((partner) => (
        <li key={partner.name} className="pa-name-item">
          {partner.logo && (
            // Le nom est écrit juste à côté : le logo n'a pas besoin de texte de remplacement.
            <Image
              className="pa-logo"
              src={partner.logo.src}
              alt=""
              width={partner.logo.width}
              height={partner.logo.height}
              sizes="44px"
            />
          )}
          <span>
            <span className="pa-name">{partner.name}</span>
            {partner.place && <span className="pa-place">{partner.place}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Les témoignages : les mots du partenaire, puis qui parle ; sur l'accueil, le logiciel concerné. */
function Voices({ partners, withProduct }: { partners: readonly Partner[]; withProduct: boolean }) {
  return (
    <div className="pa-voices">
      {partners.map((partner) => {
        const { testimonial } = partner;
        if (!testimonial) return null;
        const project = projects.find((candidate) => candidate.slug === partner.product);
        const detail = [testimonial.role, testimonial.author ? partner.name : partner.place].filter(Boolean).join(", ");
        return (
          <figure key={partner.name} className="pa-voice" style={project && accent(project)}>
            {/* Le guillemet français ouvrant, dessiné pour tenir exactement sa place. */}
            <svg className="pa-mark" viewBox="0 0 34 24" aria-hidden="true" focusable="false">
              <path
                d="M15 3 6 12l9 9M28 3l-9 9 9 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <blockquote className="pa-quote">
              {testimonial.quote.split(/\n\s*\n/).map((paragraph) => (
                <p key={paragraph}>{paragraph.trim()}</p>
              ))}
            </blockquote>
            <figcaption className="pa-who">
              <span className="pa-author">{testimonial.author ?? partner.name}</span>
              {detail && <span className="pa-detail">{detail}</span>}
              {withProduct && project && (
                <span className="pa-chip">
                  <span className="pa-dot" aria-hidden="true" />
                  {project.name}
                </span>
              )}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/**
 * Accueil et page Réalisations : qui utilise chaque logiciel, notre « Merci », puis les témoignages.
 * La section est toujours présente : un nom ou un témoignage qui manque a déjà sa place, annoncée comme telle.
 */
export function Partners({ list = published }: { list?: readonly Partner[] }) {
  const voices = list.filter((partner) => partner.testimonial);
  const speaking = voices.length > 0;

  return (
    <section id="partenaires" className="sec pa" aria-labelledby="partners-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="partners-title" className="sec-title">
            <span>Ils l’utilisent.</span> <span>{speaking ? "Ils en parlent." : "La parole est à eux."}</span>
          </h2>
          <p className="sec-lead">
            {speaking
              ? "Leurs mots, cités avec leur accord."
              : "Boutiques, pharmacies, écoles : voici ceux qui travaillent avec nos logiciels, et bientôt ce qu’ils en disent."}
          </p>
        </div>
        <div className="pa-duo">
          <div className="pa-roll">
            {projects.map((project) => (
              <div key={project.slug} className="pa-group" style={accent(project)}>
                <h3 className="pa-product">
                  <span className="pa-dot" aria-hidden="true" />
                  {project.name}
                  <span className="pa-sector">
                    <span className="sr-only">, </span>
                    {project.sector}
                  </span>
                </h3>
                <Names partners={list.filter((partner) => partner.product === project.slug)} />
              </div>
            ))}
          </div>
          <Thanks text={speaking ? SPEAKING : COMING} />
        </div>
        {speaking && <Voices partners={voices} withProduct />}
      </div>
    </section>
  );
}

/** Page d'un logiciel : ceux qui l'utilisent et notre « Merci » à ses couleurs, puis leurs témoignages. */
export function ProductPartners({ project, list = published }: { project: Project; list?: readonly Partner[] }) {
  const own = list.filter((partner) => partner.product === project.slug);
  const voices = own.filter((partner) => partner.testimonial);
  const speaking = voices.length > 0;

  return (
    <section className="dt-sec pa pa--product" style={accent(project)} aria-labelledby="dt-partenaires">
      <div className="wrap">
        <div className="pa-duo">
          <div className="pa-users">
            <h2 id="dt-partenaires" className="dt-title">
              Ils utilisent {project.name}
            </h2>
            <Names partners={own} />
          </div>
          <Thanks text={speaking ? SPEAKING : COMING} style={projectThemeVars(project.theme)} />
        </div>
        {speaking && <Voices partners={voices} withProduct={false} />}
      </div>
    </section>
  );
}
