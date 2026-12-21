import { BrandIcon } from "@/components/ui/brand-icons";
import { site } from "@/config/site";

/**
 * Les réseaux de TrillionX, sur fond sombre (pied de page, bloc de contact).
 * Une page ouverte devient un lien. Une page à venir reste une simple icône, au contour pointillé :
 * pas de lien qui ne mènerait nulle part. Le titre le dit tant qu'aucune page n'est ouverte.
 */
export function SocialLinks({ className }: { className?: string }) {
  const anyOpen = site.socials.some((social) => social.href);

  return (
    <div className={className ? `social ${className}` : "social"}>
      <p className="social-head">{anyOpen ? "Suivez-nous" : "Bientôt sur les réseaux"}</p>
      <ul className="social-list" role="list">
        {site.socials.map((social) => (
          <li key={social.network}>
            {social.href ? (
              <a className="social-item" href={social.href} target="_blank" rel="noopener noreferrer">
                <BrandIcon name={social.network} />
                <span className="sr-only">
                  {site.name} sur {social.label} (nouvel onglet)
                </span>
              </a>
            ) : (
              <span className="social-item social-item--soon" role="img" aria-label={`${social.label}, bientôt`}>
                <BrandIcon name={social.network} />
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
