/** « Logiciel de caisse » devient « logiciel de caisse », pour suivre un nom dans une phrase. */
export function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/** « de BoutikFlow », mais « d’OrdiveX ». */
export function ofName(name: string): string {
  return /^[aeiouyàâéèêëîïôûù]/i.test(name) ? `d’${name}` : `de ${name}`;
}

/** « décembre 2026 », à l'heure de Conakry. */
export function monthOf(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "Africa/Conakry" }).format(date);
}

/**
 * Un texte écrit par un visiteur, avec les espaces insécables du français : un « : » ou un « ! » ne se retrouve
 * jamais seul au début d'une ligne.
 */
export function bindPunctuation(text: string): string {
  return text.replace(/ ([;:!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
}
