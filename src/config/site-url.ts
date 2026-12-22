import { site } from "./site";

/**
 * Adresse publique du site, pour les aperçus de partage (WhatsApp, Facebook) et les moteurs de recherche.
 * Vercel donne celle de production : l'adresse en .vercel.app aujourd'hui, puis le nom de domaine dès qu'il
 * est relié au projet, sans rien changer ici. Ailleurs (sur cet ordinateur), le domaine choisi dans site.ts.
 */
const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = production ? `https://${production}` : site.url;
