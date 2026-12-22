import Link from "next/link";
import type { Project } from "@/content/projects";
import { services } from "@/content/services";
import { ContactBlock, type ContactStep } from "./contact-block";
import { ContactForm } from "./contact-form";

/** Ce qui se passe après l'envoi : les premières étapes de notre méthode. */
const STEPS: ContactStep[] = [
  { title: "Vous nous écrivez", text: "Quelques réponses suffisent : votre activité et ce que vous voulez construire." },
  { title: "On en parle", text: "Un premier échange pour comprendre votre activité, vos utilisateurs et vos priorités." },
  { title: "Vous validez la direction", text: "Maquettes, parcours ou storyboard : vous validez avant la réalisation." },
];

/**
 * La page Contact : le fil d'Ariane, la promesse, puis le formulaire et les autres moyens de nous joindre.
 * Avec une réalisation (/contact/boutikflow, lien « Un projet similaire ? »), le titre en parle, et le
 * formulaire arrive avec son métier et sa référence déjà choisis.
 */
export function ContactPage({ project }: { project?: Project }) {
  const service = project && services.find((item) => item.universe === project.universes[0]);

  return (
    <>
      <section className="pg-hero pg-hero--contact" aria-labelledby="pg-title" data-fab-hide>
        <div className="wrap">
          <nav className="crumbs" aria-label="Fil d’Ariane">
            <ol>
              <li>
                <Link href="/">Accueil</Link>
              </li>
              {project && (
                <>
                  <li>
                    <Link href="/realisations">Réalisations</Link>
                  </li>
                  <li>
                    <Link href={`/realisations/${project.slug}`}>{project.name}</Link>
                  </li>
                </>
              )}
              <li>
                <span aria-current="page">{project ? "Un projet similaire" : "Contact"}</span>
              </li>
            </ol>
          </nav>
          {project ? (
            <>
              <h1 id="pg-title" className="pg-title">
                <span>Un projet comme {project.name}&#8239;?</span>{" "}
                <span>
                  <span className="whitespace-nowrap">Racontez-nous</span> le vôtre.
                </span>
              </h1>
              <p className="pg-lead">
                Dites-nous ce qui doit lui ressembler et ce qui doit changer&#8239;: nous revenons vers vous pour en
                parler.
              </p>
            </>
          ) : (
            <>
              <h1 id="pg-title" className="pg-title">
                <span>
                  <span className="whitespace-nowrap">Racontez-nous</span> tout.
                </span>{" "}
                <span>Le reste, c’est notre métier.</span>
              </h1>
              <p className="pg-lead">
                Un site, une application, un logiciel, une automatisation ou un film&#8239;: décrivez votre projet en
                quelques lignes, nous revenons vers vous pour en parler.
              </p>
            </>
          )}
        </div>
      </section>

      <ContactBlock steps={STEPS}>
        <ContactForm initial={project && { service: service?.title, reference: project.name }} level={2} />
      </ContactBlock>
    </>
  );
}
