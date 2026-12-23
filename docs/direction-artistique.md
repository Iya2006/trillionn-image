# Direction artistique TrillionX

Version 5.1, 24 décembre 2026. Référence pour le site, pour les e-mails et pour tous les supports : vidéos, présentations, réseaux sociaux.

La version 5 donne à TrillionX sa propre palette, choisie parmi six propositions. Elle garde les règles de la version 4 : pas d'étoiles pour décorer, pas de petits dessins qui ressemblent à des emojis, pas de fond jaune, rien de posé sur le film. Le site doit paraître haut de gamme, donc on retire plus qu'on n'ajoute. Le niveau de finition visé est celui d'andromis.fr. Ce site sert d'exemple de qualité, pas de modèle à copier (voir `docs/analyse-andromis.md`).

La version 5.1 ajoute les avis des clients (section 5) et leur e-mail (section 7).

## 1. L'idée : un ciel, un X

Deux choses suffisent à reconnaître TrillionX : un ciel qui passe de la nuit à l'aube, et le X du logo.

- **Le ciel raconte la promesse.** « Faites décoller votre entreprise » : la nuit est en haut, le jour se lève à l'horizon. L'ouverture de l'accueil, le bandeau de fin de page, le bloc de contact et la fin du film partagent ce ciel.
- **Le X est le seul décor.** Très grand, ton sur ton, coupé par les bords. Jamais en petit, jamais en motif répété.
- **Le reste est calme** : fonds blancs ou porcelaine, texte minuit, beaucoup d'air. Ce sont les vrais écrans de nos logiciels et le film qui attirent l'œil.

Ce qu'on ne met jamais : étoiles décoratives, étincelles, emojis, autocollants, traits dessinés à la main, fausse écriture manuscrite, trames de points, écrans penchés, points lumineux, arcs-en-ciel. L'or n'existe que dans le logo officiel.

Une étoile n'a qu'un seul rôle : dire la note donnée par un client. Elle n'est jamais jaune ni dorée.

## 2. Couleurs

### Pourquoi cette palette

Les six palettes proposées ont été essayées sur la vraie page d'accueil. La cinquième l'emporte pour trois raisons :

1. **Elle va avec le logo.** Ses bleus sont de la même famille que le X bleu nuit et ses éclats bleus. Le logo n'a pas eu à changer.
2. **Elle raconte la marque.** De la nuit à l'aube : c'est un décollage.
3. **Elle nous distingue.** Le vert est déjà la couleur de BoutikFlow, et celle d'andromis.fr.

