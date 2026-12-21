import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { BrochureLink } from "@/components/detail/brochure-link";
import { ProductDetails } from "@/components/detail/product-details";
import { ProjectTiles } from "@/components/detail/project-tiles";
import { ServiceLinks } from "@/components/detail/service-links";
import { ProductPartners } from "@/components/partners/partners";
import { ProjectProof } from "@/components/projects/project-proof";
import { ProjectVisual } from "@/components/projects/projects";
import { ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { contactHref } from "@/config/site";
import { projectDetails } from "@/content/details";
import { projectThemeVars, projects } from "@/content/projects";
import { services } from "@/content/services";

/** Une page par réalisation, générée à la construction ; toute autre adresse répond 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** « Logiciel de caisse » devient « logiciel de caisse », pour suivre le nom du produit. */
function lowerFirst(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

export async function generateMetadata({ params }: PageProps<"/realisations/[slug]">): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name}, ${lowerFirst(project.kind)}`,
    description: `${project.promise} Une réalisation TrillionX, studio digital à Conakry.`,
    alternates: { canonical: `/realisations/${project.slug}` },
  };
}

/**
 * La page d'une réalisation, aux couleurs du produit : sa promesse, sa capture et son film,
 * ce qu'il fait, ceux qui l'utilisent, les métiers qu'il a mobilisés, puis les autres réalisations
 * et le contact.
 * Quand le produit a sa fiche détaillée (src/content/details/), « Ce que fait … » laisse la place
 * au détail de sa brochure. Tout le contenu vient des fiches : rien n'est ajouté ici.
 */
export default async function ProjectPage({ params }: PageProps<"/realisations/[slug]">) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const mobilised = services.filter((service) => project.universes.includes(service.universe));
  const others = projects.filter((other) => other.slug !== project.slug);
  const theme = projectThemeVars(project.theme);
  const details = projectDetails(project.slug);
  const dark = project.theme.scheme === "dark";
  const primaryLabel = details?.cta.label ?? "Démarrer un projet";
  const arrow = (
    <span className="btn-arrow" aria-hidden="true">
      <ArrowUpRightIcon />
    </span>
  );

  return (
    <div className="dt">
      <section className="pg-hero pj-hero" style={theme} aria-labelledby="pg-title" data-fab-hide>
        <div className="wrap pj-hero-grid">
          <div className="pj-hero-copy">
            <nav className="crumbs" aria-label="Fil d’Ariane">
              <ol>
                <li>
                  <Link href="/">Accueil</Link>
                </li>
                <li>
                  <Link href="/realisations">Réalisations</Link>
                </li>
                <li>
                  <span aria-current="page">{project.name}</span>
                </li>
              </ol>
            </nav>
            <p className="rl-sector pj-sector">{project.sector}</p>
            <h1 id="pg-title" className="pj-title">
              {project.name}
            </h1>
            <p className="pj-kind">{project.kind}</p>
            <p className="pj-promise">{project.promise}</p>
            <ProjectProof project={project} />
            <div className="pj-actions">
              {details?.cta.href ? (
                <a className={`btn ${dark ? "btn-light" : "btn-dark"}`} href={details.cta.href} target="_blank" rel="noopener">
                  {primaryLabel}
                  <span className="sr-only"> (nouvel onglet)</span>
                  {arrow}
                </a>
              ) : (
                <Link className={`btn ${dark ? "btn-light" : "btn-dark"}`} href={contactHref}>
                  {primaryLabel}
                  {arrow}
                </Link>
              )}
              {details?.brochure && (
                <BrochureLink
                  brochure={details.brochure}
                  name={project.name}
                  className={`btn ${dark ? "btn-veil" : "btn-line"}`}
                />
              )}
            </div>
          </div>
          <ProjectVisual project={project} priority />
        </div>
      </section>

      {details ? (
        <ProductDetails details={details} theme={theme} />
      ) : (
        <section className="dt-sec" aria-labelledby="dt-fonctions">
          <div className="wrap">
            <h2 id="dt-fonctions" className="dt-title">
              Ce que fait {project.name}
            </h2>
            <ul className="pj-features" role="list" style={theme}>
              {project.features.map((feature) => (
                <li key={feature}>
                  <span className="pj-check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <p>{feature}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ProductPartners project={project} />

      <section className="dt-sec" aria-labelledby="dt-metiers">
        <div className="wrap">
          <div className="dt-head dt-head--row">
            <h2 id="dt-metiers" className="dt-title">
              Les métiers mobilisés
            </h2>
            <p className="dt-lead">{project.name} a été conçu, développé et mis en images par TrillionX.</p>
          </div>
          <ServiceLinks services={mobilised} />
        </div>
      </section>

      <section className="dt-sec" aria-labelledby="dt-autres">
        <div className="wrap">
          <div className="dt-head dt-head--row">
            <h2 id="dt-autres" className="dt-title">
              Nos autres réalisations
            </h2>
            <Link className="btn-link" href="/realisations">
              Toutes nos réalisations
            </Link>
          </div>
          <ProjectTiles projects={others} />
        </div>
      </section>

      {details ? (
        <CtaBand
          title={details.cta.title}
          text={details.cta.text}
          primaryLabel={details.cta.label}
          primaryHref={details.cta.href}
          phones={details.cta.phones}
          secondary={{ label: "Voir nos services", href: "/#services" }}
          brochure={details.brochure && { file: details.brochure, name: project.name }}
        />
      ) : (
        <CtaBand
          title={["Votre activité mérite", "son propre logiciel."]}
          text="Racontez-nous comment vous travaillez aujourd’hui : la caisse, le stock, les clients, les relances. Nous imaginons avec vous l’outil qui vous fera gagner du temps."
          secondary={{ label: "Voir nos services", href: "/#services" }}
        />
      )}
    </div>
  );
}
