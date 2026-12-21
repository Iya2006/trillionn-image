/**
 * Formes de la scène « Motion design », dans un cadre de 200 × 200 :
 * un cercle devient un carré arrondi, puis le X de TrillionX.
 * Partagées par la scène (serveur) et l'animation (client).
 */
export const MORPH_CIRCLE = "M100 20C144 20 180 56 180 100S144 180 100 180 20 144 20 100 56 20 100 20Z";
export const MORPH_SQUARE = "M52 24H148C163 24 176 37 176 52V148C176 163 163 176 148 176H52C37 176 24 163 24 148V52C24 37 37 24 52 24Z";
export const MORPH_X = "M17 30H69L100.2 66.8 131.4 30H183.4L128.2 99.6 183.4 169.2H131.4L100.2 132.4 69 169.2H17L72.2 99.6Z";
