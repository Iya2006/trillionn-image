import type { Metadata } from "next";
import Link from "next/link";
import { LegalHero } from "@/components/legal/legal-hero";
import { phoneHref, site } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Qui publie le site TrillionX : la société, son siège à Conakry, le responsable de la publication et l’hébergement.",
  alternates: { canonical: "/mentions-legales" },
};

const { legal } = site;

/** Mentions légales : l'éditeur, le responsable de la publication, l'hébergeur et les droits sur les contenus. */
export default function LegalNoticePage() {
  return (
    <>
      <LegalHero title="Mentions légales" lead="Qui publie ce site, où nous trouver et qui l’héberge." />

      <div className="wrap lg">
        <section className="lg-section" aria-labelledby="lg-editeur">
          <h2 id="lg-editeur" className="lg-title">
            Éditeur du site
          </h2>
          <dl className="lg-facts">
            <div>
              <dt>Société</dt>
              <dd>
                {legal.company}, {legal.form} ({legal.formLong})
              </dd>
            </div>
            <div>
              <dt>Immatriculation</dt>
              <dd>
                {legal.rccm
                  ? `RCCM ${legal.rccm}`
                  : "En cours d’immatriculation au RCCM. Le numéro sera indiqué ici dès son attribution."}
              </dd>
            </div>
            {legal.nif && (
              <div>
                <dt>NIF</dt>
                <dd>{legal.nif}</dd>
              </div>
            )}
            <div>
              <dt>Siège</dt>
              <dd>
                <address className="lg-lines">
                  {legal.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            <div>
              <dt>Téléphone</dt>
              <dd className="lg-lines">
                {site.phones.map((phone) => (
                  <a key={phone} href={phoneHref(phone)}>
                    {phone}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </section>

        <section className="lg-section" aria-labelledby="lg-publication">
          <h2 id="lg-publication" className="lg-title">
            Responsable de la publication
          </h2>
          <p>
            {legal.director.name}, {legal.director.role} de {legal.company}.
          </p>
        </section>

        <section className="lg-section" aria-labelledby="lg-hebergement">
          <h2 id="lg-hebergement" className="lg-title">
            Hébergement
          </h2>
          <p>{legal.host || "L’hébergeur du site sera indiqué ici lors de sa mise en ligne."}</p>
        </section>

        <section className="lg-section" aria-labelledby="lg-propriete">
          <h2 id="lg-propriete" className="lg-title">
            Propriété intellectuelle
          </h2>
          <p>
            Les textes, illustrations, animations, vidéos et le logo de ce site appartiennent à {legal.company}, sauf
            mention contraire. Leur reproduction, même partielle, demande notre accord écrit.
          </p>
          <p>
            Les logiciels BoutikFlow, OrdiveX et SmartSchool ont été conçus et développés par {legal.company}. Les
            clients cités sur ce site ont accepté d’y apparaître.
          </p>
        </section>

        <section className="lg-section" aria-labelledby="lg-donnees">
          <h2 id="lg-donnees" className="lg-title">
            Données personnelles
          </h2>
          <p>
            Le formulaire de contact ne recueille que ce que vous choisissez de nous écrire, pour vous répondre. Le
            détail est expliqué dans notre <Link href="/confidentialite">politique de confidentialité</Link>.
          </p>
        </section>

        <section className="lg-section" aria-labelledby="lg-credits">
          <h2 id="lg-credits" className="lg-title">
            Crédits
          </h2>
          <ul>
            <li>Conception, développement, illustrations et animations : {legal.company}.</li>
            <li>Polices Instrument Sans et Gochi Hand, sous licence libre, servies par le site lui-même.</li>
            <li>
              Logos des réseaux sociaux : tracés repris de Simple Icons, projet publié sous licence CC0. Facebook,
              Instagram, TikTok, X et WhatsApp sont des marques de leurs propriétaires respectifs.
            </li>
            <li>
              Logos des outils présentés sur l’accueil : tracés repris de Simple Icons, projet publié sous licence
              CC0. Figma, Canva, WordPress, React, Flutter et Blender sont des marques de leurs propriétaires
              respectifs. Leur présence indique seulement que nous utilisons ces outils.
            </li>
          </ul>
        </section>

        <p className="lg-updated">Dernière mise à jour&nbsp;: {legal.updated}.</p>
      </div>
    </>
  );
}
