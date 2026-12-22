import { notFound } from "next/navigation";

/** Le titre de l'onglet, repris de la page « introuvable » : sans lui, le navigateur affiche celui de l'accueil. */
export { metadata } from "../not-found";

/** Une adresse qui ne correspond à aucune page arrive ici : elle affiche la page « introuvable » du site (../not-found.tsx). */
export default function UnknownPage() {
  notFound();
}
