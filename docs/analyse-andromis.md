# Analyse d'andromis.fr : référence pour la plateforme TrillionnX

*Analyse du 14/12/2026, faite sur les 31 pages publiques du site (sitemap complet), ses feuilles de style et son script.*

Le but : comprendre comment le site est construit pour s'en inspirer (structure, parcours, techniques), **pas** le copier. Leurs textes, visuels, vidéos et logo leur appartiennent ; TrillionnX doit avoir sa propre identité et son propre contenu.

---

## 1. Ce qui fait la force du site

1. **Le portfolio est au centre.** Chaque projet a sa page, avec visuel, film de présentation, livrables et lien vers le site réel. Les projets reviennent sur l'accueil, sur chaque page de service et en bas de chaque étude de cas.
2. **Le prospect est guidé jusqu'au contact.** Il y a un bouton « Parlons de votre projet » partout, une fenêtre de contact avec trois choix (e-mail, téléphone, prise de rendez-vous), un questionnaire de devis en 3 étapes et un bandeau d'appel à l'action en bas de chaque page.
3. **Les prix sont transparents.** Chaque service affiche un « à partir de » et un délai, ce qui rassure et filtre les demandes.
4. **Le mouvement sert de vitrine.** Les animations et les vidéos prouvent le savoir-faire (ils vendent du motion design, donc le site en montre).
5. **Le site est sobre techniquement.** HTML statique, 3 feuilles CSS, 1 script sans framework : il charge vite et le référencement est très soigné.

---

## 2. Arborescence (31 pages)

```
/                          Accueil
/services/                 Hub des 8 expertises
  sites-web, e-commerce, applications, branding,
  marketing-digital, strategie-digitale, seo, motion-design      ← 8 pages expertises (menu)
  applications-web, applications-mobiles, developpement-saas,
  sites-wordpress, boutiques-shopify, refonte-site-internet      ← 6 pages SEO "longue traîne"
/realisations/             Portfolio (filtrable) + galerie de films
  shoptrack, logisora, easycom, saphir-invest,
  menagezvous, asaphone, andromis-film                           ← 7 études de cas
/agence/                   Qui sommes-nous, valeurs, méthode
/contact/                  Coordonnées + formulaire + prise de RDV
/devis/                    Questionnaire de brief en 3 étapes
/faq/                      Questions fréquentes
/mentions-legales/, /confidentialite/, /conditions/              Pages légales
```

**Navigation principale** (4 entrées seulement) : Expertises (méga-menu) · Réalisations · L'agence · Contact, plus un bouton « Parlons de votre projet » et un bouton thème clair/sombre.

Les 6 pages « longue traîne » (WordPress, Shopify, SaaS, refonte…) ne sont pas dans le menu. Elles sont reliées depuis les pages expertises et servent à capter des recherches Google précises.

---

## 3. Page d'accueil, section par section

| # | Section | Rôle | À retenir pour TrillionnX |
|---|---------|------|---------------------------|
| 1 | **Hero** | Accroche en 2 lignes, sous-titre, 3 boutons (contact, film, RDV), 3 badges de services | Dire en une phrase ce qu'on fait et pour qui |
| 2 | **Film de marque** | Vidéo de 37 s intégrée dans le hero | Une vidéo courte de présentation, si on en a une |
| 3 | **Bandeau outils** | Logos des technos (Shopify, WordPress, React, Figma, Remotion) | Afficher nos outils ou nos partenaires |
| 4 | **Parcours animé au scroll** | 3 chapitres « Imaginer / Construire / Animer » qui changent pendant le défilement | Raconter notre approche en 3 temps |
| 5 | **« Tout se connecte »** | Les 4 grands pôles présentés en cartes animées | Regrouper nos offres en 3–4 pôles |
| 6 | **Expertises** | Grille des 8 services : 3 grandes cartes illustrées + 4 petites | Mettre en avant 3 services phares |
| 7 | **Projets sélectionnés** | 3 projets avec capture d'écran et lien vers la fiche | **Indispensable** : nos meilleures réalisations |
| 8 | **Studio motion** | Mise en avant de l'offre vidéo | Mettre en avant notre offre différenciante |
| 9 | **L'esprit de l'agence** | Valeurs + lien vers la page agence | Notre vision, en court |
| 10 | **Méthode en 4 étapes** | Écouter → Imaginer → Construire → Lancer | Rassurer sur le déroulé d'un projet |
| 11 | **Travail à distance** | Zone couverte et déroulé à distance (3 étapes) | Préciser notre zone (pays, international ?) |
| 12 | **FAQ courte** | 5 questions (zone, types de projets, démarrage, délais, devis) | Répondre aux objections avant le contact |
| 13 | **Bandeau CTA final** | Grande accroche + bouton contact | Présent en bas de chaque page |
| 14 | **Pied de page** | Liens, liste des services, contacts, réseaux, pages légales | Classique, mais complet |

