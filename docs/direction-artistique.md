# Direction artistique TrillionX

Version 4.0, 23 décembre 2026. Référence pour le site et pour tous les supports : vidéos, présentations, réseaux sociaux.

La version 4 répond aux premiers retours reçus sur le site : pas d'étoiles, pas de petits dessins qui ressemblent à des emojis, pas de fond jaune, rien de posé sur le film. Le site doit paraître haut de gamme, donc on retire plus qu'on n'ajoute. Le niveau de finition visé est celui d'andromis.fr. Ce site sert d'exemple de qualité, pas de modèle à copier (voir `docs/analyse-andromis.md`).

## 1. L'idée : un bleu, un X

Deux choses suffisent à reconnaître TrillionX : le bleu de la marque et le X du logo.

- **Le bleu porte les moments forts.** L'ouverture de l'accueil, le remerciement aux partenaires, le bloc de contact, le bandeau de fin de page et la fin du film sont posés sur le même bleu, celui de « On s'occupe du moteur. ».
- **Le X est le seul décor.** Très grand, ton sur ton, coupé par les bords. Jamais en petit, jamais en motif répété.
- **Le reste est calme** : fonds blancs ou porcelaine, texte nuit, beaucoup d'air. Ce sont les vrais écrans de nos logiciels et le film qui attirent l'œil.

Ce qu'on ne met jamais : étoiles, étincelles, emojis, autocollants, traits dessinés à la main, fausse écriture manuscrite, trames de points, écrans penchés, points lumineux, arcs-en-ciel. L'or n'existe que dans le logo officiel.

## 2. Couleurs

### Couleurs de marque

| Nom | Hex | Rôle |
| --- | --- | --- |
| Accent | `#2448E0` | Le bleu de la marque : grandes surfaces, seconde phrase des titres, icônes, états choisis (6,8:1 sur blanc) |
| Accent clair | `#B4C3FF` | Seconde phrase des titres sur le bleu ou sur la nuit. Sur le bleu, grands textes seulement (4:1) |
| Nuit | `#0F1C27` | Texte, bouton principal, pied de page |
| Abysse | `#08121B` | Page introuvable, bandeau du pied de page |
| Blanc | `#FFFFFF` | Cartes, sections claires, texte sur le bleu |
| Porcelaine | `#F7F9FC` | Fond des pages et des sections « studio » |
| Bleu doux | `#E4EAFF` | Fond des icônes et de l'illustration de la méthode |
| Filet | `#E3E8EF` | Contour d'un pixel autour des cartes blanches |
| Givre | `#F1F4F7` | Fond secondaire, zones calmes |
| Ardoise | `#586675` | Texte secondaire |
| Erreur | `#B42318` | Messages d'erreur des formulaires (6,6:1 sur blanc) |

Sur le bleu, le petit texte est blanc, à 88 % d'opacité au moins. Les contrastes suivent les règles d'accessibilité WCAG 2.2 : au moins 4,5:1 pour le texte courant, 3:1 pour les grands textes.

L'or du logo (`#F5B443`) reste dans le logo : ni fond, ni bouton, ni soulignement.

### Couleurs des six métiers

Chaque métier garde sa couleur, à trois endroits seulement : dans le film, dans son illustration et sur sa page. Partout ailleurs (menu, formulaires, listes, pied de page), les métiers sont en bleu.

| Métier | Couleur | Hex | Variante pour du texte sur blanc |
| --- | --- | --- | --- |
| Sites web | Bleu électrique | `#2F5BFF` | `#2448E0` (6,8:1) |
| Applications web | Violet | `#7B4DFF` | `#6A3CF0` (6,0:1) |
| Applications mobiles | Corail | `#FF5A3C` | `#BE3118` (5,8:1) |
| Logiciels de gestion | Menthe | `#12C59A` | `#08775D` (5,5:1) |
| Automatisation et CRM | Cyan | `#00B4D8` | `#006D84` (6,0:1) |
| Motion design | Fuchsia | `#FF3EA5` | `#C2187A` (5,7:1) |

Chaque métier a aussi une teinte douce (`--web-soft`, etc.), le fond uni de son illustration.

Les réalisations gardent les couleurs de chaque produit (BoutikFlow, OrdiveX, SmartSchool), avec un contraste d'au moins 4,5:1 pour leur texte.

## 3. Typographie

