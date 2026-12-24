# Plateforme TrillionX

Site de TrillionX : sites web, applications web et mobiles, logiciels de gestion, automatisation et CRM, motion design.

**Voir le site en ligne : https://trillionx-six.vercel.app**

Les formulaires et la page « Avis » y sont actifs : chaque envoi arrive vraiment dans la boîte e-mail de TrillionX.

Le site a été reconstruit avec Next.js pour devenir une plateforme dynamique. La version précédente, en Astro, reste intacte sur la branche `IYA`.

## Avancement

| Étape | Contenu | État |
| --- | --- | --- |
| 1 | Direction artistique et page d'accueil animée | Fait |
| 2 | Payload CMS : l'administration sur `/admin`, dans la même base de données que les avis | À venir |
| 3 | Toutes les pages : accueil, services, réalisations, avis, contact, démonstration, pages légales | Fait |
| 4 | Formulaires, avis et commentaires des clients | Fait ([publier un avis](#recevoir-et-publier-les-avis)) |
| 5 | Tests, accessibilité, performance, sécurité | Fait pour le site, à refaire avec l'administration |
| 6 | Mise en ligne (nom de domaine, HTTPS, sauvegardes) | En ligne sur Vercel, nom de domaine à relier |

La direction artistique est décrite dans [docs/direction-artistique.md](docs/direction-artistique.md).

## Lancer le site en local

Prérequis : Node.js 20.9 ou plus récent.

```bash
npm install        # une seule fois
npm run dev        # site de travail sur http://localhost:3000
npm run build      # version de production
npm run start      # lance la version de production
npm run lint       # vérifie le code
npm run typecheck  # vérifie les types TypeScript
```

### Recevoir les messages des formulaires

Le site a deux formulaires en trois étapes : « Démarrer un projet » (`/contact`) et « Demander une démonstration » (`/demonstration`). Chaque demande arrive par e-mail, dans la boîte Gmail de TrillionX. Un projet et une démonstration ont chacun leur présentation ([aperçu des deux e-mails](docs/emails-recus.webp)) : l'objet dit qui demande quoi, puis les réponses sont rangées par sujet. Les réglages vont dans un fichier `.env.local` à la racine du projet (modèle commenté : [.env.example](.env.example)). Ce fichier reste sur l'ordinateur : Git l'ignore.

Pour Gmail, `SMTP_PASS` est un mot de passe d'application Google (16 lettres), créé une fois la validation en deux étapes activée sur le compte. Après l'avoir collé, relancez le serveur. Sans ces réglages, aucun e-mail ne part : le formulaire propose alors d'envoyer la demande sur WhatsApp, déjà rédigée.

Un message attendu n'arrive pas ? Le site écarte les demandes envoyées par des robots : un champ invisible rempli, ou trois étapes remplies en moins de 2,5 secondes. Chacune laisse une ligne « Demande ignorée, robot probable » dans les journaux du serveur (sur Vercel : onglet Logs), sans aucune donnée du visiteur.

### Recevoir et publier les avis

Sur la page « Avis » (`/avis`, ou `/avis/ordivex` pour un seul logiciel), un client donne une note de une à cinq étoiles, un commentaire de 300 caractères au plus, son nom et sa profession. Il n'a aucun compte à créer.

1. L'avis arrive par e-mail dans la boîte de TrillionX, avec un bouton « Lire et publier ».
2. Ce bouton ouvre une page privée, où l'avis se montre tel qu'il paraîtra. On le publie ou on l'efface. Un avis déjà publié se retire du site depuis la même page.
3. Une fois publié, il paraît aussitôt sur la page « Avis », sur l'accueil, sur « Réalisations » et sur la page du logiciel concerné. La note moyenne s'affiche à partir de trois avis.

Le lien de cet e-mail suffit pour publier un avis : ne le transférez à personne. Il remplace la connexion, en attendant l'administration.

Les avis du site en ligne sont gardés dans une base PostgreSQL chez [Neon](https://neon.com), offre gratuite, aux États-Unis, dans la région où tourne le site. Elle a été créée depuis Vercel, où elle se retrouve dans l'onglet Storage, sous le nom `trillionx`. Vercel remplit lui-même `DATABASE_URL` : il n'y a rien à copier. La table `vitrine.avis` se crée toute seule. **Après avoir changé de base, republiez le site**, car ses pages sont préparées à l'avance.

- **Revenir en arrière :** l'offre gratuite de Neon ne remonte que six heures. L'e-mail reçu pour chaque avis en est aussi une copie : gardez-le.
- **Sur l'ordinateur :** `DATABASE_URL` reste vide. L'avis arrive alors seulement par e-mail, le site n'en affiche aucun et ses textes ne promettent aucune publication. Pour essayer avec une base, mettez dans `.env.local` l'adresse d'une base PostgreSQL locale, jamais celle du site en ligne. En développement, sans e-mail configuré, le lien de la page privée s'écrit dans le terminal.
- **Pour l'administration :** elle aura son propre schéma dans la même base, autre que `public`, le seul que l'accès web de Neon (Data API) puisse montrer.

Contre les abus : une adresse web dans un avis est refusée, les pièges à robots sont ceux des formulaires, et le site n'accepte pas plus de vingt avis en attente par heure, dont dix au plus de la même connexion.

### Montrer le site à l'équipe (Vercel)

Le site peut être publié sur Vercel, à une adresse en `….vercel.app`. Cette adresse n'est pas référencée par les moteurs de recherche (`next.config.ts`) : seul le vrai domaine le sera. Les liens de partage utilisent l'adresse de Vercel, puis d'eux-mêmes le nom de domaine, dès qu'il est relié au projet (`src/config/site-url.ts`).

```bash
npx vercel login         # une fois, connexion au compte Vercel
npx vercel deploy --prod # publie la version de l'ordinateur
```

Le fichier [.vercelignore](.vercelignore) écarte de l'envoi `.env.local` et ses secrets, `node_modules/` et les vidéos de référence. Les formulaires envoient aussi leurs e-mails depuis Vercel : les variables `SMTP_*` y sont enregistrées comme secrets (Settings, Environment Variables), jamais dans le code. Si le mot de passe d'application change, mettez-le à jour là aussi, puis republiez le site.

## Technologies

- [Next.js 16](https://nextjs.org) (React 19, TypeScript)
- [Tailwind CSS 4](https://tailwindcss.com)
- [GSAP 3](https://gsap.com) pour les animations orchestrées, animations au défilement en CSS natif
- PostgreSQL pour les avis, avec [node-postgres](https://node-postgres.com)
- Police Instrument Sans, servie par le site lui-même

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| E-mail, téléphone, WhatsApp, domaine, mentions légales | `src/config/site.ts` |
| Les textes des services (accueil et page de chaque service) | `src/content/services.ts` |
| Les réalisations (accueil, galerie et page de chaque projet) | `src/content/projects.ts` |
| Le détail d'une réalisation, d'après sa brochure (BoutikFlow, OrdiveX, SmartSchool) | `src/content/details/` (un fichier par logiciel), captures dans `public/realisations/<logiciel>/` |
| La fiche PDF qu'on télécharge depuis la page d'un logiciel | dossier `public/fiches/` ; son nom et son poids affiché se règlent dans `brochure` du fichier de détail |
| Les captures principales d'une réalisation (grande capture, téléphone, vidéo) | `src/content/projects.ts`, images dans `public/realisations/` |
| Les partenaires qui utilisent nos logiciels, et leurs témoignages | `src/content/partners.ts`, logos dans `public/partenaires/`. La partie est toujours visible : un logiciel sans partenaire affiche « Premiers noms à venir ». Un témoignage ajouté ici se lit parmi les avis des clients. Aperçu de la partie remplie, avec des exemples, sur http://localhost:3000/apercu/temoignages (avec `npm run dev` seulement) |
| La page « Avis » : sujets proposés, mot de chaque note, longueurs, messages d'erreur | `src/content/reviews.ts` et `src/components/reviews/review-rules.ts` |
| Les questions du formulaire de projet | `src/components/contact/contact-schema.ts`, tranches de budget dans `src/config/site.ts` |
| Les questions du formulaire de démonstration, logiciel par logiciel | `src/components/contact/demo-schema.ts` |
| Le contenu des e-mails reçus | Projet et démonstration : `src/components/contact/request-mail.ts` ; avis : `src/components/reviews/review-mail.ts` |
| La présentation commune des e-mails reçus | `src/components/contact/mail-layout.ts`, images du bandeau dans `src/components/contact/mail-bands.ts` |
| Les étapes de la méthode | `src/content/process.ts` |
| Les questions fréquentes | `src/content/faq.ts` |
| Les outils sous le film de l'accueil | `src/content/tools.ts` |
| Couleurs, typographie, rythmes d'animation | `src/styles/tokens.css` ; le choix de la palette est expliqué dans [docs/direction-artistique.md](docs/direction-artistique.md) |
| La page affichée quand une adresse n'existe pas (erreur 404) | `src/app/(frontend)/not-found.tsx` |
| L'écran affiché si une page tombe en panne dans le navigateur | `src/components/not-found/incident.tsx` |
| L'image et le texte affichés quand on partage le lien du site (WhatsApp, Facebook) | `public/og.png` (1200 × 630 pixels, moins de 300 Ko), texte dans `src/config/site.ts` (`description`) |
| Images et logos du site | dossier `public/` |
| Le logo à envoyer ou imprimer (SVG, PNG, photos de profil) | dossier `logo/`, voir `logo/LISEZ-MOI.md` |

À l'étape 2, ces contenus passeront dans l'administration : plus besoin de toucher au code pour publier.

Les valeurs encore à fournir sont vides ou marquées `À VALIDER` dans `src/config/site.ts` : liens des réseaux sociaux, numéros RCCM et NIF, tranches de budget au-delà de 10 millions (le minimum de 8 millions est fixé).

## Branches

- `main` : version stable, celle qu'on voit en ouvrant le dépôt
- `IYA-plateforme` : branche de travail, où les nouveautés arrivent avant de passer sur `main`
- `IYA` : site Astro (version précédente)
