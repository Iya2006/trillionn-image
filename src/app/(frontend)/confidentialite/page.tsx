import type { Metadata } from "next";
import Link from "next/link";
import { LegalHero } from "@/components/legal/legal-hero";
import { keepsReviews } from "@/components/reviews/review-store";
import { contactHref, demoHref, reviewsHref, site } from "@/config/site";

export const metadata: Metadata = {
  title: "Confidentialité",
  description:
    "Ce que le site TrillionX recueille quand vous nous écrivez ou laissez un avis, pourquoi, combien de temps nous le gardons et comment le faire corriger ou effacer.",
  alternates: { canonical: "/confidentialite" },
};

const { legal } = site;

/**
 * Politique de confidentialité, fidèle au fonctionnement réel du site : pas de cookie, pas de mesure
 * d'audience, polices et vidéos servies par le site lui-même ; seule la préférence « animations en pause »
 * est gardée dans le navigateur. À mettre à jour si un outil de statistiques ou de paiement est ajouté.
 */
export default function PrivacyPage() {
  return (
    <>
      <LegalHero
        title="Confidentialité"
        lead="Ce que nous recueillons quand vous nous écrivez ou laissez un avis, pourquoi, et comment le faire corriger ou effacer."
      />

      <div className="wrap lg">
        <section className="lg-section" aria-labelledby="lg-responsable">
          <h2 id="lg-responsable" className="lg-title">
            Qui s’occupe de vos informations
          </h2>
          <p>
            {legal.company} ({legal.form}), {legal.address.join(", ")}. Pour toute question sur vos informations,
            écrivez-nous à <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </section>

        <section className="lg-section" aria-labelledby="lg-recueil">
          <h2 id="lg-recueil" className="lg-title">
            Ce que nous recueillons
          </h2>
          <p>
            Seulement ce que vous écrivez dans le <Link href={contactHref}>formulaire de contact</Link> ou dans la{" "}
            <Link href={demoHref}>demande de démonstration</Link>&nbsp;:
          </p>
          <ul>
            <li>votre nom et votre numéro de téléphone&nbsp;;</li>
            <li>
              si vous les donnez, votre e-&#8288;mail, le nom de votre entreprise ou de votre structure, sa ville et le
              nombre de ses points de vente, de ses pharmacies ou de ses élèves&nbsp;;
            </li>
            <li>le service ou le logiciel qui vous intéresse&nbsp;;</li>
            <li>
              si vous les indiquez, votre budget, votre délai, vos disponibilités et le lieu de la
              démonstration&nbsp;;
            </li>
            <li>votre message.</li>
          </ul>
          <p>
            Quand vous laissez un <Link href={reviewsHref}>avis</Link>&nbsp;: votre note, votre commentaire, votre nom
            et votre profession. Rien d’autre n’est demandé.
          </p>
          <p>
            Le site ne crée pas de compte, ne mesure pas l’audience et n’affiche pas de publicité. Il ne dépose aucun
            cookie.
          </p>
        </section>

        <section className="lg-section" aria-labelledby="lg-usage">
          <h2 id="lg-usage" className="lg-title">
            Pourquoi
          </h2>
          <p>
            Pour vous répondre, vous rappeler et, si vous le souhaitez, préparer une proposition ou une démonstration.
            Nous le faisons avec votre accord, donné en cochant la case du formulaire. Vos informations ne sont jamais
            vendues ni utilisées pour de la publicité.
          </p>
          <p>
            Un avis, lui, est fait pour être lu&nbsp;: en l’envoyant, vous acceptez qu’il paraisse sur le site, après
            relecture, avec votre nom et votre profession.
          </p>
        </section>

        <section className="lg-section" aria-labelledby="lg-trajet">
          <h2 id="lg-trajet" className="lg-title">
            Où elles vont
          </h2>
          <p>
            Votre demande ou votre avis passe par notre hébergeur, Vercel, puis nous arrive par e-&#8288;mail, dans la
            messagerie de {legal.company} (service Gmail de Google). Si vous choisissez de nous écrire sur WhatsApp,
            l’échange passe par WhatsApp et suit ses propres règles.
          </p>
          {keepsReviews() && (
            <p>
              Les avis sont aussi gardés dans la base de données du site, chez notre prestataire Neon, aux États-Unis.
              Tant qu’un avis attend notre relecture, il est accompagné d’une empreinte de votre adresse IP, illisible
              telle quelle&nbsp;: elle sert à écarter les envois en rafale.
            </p>
          )}
          <p>
            Comme tout hébergeur, Vercel enregistre aussi des données techniques de connexion, comme l’adresse IP, pour
            faire fonctionner le site et le protéger.
          </p>
        </section>

        <section className="lg-section" aria-labelledby="lg-duree">
          <h2 id="lg-duree" className="lg-title">
            Combien de temps
          </h2>
          <p>
            Le temps de vous répondre et de suivre votre projet, puis trois ans au plus après notre dernier échange.
            Ensuite, nous effaçons votre demande.
          </p>
          <p>Un avis publié reste sur le site jusqu’à ce que vous nous demandiez de le retirer.</p>
        </section>

        <section className="lg-section" aria-labelledby="lg-droits">
          <h2 id="lg-droits" className="lg-title">
            Vos droits
          </h2>
          <p>
            Vous pouvez à tout moment consulter les informations que nous avons sur vous, les faire corriger ou les
            faire effacer. Écrivez-nous à <a href={`mailto:${site.email}`}>{site.email}</a> ou appelez-nous&nbsp;: nous
            vous répondons dans les meilleurs délais.
          </p>
        </section>

        <section className="lg-section" aria-labelledby="lg-navigateur">
          <h2 id="lg-navigateur" className="lg-title">
            Ce que garde votre navigateur
          </h2>
          <p>
            Si vous mettez les animations en pause, votre navigateur retient ce choix pour vos prochaines visites. Il
            reste sur votre appareil&nbsp;: rien ne nous est envoyé. Les polices, images et vidéos viennent du site
            lui-même, sans service extérieur.
          </p>
        </section>

        <p className="lg-updated">Dernière mise à jour&nbsp;: {legal.updated}.</p>
      </div>
    </>
  );
}
