import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { FooterPile, type PileCardContent } from "@/components/footer/footer-pile";
import { FooterWordmark } from "@/components/footer/footer-wordmark";
import {
  AppPrint,
  AutoPrint,
  GestionPrint,
  MobilePrint,
  MotionPrint,
  NoteSheet,
  StickerArt,
  WebSketch,
} from "@/components/footer/pile-faces";
import { SocialLinks } from "@/components/social-links";
import { contactHref, demoHref, mainNav, phoneHref, site, whatsappHref } from "@/config/site";
import { services } from "@/content/services";
import { universeVars } from "@/content/universes";

/** La table du studio : un tirage ou un croquis par métier, et une note qui cache une enveloppe. */
const PILE_CARDS: PileCardContent[] = [
  { id: "app", label: "Applications web : un espace client en ligne", face: <AppPrint /> },
  {
    id: "auto",
    label: "Automatisation et CRM : une commande arrive, les relances partent toutes seules",
    face: <AutoPrint />,
  },
  { id: "mobile", label: "Applications mobiles : un écran d'application", face: <MobilePrint /> },
  { id: "note", label: "Note : soulevez-moi, un mot vous attend juste en dessous", face: <NoteSheet /> },
  { id: "web", label: "Sites web : le croquis d'une page d'accueil", face: <WebSketch /> },
  { id: "gestion", label: "Logiciels de gestion : un tableau de bord et un ticket de caisse", face: <GestionPrint /> },
  { id: "motion", label: "Motion design : une balle qui rebondit, image par image", face: <MotionPrint /> },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="ftr" data-fab-hide>
      <div className="ftr-top">
        <div className="wrap ftr-copy">
          <h2 className="ftr-title">
            <span>Tout commence sur une table.</span> <span>Et finit sur vos écrans.</span>
          </h2>
          <p className="ftr-intro">
            Croquis, maquettes, premiers écrans : nos métiers laissent tous une trace ici. Soulevez une carte
            pour la regarder de plus près. Sous la note dorée, un mot vous attend.
          </p>
        </div>

        <FooterPile
          cards={PILE_CARDS}
          sticker={{ href: `mailto:${site.email}`, label: `Nous écrire à ${site.email}`, art: <StickerArt /> }}
        />
      </div>

      <div className="ftr-panel">
        <div className="wrap ftr-grid">
          <div className="ftr-brand">
            <Link href="/" className="ftr-logo" aria-label="TrillionX, accueil">
              <Logo id="ftr-x" tone="light" />
            </Link>
            <p className="ftr-tagline">
              <span>Tout se dessine,</span> <span>se code et s’anime ici.</span>{" "}
              <span>Six métiers, un seul studio.</span>
            </p>
            <SocialLinks className="ftr-social" />
          </div>

          <nav className="ftr-col" aria-label="Services">
            <p className="ftr-head">Services</p>
            <ul role="list">
              {services.map((service) => (
                <li key={service.slug} style={universeVars(service.universe)}>
                  <Link className="ftr-link" href={`/services/${service.slug}`}>
                    <span className="ftr-dot" aria-hidden="true" />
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
