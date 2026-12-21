import type { StyleWithVars } from "@/lib/css";
import type { Universe } from "./universes";

/**
 * Réalisations : les logiciels conçus et développés par TrillionX, chacun avec son film.
 * Tout ce qui est écrit ici vient des supports de TrillionX (affiches, films, captures) :
 * rien n'est inventé. Les clients cités ont accepté d'apparaître sur le site.
 * Ces fiches passeront dans l'administration à l'étape 2.
 */

export type ProjectFilm = {
  /** Fichier vidéo, servi depuis public/. */
  src: string;
  /** Image d'aperçu extraite du film, à sa taille d'origine. */
  poster: string;
  width: number;
  height: number;
  /** Durée lisible, par exemple « 1 min 40 ». */
  duration: string;
};

export type ProjectShot = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

/** Couleurs du produit, relevées dans ses propres supports. Contrastes vérifiés (AA). */
export type ProjectTheme = {
  scheme: "dark" | "light";
  /** Fond de la carte et halo posé dans son coin haut gauche. */
  bg: string;
  glow: string;
  text: string;
  /** Texte secondaire. */
  muted: string;
  /** Couleur du produit : pastille, coches, bouton de lecture. */
  accent: string;
  /** Texte posé sur la couleur du produit. */
  onAccent: string;
};

/** Les secteurs, pour classer les réalisations ; l'ordre est celui des filtres. */
export const projectCategories = [
  { key: "commerce", label: "Commerce" },
  { key: "sante", label: "Santé" },
  { key: "education", label: "Éducation" },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]["key"];

export type Project = {
  slug: string;
  name: string;
  /** Le secteur, tel qu'un visiteur le chercherait. */
  sector: string;
  category: ProjectCategory;
  /** Ce que c'est, en deux ou trois mots. */
  kind: string;
  /** Le client qui l'utilise, cité avec son accord. */
  client?: string;
  /** Adresse publique du logiciel, s'il en a une. */
  url?: string;
  /** Ce que fait le logiciel, en une phrase. */
  promise: string;
  features: string[];
  universes: Universe[];
  /** Capture du logiciel. Sans capture, l'image du film tient lieu de visuel. */
  shot?: ProjectShot;
  /** Capture du logiciel sur téléphone, posée sur le coin de la capture principale. */
  phone?: ProjectShot;
  film: ProjectFilm;
  theme: ProjectTheme;
};

