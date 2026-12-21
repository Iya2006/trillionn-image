import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { UniverseIcon } from "@/components/ui/universe-icon";
import type { Service } from "@/content/services";
import { universeVars } from "@/content/universes";

/** Des liens vers les pages des métiers, chacun à sa couleur, comme dans le menu Services. */
export function ServiceLinks({ services }: { services: Service[] }) {
  return (
    <ul className="sl-grid" role="list">
      {services.map((service) => (
        <li key={service.slug} style={universeVars(service.universe)}>
          <Link className="sl-link" href={`/services/${service.slug}`}>
            <span className="sl-ico" aria-hidden="true">
              <UniverseIcon universe={service.universe} />
            </span>
            <span className="sl-text">
              <span className="sl-name">{service.title}</span>
              <span className="sl-line">{service.menu}</span>
            </span>
            <ArrowRightIcon />
          </Link>
        </li>
      ))}
    </ul>
  );
}
