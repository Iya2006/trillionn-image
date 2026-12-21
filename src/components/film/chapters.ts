/**
 * Chapitres du film TrillionX : un par métier, dans l'ordre du film.
 * Partagé par les scènes (rendues côté serveur) et le lecteur (côté client).
 */

export type FilmChapterId = "web" | "app" | "mobile" | "gestion" | "motion";

export type FilmChapter = {
  id: FilmChapterId;
  /** Nom court, affiché sur le bouton du chapitre. */
  label: string;
};

export const FILM_CHAPTERS: FilmChapter[] = [
  { id: "web", label: "Sites web" },
  { id: "app", label: "Applications web" },
  { id: "mobile", label: "Applications mobiles" },
  { id: "gestion", label: "Logiciels de gestion" },
  { id: "motion", label: "Motion design" },
];