S'ajoutent, sur toutes les pages :
- **Une fenêtre « On en parle ? »** : e-mail, téléphone, ou réservation d'un créneau (Calendly).
- **Une offre « diagnostic offert »** : une fenêtre propose un appel gratuit de 15 min, 5 secondes après l'arrivée. Elle ne s'affiche qu'une fois (mémorisée dans le navigateur).
- **Une bannière cookies**, limitée à Calendly, le seul service tiers.
- **Une barre de progression de lecture** en haut de l'écran et un lien d'évitement « Aller au contenu » (accessibilité).

---

## 4. Le portfolio : la partie la plus importante pour nous

### Page « Réalisations »
- Une accroche et une phrase d'introduction.
- **Des filtres** : Tous · Applications & SaaS · Sites & plateformes · Motion design.
- **Une grille de cartes projet** : catégorie, nom, type de projet, capture d'écran et lien « Voir le projet ».
- **Une galerie de films** (8 vidéos) : format, durée, titre, sous-titre, description courte, lecture plein écran avec le son.
- Le bandeau CTA final.

### Gabarit d'une étude de cas (identique pour chaque projet)
1. **Fil d'Ariane** (Accueil › Réalisations › Projet).
2. **Hero** : catégorie, nom du projet, *titre-promesse* (le problème résolu en une phrase), sous-titre, deux boutons (« Découvrir le site » vers le vrai site du client, « Un projet similaire ? » vers le contact).
3. **Le projet** : étiquettes de compétences (UX/UI, développement, motion…), un paragraphe de contexte et **la liste des livrables**.
4. **Le film du projet** : la vidéo de présentation, si elle existe.
5. **« Et la suite ? »** : deux autres projets, pour que le visiteur continue sa visite.
6. Le bandeau CTA.

**Ce qui manque chez eux et qu'on peut faire mieux :** il n'y a ni résultats chiffrés (trafic, conversions, délais tenus) ni témoignage client. Une section **Résultats** et une **citation du client** sur chaque étude de cas nous donneraient un avantage net.

---

## 5. Pages services

### Hub « Expertises »
8 cartes numérotées (01 à 08). Chaque carte montre une catégorie, un nom, une phrase d'accroche et 3 étiquettes (ex. *Sur mesure · WordPress · Responsive*). La méthode en 4 étapes suit.

### Gabarit d'une page service
1. Un hero avec une accroche, une description, deux boutons (« Parlons de ce projet », « Voir les livrables »), des étiquettes, des liens vers les sous-pages, puis **le prix de départ, le délai** et la mention « devis validé ensemble ».
2. **Le pourquoi** : 3 arguments numérotés.
3. **Les livrables** : une liste concrète de 6 éléments.
4. **La méthode** : 4 étapes, adaptées au service.
5. **Les projets liés** : 4 réalisations du domaine.
6. **Une FAQ spécifique** : 3 questions.
7. Le bandeau CTA.

### Repères tarifaires affichés
| Service | Prix de départ | Délai indicatif |
|---|---|---|
| Site web | 800 € HT | 2 à 4 semaines |
| E-commerce | 2 500 € HT | 4 à 8 semaines |
| Application web / mobile | 3 500 € / 5 000 € HT | 6 à 12 semaines |
| Vidéo motion design | 1 500 € HT (vidéo courte) | après le storyboard |
| Branding, marketing, stratégie, SEO | Sur devis | — |
| Maintenance | 200 € / mois | — |

