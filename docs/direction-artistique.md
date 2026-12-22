# Direction artistique TrillionX

Version 3.2, 22 décembre 2026. Référence pour le site et pour tous les supports : vidéos, présentations, réseaux sociaux.

La version 2 gardait l'idée et les couleurs de la version 1 (15 décembre 2026) et changeait la présentation : fond porcelaine, cartes blanches, un seul bleu pour le texte en couleur et une seule police pour les titres et le texte. La version 3 ajoute un sixième métier, l'automatisation et le CRM, harmonise les boutons, anime l'accroche de l'accueil et crée les pages Réalisations et Contact. Le niveau de finition visé est celui d'andromis.fr. Ce site sert d'exemple de qualité, pas de modèle à copier (voir `docs/analyse-andromis.md`).

## 1. L'idée : tout se croise au X

TrillionX réunit six métiers : sites web, applications web, applications mobiles, logiciels de gestion, automatisation et CRM, et motion design. Chaque métier a sa couleur. Sur le site, ces couleurs avancent comme des rubans et se croisent au centre du X, là où brille l'étincelle dorée du logo.

Le message : un seul studio coordonne tout, et les outils qu'il crée fonctionnent ensemble.

Trois règles en découlent :

- **Une couleur par métier, partout** : accueil, pages services, réalisations, vidéos.
- **Le nuit et l'or viennent du logo.** Le nuit porte le texte, les sections sombres et le bouton principal, « Démarrer un projet ». L'or est réservé à l'étincelle et à la flèche de ce bouton, qui s'allume au survol.
- **Le fond reste clair** pour que les couleurs ressortent. Les surfaces sombres marquent les moments forts : l'écran du film, le bloc de contact, le bandeau de fin de page et le pied de page.

## 2. Couleurs

### Couleurs de marque

| Nom | Hex | Rôle |
| --- | --- | --- |
| Nuit | `#0F1C27` | Texte, X du logo, sections sombres |
| Abysse | `#08121B` | Fond des grandes sections sombres, bandeau du pied de page |
| Or | `#F5B443` | Étincelle, bouton principal |
| Blanc | `#FFFFFF` | Cartes, fond des sections claires |
| Porcelaine | `#F7F9FC` | Fond des sections « studio », comme les six métiers |
| Filet | `#E3E8EF` | Contour d'un pixel autour des cartes blanches |
| Accent | `#2448E0` | Seule couleur pour du texte coloré : la seconde phrase des titres (6,8:1 sur blanc) |
| Givre | `#F1F4F7` | Fond secondaire, zones calmes |
| Ardoise | `#586675` | Texte secondaire |
| Erreur | `#B42318` | Messages d'erreur des formulaires (6,6:1 sur blanc) |

### Couleurs des six métiers

| Métier | Couleur | Hex | Texte posé dessus | Variante pour du texte sur blanc |
| --- | --- | --- | --- | --- |
| Sites web | Bleu électrique | `#2F5BFF` | Blanc (5,2:1) | `#2448E0` (6,8:1) |
| Applications web | Violet | `#7B4DFF` | Blanc (4,8:1) | `#6A3CF0` (6,0:1) |
| Applications mobiles | Corail | `#FF5A3C` | Nuit (5,6:1) | `#C9361B` (5,2:1) |
| Logiciels de gestion | Menthe | `#12C59A` | Nuit (7,8:1) | `#0A7F63` (5,0:1) |
| Automatisation et CRM | Cyan | `#00B4D8` | Nuit (7,0:1) | `#006D84` (6,0:1) |
| Motion design | Fuchsia | `#FF3EA5` | Nuit (5,3:1) | `#C2187A` (5,7:1) |

Chaque métier a aussi une teinte douce (`--web-soft`, etc.), utilisée en fond des illustrations.

