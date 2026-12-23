import type { ReactNode } from "react";
import { X_POINTS } from "@/components/brand/x-mark";
import { SocialLinks } from "@/components/social-links";
import { BrandIcon } from "@/components/ui/brand-icons";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/ui/icons";
import { phoneHref, site, whatsappHref } from "@/config/site";
import { CopyButton } from "./copy-button";

/** Une étape après l'envoi. */
export type ContactStep = { title: string; text: string };

type ContactBlockProps = {
  /** Ancre de la section (« contact » sur l'accueil). */
  id?: string;
  /** Titre en deux phrases. Sans titre (page Contact), le titre de la page en tient lieu. */
  title?: [string, string];
  lead?: string;
  /** Le nom de la section, quand elle n'a pas de titre. */
  label?: string;
  /** Ce qui se passe après l'envoi, dans l'ordre. */
  steps?: ContactStep[];
  /** Le message déjà écrit du lien WhatsApp. */
  whatsappText?: string;
  /** Le formulaire, posé sur la carte blanche. */
  children: ReactNode;
};

/**
 * Le bloc de contact, partagé par l'accueil et les pages Contact et Démonstration : un panneau au bleu
 * de la marque avec, à gauche, le titre et les autres moyens de nous joindre, à droite le formulaire
 * sur une carte blanche.
 */
export function ContactBlock({
  id,
  title,
  lead,
  label = "Nous écrire",
  steps = [],
  whatsappText = "Bonjour TrillionX, j’ai un projet à vous présenter.",
  children,
}: ContactBlockProps) {
  const whatsapp = whatsappHref(whatsappText);
  const headingId = id ? `${id}-title` : "ct-title";
  /** Les deux moitiés de l'adresse : trop longue pour la ligne, elle se coupe avant le @. */
  const [mailUser, mailDomain] = site.email.split("@");

  return (
    <section
      id={id}
      className="ct"
      data-fab-hide
      aria-labelledby={title ? headingId : undefined}
      aria-label={title ? undefined : label}
    >
      <div className="wrap">
        <div className="ct-panel">
          <svg className="ct-x" viewBox="0 0 208 174" aria-hidden="true" focusable="false">
            <polygon points={X_POINTS} />
          </svg>
          {title && (
            <div className="ct-head">
              <h2 id={headingId} className="ct-title">
                <span>{title[0]}</span> <span>{title[1]}</span>
              </h2>
              {lead && <p className="ct-lead">{lead}</p>}
            </div>
          )}

          {/* Le formulaire d'abord : sur téléphone, il suit le titre ; sur grand écran, il occupe la colonne de droite. */}
          <div id="formulaire" className="ct-card">
            {children}
          </div>

          <div className="ct-side">
            {steps.length > 0 && (
              <ol className="ct-steps" role="list">
                {steps.map((step, index) => (
                  <li key={step.title}>
                    <span className="ct-step-num" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span>
                      <span className="ct-step-title">{step.title}</span>
                      <span className="ct-step-text">{step.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            )}

            <ul className="ct-channels" role="list" aria-label="Nous joindre autrement">
              <li className="ct-channel">
                <span className="ct-channel-ico" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <span className="ct-channel-text">
                  <span className="ct-channel-label">Téléphone</span>
                  <span className="ct-phones">
                    {site.phones.map((phone) => (
                      <a key={phone} className="ct-channel-value" href={phoneHref(phone)}>
                        {phone}
                      </a>
                    ))}
                  </span>
                </span>
              </li>
              <li className="ct-channel">
                <span className="ct-channel-ico" aria-hidden="true">
                  <MailIcon />
                </span>
                <span className="ct-channel-text">
                  <span className="ct-channel-label">E-mail</span>
                  <a className="ct-channel-value" href={`mailto:${site.email}`}>
                    {mailUser}
                    <wbr />@{mailDomain}
                  </a>
                </span>
                <CopyButton text={site.email} label="Copier l’adresse e-mail" />
              </li>
              {whatsapp && (
                <li className="ct-channel">
                  <span className="ct-channel-ico" aria-hidden="true">
                    <BrandIcon name="whatsapp" />
                  </span>
                  <span className="ct-channel-text">
                    <span className="ct-channel-label">WhatsApp</span>
                    <a className="ct-channel-value" href={whatsapp} target="_blank" rel="noopener noreferrer">
                      {site.whatsapp}
                      <span className="sr-only"> (nouvel onglet)</span>
                    </a>
                  </span>
                </li>
              )}
              <li className="ct-channel">
                <span className="ct-channel-ico" aria-hidden="true">
                  <PinIcon />
                </span>
                <span className="ct-channel-text">
                  <span className="ct-channel-label">Studio</span>
                  <span className="ct-channel-value">{site.area}</span>
                </span>
              </li>
            </ul>

            <SocialLinks className="ct-social" />
          </div>
        </div>
      </div>
    </section>
  );
}
