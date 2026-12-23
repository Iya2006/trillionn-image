import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Partners } from "@/components/partners/partners";
import { publishedReviews } from "@/components/reviews/review-store";
import { WorkGallery } from "@/components/work/work-gallery";
import { WorkStack } from "@/components/work/work-stack";
import { demoHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "BoutikFlow, OrdiveX et SmartSchool : les logiciels de gestion conçus, développés et présentés en film par TrillionX, studio digital à Conakry.",
  alternates: { canonical: "/realisations" },
};

/** Les réalisations : le fil d'Ariane, la promesse de la page et ses écrans, la galerie filtrable, puis le contact. */
export default async function RealisationsPage() {
  const reviews = await publishedReviews();
  return (
    <>
      <section className="pg-hero" aria-labelledby="pg-title" data-fab-hide>
        <div className="wrap pg-split">
          <div className="pg-copy">
            <nav className="crumbs" aria-label="Fil d’Ariane">
              <ol>
                <li>
                  <Link href="/">Accueil</Link>
                </li>
                <li>
                  <span aria-current="page">Réalisations</span>
                </li>
              </ol>
            </nav>
            <h1 id="pg-title" className="pg-title">
              <span>Ils tournent déjà.</span> <span>À vous de jouer.</span>
            </h1>
            <p className="pg-lead">
              Une boutique, une pharmacie, une école&nbsp;: trois activités qui travaillent aujourd’hui avec un logiciel
              conçu, développé et mis en images par TrillionX.
            </p>
          </div>
          <WorkStack />
        </div>
      </section>

      <WorkGallery />

      <Partners reviews={reviews} />

      <CtaBand
        title={["Votre activité mérite", "son propre logiciel."]}
        text="Racontez-nous comment vous travaillez aujourd’hui : la caisse, le stock, les clients, les relances. Nous imaginons avec vous l’outil qui vous fera gagner du temps."
        secondary={{ label: "Demander une démonstration", href: demoHref }}
      />
    </>
  );
}