export const projects: Project[] = [
  {
    slug: "boutikflow",
    name: "BoutikFlow",
    sector: "Boutiques et commerces",
    category: "commerce",
    kind: "Logiciel de caisse et de gestion",
    client: "diaby’s shop",
    promise: "La caisse, le stock et la vitrine de votre boutique, dans une seule application.",
    features: [
      "Encaisser en quelques secondes, même sans internet.",
      "Paiement comptant, partiel ou à crédit : les dettes ne restent plus dans un cahier.",
      "Le stock, les clients et l’équipe, avec un accès pour chacun.",
      "Une vitrine en ligne, et les commandes qui arrivent sur WhatsApp.",
    ],
    universes: ["gestion", "app", "motion"],
    shot: {
      src: "/realisations/boutikflow-tableau-de-bord.webp",
      width: 1556,
      height: 969,
      alt: "Tableau de bord de BoutikFlow : chiffre d’affaires, bénéfice net, dépenses, commandes, courbe des ventes et répartition des paiements entre Orange Money et espèces.",
    },
    film: {
      src: "/realisations/boutikflow-film.mp4",
      poster: "/realisations/boutikflow-film.webp",
      width: 576,
      height: 1024,
      duration: "1 min 40",
    },
    theme: {
      scheme: "dark",
      bg: "#06211b",
      glow: "#0b3b33",
      text: "#eafbf5",
      muted: "#9fcabd",
      accent: "#3fd6ad",
      onAccent: "#04140f",
    },
  },
  {
    slug: "ordivex",
    name: "OrdiveX",
    sector: "Pharmacies",
    category: "sante",
    kind: "Logiciel de gestion de pharmacie",
    client: "Pharmacie Médine",
    promise: "Le comptoir, le stock, les ordonnances et la comptabilité d’une pharmacie, au même endroit.",
    features: [
      "Ventes au comptoir, en espèces ou par Mobile Money : Orange Money, MTN MoMo.",
      "Stocks et dates de péremption suivis, réapprovisionnement suggéré.",
      "Ordonnances, patients, fournisseurs, factures et assurances, archivés et retrouvés en un clic.",
      "Accès protégé par code, conformité DNPM, et ça fonctionne même sans connexion.",
    ],
    universes: ["gestion", "app", "motion"],
    shot: {
      src: "/realisations/ordivex-catalogue.webp",
      width: 1582,
      height: 898,
      alt: "Catalogue d’OrdiveX : 770 produits référencés, valeur du stock à l’achat et à la vente, produits en rupture, et liste des médicaments avec catégorie, prix et date de péremption.",
    },
    film: {
      src: "/realisations/ordivex-film.mp4",
      poster: "/realisations/ordivex-film.webp",
      width: 576,
      height: 1024,
      duration: "1 min 11",
    },
    theme: {
      scheme: "light",
      bg: "#e3eff8",
      glow: "#f4f9fb",
      text: "#071b31",
      muted: "#3f5a74",
      accent: "#1f66ad",
      onAccent: "#ffffff",
    },
  },
  {
    slug: "smartschool",
    name: "SmartSchool",
    sector: "Écoles",
    category: "education",
    kind: "Plateforme de gestion scolaire",
    url: "https://trxsmartschool.com",
    promise: "Toute l’école sur un tableau de bord, et les familles informées où qu’elles soient.",
    features: [
      "Élèves, enseignants, classes et finances, suivis en un regard.",
      "Le bulletin officiel en quelques secondes, plus en plusieurs heures.",
      "Notes, absences, devoirs, paiements et reçus consultés par les familles, sans se déplacer.",
      "Chaque encaissement enregistré, avec son reçu.",
    ],
    universes: ["gestion", "app", "motion"],
    // Captures faites par TrillionX dans l'application en service (20 décembre 2026). Le nom et le logo
    // de l'établissement, et le nom du compte connecté, sont floutés.
    shot: {
      src: "/realisations/smartschool-tableau-de-bord.webp",
      width: 1600,
      height: 872,
      alt: "Tableau de bord de supervision de SmartSchool : recettes, dépenses et résultat net de l’année, présence observée, élèves et enseignants actifs, classes ouvertes, impayés à relancer et alerte de la direction.",
    },
    phone: {
      src: "/realisations/smartschool-comptabilite-mobile.webp",
      width: 591,
      height: 1016,
      alt: "SmartSchool sur téléphone, écran Comptabilité : encaissements restants par classe, déjà payé et reste à payer, et taux de recouvrement.",
    },
    film: {
      src: "/realisations/smartschool-film.mp4",
      poster: "/realisations/smartschool-film.webp",
      width: 848,
      height: 480,
      duration: "1 min 25",
    },
    theme: {
      scheme: "dark",
      bg: "#0c1a35",
      glow: "#173670",
      text: "#eef4ff",
      muted: "#a8bcda",
      accent: "#62adff",
      onAccent: "#06122a",
    },
  },
];

/** Variables CSS d'un produit, à poser sur sa carte. */
export function projectThemeVars(theme: ProjectTheme): StyleWithVars {
  return {
    "--p-bg": theme.bg,
    "--p-glow": theme.glow,
    "--p-text": theme.text,
    "--p-muted": theme.muted,
    "--p-accent": theme.accent,
    "--p-on-accent": theme.onAccent,
    colorScheme: theme.scheme,
  };
}
