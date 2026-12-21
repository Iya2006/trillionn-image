import type { StyleWithVars } from "@/lib/css";

/**
 * Les six métiers de TrillionX. Chacun a sa couleur (définie dans src/styles/tokens.css) :
 *   --{clé}       couleur de fond du métier
 *   --{clé}-fg    couleur du texte posé dessus (contraste vérifié)
 *   --{clé}-ink   variante lisible pour du texte coloré sur fond blanc
 *   --{clé}-soft  teinte très claire pour les fonds doux
 */
export const universeKeys = ["web", "app", "mobile", "gestion", "auto", "motion"] as const;

export type Universe = (typeof universeKeys)[number];

export const universeLabels: Record<Universe, string> = {
  web: "Sites web",
  app: "Applications web",
  mobile: "Applications mobiles",
  gestion: "Logiciels de gestion",
  auto: "Automatisation et CRM",
  motion: "Motion design",
};

/** Variables CSS d'un métier, à poser sur un conteneur : ses enfants utilisent var(--u), var(--u-fg)… */
export function universeVars(universe: Universe): StyleWithVars {
  return {
    "--u": `var(--${universe})`,
    "--u-fg": `var(--${universe}-fg)`,
    "--u-ink": `var(--${universe}-ink)`,
    "--u-soft": `var(--${universe}-soft)`,
  };
}
