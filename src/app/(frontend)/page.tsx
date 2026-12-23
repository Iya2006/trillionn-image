import type { Viewport } from "next";
import { ContactBlock } from "@/components/contact/contact-block";
import { ContactForm } from "@/components/contact/contact-form";
import { StudioHero } from "@/components/hero/studio-hero";
import { Partners } from "@/components/partners/partners";
import { Process } from "@/components/process/process";
import { Projects } from "@/components/projects/projects";
import { publishedReviews } from "@/components/reviews/review-store";
import { Services } from "@/components/services/services";
import { site } from "@/config/site";
import { siteUrl } from "@/config/site-url";
import { services } from "@/content/services";

/** Pages de réseaux déjà ouvertes : les autres n'ont pas encore d'adresse. */
const sameAs = site.socials.map((social) => social.href).filter(Boolean);

/** Données structurées pour les moteurs de recherche (schema.org). */
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: `${site.legal.company} ${site.legal.form}`,
  url: siteUrl,
  logo: new URL("/brand/logo-full.png", siteUrl).toString(),
  description: site.description,
  email: site.email,
  telephone: site.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.legal.address[0],
    addressRegion: "Ratoma",
    addressLocality: site.city,
    addressCountry: "GN",
  },
  contactPoint: site.phones.map((telephone) => ({
    "@type": "ContactPoint",
    telephone,
    contactType: "customer service",
    areaServed: "GN",
    availableLanguage: "French",
  })),
  ...(sameAs.length > 0 && { sameAs }),
  knowsAbout: services.map((service) => service.title),
};

/** L'accueil s'ouvre sur un ciel de nuit : la barre du navigateur, sur téléphone, prend la même couleur. */
export const viewport: Viewport = { themeColor: "#0e2030" };

export default async function HomePage() {
  const reviews = await publishedReviews();
  return (
    <>
      <script
        type="application/ld+json"
        // Contenu statique ; « < » est échappé pour qu'aucune balise ne puisse refermer le script.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <StudioHero />
      <Services />
      <Projects />
      <Partners reviews={reviews} />
      <Process />
      <ContactBlock
        id="contact"
        title={["Prêt à décoller\u202F?", "Écrivez-nous."]}
        lead="Un site, une application, un logiciel, une automatisation ou un film : décrivez votre projet en quelques lignes, nous revenons vers vous pour en parler."
      >
        <ContactForm />
      </ContactBlock>
    </>
  );
}