![Les six palettes essayées sur la page d'accueil](palettes-essai.webp)

Ces images montrent les premiers essais. La palette retenue a été affinée ensuite, avec le ciel complet et sa lumière.

### Les six couleurs de la marque

| Nom | Hex | Rôle |
| --- | --- | --- |
| Marine | `#0F1F47` | La couleur de TrillionX : grandes surfaces, bouton principal |
| Minuit | `#0E2030` | Texte, haut du ciel, pied de page |
| Acier | `#26425A` | Surfaces sombres secondaires, carte du pied de page |
| Pervenche | `#86A8CF` | Lumière, X ton sur ton, pastille du bouton au survol |
| Orchidée | `#C38EB4` | Lumière de l'horizon |
| Aube | `#E1CBD7` | Cœur de la lumière de l'horizon |

Pervenche, orchidée et aube sont des **lumières** : on les pose en dégradé ou en grande surface, jamais en petit texte sur du blanc, où elles sont trop pâles pour être lues.

### Les couleurs de travail

Elles prolongent les six précédentes, pour que tout reste lisible.

| Nom | Hex | Rôle |
| --- | --- | --- |
| Accent | `#315EA1` | Seconde phrase des titres, liens, icônes, choix actif (6,5:1 sur blanc) |
| Accent clair | `#A7C4E6` | Le même accent sur fond sombre (8,9:1 sur marine) |
| Marine au survol | `#173463` | Bouton principal, sous la souris |
| Abysse | `#081523` | Page introuvable, bandeau du pied de page |
| Blanc | `#FFFFFF` | Cartes, sections claires, texte sur le marine |
| Porcelaine | `#F7F9FC` | Fond des pages |
| Givre | `#F0F3F8` | Fond secondaire, zones calmes |
| Filet | `#E2E8F0` | Contour d'un pixel autour des cartes blanches |
| Ardoise | `#556270` | Texte secondaire (6,2:1 sur blanc) |
| Erreur | `#B42318` | Messages d'erreur des formulaires (6,6:1 sur blanc) |

Les contrastes suivent les règles d'accessibilité WCAG 2.2 : au moins 4,5:1 pour le texte courant, 3:1 pour les grands textes. L'or du logo (`#F5B443`) reste dans le logo : ni fond, ni bouton, ni soulignement.

### L'horizon

La lumière est toujours la même : l'aube au centre, puis l'orchidée, puis un bleu qui s'éteint. Elle naît d'un bord ou d'un coin, une seule fois par panneau, et ne passe jamais derrière un texte qu'elle rendrait difficile à lire. On doit voir une lueur, pas la forme d'une tache. Dans le code, c'est le jeton `--horizon`.

### Les six services

Chaque service a sa couleur, prise dans le même ciel, du bleu lagon au rose. Les six ont la même clarté et la même densité : aucun ne crie plus fort que les autres. Elles servent à trois endroits seulement : dans le film, dans l'illustration du service et sur sa page. Partout ailleurs (menu, formulaires, listes), les services sont en bleu accent.

| Service | Couleur | Pour du texte sur blanc | Teinte douce | Sur fond sombre |
| --- | --- | --- | --- | --- |
| Sites web | `#4672B2` | `#315EA1` | `#E6EFFC` | `#99BDF1` |
| Applications web | `#6D66B0` | `#544E8D` | `#EDEDFC` | `#B5B3EF` |
| Applications mobiles | `#8D5B9C` | `#6F447C` | `#F4EBF7` | `#D2AADE` |
| Logiciels de gestion | `#017CA7` | `#006084` | `#E2F1FA` | `#81C5E8` |
| Automatisation et CRM | `#00818C` | `#00646D` | `#E0F3F5` | `#74CBD4` |
| Motion design | `#A0547D` | `#803E62` | `#FAE9F1` | `#E4A5C4` |

Le texte blanc se lit sur les six couleurs (4,6:1 au moins). Les variantes pour du texte dépassent 6,4:1 sur blanc et 5,5:1 sur leur teinte douce ; les versions claires dépassent 8:1 sur minuit.

Les réalisations gardent les couleurs de chaque produit (BoutikFlow, OrdiveX, SmartSchool), avec un contraste d'au moins 4,5:1 pour leur texte. Le bouton WhatsApp reste vert : c'est ce qui le fait reconnaître.

## 3. Typographie

- **Une seule police, Instrument Sans**, pour les titres et le texte. Titres en graisse 600 à 700, avec un interlettrage resserré (−0,05 em pour les grands titres). Texte en 400, boutons en 600.
- **Les titres tiennent en deux phrases courtes**, une par ligne. La seconde est en bleu accent, ou en accent clair sur un fond sombre. Exemples : « Des preuves. / Pas des promesses. », « Ils tournent déjà. / À vous de jouer. ». On colore toujours une phrase entière, jamais un mot isolé, et rien ne souligne ni ne décore un mot.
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
- **Les ombres** servent à ce qui flotte vraiment : l'en-tête, le film, les fenêtres, les cartes du pied de page. Elles sont larges, douces et teintées de minuit.
- **Le mot TRILLIONX** existe en vectoriel (`src/components/brand/wordmark-paths.ts`), redessiné d'après le logo, pour les très grandes tailles. Le fichier d'origine est perdu : le kit du dossier `logo/` (SVG et PNG, voir `logo/LISEZ-MOI.md`) est redessiné à partir de ces tracés et du X du site. TrillionX l'a validé le 19 décembre 2026.

### Boutons

Toujours en pilule, avec la même famille partout. Une seule action principale par bloc.

| Bouton | Usage | Aspect |
| --- | --- | --- |
| Principal sur fond clair | « Démarrer un projet » | Marine, texte blanc, flèche dans une pastille qui prend la pervenche au survol |
| Principal sur fond sombre | Même action | Blanc, texte minuit, même pastille |
| Secondaire sur fond clair | « Toutes nos réalisations » | Blanc, cerné d'un filet |
| Secondaire sur fond sombre | « Voir nos réalisations » | Voile blanc transparent, cerné d'un filet clair |
| Lien | Suites de lecture dans un texte ou un menu | Texte souligné au survol, flèche qui avance |

## 5. Mouvement

### Principes

1. **Un grand moment par section, pas plus.** Le reste du mouvement répond au défilement ou à la souris.
2. **Le mouvement explique.** Les illustrations des services montrent ce que fait l'outil : une page qui se construit, un tableau qui se remplit, une notification qui arrive.
3. **Toujours fluide.** Seuls le déplacement, la taille et la transparence sont animés, ce qui reste fluide même sur un téléphone d'entrée de gamme. Les effets liés au défilement utilisent le moteur natif du navigateur.
4. **Le visiteur garde la main.** Les illustrations jouent une fois. Le film se met en pause d'un clic sur l'image, ou avec la touche Entrée (règles d'accessibilité WCAG 2.2). Si l'appareil demande de réduire les animations, tout s'affiche directement dans son état final et le film attend un clic.
5. **Ce qui est hors de l'écran s'arrête**, pour la batterie et la fluidité.

### L'ouverture de l'accueil

« Faites décoller / votre entreprise. / On s'occupe du moteur. » Le titre est centré sur la nuit ; plus bas, le ciel s'éclaircit jusqu'à l'aube et se fond dans la page, sans bord visible. Les trois lignes montent l'une après l'autre, une seule fois. Derrière, le X du logo ouvre ses bras, ton sur ton, et le jour se lève derrière le film. Un seul bouton : « Démarrer un projet ».

### Le film

Il joue tout seul dès qu'il est à l'écran, comme une vidéo, sans barre, sans chapitres et sans texte ajouté. Posé devant l'horizon, il montre cinq de nos métiers à l'œuvre et finit sur « Prêt à décoller ? / Écrivez-nous. », sous le même ciel. Un clic l'arrête, un autre le relance ; le signe de lecture n'apparaît que lorsqu'il est arrêté. Sur un écran bas, il se réduit pour tenir en entier sous l'en-tête. Sa description reste lisible par les lecteurs d'écran.

### Le menu Services

Le survol de « Services » ouvre un panneau : les six services avec leur icône bleue et une ligne de description, une carte marine consacrée à l'automatisation, puis les liens vers tous les services et les réalisations. L'en-tête est blanc et plein : translucide, il paraissait gris sur la nuit. Le panneau s'ouvre aussi au clic et au clavier ; Échap ou un clic à côté le ferment.

### Les services

Chaque illustration se construit quand elle arrive à l'écran, une fois. Au survol, elle rejoue.

### Les réalisations

Sur l'accueil, les projets se superposent au défilement ; la carte précédente recule doucement. Sur la page Réalisations, les fenêtres des trois logiciels s'ouvrent en cascade à côté du titre, chacune avec son nom dans sa barre de titre. Les filtres par secteur (commerce, santé, éducation) ne gardent que les cartes du secteur choisi. La vidéo d'un produit s'ouvre dans une fenêtre, avec le son, à partir d'un petit bouton de lecture qui n'indique que la durée.

### La méthode : un parcours épinglé

La section reste à l'écran pendant que le visiteur fait défiler. Les quatre étapes s'enchaînent sur une seule illustration, sur un fond bleu très pâle : le site d'une entreprise fictive, de la première conversation à la première demande de devis (brief, maquette, développement, mise en ligne). L'illustration est marquée comme telle. Si le navigateur ne sait pas animer au défilement, ou si l'appareil demande moins d'animations, la section devient une liste de quatre étapes avec l'état final de l'illustration.

### Les partenaires

À gauche, qui utilise quel logiciel ; à droite, l'invitation à donner son avis : « Et vous ? / Donnez votre note. », avec cinq étoiles sur la nuit. Elles s'allument une fois à l'arrivée, puis au passage de la souris, et en choisir une ouvre la page « Avis », la note déjà donnée. Sur la page d'un logiciel, ce panneau prend les couleurs du produit. En dessous viennent les mots des clients : les témoignages confiés par les partenaires et les avis laissés sur le site, sur les mêmes cartes.

La partie est toujours présente. Un logiciel sans partenaire porte « Premiers noms à venir ». Aucun nom ni témoignage n'est inventé pour remplir.

### Les avis : la note fait lever le jour

La page « Avis » s'ouvre sur la nuit. À chaque étoile, le ciel s'éclaircit ; à la cinquième, l'aube est là. Le mot change avec la note : Décevant, Moyen, Bien, Très bien, Excellent. Le formulaire est posé devant ce ciel, sur une carte blanche. Une fois l'avis envoyé, le ciel garde sa lumière et le client voit sa carte telle qu'elle paraîtra.

- **L'étoile** a cinq branches, aux pointes à peine arrondies. Vide, c'est un contour. Pleine, elle va du bleu à l'aube devant le ciel ; sur une carte, elle prend l'accent de cette carte.
- **La carte d'un client** porte les couleurs de ce dont il parle : BoutikFlow, OrdiveX, SmartSchool, le marine pour TrillionX, une aube très pâle pour un projet sur mesure. Plus ses mots sont courts, plus ils s'écrivent grand. Son nom, sa profession et le mois la signent.
- **Un avis seul** prend toute la largeur. Deux ou trois se tiennent côte à côte. Au-delà, ils forment une rangée qui défile, sur l'accueil et les réalisations, ou un mur en colonnes sur la page « Avis ».
- **La moyenne** ne s'affiche qu'à partir de trois avis : avant, elle ne veut rien dire.

### Le bandeau de fin de page et le bloc de contact

Deux panneaux marine, avec le X en grand et l'horizon dans un coin. Le bandeau pose une question ou une invitation et son bouton. Le bloc de contact met le formulaire à l'écran dès l'arrivée, sur une carte blanche, à côté des étapes et des moyens de nous joindre.

### La page introuvable : l'éclipse

« Cette page s'est éclipsée. / Pas nous. » La lumière de l'aube passe derrière le X, qui ne se voit plus qu'à contre-jour. L'entrée ne joue qu'une fois ; avec les animations réduites, l'éclipse est déjà là. Si une page tombe en panne dans le navigateur, la même éclipse le dit : « Courte éclipse. / La lumière revient. », avec un bouton pour recharger et un lien WhatsApp.

### Le bouton WhatsApp

Un rond vert WhatsApp au logo bleu nuit, en bas à droite de l'écran, cerné d'un fin liseré blanc. Il apparaît une fois l'ouverture de la page passée et se retire là où il gênerait ou ferait doublon : le parcours épinglé de la méthode, le bloc de contact et le pied de page. La conversation s'ouvre avec un message déjà écrit. Si le formulaire ne peut pas partir, son message d'erreur propose d'envoyer la demande sur WhatsApp, déjà rédigée.

### Le pied de page

Sept cartes dépassent du bandeau du bas : les six services, puis « Parlons de votre projet ». Chacune mène à sa page. Elles sortent une à une quand le pied de page arrive à l'écran ; au survol ou au clavier, une carte se soulève et se redresse. C'est le seul endroit du site où des objets sont légèrement inclinés : ce sont des cartes qu'on tire d'une pochette. Chaque carte porte une couleur de la palette ; ses dessins restent bleus et blancs.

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
| Étoiles d'une note | 0,3 s, 32 ms d'écart entre deux étoiles | Sortie douce |
| Ciel de la page « Avis », quand la note change | 1,1 s pour la lumière, 1,5 s pour la lueur qui monte | Sortie douce, puis exponentielle |
| Éclipse de la page introuvable | 1,8 s | Sortie exponentielle |
| Bouton WhatsApp | 0,35 s pour apparaître, 0,3 s pour se retirer | Sortie douce |
| Parcours de la méthode | Suit le défilement : environ 70 % de hauteur d'écran par étape | Linéaire |

## 6. Ton des textes

Français simple, vouvoiement, phrases courtes. On dit ce que le client obtient, pas comment c'est construit, et on n'explique jamais comment se servir de la page. Aucun chiffre ni témoignage inventé : les réalisations et les avis affichés sont réels. Un exemple fictif (comme l'entreprise de l'illustration de la méthode) est toujours présenté comme une illustration.

**« Métier » ou « service » ?** Un métier, c'est ce que TrillionX sait faire : « Six métiers, un seul studio. » Dès qu'on parle de ce que demande un client, on dit « service » ou on nomme la chose (« un logiciel de gestion »). Écrit à côté de son nom, « Métier » ferait croire que c'est sa profession.

**Un mot se comprend seul.** Jamais « Taille : 1 », mais « Nombre de pharmacies : Une seule ».

## 7. Les e-mails

L'équipe TrillionX reçoit deux sortes de demandes et des avis, donc trois e-mails. On les distingue avant de les ouvrir, par l'objet, puis au premier regard, par la lumière du bandeau et l'étiquette : bleue pour un projet, rose pour une démonstration, lavande pour un avis.

![Les e-mails de projet et de démonstration, en clair et en sombre](emails-recus.webp)

| | Demande de projet | Demande de démonstration |
| --- | --- | --- |
| Objet | « Nouveau projet : Awa Exemple demande un logiciel de gestion » | « Démonstration OrdiveX : Mamadou Exemple, Pharmacie Exemple » |
| D'abord | Le projet : service demandé, travail à faire, délai, budget | Le rendez-vous : logiciel, lieu, date |
| Ensuite | Son message | Sa pharmacie, sa boutique ou son école, puis sa question |
| À la fin | Ses coordonnées | Ses coordonnées |

L'e-mail d'un avis a pour objet « Nouvel avis : 5 étoiles pour OrdiveX, Awa Exemple ». Il montre le commentaire en entier, puis la note, le nom et la profession. Un seul bouton : « Lire et publier ».

Les règles :

- **Le titre dit qui demande quoi**, en une phrase.
- **Répondre à une demande prend un geste** : « Appeler », « WhatsApp » et « E-mail » sont sous le titre. Les deux messages s'ouvrent avec une première phrase déjà écrite.
- **Les dates sont écrites en entier** : « Cette semaine, d'ici au dimanche 27 décembre ». L'e-mail reste clair quand on le relit huit jours après.
- **Ce que le client n'a pas rempli** tient sur une ligne, « À préciser : le délai et le budget ». On sait quoi lui demander au téléphone.
- **Tout reste lisible en mode sombre.** Le logo est dans une image, que les messageries n'inversent pas.

## 8. Ce qui a été retiré

Version 5.1 :

- **Le panneau « Merci à ceux / qui nous font confiance. »**, remplacé par l'invitation à donner son avis. Le merci est passé dans le texte d'introduction de la partie.

Version 5 :

- **Le bleu électrique** (`#2448E0`) en grandes surfaces, remplacé par le ciel et le marine.
- **Les couleurs vives des six services** (corail, menthe, cyan, fuchsia), remplacées par six teintes du même ciel.
- **L'en-tête translucide.**
- **« Métier » et « Taille »** dans les e-mails et les formulaires.

Version 4 :

- **Les étoiles et l'étincelle dorée** : à côté de « Studio digital à Conakry », sur le trait de « décoller », dans les boutons, les illustrations, la page introuvable et le pied de page.
- **L'or hors du logo**, dont le fond jaune des bandeaux de fin de page.
- **Le lien « Voir le film »** de l'accueil et ce libellé sur les vidéos des produits.
- **La barre du film** (lecture, chapitres), les notifications qui débordaient du cadre et les pastilles des métiers autour du titre.
- **L'écriture à la main** : la police Gochi Hand, les post-it, la note et l'enveloppe du pied de page, le « Merci » manuscrit.
- **Les écrans penchés, les trames de points, le filet arc-en-ciel et les points lumineux.**

Versions précédentes : le bouton clair/sombre de l'en-tête, le bouton pause général, la police Anybody, la légende visible du film.

## 9. Technique, en bref

- **Site** : Next.js 16 (React 19, TypeScript) et Tailwind CSS 4.
- **Animations** : GSAP 3.15 pour les illustrations et le film. Animations au défilement en CSS natif (`animation-timeline`), avec une version fixe pour les navigateurs qui ne les gèrent pas.
- **Lumières** : un dégradé finit sur la couleur du fond, ou sur sa propre couleur à 0 % d'opacité, jamais sur `transparent`. Certains navigateurs passent alors par le gris et laissent une fumée sur les fonds clairs.
- **Couleurs** : trois couches dans `src/styles/tokens.css`. Les six couleurs brutes, puis les rôles (`--aplat`, `--accent`, `--nuit`…), puis les services. Les pages emploient les rôles, jamais les couleurs brutes : c'est là qu'on change une couleur. Les dessins du film et des illustrations, l'image de partage et les e-mails ont leurs propres nuances, tirées de la même palette.
- **Formulaires** : actions serveur Next.js. Validation dans le navigateur puis sur le serveur, champ piège et délai minimal contre les robots. Chaque demande part par e-mail dans la boîte Gmail de TrillionX (contenu dans `src/components/contact/request-mail.ts`, réglages `SMTP_*` du fichier `.env.local`, voir le README) ; un webhook (`CONTACT_WEBHOOK_URL`) peut s'y ajouter. Sans réception configurée, le formulaire le dit clairement au lieu de faire semblant d'envoyer, et propose d'envoyer la demande sur WhatsApp.
- **Figma** : le fichier « TrillionX — Refonte du site » contient l'accueil et la page Réalisations de la version 3, en calques modifiables. Il ne montre pas encore les versions 4 et 5.
- **Ensuite** : contenus gérés avec Payload CMS 3 et PostgreSQL.
