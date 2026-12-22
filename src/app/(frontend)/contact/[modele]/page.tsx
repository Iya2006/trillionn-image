import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactPage } from "@/components/contact/contact-page";
import { projects } from "@/content/projects";

/** Une page par réalisation prise pour modèle, générée à la construction ; toute autre adresse répond 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ modele: project.slug }));
}

function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/contact/[modele]">): Promise<Metadata> {
  const project = findProject((await params).modele);
  if (!project) return {};
  return {
    title: `Un projet comme ${project.name}`,
    description: `Un logiciel dans l’esprit de ${project.name}, adapté à votre activité : décrivez votre projet en trois étapes à TrillionX, studio digital à Conakry.`,
    // Le même formulaire que la page Contact, déjà orienté : c'est elle que les moteurs retiennent.
    alternates: { canonical: "/contact" },
  };
}

export default async function Page({ params }: PageProps<"/contact/[modele]">) {
  const project = findProject((await params).modele);
  if (!project) notFound();
  return <ContactPage project={project} />;
}