- **Une seule police, Instrument Sans**, pour les titres et le texte. Titres en graisse 600 à 700, avec un interlettrage resserré (−0,05 em pour les grands titres). Texte en 400, boutons en 600.
- **Les titres tiennent en deux phrases courtes**, une par ligne. La seconde est en bleu accent, ou en accent clair sur un fond bleu ou nuit. Exemples : « Des preuves. / Pas des promesses. », « Ils tournent déjà. / À vous de jouer. ». On colore toujours une phrase entière, jamais un mot isolé, et rien ne souligne ni ne décore un mot.
- **Typographie française.** Une espace insécable précède le deux-points ; une espace fine insécable précède « ; », « ! » et « ? » et se place à l'intérieur des guillemets. Aucun signe ne se retrouve seul en début de ligne.
- La police est téléchargée une fois, à la construction du site, puis servie par notre propre serveur. Le visiteur ne contacte pas Google. Une police de secours calibrée évite que la page saute pendant le chargement.
- Échelle fluide, qui s'adapte à l'écran :

  | Usage | Taille |
  | --- | --- |
  | Titre d'accueil | 2,6 à 6 rem |
  | Titres de page | 2,6 à 5,5 rem |
  | Titres de section | 2 à 4 rem |
  | Titres de carte | 1,4 à 2 rem |
  | Texte d'introduction | 1,125 à 1,375 rem |
  | Texte | 1,0625 rem, interligne 1,6 |

  Les lignes de texte font au plus 65 caractères environ.
- Pas de majuscules forcées dans les intitulés.

## 4. Formes

- **Des surfaces nettes** : grands aplats, grandes marges, filets d'un pixel. Une carte n'existe que si elle regroupe vraiment quelque chose.
- **Les écrans sont droits.** Une capture est montrée de face, dans une fenêtre claire, entière ou coupée par le bas de sa carte. Plusieurs écrans se décalent d'un cran, comme les fenêtres d'un ordinateur.
- **Les illustrations sont à plat**, en formes simples, sur un fond uni.
- **Arrondis** : pilule pour les boutons et étiquettes, 1,25 à 2 rem pour les cartes et les panneaux, 0,8 rem pour les fenêtres.
- **Les ombres** servent à ce qui flotte vraiment : l'en-tête, le film, les fenêtres, les cartes du pied de page. Elles sont larges, douces et teintées de nuit.
- **Le mot TRILLIONX** existe en vectoriel (`src/components/brand/wordmark-paths.ts`), redessiné d'après le logo, pour les très grandes tailles. Le fichier d'origine est perdu : le kit du dossier `logo/` (SVG et PNG, voir `logo/LISEZ-MOI.md`) est redessiné à partir de ces tracés et du X du site. TrillionX l'a validé le 19 décembre 2026.

### Boutons

Toujours en pilule, avec la même famille partout. Une seule action principale par bloc.

| Bouton | Usage | Aspect |
| --- | --- | --- |
| Principal sur fond clair | « Démarrer un projet » | Nuit, texte blanc, flèche dans une pastille |
| Principal sur fond bleu ou sombre | Même action | Blanc, texte nuit, même pastille |
| Secondaire sur fond clair | « Toutes nos réalisations » | Blanc, cerné d'un filet |
| Secondaire sur fond bleu ou sombre | « Voir nos réalisations » | Voile blanc transparent, cerné d'un filet clair |
| Lien | Suites de lecture dans un texte ou un menu | Texte souligné au survol, flèche qui avance |

## 5. Mouvement

### Principes

