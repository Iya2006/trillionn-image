/** « Logiciel de caisse » devient « logiciel de caisse », pour suivre un nom dans une phrase. */
export function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/** « de BoutikFlow », mais « d’OrdiveX ». */
export function ofName(name: string): string {
  return /^[aeiouyàâéèêëîïôûù]/i.test(name) ? `d’${name}` : `de ${name}`;
}
