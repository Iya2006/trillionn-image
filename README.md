# TrillionX — site vitrine et portfolio

Site de présentation de TrillionX : services (sites web, applications web et mobiles, logiciels de gestion, motion design), réalisations clients, studio, contact et questionnaire de projet.

Site statique construit avec [Astro](https://astro.build). Aucune base de données, aucun serveur à maintenir : le résultat est un dossier de fichiers HTML, CSS et JS à déposer chez n'importe quel hébergeur.

## Lancer le site en local

Prérequis : Node.js 22.12 ou plus récent.

```bash
npm install        # une seule fois
npm run dev        # site de travail sur http://localhost:4321, rechargé à chaque modification
npm run build      # version finale dans le dossier dist/
npm run preview    # affiche la version finale construite
npm run check      # vérifie le code et les contenus
```

Astro est fixé en version 7.3.8. Les versions 7.5 et suivantes demandent Node 22.23.4 ou plus : mettre Node à jour avant de les installer.

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| E-mail, téléphone, WhatsApp, zone d'intervention, réseaux sociaux | `src/config/site.ts` |
| Adresse du site (domaine), mentions légales, tranches de budget | `src/config/site.ts` |
| Vidéo showreel, équipe, envoi des formulaires | `src/config/site.ts` |
| Le texte d'un service | `src/content/services/<service>.md` |
| Une réalisation | `src/content/projects/<projet>.md` |
| Les questions fréquentes | `src/data/faq.ts` |
| Images, vidéos, logos | dossier `public/` |
| Couleurs, typographie, boutons | `src/styles/global.css` (variables en tête de fichier) |

Les valeurs encore à fournir sont marquées `À COMPLÉTER` ou `example` dans `src/config/site.ts`.

## Ajouter ou compléter une réalisation

1. Créer (ou ouvrir) un fichier dans `src/content/projects/`. Le nom du fichier devient l'adresse : `gestion-pharmacie.md` → `/realisations/gestion-pharmacie/`.
2. Remplir l'en-tête :

```yaml
---
title: Gestion de pharmacie
category: Logiciel de gestion
client: Nom du client          # facultatif
year: 2025                     # facultatif
services: [logiciels-de-gestion, applications-web]   # noms des fichiers de src/content/services
headline: Le problème résolu, en une phrase.
summary: Une phrase de présentation du projet.
cover: pharmacie               # illustration de secours : pharmacie | ecole | ventes | abstrait
image: /projets/pharmacie.jpg  # capture réelle placée dans public/projets/ (remplace l'illustration)
imageAlt: Tableau de bord du stock de la pharmacie
video: /projets/pharmacie.mp4  # facultatif
videoPoster: /projets/pharmacie-poster.jpg
url: https://exemple.com       # facultatif : lien vers le projet en ligne
deliverables: [Application web, Formation des équipes]
stack: [Laravel, MySQL]
results:
  - { value: "-40 %", label: "de ruptures de stock" }
testimonial:
  quote: Une citation du client.
  author: Prénom Nom
  role: Fonction
featured: true                 # affiché sur la page d'accueil
order: 1                       # ordre d'affichage
draft: false                   # true = fiche provisoire, bandeau visible et page non indexée
---
```

3. Écrire le récit sous l'en-tête (sections « Le besoin », « Notre réponse », « Le résultat »).
4. Passer `draft` à `false` une fois la fiche validée par le client.

## Formulaires

Le formulaire de contact et le questionnaire de projet ouvrent par défaut la messagerie du visiteur avec un message prérempli. Pour recevoir les demandes directement, renseigner `formEndpoint` dans `src/config/site.ts` avec l'adresse d'un service de formulaires (par exemple Formspree ou Basin) : les réponses y sont alors envoyées en JSON.

## Mise en ligne

1. Indiquer le vrai domaine dans `url` (`src/config/site.ts`) : il sert aux liens canoniques, au plan du site et aux aperçus de partage.
2. `npm run build`, puis publier le dossier `dist/` (Netlify, Vercel, Cloudflare Pages, OVH ou tout hébergement de fichiers statiques).

## Documentation

- `docs/analyse-andromis.md` : analyse du site de référence andromis.fr (structure, contenus, design).

## Branches

- `main` : version stable
- `IYA` : branche de travail IA