1. **Un grand moment par section, pas plus.** Le reste du mouvement répond au défilement ou à la souris.
2. **Le mouvement explique.** Les illustrations des services montrent ce que fait l'outil : une page qui se construit, un tableau qui se remplit, une notification qui arrive.
3. **Toujours fluide.** Seuls le déplacement, la taille et la transparence sont animés, ce qui reste fluide même sur un téléphone d'entrée de gamme. Les effets liés au défilement utilisent le moteur natif du navigateur.
4. **Le visiteur garde la main.** Les illustrations jouent une fois. Le film se met en pause d'un clic sur l'image, ou avec la touche Entrée (règles d'accessibilité WCAG 2.2). Si l'appareil demande de réduire les animations, tout s'affiche directement dans son état final et le film attend un clic.
5. **Ce qui est hors de l'écran s'arrête**, pour la batterie et la fluidité.

### L'ouverture de l'accueil

« Faites décoller / votre entreprise. / On s'occupe du moteur. » Le titre est centré sur le bleu de la marque. Ses trois lignes montent l'une après l'autre, une seule fois. Derrière, le X du logo ouvre ses bras, ton sur ton, et une lumière douce s'allume derrière le film. Un seul bouton : « Démarrer un projet ».

### Le film

Il joue tout seul dès qu'il est à l'écran, comme une vidéo, sans barre, sans chapitres et sans texte ajouté. Posé à cheval sur le bleu et la suite de la page, il montre cinq de nos métiers à l'œuvre et finit sur « Prêt à décoller ? / Écrivez-nous. », sur le même bleu. Un clic l'arrête, un autre le relance ; le signe de lecture n'apparaît que lorsqu'il est arrêté. Sur un écran bas, il se réduit pour tenir en entier sous l'en-tête. Sa description reste lisible par les lecteurs d'écran.

### Le menu Services

Le survol de « Services » ouvre un panneau : les six métiers avec leur icône bleue et une ligne de description, une carte bleue consacrée à l'automatisation, puis les liens vers tous les services et les réalisations. Le panneau s'ouvre aussi au clic et au clavier ; Échap ou un clic à côté le ferment.

### Les métiers

Chaque illustration se construit quand elle arrive à l'écran, une fois. Au survol, elle rejoue.

### Les réalisations

Sur l'accueil, les projets se superposent au défilement ; la carte précédente recule doucement. Sur la page Réalisations, les fenêtres des trois logiciels s'ouvrent en cascade à côté du titre, chacune avec son nom dans sa barre de titre. Les filtres par secteur (commerce, santé, éducation) ne gardent que les cartes du secteur choisi. La vidéo d'un produit s'ouvre dans une fenêtre, avec le son, à partir d'un petit bouton de lecture qui n'indique que la durée.

### La méthode : un parcours épinglé

La section reste à l'écran pendant que le visiteur fait défiler. Les quatre étapes s'enchaînent sur une seule illustration, sur fond bleu doux : le site d'une entreprise fictive, de la première conversation à la première demande de devis (brief, maquette, développement, mise en ligne). L'illustration est marquée comme telle. Si le navigateur ne sait pas animer au défilement, ou si l'appareil demande moins d'animations, la section devient une liste de quatre étapes avec l'état final de l'illustration.

### Les partenaires

À gauche, qui utilise quel logiciel ; à droite, « Merci à ceux / qui nous font confiance. » sur le bleu de la marque, avec le X en grand. Sur la page d'un logiciel, ce panneau prend les couleurs du produit. Les témoignages viennent en dessous, avec leurs guillemets et leur signature.

La partie est toujours présente. Un logiciel sans partenaire porte « Premiers noms à venir », et le panneau annonce les témoignages. Aucun nom ni témoignage n'est inventé pour remplir.

### Le bandeau de fin de page et le bloc de contact

Deux panneaux bleus, avec le X en grand. Le bandeau pose une question ou une invitation et son bouton. Le bloc de contact met le formulaire à l'écran dès l'arrivée, sur une carte blanche, à côté des étapes et des moyens de nous joindre.

### La page introuvable : l'éclipse

« Cette page s'est éclipsée. / Pas nous. » La lumière passe derrière le X, qui ne se voit plus qu'à contre-jour, bordé de bleu. L'entrée ne joue qu'une fois ; avec les animations réduites, l'éclipse est déjà là. Si une page tombe en panne dans le navigateur, la même éclipse le dit : « Courte éclipse. / La lumière revient. », avec un bouton pour recharger et un lien WhatsApp.

### Le bouton WhatsApp

Un rond vert WhatsApp au logo bleu nuit, en bas à droite de l'écran, cerné d'un fin liseré blanc. Il apparaît une fois l'ouverture de la page passée et se retire là où il gênerait ou ferait doublon : le parcours épinglé de la méthode, le bloc de contact et le pied de page. La conversation s'ouvre avec un message déjà écrit. Si le formulaire ne peut pas partir, son message d'erreur propose d'envoyer la demande sur WhatsApp, déjà rédigée.

### Le pied de page

Sept cartes dépassent du bandeau du bas : les six métiers, puis « Parlons de votre projet ». Chacune mène à sa page. Elles sortent une à une quand le pied de page arrive à l'écran ; au survol ou au clavier, une carte se soulève et se redresse. C'est le seul endroit du site où des objets sont légèrement inclinés : ce sont des cartes qu'on tire d'une pochette. Leurs dessins n'utilisent que les bleus de la marque.

Sous la devise, les réseaux sociaux. Une page ouverte devient un lien ; une page à venir reste une icône plus discrète, sous le titre « Bientôt sur les réseaux ». Il suffit de coller l'adresse d'une page dans la configuration du site pour que son icône devienne un lien, ici et dans le bloc de contact.

En bas, le mot TRILLIONX occupe toute la largeur. Ses lettres montent une à une quand il arrive à l'écran. Il est décoratif : les lecteurs d'écran l'ignorent, le nom figure déjà dans le logo et les mentions.

### Rythmes

| Type | Durée | Courbe |
| --- | --- | --- |
| Survol, bouton | 150 à 250 ms | Sortie douce |
| Entrée d'un élément | 600 à 900 ms | Sortie exponentielle, `cubic-bezier(0.16, 1, 0.3, 1)` |
| Fenêtres des réalisations | 1 s, 120 ms d'écart | Sortie exponentielle |
| Écran d'une carte au survol | 0,7 s | Sortie exponentielle |
| Cartes du pied de page, à l'entrée | 80 ms d'écart entre deux cartes | Sortie douce |
| Lettres du grand mot | 1 s à l'entrée, avec 60 ms d'écart | Sortie exponentielle |
| Éclipse de la page introuvable | 1,8 s | Sortie exponentielle |
| Bouton WhatsApp | 0,35 s pour apparaître, 0,3 s pour se retirer | Sortie douce |
| Parcours de la méthode | Suit le défilement : environ 70 % de hauteur d'écran par étape | Linéaire |

## 6. Ton des textes

Français simple, vouvoiement, phrases courtes. On dit ce que le client obtient, pas comment c'est construit, et on n'explique jamais comment se servir de la page. Aucun chiffre ni témoignage inventé : les réalisations et les avis affichés sont réels. Un exemple fictif (comme l'entreprise de l'illustration de la méthode) est toujours présenté comme une illustration.

## 7. Ce qui a été retiré

Version 4 :

- **Les étoiles et l'étincelle dorée** : à côté de « Studio digital à Conakry », sur le trait de « décoller », dans les boutons, les illustrations, la page introuvable et le pied de page.
- **L'or hors du logo**, dont le fond jaune des bandeaux de fin de page, remplacé par le bleu.
- **Le lien « Voir le film »** de l'accueil et ce libellé sur les vidéos des produits.
- **La barre du film** (lecture, chapitres), les notifications qui débordaient du cadre et les pastilles des métiers autour du titre.
- **L'écriture à la main** : la police Gochi Hand, les post-it, la note et l'enveloppe du pied de page, le « Merci » manuscrit.
- **Les écrans penchés, les trames de points, le filet arc-en-ciel et les points lumineux.**

Versions précédentes : le bouton clair/sombre de l'en-tête, le bouton pause général, la police Anybody, la légende visible du film.

## 8. Technique, en bref

- **Site** : Next.js 16 (React 19, TypeScript) et Tailwind CSS 4.
- **Animations** : GSAP 3.15 pour les illustrations et le film. Animations au défilement en CSS natif (`animation-timeline`), avec une version fixe pour les navigateurs qui ne les gèrent pas.
- **Lumières** : un dégradé finit sur la couleur du fond, ou sur sa propre couleur à 0 % d'opacité, jamais sur `transparent`. Certains navigateurs passent alors par le gris et laissent une fumée sur les fonds clairs.
- **Formulaires** : actions serveur Next.js. Validation dans le navigateur puis sur le serveur, champ piège et délai minimal contre les robots. Chaque demande part par e-mail dans la boîte Gmail de TrillionX (réglages `SMTP_*` du fichier `.env.local`, voir le README) ; un webhook (`CONTACT_WEBHOOK_URL`) peut s'y ajouter. Sans réception configurée, le formulaire le dit clairement au lieu de faire semblant d'envoyer, et propose d'envoyer la demande sur WhatsApp.
- **Figma** : le fichier « TrillionX — Refonte du site » contient l'accueil et la page Réalisations de la version 3, en calques modifiables. Il ne montre pas encore la version 4.
- **Ensuite** : contenus gérés avec Payload CMS 3 et PostgreSQL.
