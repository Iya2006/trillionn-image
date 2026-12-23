import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { ReviewsPage } from "@/components/reviews/reviews-page";
import { projects } from "@/content/projects";
import { PRODUCT_SUBJECTS } from "@/content/reviews";
import { ofName } from "@/lib/text";

/** Une page par logiciel, générée à la construction ; toute autre adresse répond 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_SUBJECTS.map((logiciel) => ({ logiciel }));
}

const findProject = (slug: string) => projects.find((project) => project.slug === slug);

export async function generateMetadata({ params }: PageProps<"/avis/[logiciel]">): Promise<Metadata> {
  const project = findProject((await params).logiciel);
  if (!project) return {};
  return {
    title: `Avis ${ofName(project.name)}`,
    description: `Vous utilisez ${project.name}, conçu par TrillionX à Conakry ? Donnez votre note et quelques mots, sans créer de compte.`,
    // La même page que l'avis général, logiciel déjà choisi : c'est elle que les moteurs retiennent.
    alternates: { canonical: "/avis" },
  };
}

export const viewport: Viewport = { themeColor: "#0e2030" };

export default async function ProductAvisPage({ params }: PageProps<"/avis/[logiciel]">) {
  const project = findProject((await params).logiciel);
  if (!project) notFound();
  return <ReviewsPage project={project} />;
}
