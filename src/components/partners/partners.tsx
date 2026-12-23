import Image from "next/image";
import { ReviewInvite } from "@/components/reviews/review-invite";
import { allVoices } from "@/components/reviews/review-voices";
import { Voices } from "@/components/reviews/voices";
import { type Partner, partners as published } from "@/content/partners";
import { type Project, projects } from "@/content/projects";
import type { Review } from "@/content/reviews";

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

/**
 * Accueil et page Réalisations : qui utilise chaque logiciel, l'invitation à donner son avis, puis les mots des
 * clients : les témoignages confiés par les partenaires, et les avis publiés sur le site.
 * La section est toujours présente : un nom qui manque a déjà sa place, annoncée comme telle.
 */
export function Partners({ list = published, reviews }: { list?: readonly Partner[]; reviews: readonly Review[] }) {
  const voices = allVoices(list, reviews);

  return (
    <section id="partenaires" className="sec pa" aria-labelledby="partners-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="partners-title" className="sec-title">
            <span>Ils l’utilisent.</span> <span>{voices.length > 0 ? "Ils en parlent." : "La parole est à eux."}</span>
          </h2>
          <p className="sec-lead">
            Merci aux boutiques, aux pharmacies et aux écoles qui nous font confiance. Voici qui travaille avec nos
            logiciels{voices.length > 0 && ", et ce qu’ils en disent"}.
          </p>
        </div>
        <div className="pa-duo">
          <div className="pa-roll">
            {projects.map((project) => (
              <div key={project.slug} className="pa-group">
                <h3 className="pa-product">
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
          <ReviewInvite />
        </div>
        <Voices voices={voices} reviews={reviews} />
      </div>
    </section>
  );
}

type ProductPartnersProps = { project: Project; list?: readonly Partner[]; reviews: readonly Review[] };

/** Page d'un logiciel : ceux qui l'utilisent, l'invitation à ses couleurs, puis ce qu'ils en disent. */
export function ProductPartners({ project, list = published, reviews }: ProductPartnersProps) {
  const own = list.filter((partner) => partner.product === project.slug);
  const about = reviews.filter((review) => review.subject === project.slug);

  return (
    <section className="dt-sec pa pa--product" aria-labelledby="dt-partenaires">
      <div className="wrap">
        <div className="pa-duo">
          <div className="pa-users">
            <h2 id="dt-partenaires" className="dt-title">
              Ils utilisent {project.name}
            </h2>
            <Names partners={own} />
          </div>
          <ReviewInvite project={project} />
        </div>
        <Voices voices={allVoices(own, about)} reviews={about} product={project.slug} />
      </div>
    </section>
  );
}
