/**
 * Configuration centrale du site TrillionX.
 * Les informations encore vides (liens des réseaux, RCCM, NIF) ou marquées « À VALIDER »
 * sont provisoires : les remplacer ici suffit, elles sont reprises partout sur le site.
 */

export type SocialNetwork = "facebook" | "instagram" | "tiktok" | "x";
export type Social = {
  network: SocialNetwork;
  /** Nom du réseau, lu par les lecteurs d'écran. */
  label: string;
  /** Adresse de la page TrillionX. Vide tant que la page n'existe pas : l'icône s'affiche, marquée « bientôt ». */
  href: string;
};
export type TeamMember = { name: string; role: string; photo?: string };
export type NavItem = {
  label: string;
  href: string;
  /** « services » : l'entrée ouvre le menu des métiers. */
  menu?: "services";
};

/**
 * Réseaux sociaux. Les pages ne sont pas encore toutes ouvertes (décembre 2026) : coller l'adresse
 * dans « href » suffit, l'icône devient alors un lien partout sur le site.
 */
const socials: Social[] = [
  { network: "facebook", label: "Facebook", href: "" },
  { network: "instagram", label: "Instagram", href: "" },
  { network: "tiktok", label: "TikTok", href: "" },
  { network: "x", label: "X (ex-Twitter)", href: "" },
];

export const site = {
  name: "TrillionX",
  /**
   * Nom de domaine choisi par TrillionX le 19 décembre 2026. Il n'est pas encore relié au site : en ligne,
   * l'adresse utilisée est celle de Vercel (voir site-url.ts). Une fois relié, www.trillionx.com redirigera ici.
   */
  url: "https://trillionx.com",
  tagline: "Sites web, applications, logiciels de gestion, automatisation et motion design.",
  description:
    "TrillionX, studio digital à Conakry, conçoit des sites web, des applications web et mobiles, des logiciels de gestion et des automatisations sur mesure, et réalise les vidéos motion design qui les présentent.",
  locale: "fr_FR",
  lang: "fr",

  /** Coordonnées données par TrillionX le 19 décembre 2026. */
  email: "trillionnx@gmail.com",
  /** Numéros de téléphone, tels qu'on les affiche. Le premier est le numéro principal. */
  phones: ["+224 627 17 13 97", "+224 660 61 29 44", "+224 610 93 55 24"] as const,
  /** Numéro WhatsApp, tel qu'on l'affiche. Vide = masqué. */
  whatsapp: "+224 627 17 13 97",
  /** Ville affichée sur le site (confirmée par TrillionX le 19 décembre 2026). */
  city: "Conakry",
  country: "Guinée",
  area: "Conakry, Guinée",

  socials,

  /**
   * Tranches de budget du formulaire de contact, en francs guinéens. Un projet démarre à 8 millions GNF,
   * pour une base de 10 millions (fixé par TrillionX le 19 décembre 2026). Tranches au-delà : À VALIDER.
   */
  budgets: ["À définir ensemble", "8 à 10 millions GNF", "10 à 20 millions GNF", "Plus de 20 millions GNF"],

  /** Chemin d'une vidéo showreel dans /public (ex. /media/showreel.mp4). Vide = masquée. */
  showreel: "",

  /** Membres de l'équipe (page Studio). Liste vide = section masquée. */
  team: [] as TeamMember[],

  /** Informations légales (pages Mentions légales et Confidentialité), données par TrillionX le 19 décembre 2026. */
  legal: {
    company: "TrillionX",
    form: "SARL",
    formLong: "société à responsabilité limitée",
    /** Numéro RCCM : pas encore attribué (décembre 2026). Vide = « en cours d'immatriculation ». */
    rccm: "",
    /** Numéro d'identification fiscale (NIF). Vide = ligne masquée. */
    nif: "",
    /** Adresse du siège, une ligne par entrée. */
    address: ["Kipé Centre Émetteur", "Commune de Ratoma", "Conakry, Guinée"],
    /** Responsable de la publication. */
    director: { name: "Alseny Camara", role: "gérant" },
    /** Hébergeur du site, nom et adresse (d'après vercel.com/legal/privacy-notice, décembre 2026). Vide = « précisé à la mise en ligne ». */
    host: "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis",
    /** Dernière mise à jour des pages légales. */
    updated: "24 décembre 2026",
  },
};

/** Page de contact : l'action principale de tout le site y mène. */
export const contactHref = "/contact";

/** Page de démonstration : /demonstration, ou /demonstration/boutikflow pour un logiciel choisi d'avance. */
export const demoHref = "/demonstration";

/** Page des avis : /avis, ou /avis/ordivex pour un logiciel choisi d'avance. */
export const reviewsHref = "/avis";

/** Navigation de l'en-tête. « Services » ouvre le menu des six métiers. */
export const mainNav: NavItem[] = [
  { label: "Services", href: "/#services", menu: "services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Méthode", href: "/#methode" },
  { label: "Avis", href: reviewsHref },
  { label: "Contact", href: contactHref },
];

/** Lien « appeler » à partir d'un numéro affiché : « +224 627 17 13 97 » donne « tel:+224627171397 ». */
export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/**
 * Lien WhatsApp, avec un message déjà écrit si on le donne. Vide tant que le numéro manque.
 * wa.me attend le numéro international en chiffres seuls : « +224 627 17 13 97 » donne « 224627171397 ».
 */
export function whatsappHref(text?: string): string {
  const digits = site.whatsapp.replace(/\D/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