Les contrastes sont calculés selon les règles d'accessibilité WCAG 2.2, qui demandent au moins 4,5:1 pour le texte courant. L'or ne porte jamais de texte blanc (1,8:1) : le texte posé sur l'or est toujours nuit (9,5:1).

Les réalisations gardent les couleurs de chaque produit (BoutikFlow, OrdiveX, SmartSchool), avec un contraste d'au moins 4,5:1 pour leur texte.

## 3. Typographie

- **Instrument Sans, pour les titres et le texte.** Police variable. Titres en graisse 600 à 650, avec un interlettrage resserré (−0,045 em pour les grands titres). Texte en 400, boutons en 600. Anybody, la police des titres de la version 1, n'est plus utilisée.
- **Les titres de section tiennent en deux phrases courtes**, une par ligne. La seconde est en bleu accent, comme le titre d'accueil. Exemples : « Six métiers. / Tout est fait maison. », « Des preuves. / Pas des promesses. », « Du premier échange / à la mise en ligne. », « Ils tournent déjà. / À vous de jouer. ». On colore toujours une phrase entière, jamais un mot isolé.
- **Typographie française.** Une espace insécable précède le deux-points ; une espace fine insécable précède « ; », « ! » et « ? » et se place à l'intérieur des guillemets. Aucun signe ne se retrouve seul en début de ligne.
- **Gochi Hand, pour l'écriture à la main.** Réservée aux illustrations : les légendes des cartes du pied de page et les post-it de l'illustration de la méthode. Le « Merci » des partenaires est un dessin (un tracé), pas une police. Jamais pour un titre, un bouton ou le texte courant. Elle n'est pas préchargée : elle ne retarde pas l'affichage du haut de la page.
- Les polices sont téléchargées une fois, à la construction du site, puis servies par notre propre serveur. Le visiteur ne contacte pas Google. Des polices de secours calibrées évitent que la page saute pendant le chargement.
- Échelle fluide, qui s'adapte à l'écran :

  | Usage | Taille |
  | --- | --- |
  | Titre d'accueil | 2,5 à 5,75 rem |
  | Titres de section | 2 à 4 rem |
  | Titres de carte | 1,5 à 1,875 rem |
  | Texte d'introduction | 1,125 à 1,375 rem |
  | Texte | 1,0625 rem, interligne 1,6 |

  Les lignes de texte font au plus 65 caractères environ.
- Pas de majuscules forcées dans les intitulés.

## 4. Formes

- **Vocabulaire du motion design « à plat »** : le X, des rubans aux bouts arrondis, et des formes simples en aplats (cercle, carré arrondi, pilule, triangle, vague).
- **Les cartes « studio »** : blanches, arrondies à 1,5 rem, cernées d'un filet d'un pixel. L'illustration de chaque métier est posée sur une scène arrondie à 1 rem : sa teinte douce, avec une trame de points de la couleur du métier.
- **Arrondis** : pilule pour les boutons et étiquettes, 1,5 rem pour les cartes, 1 rem pour les illustrations.
- **Pas d'ombres grises génériques.** La profondeur vient de la superposition des couleurs et des filets. Exceptions : ce qui flotte au-dessus de la page (l'en-tête, le cadre du film, quelques éléments des réalisations) porte une ombre très légère teintée de nuit (`--ombre-flottante`). Les cartes du pied de page sont des objets posés sur une table : elles ont de petits coins (3 px) et une ombre très sombre, teintée de bleu, qui grandit quand on les soulève.
- **Le spectre**, un filet aux couleurs des métiers, sert de séparateur de marque.
- **Le mot TRILLIONX** existe en vectoriel (`src/components/brand/wordmark-paths.ts`), redessiné d'après le logo, pour les très grandes tailles. Le fichier d'origine est perdu : le kit du dossier `logo/` (SVG et PNG, voir `logo/LISEZ-MOI.md`) est redessiné à partir de ces tracés et du X du site. TrillionX l'a validé le 19 décembre 2026.

### Boutons

