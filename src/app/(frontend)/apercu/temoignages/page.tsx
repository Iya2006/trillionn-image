import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Partners, ProductPartners } from "@/components/partners/partners";
import type { Partner } from "@/content/partners";
import { projects } from "@/content/projects";
import type { Review } from "@/content/reviews";

export const metadata: Metadata = {
  title: "Aperçu des témoignages",
  robots: { index: false, follow: false },
};

/** Des exemples, pour voir la mise en page avant les vrais partenaires et les vrais avis : jamais publiés. */
const partners: readonly Partner[] = [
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
  { name: "Partenaire exemple 3", product: "boutikflow", place: "Boutique, Conakry" },
  { name: "Partenaire exemple 4", product: "boutikflow", place: "Boutique, Conakry" },
  { name: "Partenaire exemple 5", product: "smartschool", place: "École, Conakry" },
];

const example = { name: "Prénom Nom", receivedAt: "2026-12-24T09:00:00Z" };
const reviews: readonly Review[] = [
  { ...example, id: "1", subject: "boutikflow", rating: 5, comment: "Un avis court, écrit en grand.", profession: "Commerçante" },
  {
    ...example,
    id: "2",
    subject: "trillionx",
    rating: 4,
    comment: "Un avis de longueur moyenne sur TrillionX en général, pour voir comment la carte tient deux ou trois phrases.",
    profession: "Directeur d’école",
  },
  {
    ...example,
    id: "3",
    subject: "smartschool",
    rating: 5,
    comment:
      "Un avis plus long, sur plusieurs phrases, pour voir comment la mise en page réagit quand quelqu’un a beaucoup à dire de son logiciel, de ce qui a changé dans ses journées et de l’équipe.\n\nUn second paragraphe : ce qui peut encore être mieux, et ce qu’il attend de la suite.",
    profession: "Comptable",
  },
  { ...example, id: "4", subject: "autre-projet", rating: 3, comment: "Un avis sur un projet sur mesure.", profession: "Restaurateur" },
  { ...example, id: "5", subject: "ordivex", rating: 5, comment: "Un autre avis sur OrdiveX, en une phrase.", profession: "Pharmacienne" },
];

/**
 * Aperçu de la partie « partenaires et avis », en local seulement (npm run dev) : la version en ligne répond 404.
 * Les vrais noms se remplissent dans src/content/partners.ts ; les vrais avis arrivent par la page /avis.
 */
export default function PartnersPreviewPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const ordivex = projects.find((project) => project.slug === "ordivex");

  return (
    <>
      <div className="wrap" style={{ paddingTop: "calc(var(--header-h) + 2.5rem)" }}>
        <p className="sec-lead">Aperçu local, avec des exemples : cette page n’existe pas sur le site en ligne.</p>
      </div>
      <Partners list={partners} reviews={reviews} />
      {ordivex && (
        <div className="dt">
          <ProductPartners project={ordivex} list={partners} reviews={reviews} />
        </div>
      )}
    </>
  );
}
