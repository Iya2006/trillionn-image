import Link from "next/link";
import { projects, type Project } from "@/content/projects";
import { ofName } from "@/lib/text";
import { ContactBlock, type ContactStep } from "./contact-block";
import { DemoForm } from "./demo-form";
import { isDemoProduct } from "./demo-schema";

/** Les logiciels proposés en démonstration : ceux qui ont leurs questions dans demo-schema.ts. */
export const demoProjects = projects.filter((project) => isDemoProduct(project.slug));

const STEPS: ContactStep[] = [
  { title: "Vous faites la demande", text: "Le logiciel qui vous intéresse, votre activité et un numéro où vous joindre." },
  { title: "On fixe le rendez-vous", text: "Nous vous rappelons pour choisir ensemble le jour, l’heure et le lieu." },
  { title: "On vous le montre", text: "Le logiciel fonctionne sous vos yeux, et vous posez toutes vos questions." },
];

/**
 * La page de démonstration : la même pour tous les logiciels (/demonstration), ou pour un seul
 * (/demonstration/boutikflow), déjà choisi dans le formulaire.
 */
export function DemoPage({ project }: { project?: Project }) {
  const [last, ...others] = demoProjects.map((item) => item.name).reverse();
  const names = others.length > 0 ? `${others.reverse().join(", ")} ou ${last}` : last;

  return (
    <>
      <section className="pg-hero pg-hero--contact" aria-labelledby="pg-title" data-fab-hide>
        <div className="wrap">
          <nav className="crumbs" aria-label="Fil d’Ariane">
            <ol>
              <li>
                <Link href="/">Accueil</Link>
              </li>
              <li>
                <Link href="/realisations">Réalisations</Link>
              </li>
              {project && (
                <li>
                  <Link href={`/realisations/${project.slug}`}>{project.name}</Link>
                </li>
              )}
              <li>
                <span aria-current="page">Démonstration</span>
              </li>
            </ol>
          </nav>
          <h1 id="pg-title" className="pg-title">
            <span>Voyez {project ? project.name : "le logiciel"} fonctionner,</span>{" "}
            <span>avant de vous décider.</span>
          </h1>
          <p className="pg-lead">
            {project ? project.name : names}&#8239;: nous vous présentons le logiciel sur ordinateur ou sur téléphone,
            et nous répondons à toutes vos questions.
          </p>
        </div>
      </section>

      <ContactBlock
        label="Demander une démonstration"
        steps={STEPS}
        whatsappText={
          project
            ? `Bonjour TrillionX, je voudrais une démonstration ${ofName(project.name)}.`
            : "Bonjour TrillionX, je voudrais une démonstration de vos logiciels."
        }
      >
        <DemoForm
          products={demoProjects.map(({ slug, name, sector, shot }) => ({ slug, name, sector, shot }))}
          initialProduct={project?.slug}
        />
      </ContactBlock>
    </>
  );
}