Conditions de paiement affichées : 50 % d'acompte à la signature.

---

## 6. Contact et conversion

| Outil | Fonctionnement |
|---|---|
| **Page Contact** | E-mail (avec bouton « Copier »), téléphone, WhatsApp, réseaux sociaux. Formulaire : nom, e-mail, entreprise, téléphone, service souhaité, message, consentement RGPD. Lien vers le questionnaire de devis et prise de RDV de 15 min. |
| **Questionnaire de devis** | **Étape 1** : choix du service, avec le prix de départ affiché. **Étape 2** : objectif (lancer / refondre / améliorer), calendrier, budget en tranches, options (identité, rédaction, vidéo, SEO). **Étape 3** : coordonnées et message. Le prix indicatif se met à jour selon les choix. |
| **Anti-spam** | Champ piège invisible (*honeypot*) et jeton demandé au serveur avant l'envoi, sans CAPTCHA visible. |
| **Envoi** | Une petite API maison (`/api/contact`) envoie la demande par e-mail. Le visiteur n'a pas besoin d'ouvrir sa messagerie. |

---

## 7. Design system

### Couleurs
| Rôle | Clair | Sombre |
|---|---|---|
| Fond | `#f8faf9` | `#09181c` |
| Surface (cartes) | `#ffffff` | `#10262a` |
| Fond doux | `#edf3f0` | `#153035` |
| Texte | `#0b1b1c` | `#effaf6` |
| Texte secondaire | `#657872` | `#9db5af` |
| Bordures | `#dce6e0` | `#26413e` |
| Accent | `#008e80` (vert canard) | `#3edac4` |
| Accent vif | `#30d5bb` (menthe) | — |

Une palette très resserrée : des neutres teintés de vert et **un seul accent**. C'est ce qui donne l'impression de sobriété haut de gamme.

### Typographie
- Titres : **Space Grotesk**, auto-hébergée, une seule graisse préchargée.
- Texte : **Inter**.
- Titres en deux lignes, avec une phrase courte puis la chute (« Du beau. / Et du bien pensé. »). Petits surtitres en capitales au-dessus des titres.

### Formes et mouvement
- Coins arrondis de 24 px partout et une courbe d'animation unique (`cubic-bezier(.16,1,.3,1)`).
- Environ 33 animations CSS : apparition au défilement, titres révélés, bandeau défilant, orbites, éléments flottants…
- **Toutes les animations se coupent** si le visiteur a demandé moins de mouvement dans son système (`prefers-reduced-motion`).
- Mode sombre mémorisé d'une visite à l'autre.
- Points de rupture responsive : 1500, 1100, 900, 620 et 420 px.

---

## 8. Technique et référencement

- **Pile technique** : HTML statique généré, 3 CSS (`theme`, `motion`, `refinement`) et 1 JS vanilla de 19 Ko. Aucun framework, aucun CMS, aucun traceur publicitaire.
- **Données structurées (JSON-LD)** : `ProfessionalService` (agence, zone, contact, catalogue des 8 offres), `WebSite`, `WebPage` et `VideoObject` pour le film.
- **Balises de partage** Open Graph et Twitter sur chaque page, avec une image dédiée.
- **Un sitemap** qui référence aussi la vidéo, une URL canonique par page, et un robots.txt qui n'exclut que `/api/`.
- **Un titre et une description uniques** pour chaque page, rédigés pour Google (« Création de sites internet sur mesure | Andromis »).
- **Accessibilité** : lien d'évitement, `aria-label` sur les boutons, textes alternatifs sur les images, navigation au clavier dans le parcours animé.

---

## 9. Ce qu'on reprend et ce qu'on fait autrement

### À reprendre (principes)
- Un portfolio au centre, une page par projet construite sur le même gabarit.
- Un appel à l'action sur chaque écran, avec plusieurs canaux (formulaire, téléphone/WhatsApp, rendez-vous).
- Un questionnaire de devis progressif avec des repères de prix.
- Une page par service, avec livrables, méthode, projets liés et FAQ.
- Un site rapide et léger, un référencement soigné dès le départ, un mode sombre et le respect des préférences d'accessibilité.

