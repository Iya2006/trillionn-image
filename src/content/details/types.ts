import type { ProjectShot } from "@/content/projects";

/**
 * La fiche détaillée d'une réalisation : le contenu de la brochure du produit, mis en page
 * sur sa page (/realisations/…). Une fiche par produit, ajoutée quand TrillionX fournit son document.
 * Sans fiche, la page garde sa version courte (« Ce que fait … »).
 * Chaque brochure a sa forme : seules l'entrée (overview), les modules et le bandeau de fin
 * sont communs ; les autres sections n'apparaissent que si la brochure les contient.
 */

/** Un point clé : un titre court et sa phrase ; « tag » le précède quand la brochure en met un (« Partiel »). */
export type DetailPoint = { title: string; text: string; tag?: string };

/** Une capture de l'écran réel, avec une légende si elle en a une dans la brochure. */
export type DetailShot = ProjectShot & {
  caption?: string;
  /** Sans cadre de fenêtre : un gros plan (reçu), une fenêtre de dialogue ou des téléphones. */
  bare?: boolean;
  /** Affichée à sa taille de document (un reçu, un bulletin), sans prendre toute la colonne. */
  compact?: boolean;
};

/**
 * Un bloc du détail d'un module : une liste ou un paragraphe, titré ou non.
 * Le ton dit de quel côté il se place : la situation sans logiciel (« before »), ce qu'elle coûte
 * (« risk ») ou ce que change le logiciel (« after »). Sans ton, c'est une liste simple.
 */
export type DetailGroup = {
  title?: string;
  tone?: "before" | "risk" | "after";
  text?: string;
  items?: string[];
};

/** Un encadré de la brochure : « Bon à savoir », un exemple, une précision. */
export type DetailNote = { title: string; text: string };

/** Un tableau à deux colonnes (les rôles et ce qu'ils peuvent faire). */
export type DetailTable = { head: [string, string]; rows: [string, string][] };

/** La suite d'un module, sous son détail : la page « suite » de la brochure. */
export type DetailPart = {
  title: string;
  shots?: DetailShot[];
  points?: DetailPoint[];
  table?: DetailTable;
  note?: DetailNote;
};

export type DetailModule = {
  /** Le numéro du module dans la brochure (« 01 », « 19 », « 53 »). */
  number: string;
  title: string;
  /** Ce que fait le module, en une ligne : le sommaire ou le sous-titre de la brochure. */
  summary: string;
  /** La phrase qui ouvre la page du module. */
  intro?: string;
  /** Une mention à côté du nom (« En cours de mise en service »). */
  badge?: string;
  /** Le détail : une seule liste, ou plusieurs blocs titrés. */
  groups: DetailGroup[];
  /** Des étapes, dans l'ordre (« Nommez votre boutique », « Créez votre compte »…). */
  steps?: DetailPoint[];
  /** Les points clés, quand la brochure en donne. */
  keyPoints?: DetailPoint[];
  /** Le titre des points clés, « À retenir » par défaut. */
  keyTitle?: string;
  notes?: DetailNote[];
  shots?: DetailShot[];
  /** Les pages « suite » du module, sous son détail. */
  parts?: DetailPart[];
};

/** Une étape du circuit. */
export type FlowStep = {
  title: string;
  text: string;
  /** Ce qui mène à l'étape suivante, écrit sur le circuit (« transfert »). */
  via?: string;
  /** Une branche qui part de l'étape (la vente part aussi en caisse). */
  branch?: { via: string; title: string; text: string };
};

export type ProjectDetails = {
  overview: { title: string; text: string; pillars?: DetailPoint[]; facts: string[] };
  /** Des cartes : les difficultés du quotidien, les profils d'utilisateurs. */
  cards?: { title: string; lead?: string; items: DetailPoint[] };
  comparison?: {
    title: string;
    lead?: string;
    /** Titres des deux colonnes. */
    before: string;
    after: string;
    rows: { before: string; after: string }[];
  };
  flow?: {
    title: string;
    lead: string;
    /** La phrase écrite au centre du circuit. */
    core: string;
    /** Les étapes, dans l'ordre ; la dernière ramène à la première. */
    steps: FlowStep[];
    caption: string;
    strengths: { title: string; items: DetailPoint[] };
  };
  modules: {
    title: string;
    lead: string;
    /** Le nom d'un module dans la brochure, au singulier et au pluriel : « module » par défaut. */
    unit?: [string, string];
    families: { title: string; lead?: string; modules: DetailModule[] }[];
    note?: string;
  };
  access?: { title: string; lead: string; items: DetailPoint[]; shot?: DetailShot };
  /**
   * Le bandeau de fin, et le bouton de l'en-tête. Sans « href », le bouton mène au contact ;
   * avec, il ouvre le produit lui-même (BoutikFlow s'essaie en ligne).
   */
  cta: { label: string; href?: string; title: [string, string]; text: string; phones?: readonly string[] };
  /** La brochure complète, à télécharger (public/fiches/). */
  brochure?: { href: string; size: string };
};
