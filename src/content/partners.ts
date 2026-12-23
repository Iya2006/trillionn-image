/**
 * Les partenaires qui utilisent déjà nos logiciels, et ce qu'ils en disent.
 * Chaque entrée est publiée avec l'accord du partenaire : son nom, son logo et son témoignage.
 * La partie « Ils l'utilisent » est toujours sur le site (accueil, Réalisations, page de chaque logiciel) :
 * un logiciel sans partenaire affiche « Premiers noms à venir ». Il suffit d'ajouter une entrée ici pour qu'elle
 * prenne sa place. Un témoignage confié ici se lit parmi les avis laissés sur le site (src/content/reviews.ts).
 * Aperçu de la partie remplie, avec des exemples, en local seulement : /apercu/temoignages.
 */

/** Les logiciels de nos réalisations, par leur adresse (src/content/projects.ts). */
export type PartnerProduct = "boutikflow" | "ordivex" | "smartschool";

export type Partner = {
  /** Le nom affiché, tel que le partenaire l'accepte (« Pharmacie Médine »), ou une mention discrète (« Une pharmacie de Ratoma »). */
  name: string;
  /** Le logiciel qu'il utilise. */
  product: PartnerProduct;
  /** Son activité et sa ville, en quelques mots (« Pharmacie, Conakry »). */
  place?: string;
  /** Son logo, publié avec son accord : fichier dans public/partenaires/. */
  logo?: { src: string; width: number; height: number };
  /** Son témoignage, avec ses mots (une ligne vide sépare deux paragraphes), et la personne qui parle. */
  testimonial?: { quote: string; author?: string; role?: string };
};

export const partners: readonly Partner[] = [
  // Ces deux clients étaient déjà cités sur le site (« Utilisé par … »), avec leur accord.
  { name: "diaby’s shop", product: "boutikflow" },
  { name: "Pharmacie Médine", product: "ordivex" },
];