### À faire mieux ou autrement
- **Des résultats chiffrés et des témoignages clients** sur les études de cas : c'est l'absence la plus visible chez eux.
- **Une identité propre à TrillionnX** : nos couleurs, notre typographie, notre ton.
- **Un portfolio administrable** : pouvoir ajouter un projet sans toucher au code (fichiers Markdown ou petit back-office).
- **Une page équipe** avec visages et rôles, absente chez eux : une start-up gagne à se montrer.
- **Le multilingue** (FR / EN), si nous visons des clients à l'international.

### Arborescence proposée pour TrillionnX (à valider)
```
/                 Accueil
/services/        Nos offres (+ une page par offre)
/realisations/    Portfolio (+ une page par projet)
/a-propos/        Vision, équipe, méthode
/contact/         Contact + prise de RDV
/devis/           Questionnaire de brief
/faq/
/mentions-legales/, /confidentialite/, /conditions/
```

---

## 10. Informations à rassembler pour démarrer

1. La liste des **services** de TrillionnX, avec prix de départ et délais si on veut les afficher.
2. Les **projets** à montrer : nom, client, contexte, livrables, captures d'écran ou vidéos, lien, résultats, et l'accord du client.
3. L'**identité visuelle** : logo, couleurs, typographie, ou bien la création de l'identité fait partie du travail.
4. Les **coordonnées** et réseaux sociaux, la zone géographique visée et les langues du site.
5. L'**hébergement et le nom de domaine** prévus.

---

## 11. La vidéo de navigation (17 décembre 2026)

TrillionX a fourni une vidéo de navigation sur le site, rangée dans `reference-andromis/` (dossier non versionné : la vidéo pèse 122 Mo). Elle complète l'analyse des pages. Ce qui donne l'impression « premium », au-delà de la structure décrite plus haut :

1. **Des titres en deux phrases courtes**, la seconde dans la couleur de la marque.
2. **Beaucoup de blanc et un seul accent de couleur**, avec des cartes nettes.
3. **Une illustration animée par expertise** : elle montre le métier au lieu de le décrire.
4. **Des réalisations présentées en grand**, avec leurs films.
5. **Un parcours animé** qui raconte la méthode de travail.
6. **Un très grand nom de marque en bas de page**, au-dessus de la ligne des mentions.
7. **Des contacts toujours à portée de main** : un bouton WhatsApp et une pastille de contact flottants.

### Relecture de la vidéo, section par section (19 décembre 2026)

La vidéo dure un peu plus de deux minutes. Dans l'ordre :

1. **Le menu des expertises.** Au survol de l'entrée du menu, un grand panneau blanc arrondi s'ouvre sur trois colonnes : chaque expertise a une icône au trait, un nom et une ligne d'explication. Une carte sombre met une expertise en avant, avec un lien vers toutes les autres.
2. **L'accroche.** Un titre géant sur trois lignes, la dernière dans la couleur de la marque, puis trois actions : un bouton sombre avec une flèche, un bouton blanc cerné pour le film et un lien texte.
3. **Le film.** Un cadre fin avec des repères de coupe aux coins. Deux petites cartes blanches inclinées débordent du cadre, à gauche et à droite. En bas, dans l'image, une barre translucide porte le titre du film et ses commandes.
4. **Sous le film.** Une courte légende avec un lien, puis un bandeau des outils utilisés par l'agence.
5. **La page Réalisations.** Fil d'Ariane, titre géant en deux lignes, introduction, puis des filtres en pastilles (le filtre actif est plein et sombre). Les projets sont de grandes cartes aux teintes pastel, chacune avec une étiquette, une capture inclinée en perspective et un bouton rond ; sous la carte, le nom, le type et un lien vers le projet.
6. **Le contact.** Les canaux d'abord (e-mail avec un bouton pour copier l'adresse, téléphone, WhatsApp), puis un formulaire complet avec consentement.
7. **En permanence.** Un bouton WhatsApp flottant et une pastille de contact.

