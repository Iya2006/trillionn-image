import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { ProjectTiles } from "@/components/detail/project-tiles";
import { ServiceLinks } from "@/components/detail/service-links";
import { ServiceArt } from "@/components/services/service-art";
import { ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { UniverseIcon } from "@/components/ui/universe-icon";
import { contactHref } from "@/config/site";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { universeVars } from "@/content/universes";

/** Une page par métier, générée à la construction ; toute autre adresse sous /services répond 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

function findService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return {};
  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

/**
 * La page d'un métier, à sa couleur : la promesse et son illustration, les situations où il aide,
 * ce que nous livrons, nos quatre étapes, les réalisations qui le mobilisent, les questions fréquentes,
 * puis les autres métiers et le contact.
 */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const related = projects.filter((project) => project.universes.includes(service.universe));
  const others = services.filter((other) => other.slug !== service.slug);

  return (
    <div className="dt" style={universeVars(service.universe)}>
      <section className="pg-hero svc-hero" aria-labelledby="pg-title" data-fab-hide>
        <div className="wrap svc-hero-grid">
          <div className="svc-hero-copy">
            <nav className="crumbs" aria-label="Fil d’Ariane">
              <ol>
                <li>
                  <Link href="/">Accueil</Link>
                </li>
                <li>
                  <Link href="/#services">Services</Link>
                </li>
                <li>
                  <span aria-current="page">{service.title}</span>
                </li>
              </ol>
            </nav>
            <h1 id="pg-title" className="svc-title">
              <span className="svc-ico" aria-hidden="true">
                <UniverseIcon universe={service.universe} />
              </span>
              {service.title}
            </h1>
            <p className="svc-tagline">{service.tagline}</p>
            <p className="svc-intro">{service.intro}</p>
            <ul className="svc-tags" role="list" aria-label="En bref">
              {service.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="svc-actions">
              <Link className="btn btn-dark" href={contactHref}>
                Démarrer un projet
                <span className="btn-arrow" aria-hidden="true">
                  <ArrowUpRightIcon />
                </span>
              </Link>
              {related.length > 0 && (
                <Link className="btn btn-line" href="#realisations">
                  Voir nos réalisations
                </Link>
              )}
            </div>
          </div>
          {/* L'illustration du métier ; elle se rejoue au survol. */}
          <div className="svc-stage" data-replay="hover">
            <ServiceArt universe={service.universe} />
          </div>
        </div>
      </section>

      <section className="dt-sec" aria-labelledby="dt-situations">
        <div className="wrap">
          <h2 id="dt-situations" className="dt-title">
            Vous vous reconnaissez&#8239;?
          </h2>
          <ul className="svc-situations" role="list">
            {service.situations.map((situation) => (
              <li key={situation.title}>
                <h3 className="svc-situation-title">{situation.title}</h3>
                <p>{situation.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="dt-sec" aria-labelledby="dt-livrables">
        <div className="wrap dt-split">
          <div className="dt-head">
            <h2 id="dt-livrables" className="dt-title">
              Ce que nous livrons
            </h2>
            <p className="dt-lead">Tout est fait chez nous, du premier échange à la livraison.</p>
          </div>
          <ul className="svc-deliverables" role="list">
            {service.deliverables.map((deliverable) => (
              <li key={deliverable}>
                <CheckIcon />
                <span>{deliverable}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="dt-sec" aria-labelledby="dt-etapes">
        <div className="wrap">
          <h2 id="dt-etapes" className="dt-title">
            Comment nous travaillons
          </h2>
          <ol className="svc-steps" role="list">
            {service.steps.map((step) => (
              <li key={step.title}>
                <h3 className="svc-step-title">{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section id="realisations" className="dt-sec" aria-labelledby="dt-realisations">
          <div className="wrap">
            <div className="dt-head dt-head--row">
              <h2 id="dt-realisations" className="dt-title">
                Nos réalisations
              </h2>
              <p className="dt-lead">
                {service.universe === "motion"
                  ? "Chacun de ces logiciels a son film de présentation, réalisé par TrillionX."
                  : "Des logiciels conçus et développés par TrillionX, en service aujourd’hui."}
              </p>
            </div>
            <ProjectTiles projects={related} />
          </div>
        </section>
      )}

      <section className="dt-sec" aria-labelledby="dt-questions">
        <div className="wrap dt-split">
          <div className="dt-head">
            <h2 id="dt-questions" className="dt-title">
              Vos questions
            </h2>
            <p className="dt-lead">
              Une autre question&#8239;? <Link href={contactHref}>Écrivez-nous</Link>, nous vous répondons.
            </p>
          </div>
          <div className="faq">
            {service.faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary className="faq-q">{item.q}</summary>
                <p className="faq-a">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="dt-sec" aria-labelledby="dt-metiers">
        <div className="wrap">
          <h2 id="dt-metiers" className="dt-title">
            Nos autres métiers
          </h2>
          <ServiceLinks services={others} />
        </div>
      </section>

      <CtaBand
        title={["Un projet en tête\u202F?", "Parlons-en."]}
        text="Décrivez votre besoin en quelques lignes : nous revenons vers vous pour en parler et vous proposer la suite."
        secondary={{ label: "Voir nos réalisations", href: "/realisations" }}
      />
    </div>
  );
}
