/**
 * Configuration centrale du site TrillionX.
 * Toutes les informations marquées « À COMPLÉTER » sont provisoires :
 * les remplacer ici suffit, elles sont reprises partout sur le site.
 */

export type Social = { label: string; href: string };
export type TeamMember = { name: string; role: string; photo?: string };

export const site = {
  name: 'TrillionX',
  /** À COMPLÉTER : nom de domaine définitif (utilisé pour le référencement et le plan du site). */
  url: 'https://www.trillionx.example',
  tagline: 'Sites web, applications, logiciels de gestion et motion design.',
  description:
    'TrillionX conçoit des sites web, des applications web et mobiles et des logiciels de gestion sur mesure, et réalise les vidéos motion design qui les présentent.',
  locale: 'fr_FR',
  lang: 'fr',

  /** À COMPLÉTER : coordonnées. */
  email: 'contact@trillionx.example',
  phone: '+000 00 00 00 00',
  /** Numéro WhatsApp au format international sans « + » ni espaces, ex. 33612345678. Vide = masqué. */
  whatsapp: '',
  /** À COMPLÉTER : ville / pays ou zone desservie. Vide = masqué. */
  area: '',

  /** À COMPLÉTER : réseaux sociaux. Liste vide = section masquée. */
  socials: [] as Social[],

  /**
   * Adresse d'envoi des formulaires (Formspree, Web3Forms, API maison…).
   * Vide : le formulaire ouvre la messagerie du visiteur avec le message prérempli.
   */
  formEndpoint: '',

  /** Tranches de budget proposées dans le questionnaire de devis. À ADAPTER à la devise. */
  budgets: [
    'À définir ensemble',
    'Moins de 1 500 €',
    '1 500 à 5 000 €',
    '5 000 à 15 000 €',
    'Plus de 15 000 €',
  ],

  /** Chemin d'une vidéo showreel dans /public (ex. /media/showreel.mp4). Vide = animation de démonstration. */
  showreel: '',

  /** Membres de l'équipe affichés sur la page Studio. Liste vide = section masquée. */
  team: [] as TeamMember[],

  /** À COMPLÉTER : informations légales (page Mentions légales). */
  legal: {
    company: 'TrillionX',
    form: 'À COMPLÉTER (forme juridique)',
    registration: 'À COMPLÉTER (numéro d’immatriculation)',
    address: 'À COMPLÉTER (adresse du siège)',
    director: 'À COMPLÉTER (responsable de la publication)',
    host: 'À COMPLÉTER (hébergeur du site : nom, adresse)',
  },
};

export const nav = [
  { label: 'Services', href: '/services/' },
  { label: 'Réalisations', href: '/realisations/' },
  { label: 'Studio', href: '/studio/' },
  { label: 'Contact', href: '/contact/' },
];