### Ce que TrillionX en a tiré (décembre 2026)

Les principes sont repris avec nos propres textes, illustrations et identité. Aucun texte, visuel, film ou logo d'Andromis n'est utilisé.

| Principe | Sur le site TrillionX |
| --- | --- |
| Titres en deux phrases | « Six métiers. / Tout est fait maison. », « Des preuves. / Pas des promesses. », seconde phrase en bleu accent |
| Menu des expertises | Panneau « Services » au survol, au clic ou au clavier : six métiers, une carte sombre consacrée à l'automatisation |
| Accroche | « Faites décoller / votre entreprise. / On s'occupe du moteur. », avec le trait doré qui finit sur l'étincelle du logo et les six métiers en orbite |
| Cartes autour du film | Deux notifications de nos logiciels qui débordent du cadre, et une barre en verre dans l'image (lecture, chapitre en cours, un repère par chapitre) |
| Bandeau des outils | Sous le film, « Les outils que nous utilisons » : Figma, Canva, WordPress, React, Flutter et Blender, logos d'une couleur suivis de leur nom (Canva sans logo, absent de Simple Icons) |
| Expertises illustrées | Section « Six métiers » : une carte par métier, avec une illustration qui se construit |
| Réalisations en grand | BoutikFlow, OrdiveX et SmartSchool : cartes empilées, captures et films réels |
| Méthode racontée | Parcours épinglé en quatre étapes, sur une illustration (entreprise fictive, signalée comme telle) |
| Signature en bas de page | TRILLIONX vectorisé d'après notre logo, avec l'étincelle dorée au cœur du X |
| Page Réalisations | Page dédiée : écrans des logiciels en éventail, filtres par secteur, grandes cartes aux couleurs de chaque produit, captures inclinées, films |
| Contact | Page et bloc de l'accueil : étapes, canaux (trois numéros de téléphone, e-mail avec bouton Copier, WhatsApp), réseaux sociaux et formulaire en trois étapes : le projet, le contexte (avec budget et échéance), les coordonnées avec un récapitulatif. Vérifié dans le navigateur et sur le serveur |
| « Un projet similaire ? » | Sur la page de chaque réalisation, un lien vers le formulaire de projet, qui garde le logiciel en référence |
| Démonstration d'un logiciel | Formulaire à part, en trois étapes et sans budget : le logiciel, l'activité (questions propres à chaque logiciel), les coordonnées. BoutikFlow et OrdiveX y mènent ; SmartSchool, déjà en ligne, propose « Découvrir le site » |
| Contacts à portée de main | Bouton WhatsApp flottant, qui se retire sur la méthode, le contact et le pied de page ; secours WhatsApp si le formulaire ne peut pas partir |
| Une page par métier | Six pages à la couleur de leur métier : promesse et illustration, situations, livrables, quatre étapes, réalisations liées, questions fréquentes, autres métiers |
| Une page par réalisation | Trois pages aux couleurs du produit : capture et film, fonctions, métiers mobilisés, autres réalisations. Chacune a en plus le détail de sa brochure, en modules dépliables avec captures : 19 modules pour OrdiveX, 18 fonctionnalités pour BoutikFlow, 53 fiches pour SmartSchool (sans logiciel, les risques, avec SmartSchool). La brochure complète se télécharge en PDF, en haut et en bas de page |
| Pages légales | Mentions légales et politique de confidentialité, liées depuis le pied de page et le formulaire |

### Pas encore fait

- **Les liens des réseaux sociaux.** Les icônes Facebook, Instagram, TikTok et X sont en place, marquées « bientôt » ; chaque lien sera ajouté quand la page existera.
- **Les pages intérieures restantes** : studio et FAQ générale. Les pages Réalisations, Contact et Démonstration, les six métiers, les trois réalisations et les pages légales sont faites.
- **Le numéro RCCM, le NIF et l'hébergeur**, à inscrire dans `src/config/site.ts` dès qu'ils sont connus : les mentions légales les affichent d'elles-mêmes.
- **Une section valeurs et une FAQ**, à écrire avec l'équipe.
