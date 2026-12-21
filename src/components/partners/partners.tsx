import Image from "next/image";
import { type Partner, partners as published } from "@/content/partners";
import { type Project, projects } from "@/content/projects";
import type { StyleWithVars } from "@/lib/css";

/** La couleur du logiciel, pour ses pastilles et ses guillemets ; le texte reste nuit et ardoise. */
function accent(project: Project): StyleWithVars {
  return { "--p-accent": project.theme.accent };
}

function projectOf(partner: Partner) {
  return projects.find((project) => project.slug === partner.product);
}

/** Les partenaires regroupés par logiciel, dans l'ordre des réalisations. */
function byProduct(list: readonly Partner[]) {
  return projects
    .map((project) => ({ project, partners: list.filter((partner) => partner.product === project.slug) }))
    .filter((group) => group.partners.length > 0);
}

function Names({ partners }: { partners: readonly Partner[] }) {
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
        const project = projectOf(partner);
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
 * Accueil et page Réalisations : les partenaires de chaque logiciel, puis leurs témoignages.
 * Rien n'est affiché tant qu'aucun partenaire n'est publié (src/content/partners.ts).
 */
export function Partners({ list = published }: { list?: readonly Partner[] }) {
  if (list.length === 0) return null;
  const voices = list.filter((partner) => partner.testimonial);

  return (
    <section id="partenaires" className="sec pa" aria-labelledby="partners-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="partners-title" className="sec-title">
            {voices.length > 0 ? (
              <>
                <span>Ils l’utilisent.</span> <span>Ils en parlent.</span>
              </>
            ) : (
              <span>Ils l’utilisent déjà.</span>
            )}
          </h2>
          {voices.length > 0 && <p className="sec-lead">Leurs mots, cités avec leur accord.</p>}
        </div>
        <div className="pa-roll">
          {byProduct(list).map(({ project, partners }) => (
            <div key={project.slug} className="pa-group" style={accent(project)}>
              <h3 className="pa-product">
                <span className="pa-dot" aria-hidden="true" />
                {project.name}
                <span className="pa-sector">
                  <span className="sr-only">, </span>
                  {project.sector}
                </span>
              </h3>
              <Names partners={partners} />
            </div>
          ))}
        </div>
        {voices.length > 0 && <Voices partners={voices} withProduct />}
      </div>
    </section>
  );
}

/** Page d'un logiciel : ceux qui l'utilisent, puis leurs témoignages. Rien tant qu'aucun n'est publié. */
export function ProductPartners({ project, list = published }: { project: Project; list?: readonly Partner[] }) {
  const own = list.filter((partner) => partner.product === project.slug);
  if (own.length === 0) return null;
  const voices = own.filter((partner) => partner.testimonial);

  return (
    <section className="dt-sec pa pa--product" style={accent(project)} aria-labelledby="dt-partenaires">
      <div className="wrap">
        <div className="dt-head dt-head--row">
          <h2 id="dt-partenaires" className="dt-title">
            Ils utilisent {project.name}
          </h2>
          {voices.length > 0 && <p className="dt-lead">Leurs mots, cités avec leur accord.</p>}
        </div>
        <Names partners={own} />
        {voices.length > 0 && <Voices partners={voices} withProduct={false} />}
      </div>
    </section>
  );
}