Toujours en pilule, avec la même famille partout. Une seule action principale par bloc.

| Bouton | Usage | Aspect |
| --- | --- | --- |
| Principal sur fond clair | « Démarrer un projet » | Nuit, texte blanc, flèche dans une pastille qui devient or au survol |
| Principal sur fond sombre | Même action dans les blocs sombres | Blanc, texte nuit, même pastille |
| Secondaire sur fond clair | « Voir le film », « Toutes nos réalisations » | Blanc, cerné d'un filet |
| Secondaire sur fond sombre | « Voir nos services » | Voile blanc transparent, cerné d'un filet clair |
| Lien | Suites de lecture dans un texte ou un menu | Texte souligné au survol, flèche qui avance |

## 5. Mouvement

### Principes

1. **Un grand moment par section.** Sur l'accueil : l'accroche, le film des métiers, les illustrations qui se construisent, le parcours de la méthode, les cartes du pied de page et le grand mot TRILLIONX. Ailleurs, le mouvement répond au défilement ou à la souris.
2. **Le mouvement explique.** Les illustrations des services montrent ce que fait l'outil : une page qui se construit, un tableau qui se remplit, une notification qui arrive.
3. **Toujours fluide.** Seuls le déplacement, la taille et la transparence sont animés, ce qui reste fluide même sur un téléphone d'entrée de gamme. Les effets liés au défilement utilisent le moteur natif du navigateur.
4. **Le visiteur garde la main.** Aucune animation automatique ne tourne en boucle plus de 5 secondes : les illustrations jouent une fois, et le film de l'accueil a son propre bouton lecture/pause (règles d'accessibilité WCAG 2.2). Si l'appareil demande de réduire les animations, tout s'affiche directement dans son état final.
5. **Ce qui est hors de l'écran s'arrête**, pour la batterie et la fluidité.

### L'accroche de l'accueil

« Faites décoller / votre entreprise. / On s'occupe du moteur. » Les mots montent un à un et les lettres de « décoller » sautillent. Un trait doré file ensuite sous le mot, remonte et s'achève sur l'étincelle du logo. Autour du titre, les six métiers partent de derrière lui et rejoignent leur orbite. Au défilement, ils s'écartent lentement et les orbites tournent ; la souris les déplace à peine. L'entrée ne joue qu'une fois.

### Le film

Le lecteur n'a plus de légende visible : elle reste lisible par les lecteurs d'écran. Deux notifications débordent du cadre, à gauche et à droite (« Nouvelle demande de devis », « Relance envoyée »). Elles glissent depuis les côtés quand le film arrive à l'écran. En bas à gauche, dans l'image, une barre en verre réunit la lecture, le nom du chapitre en cours et un repère par chapitre, qui s'allonge et se remplit. Sur un écran bas, le film se réduit pour tenir en entier sous l'en-tête.

### Le menu Services

Le survol de « Services » ouvre un panneau : les six métiers avec leur icône et une ligne de description, une carte sombre consacrée à l'automatisation, puis les liens vers tous les services et les réalisations. Le panneau s'ouvre aussi au clic et au clavier ; Échap ou un clic à côté le ferment.

### Les métiers : des cartes qui se construisent

Chaque carte montre son illustration en train de se construire quand elle arrive à l'écran, une fois. Au survol de la carte, l'illustration rejoue.

### La méthode : un parcours épinglé

La section reste à l'écran pendant que le visiteur fait défiler. Les quatre étapes s'enchaînent sur une seule illustration : le site d'une entreprise fictive, de la première conversation à la première demande de devis (brief, maquette, développement, mise en ligne). L'illustration est marquée comme telle. Si le navigateur ne sait pas animer au défilement, ou si l'appareil demande moins d'animations, la section devient une liste de quatre étapes avec l'état final de l'illustration.

### Les réalisations : des cartes empilées

