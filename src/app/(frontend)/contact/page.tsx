import type { Metadata } from "next";
import Link from "next/link";
import { ContactBlock } from "@/components/contact/contact-block";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Un site, une application, un logiciel de gestion, une automatisation ou un film : décrivez votre projet à TrillionX, studio digital à Conakry.",
  alternates: { canonical: "/contact" },
};

/** La page Contact : le fil d'Ariane, la promesse, puis le formulaire et les autres moyens de nous joindre. */
export default function ContactPage() {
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
                <span aria-current="page">Contact</span>
              </li>
            </ol>
          </nav>
          <h1 id="pg-title" className="pg-title">
            <span>Racontez-nous tout.</span> <span>Le reste, c’est notre métier.</span>
          </h1>
          <p className="pg-lead">
            Un site, une application, un logiciel, une automatisation ou un film&#8239;: décrivez votre projet en
            quelques lignes, nous revenons vers vous pour en parler.
          </p>
        </div>
      </section>

      <ContactBlock steps />
    </>
  );
}
