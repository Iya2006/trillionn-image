import type { Metadata, Viewport } from "next";
import { ReviewsPage } from "@/components/reviews/reviews-page";

export const metadata: Metadata = {
  title: "Avis",
  description:
    "Donnez votre avis sur BoutikFlow, OrdiveX, SmartSchool ou un projet réalisé par TrillionX, studio digital à Conakry : une note, quelques mots, sans créer de compte.",
  alternates: { canonical: "/avis" },
};

/** La page s'ouvre sur un ciel de nuit : la barre du navigateur, sur téléphone, prend la même couleur. */
export const viewport: Viewport = { themeColor: "#0e2030" };

export default function AvisPage() {
  return <ReviewsPage />;
}
