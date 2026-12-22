import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoPage, demoProjects } from "@/components/contact/demo-page";
import { lowerFirst, ofName } from "@/lib/text";

/** Une page par logiciel à découvrir, générée à la construction ; toute autre adresse répond 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return demoProjects.map((project) => ({ logiciel: project.slug }));
}

function findProject(slug: string) {
  return demoProjects.find((project) => project.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/demonstration/[logiciel]">): Promise<Metadata> {
  const project = findProject((await params).logiciel);
  if (!project) return {};
  return {
    title: `Démonstration ${ofName(project.name)}`,
    description: `Demandez une démonstration ${ofName(project.name)}, conçu par TrillionX à Conakry : ${lowerFirst(project.promise)}`,
    // Le même contenu que la page générale, logiciel déjà choisi : c'est elle que les moteurs retiennent.
    alternates: { canonical: "/demonstration" },
  };
}

export default async function ProductDemonstrationPage({ params }: PageProps<"/demonstration/[logiciel]">) {
  const project = findProject((await params).logiciel);
  if (!project) notFound();
  return <DemoPage project={project} />;
}
