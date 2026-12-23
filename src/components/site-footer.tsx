import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { FooterPile } from "@/components/footer/footer-pile";
import { FooterWordmark } from "@/components/footer/footer-wordmark";
import { SocialLinks } from "@/components/social-links";
import { contactHref, demoHref, mainNav, phoneHref, site, whatsappHref } from "@/config/site";
import { services } from "@/content/services";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="ftr" data-fab-hide>
      <div className="ftr-top">
        <div className="wrap ftr-copy">
          <h2 className="ftr-title">
            <span>Tout se dessine,</span> <span>se code et s’anime ici.</span>
          </h2>
          <p className="ftr-intro">
            Site, application, logiciel, automatisation ou film : tout se prépare au même endroit, du premier croquis à
            la mise en ligne.
          </p>
        </div>

        <FooterPile />
      </div>

      <div className="ftr-panel">
        <div className="wrap ftr-grid">
          <div className="ftr-brand">
            <Link href="/" className="ftr-logo" aria-label="TrillionX, accueil">
              <Logo id="ftr-x" tone="light" />
            </Link>
            <p className="ftr-tagline">
              <span>Six métiers,</span> <span>un seul studio.</span>
            </p>
            <SocialLinks className="ftr-social" />
          </div>

          <nav className="ftr-col" aria-label="Services">
            <p className="ftr-head">Services</p>
            <ul role="list">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link className="ftr-link" href={`/services/${service.slug}`}>
                    <span className="ftr-label">{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="ftr-col" aria-label="Plan du site">
            <p className="ftr-head">Le site</p>
            <ul role="list">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link className="ftr-link" href={item.href}>
                    <span className="ftr-label">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ftr-col ftr-col--contact">
            <p className="ftr-head">Contact</p>
            <ul role="list">
              <li>
                <Link className="ftr-link" href={contactHref}>
                  <span className="ftr-label">Formulaire de contact</span>
                </Link>
              </li>
              <li>
                <Link className="ftr-link" href={demoHref}>
                  <span className="ftr-label">Demander une démonstration</span>
                </Link>
              </li>
              <li>
                <a className="ftr-link" href={`mailto:${site.email}`}>
                  <span className="ftr-label">{site.email}</span>
                </a>
              </li>
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a className="ftr-link" href={phoneHref(phone)}>
                    <span className="ftr-label">{phone}</span>
                  </a>
                </li>
              ))}
              {site.whatsapp && (
                <li>
                  <a className="ftr-link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                    <span className="ftr-label">WhatsApp</span>
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </li>
              )}
              {site.area && <li className="ftr-area">{site.area}</li>}
            </ul>
          </div>
        </div>

        <div className="wrap ftr-sign">
          <FooterWordmark />
        </div>

        <div className="wrap ftr-legal">
          <p>
            © {year} {site.name}
          </p>
          <ul className="ftr-legal-links" role="list">
            <li>
              <Link href="/mentions-legales">Mentions légales</Link>
            </li>
            <li>
              <Link href="/confidentialite">Confidentialité</Link>
            </li>
            <li>
              <a href="#haut">Haut de page</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
