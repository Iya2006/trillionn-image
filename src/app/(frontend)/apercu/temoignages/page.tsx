import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Partners, ProductPartners } from "@/components/partners/partners";
import type { Partner } from "@/content/partners";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Aperçu des témoignages",
  robots: { index: false, follow: false },
};

/** Des exemples, pour voir la mise en page avant les vrais partenaires : jamais publiés. */
const examples: readonly Partner[] = [
  {
    name: "Partenaire exemple 1",
    product: "ordivex",
    place: "Pharmacie, Conakry",
    testimonial: {
      quote: "Ici, le témoignage du partenaire, avec ses mots : ce qui a changé depuis qu’il utilise OrdiveX.",
      author: "Prénom Nom",
      role: "Pharmacien titulaire",
    },
  },
  {
    name: "Partenaire exemple 2",
    product: "ordivex",
    place: "Pharmacie, Kindia",
    logo: { src: "/brand/apple-touch-icon.png", width: 180, height: 180 },
  },
  {
    name: "Partenaire exemple 3",
    product: "boutikflow",
    place: "Boutique, Conakry",
    testimonial: { quote: "Un témoignage court.", author: "Prénom Nom", role: "Gérante" },
  },
  { name: "Partenaire exemple 4", product: "boutikflow", place: "Boutique, Conakry" },
  {
    name: "Partenaire exemple 5",
    product: "smartschool",
    place: "École, Conakry",
    testimonial: {
      quote:
        "Un témoignage plus long, sur plusieurs phrases, pour voir comment la mise en page réagit quand un partenaire a beaucoup à dire.\n\nUn second paragraphe : l’accompagnement de l’équipe, et ce qui a changé pour l’école.",
      author: "Prénom Nom",
      role: "Directeur",
    },
  },
];

/**
 * Aperçu de la partie « partenaires et témoignages », en local seulement (npm run dev) :
 * la version en ligne répond 404. La vraie liste se remplit dans src/content/partners.ts.
 */
export default function PartnersPreviewPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const ordivex = projects.find((project) => project.slug === "ordivex");

  return (
    <>
      <div className="wrap" style={{ paddingTop: "calc(var(--header-h) + 2.5rem)" }}>
        <p className="sec-lead">Aperçu local, avec des exemples : cette page n’existe pas sur le site en ligne.</p>
      </div>
      <Partners list={examples} />
      {ordivex && (
        <div className="dt">
          <ProductPartners project={ordivex} list={examples} />
        </div>
      )}
    </>
  );
}
