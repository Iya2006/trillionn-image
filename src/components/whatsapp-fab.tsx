"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BrandIcon } from "@/components/ui/brand-icons";
import { whatsappHref } from "@/config/site";
import { sparkle } from "@/lib/shapes";

/** Message déjà écrit quand la conversation s'ouvre. */
const GREETING = "Bonjour TrillionX, j’ai un projet à vous présenter.";

/**
 * Le bouton WhatsApp flottant, en bas à droite de l'écran.
 *
 * Il se retire là où il gênerait ou ferait doublon : l'ouverture des pages, la méthode épinglée,
 * le bloc de contact et le pied de page, tous marqués data-fab-hide. Seule compte la bande du bas
 * de l'écran, celle où il se tient. Il naît caché (data-off) : rien ne clignote au chargement,
 * et sans JavaScript, le lien WhatsApp reste dans le bloc de contact et le pied de page.
 */
export function WhatsAppFab() {
  const ref = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  const href = whatsappHref(GREETING);

  // Les zones changent avec la page : on les cherche à chaque navigation.
  useEffect(() => {
    const fab = ref.current;
    if (!fab) return;

    const zones = document.querySelectorAll("[data-fab-hide]");
    if (zones.length === 0) {
      fab.removeAttribute("data-off");
      return;
    }

    const covering = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) covering.add(entry.target);
          else covering.delete(entry.target);
        }
        fab.toggleAttribute("data-off", covering.size > 0);
      },
      // La fenêtre d'observation est réduite aux 20 % du bas de l'écran.
      { rootMargin: "-80% 0px 0px 0px" },
    );
    zones.forEach((zone) => observer.observe(zone));
    return () => observer.disconnect();
  }, [pathname]);

  if (!href) return null;

  return (
    <a ref={ref} className="wa-fab" href={href} target="_blank" rel="noopener noreferrer" data-off="">
      <BrandIcon name="whatsapp" />
      <svg className="wa-fab-spark" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d={sparkle(8, 8, 8)} />
      </svg>
      <span className="sr-only">Écrire à TrillionX sur WhatsApp (nouvel onglet)</span>
    </a>
  );
}