Les projets se superposent au défilement ; la carte précédente recule doucement. Les films s'ouvrent dans une fenêtre, avec le son, à la demande du visiteur.

### Les partenaires : l'étincelle écrit « Merci »

À gauche, qui utilise quel logiciel ; à droite, une affiche au bleu accent où l'étincelle du logo écrit « Merci » d'un seul trait, à la main, puis bondit pour devenir le point du « i ». Le trait est doré derrière elle, puis blanc. L'entrée ne joue qu'une fois ; au survol, l'étincelle pivote. Sur la page d'un logiciel, l'affiche prend les couleurs du produit. « Merci » est la voix de TrillionX, pas une citation : les témoignages des partenaires viennent en dessous, avec leurs guillemets et leur signature.

La partie est toujours présente. Un logiciel sans partenaire porte « Premiers noms à venir » dans un contour pointillé, comme les réseaux sociaux à venir, et l'affiche annonce les témoignages. Aucun nom ni témoignage n'est inventé pour remplir.

### La page introuvable : l'éclipse

Une adresse inconnue mène à une nuit d'éclipse : « Cette page s'est éclipsée. / Pas nous. » L'étincelle quitte le devant du X, passe derrière lui, et sa lumière jaillit par ses quatre creux. Le X ne se voit plus qu'à contre-jour, bordé d'or. L'entrée ne joue qu'une fois ; avec les animations réduites, l'éclipse est déjà là. Si une page tombe en panne dans le navigateur, la même éclipse le dit : « Courte éclipse. / La lumière revient. », avec un bouton pour recharger et un lien WhatsApp.

### Les pages Réalisations et Contact

Sur la page Réalisations, les écrans des trois logiciels, inclinés comme sur un bureau, sont distribués un à un à côté du titre. Les filtres par secteur (commerce, santé, éducation) ne gardent que les cartes du secteur choisi. En bas de page, les six rubans des métiers se dessinent et rejoignent l'étincelle au rythme du défilement. La page Contact met le formulaire à l'écran dès l'arrivée, à côté des étapes et des moyens de nous joindre.

### Le bouton WhatsApp

Un rond vert WhatsApp au logo bleu nuit, en bas à droite de l'écran, cerclé de blanc pour se détacher des sections sombres. Il apparaît une fois l'ouverture de la page passée et se retire là où il gênerait ou ferait doublon : le parcours épinglé de la méthode, le bloc de contact et le pied de page. Au survol, l'étincelle dorée s'allume, comme sur les boutons. La conversation s'ouvre avec un message déjà écrit. Si le formulaire ne peut pas partir, son message d'erreur propose d'envoyer la demande sur WhatsApp, déjà rédigée.

### Le pied de page : la table du studio et la signature

Sept cartes dépassent du bandeau du bas : les six métiers et une note dorée. Elles sortent de la poche une à une quand le pied de page arrive à l'écran, une seule fois par visite de la page. Au survol, au clavier ou au toucher, une carte se soulève, se redresse et montre sa légende écrite à la main. Un clic la garde en l'air. Sous la note, une enveloppe permet de nous écrire. La carte du motion design fait rebondir sa balle tant qu'elle est soulevée ; sur celle de l'automatisation, le signal parcourt les trois branches du scénario. Si l'appareil demande moins d'animations, les cartes sont posées d'emblée et se soulèvent sans transition.

Sous la devise, les réseaux sociaux. Une page ouverte devient un lien qui prend l'or au survol ; une page à venir reste une icône au contour pointillé, sous le titre « Bientôt sur les réseaux ». Il suffit de coller l'adresse d'une page dans la configuration du site pour que son icône devienne un lien, ici et dans le bloc de contact.

En bas du bandeau, le mot TRILLIONX occupe toute la largeur, posé sur le filet des mentions légales. Ses lettres montent une à une quand il arrive à l'écran, puis l'étincelle du logo s'allume au cœur du X. Au survol, la lettre sous la souris sautille et l'étincelle s'avive sur le X. Le mot est décoratif : les lecteurs d'écran l'ignorent, le nom figure déjà dans le logo et les mentions.

