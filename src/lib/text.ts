/** « Logiciel de caisse » devient « logiciel de caisse », pour suivre un nom dans une phrase. */
export function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/** « vous êtes à l'écoute » devient « Vous êtes à l'écoute ». Un « iPhone » en tête de phrase reste tel quel. */
export function upperFirst(text: string): string {
  return text.replace(
    /^([^\p{L}\p{N}]*)(\p{Ll})(?!\p{Lu})/u,
    (_, before: string, letter: string) => before + letter.toLocaleUpperCase("fr-FR"),
  );
}

/** Les petits mots d'un nom gardent leur minuscule : « Ousmane de Souza ». */
const SMALL_WORDS = new Set(["de", "du", "des", "d", "la", "le", "et"]);

/**
 * Un nom écrit sans majuscules prend les siennes : « mariama n'diaye » devient « Mariama N'Diaye ».
 * Un mot qui en porte déjà une reste tel quel.
 */
export function properName(name: string): string {
  return name.replace(/(^|[\s'’-])(\p{Ll}+)(?!\p{L})/gu, (whole, before: string, word: string, at: number) => {
    const small = at > 0 && SMALL_WORDS.has(word);
    const ending = word.length === 1 && /['’]/.test(before);
    return small || ending ? whole : before + upperFirst(word);
  });
}

/** L'apostrophe droite du clavier devient celle de l'imprimerie, comme partout sur le site : « l’équipe ». */
export function curlApostrophes(text: string): string {
  return text.replace(/(\p{L})'(?=\p{L})/gu, "$1’");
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
