# Références

Les modèles de code repérés sur 21st.dev ou ailleurs, gardés comme source d'inspiration. Chaque fichier est copié tel quel, sans retouche.

- **Le site n'utilise pas ce dossier.** Il est exclu de la vérification TypeScript, du contrôle ESLint et de Tailwind : un modèle peut contenir des erreurs ou des dépendances sans casser le site.
- **Un modèle ne passe jamais tel quel dans `src/`.** On l'adapte à la charte (`docs/direction-artistique.md`) : couleurs, polices, textes et images de TrillionX. On retire aussi tout ce qui se charge depuis un autre site (polices, images), pour la vitesse et la confidentialité des visiteurs.
- **Avant de reprendre du code tel quel**, vérifier les conditions d'utilisation indiquées sur la page d'origine.

## Rangement

Un sous-dossier par type d'élément : `footers/`, `heros/`, `menus/`, `sections/`, `boutons/`, `animations/`… Le fichier garde le nom du composant d'origine.

## Index

| Fichier | Élément | Source | Ajouté le | Repris dans le site |
| --- | --- | --- | --- | --- |
| [footers/tuck-pile-footer.tsx](footers/tuck-pile-footer.tsx) | Pied de page : une pile de cartes glissées derrière le bas de page, qui se soulèvent au survol | 21st.dev, composant « TuckPileFooter » de Kedhareswer | 16/12/2026 | Oui : pied de page du site, `src/components/site-footer.tsx` et `src/components/footer/` |

## Autres références, hors de ce dossier

| Source | Contenu | Remarque |
| --- | --- | --- |
| 21st.dev, rubriques des témoignages et des notes en étoiles | 161 modèles de témoignages et 142 modèles d'étoiles, parcourus en images le 23/12/2026 pour la partie « Avis » | Inspiration seulement : la note et les cartes du site sont dessinées pour TrillionX (`src/components/reviews/`), sans code repris |
| `reference-andromis/`, à la racine | Deux vidéos de navigation sur andromis.fr, le niveau de finition visé (analyse : `docs/analyse-andromis.md`, section 11). Les films et captures des réalisations TrillionX : BoutikFlow, OrdiveX, SmartSchool | Fichiers lourds (une vidéo de 122 Mo) : à exclure de git. Le site n'en lit aucun ; les films et images qu'il affiche sont des copies optimisées dans `public/realisations/` |