### Rythmes

| Type | Durée | Courbe |
| --- | --- | --- |
| Survol, bouton | 150 à 250 ms | Sortie douce |
| Entrée d'un élément | 600 à 900 ms | Sortie exponentielle, `cubic-bezier(0.16, 1, 0.3, 1)` |
| Accroche de l'accueil | 0,9 s par mot, 60 ms d'écart ; le trait doré se dessine à partir de 0,95 s | Sortie exponentielle |
| Écrans des réalisations | 1 s, 120 ms d'écart | Sortie exponentielle |
| Rubans | 1,1 s | Accélération puis freinage |
| Étincelle | 0,6 s | Léger rebond |
| Carte du pied de page | 0,62 s pour se soulever ; à l'entrée, 0,78 s, avec 95 ms d'écart entre deux cartes | Sortie douce |
| Enveloppe | 0,55 s | Léger rebond |
| Signal de l'automatisation (pied de page) | 1,4 s par passage, 0,18 s d'écart entre les branches | Linéaire |
| « Merci » des partenaires | 2,6 s : 1,75 s pour écrire, 0,5 s de bond, puis l'étincelle s'allume | Départ et arrivée en douceur |
| Éclipse de la page introuvable | 2,8 s : l'étincelle se retire en 0,75 s, puis la lumière jaillit | Accélération puis freinage, puis sortie exponentielle |
| Bouton WhatsApp | 0,35 s pour apparaître, 0,3 s pour se retirer | Sortie douce |
| Lettres du grand mot | 1 s à l'entrée, avec 60 ms d'écart ; 0,5 s au survol | Sortie exponentielle, puis sortie douce |
| Parcours de la méthode | Suit le défilement : environ 70 % de hauteur d'écran par étape | Linéaire |

## 6. Ton des textes

Français simple, vouvoiement, phrases courtes. On dit ce que le client obtient, pas comment c'est construit. Aucun chiffre ni témoignage inventé : les réalisations et les avis affichés sont réels. Un exemple fictif (comme l'entreprise de l'illustration de la méthode) est toujours présenté comme une illustration.

## 7. Ce qui a été retiré

- **Le bouton clair/sombre de l'en-tête.** La charte est claire, avec des sections sombres prévues dans la mise en page.
- **Le bouton pause général.** Plus aucune animation ne tourne en boucle sans action du visiteur ; le film garde son propre bouton.
- **La police Anybody** (version 1).
- **La légende visible du film et la barre des chapitres sous l'image** (version 2), remplacées par la barre en verre dans l'image.
- **Les effets décoratifs sans fonction.**

## 8. Technique, en bref

- **Site** : Next.js 16 (React 19, TypeScript) et Tailwind CSS 4.
- **Animations** : GSAP 3.15 pour les illustrations et le film. Animations au défilement en CSS natif (`animation-timeline`), avec une version fixe pour les navigateurs qui ne les gèrent pas.
- **Formulaire de contact** : action serveur Next.js. Validation dans le navigateur puis sur le serveur, champ piège et délai minimal contre les robots. Chaque demande part par e-mail dans la boîte Gmail de TrillionX (réglages `SMTP_*` du fichier `.env.local`, voir le README) ; un webhook (`CONTACT_WEBHOOK_URL`) peut s'y ajouter. Sans réception configurée, le formulaire le dit clairement au lieu de faire semblant d'envoyer, et propose d'envoyer la demande sur WhatsApp.
- **Figma** : le fichier « TrillionX — Refonte du site » contient l'accueil et la page Réalisations, importés depuis le site construit, en calques modifiables.
- **Une fois toutes les pages vitrines terminées** : contenus gérés avec Payload CMS 3 et PostgreSQL.
