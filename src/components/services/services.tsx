import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { services } from "@/content/services";
import { universeVars } from "@/content/universes";
import { ServiceArt } from "./service-art";

/**
 * Les six métiers en cartes, sur deux rangées de trois en grand écran.
 * Chaque carte montre son métier en action sur un plan de travail à sa couleur : l'illustration
 * joue une fois quand elle arrive à l'écran, puis de nouveau quand la souris entre dans la carte.
 * Toute la carte mène à la page du métier (le lien « Découvrir » s'étend sur la carte).
 */
export function Services() {
  return (
    <section id="services" className="sec xp" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="services-title" className="sec-title">
            <span>Six métiers.</span> <span>Tout est fait maison.</span>
          </h2>
          <p className="sec-lead">
            Un site attire vos clients, une application les sert, un logiciel organise votre activité,
            l’automatisation s’occupe des tâches répétitives et une vidéo explique votre offre. Nous concevons chaque
            pièce pour qu’elle fonctionne avec les autres.
          </p>
        </div>

        <ul className="xp-grid" role="list">
          {services.map((service) => (
            <li
              key={service.slug}
              id={`metier-${service.slug}`}
              className="xp-item"
              style={universeVars(service.universe)}
            >
              <article className="xp-card" data-replay aria-labelledby={`svc-${service.slug}`}>
                <div className="xp-body">
                  <h3 id={`svc-${service.slug}`} className="xp-title">
                    {service.title}
                  </h3>
                  <p className="xp-tagline">{service.tagline}</p>
                  <p className="xp-short">{service.short}</p>
                  <Link className="btn-link xp-more" href={`/services/${service.slug}`}>
                    Découvrir<span className="sr-only"> le service {service.title}</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
                <div className="xp-stage">
                  <ServiceArt universe={service.universe} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
