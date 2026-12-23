import type { Universe } from "./universes";

/**
 * Les six services. Textes repris de la version Astro (branche IYA) ; l'automatisation est arrivée en décembre 2026.
 * À l'étape 2, ces contenus passent dans l'administration Payload ; ce fichier servira à l'import initial.
 */
export type Service = {
  slug: string;
  universe: Universe;
  title: string;
  /** Une commande de ce service, dans une phrase : « Awa demande un site web ». */
  one: string;
  /** Ligne courte du menu de l'en-tête. */
  menu: string;
  short: string;
  tagline: string;
  intro: string;
  tags: string[];
  seo: { title: string; description: string };
  situations: { title: string; text: string }[];
  deliverables: string[];
  steps: { title: string; text: string }[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "sites-web",
    universe: "web",
    title: "Sites web",
    one: "un site web",
    menu: "Vitrines, landing pages et refontes",
    short: "Sites vitrines, landing pages et refontes.",
    tagline: "Un site clair, rapide, qui donne envie de vous contacter.",
    intro:
      "Nous concevons des sites qui présentent votre activité simplement, se chargent vite sur téléphone et restent faciles à mettre à jour. Le design, les textes et la technique avancent ensemble.",
    tags: ["Sur mesure", "Responsive", "Référencement"],
    seo: {
      title: "Création de sites web sur mesure",
      description:
        "Sites vitrines, landing pages et refontes. TrillionX conçoit des sites rapides, lisibles sur mobile et pensés pour transformer les visiteurs en clients.",
    },
    situations: [
      { title: "Vous lancez votre activité", text: "Un premier site qui explique ce que vous faites, à qui, et comment vous joindre." },
      { title: "Votre site ne vous ressemble plus", text: "Une refonte qui garde ce qui fonctionne et corrige ce qui fait fuir les visiteurs." },
      { title: "Vous lancez une offre", text: "Une page dédiée, construite pour une seule action, une demande de devis ou une inscription." },
    ],
    deliverables: [
      "Atelier de cadrage et plan du site",
      "Maquettes ordinateur et mobile",
      "Développement et intégration des contenus",
      "Animations et parcours de contact",
      "Bases du référencement naturel",
      "Mise en ligne et prise en main",
    ],
    steps: [
      { title: "Comprendre votre offre", text: "Vos clients, vos objectifs et ce qui vous distingue deviennent le plan du site." },
      { title: "Dessiner les pages", text: "Nous présentons les maquettes et les ajustons avec vous avant d'écrire une ligne de code." },
      { title: "Construire le site", text: "Développement, contenus, animations, puis tests sur téléphone, tablette et ordinateur." },
      { title: "Mettre en ligne", text: "Nous publions le site, vérifions le référencement et vous montrons comment le mettre à jour." },
    ],
    faq: [
      { q: "Pourrai-je modifier mon site moi-même ?", a: "Oui. Nous choisissons une solution adaptée à la fréquence de vos mises à jour et vous montrons comment l'utiliser." },
      { q: "Pouvez-vous reprendre mon site actuel ?", a: "Oui. Nous analysons d'abord les contenus, le référencement et les pages qui fonctionnent, pour décider de ce qu'il faut garder." },
      { q: "Le site fonctionnera-t-il sur téléphone ?", a: "Oui. Chaque page est pensée d'abord pour le téléphone, puis pour la tablette et l'ordinateur." },
    ],
  },
  {
    slug: "applications-web",
    universe: "app",
    title: "Applications web",
    one: "une application web",
    menu: "Plateformes, espaces clients, tableaux de bord",
    short: "Plateformes, espaces clients et tableaux de bord.",
    tagline: "Des outils en ligne que vos équipes et vos clients utilisent vraiment.",
    intro:
      "Une application web s'ouvre dans un navigateur, sans installation. Nous la concevons autour de vos utilisateurs, avec des écrans simples, des accès sécurisés et des données accessibles où que vous soyez.",
    tags: ["Sur mesure", "SaaS", "Tableaux de bord"],
    seo: {
      title: "Développement d'applications web sur mesure",
      description:
        "Plateformes en ligne, espaces clients, tableaux de bord et SaaS. TrillionX conçoit et développe des applications web sécurisées et simples à utiliser.",
    },
    situations: [
      { title: "Vos équipes jonglent entre plusieurs fichiers", text: "Une plateforme unique qui rassemble les informations et évite les doubles saisies." },
      { title: "Vos clients attendent un espace en ligne", text: "Un espace personnel pour suivre une commande, un dossier ou un abonnement." },
      { title: "Vous avez une idée de produit", text: "Une première version utilisable, testée avec de vrais utilisateurs, puis enrichie étape par étape." },
    ],
    deliverables: [
      "Cadrage des besoins et des profils utilisateurs",
      "Parcours et maquettes des écrans",
      "Développement de l'interface et du serveur",
      "Comptes, rôles et accès sécurisés",
      "Tableaux de bord et exports",
      "Mise en production et suivi",
    ],
    steps: [
      { title: "Cadrer le besoin", text: "Qui utilise l'outil, pour faire quoi, avec quelles données. Nous écrivons tout noir sur blanc." },
      { title: "Concevoir les écrans", text: "Des maquettes cliquables pour valider les parcours avant le développement." },
      { title: "Développer par étapes", text: "Des versions livrées régulièrement, que vous testez au fur et à mesure." },
      { title: "Lancer et faire évoluer", text: "Mise en production, formation des utilisateurs et évolutions selon vos retours." },
    ],
    faq: [
      { q: "Quelle différence avec un site web ?", a: "Un site présente votre activité. Une application web permet à vos utilisateurs de faire quelque chose, gérer, réserver, suivre ou calculer, avec un compte et des données." },
      { q: "Mes données sont-elles protégées ?", a: "Oui. Les accès sont personnels, les échanges chiffrés et chaque profil ne voit que ce qui le concerne." },
      { q: "Peut-on commencer petit ?", a: "Oui. Nous recommandons souvent une première version centrée sur l'essentiel, puis des ajouts selon l'usage réel." },
    ],
  },
  {
    slug: "applications-mobiles",
    universe: "mobile",
    title: "Applications mobiles",
    one: "une application mobile",
    menu: "Android et iOS",
    short: "Applications Android et iOS.",
    tagline: "Votre service dans la poche de vos clients.",
    intro:
      "Nous créons des applications mobiles pour vos clients ou vos équipes sur le terrain. Elles sont fluides, utilisables d'une main et publiées sur les stores.",
    tags: ["Android", "iOS", "Hors ligne"],
    seo: {
      title: "Création d'applications mobiles Android et iOS",
      description:
        "Applications mobiles pour vos clients ou vos équipes, sur Android et iOS. TrillionX conçoit, développe et publie votre application.",
    },
    situations: [
      { title: "Vos clients commandent ou réservent souvent", text: "Une application qui leur fait gagner du temps et vous garde sur leur écran d'accueil." },
      { title: "Vos équipes travaillent sur le terrain", text: "Saisie, photos, signatures et suivi, même avec une connexion faible." },
      { title: "Votre plateforme existe déjà", text: "Une application qui prolonge votre outil web sur téléphone, avec les mêmes données." },
    ],
    deliverables: [
      "Cadrage des usages mobiles",
      "Maquettes des écrans et du parcours",
      "Développement Android et iOS",
      "Notifications et mode hors ligne si nécessaire",
      "Tests sur appareils réels",
      "Publication sur Google Play et l'App Store",
    ],
    steps: [
      { title: "Définir les usages", text: "Ce que vos utilisateurs doivent pouvoir faire en quelques secondes, depuis leur téléphone." },
      { title: "Concevoir l'expérience", text: "Des maquettes pensées pour le pouce, testées avant le développement." },
      { title: "Développer et tester", text: "Une application construite par étapes et testée sur de vrais téléphones." },
      { title: "Publier et suivre", text: "Publication sur les stores, puis mises à jour selon les retours des utilisateurs." },
    ],
    faq: [
      { q: "Faut-il développer pour Android et iOS séparément ?", a: "Pas forcément. Selon le projet, une base commune permet de publier sur les deux plateformes." },
      { q: "Vous occupez-vous de la publication ?", a: "Oui. Nous préparons les fiches, les visuels et la soumission sur Google Play et l'App Store." },
      { q: "L'application peut-elle fonctionner sans internet ?", a: "Oui, si le projet le demande. Les données sont enregistrées sur le téléphone puis synchronisées au retour de la connexion." },
    ],
  },
  {
    slug: "logiciels-de-gestion",
    universe: "gestion",
    title: "Logiciels de gestion",
    one: "un logiciel de gestion",
    menu: "Boutiques, pharmacies, écoles",
    short: "Pharmacies, écoles, commerces. Digitalisation sur mesure.",
    tagline: "Fini les cahiers et les tableurs. Votre activité dans un seul outil.",
    intro:
      "Stocks, ventes, élèves, factures, rendez-vous. Nous construisons des logiciels de gestion adaptés à votre métier, pour que chaque information soit saisie une fois, retrouvée en un instant et suivie en temps réel.",
    tags: ["Digitalisation", "Stocks et ventes", "Multi-utilisateurs"],
    seo: {
      title: "Logiciels de gestion sur mesure et digitalisation",
      description:
        "Gestion de pharmacie, gestion scolaire, gestion des ventes et des stocks. TrillionX digitalise votre activité avec un logiciel adapté à votre métier.",
    },
    situations: [
      { title: "Vous gérez encore sur papier", text: "Nous transformons vos registres et vos habitudes en un outil simple, sans changer votre façon de travailler." },
      { title: "Vos chiffres arrivent trop tard", text: "Ventes, stocks et encaissements visibles chaque jour, avec des alertes quand il faut agir." },
      { title: "Plusieurs personnes saisissent les mêmes données", text: "Un outil partagé, avec un accès adapté à chaque rôle, du gérant au caissier." },
    ],
    deliverables: [
      "Étude de votre organisation actuelle",
      "Modules adaptés à votre métier",
      "Comptes et droits par rôle",
      "Tableaux de bord, rapports et exports",
      "Reprise de vos données existantes",
      "Formation de vos équipes et assistance",
    ],
    steps: [
      { title: "Observer votre activité", text: "Nous passons du temps sur votre façon de travailler, vos documents et vos points de friction." },
      { title: "Dessiner l'outil", text: "Les écrans et les modules sont validés avec les personnes qui les utiliseront chaque jour." },
      { title: "Développer et migrer", text: "Le logiciel est construit par modules, puis vos données existantes y sont importées." },
      { title: "Former et accompagner", text: "Vos équipes sont formées, et nous restons disponibles pour les ajustements." },
    ],
    faq: [
      { q: "Pour quels métiers ?", a: "Nous avons déjà conçu des outils pour la pharmacie, la gestion scolaire et la vente. Le principe s'adapte à tout métier qui gère des stocks, des clients, des dossiers ou des plannings." },
      { q: "Mes équipes ne sont pas à l'aise avec l'informatique.", a: "C'est un point de départ courant. Les écrans sont conçus pour être compris sans manuel, et nous formons chaque utilisateur." },
      { q: "Que deviennent mes données actuelles ?", a: "Nous les récupérons depuis vos fichiers ou votre ancien logiciel et les importons dans le nouvel outil." },
    ],
  },
  {
    slug: "automatisation",
    universe: "auto",
    title: "Automatisation et CRM",
    one: "une automatisation ou un CRM",
    menu: "Relances, rapports et CRM sur mesure",
    short: "CRM sur mesure, relances, rapports et tâches qui se font toutes seules.",
    tagline: "Le travail répétitif se fait tout seul. Vous gardez le temps pour vos clients.",
    intro:
      "Une commande arrive, la facture part, le stock se met à jour et le client reçoit son message : sans ressaisie. Nous relions vos outils entre eux et construisons le CRM qui suit chaque client, de la première demande au paiement.",
    tags: ["CRM", "Workflows", "Intégrations"],
    seo: {
      title: "Automatisation des tâches et CRM sur mesure",
      description:
        "CRM sur mesure, relances automatiques, rapports, notifications WhatsApp et SMS. TrillionX automatise les tâches répétitives de votre entreprise et relie vos outils entre eux.",
    },
    situations: [
      { title: "Vos équipes recopient les mêmes informations", text: "Une saisie unique, puis les données circulent seules entre vos outils." },
      { title: "Vos clients attendent une réponse", text: "Confirmations, relances et rappels envoyés au bon moment, par e-\u2060mail, SMS ou WhatsApp." },
      { title: "Vous perdez la trace de vos prospects", text: "Un CRM qui garde l’historique de chaque client et vous dit qui relancer aujourd’hui." },
    ],
    deliverables: [
      "Cartographie de vos tâches répétitives",
      "CRM sur mesure, adapté à votre façon de vendre",
      "Scénarios d’automatisation testés",
      "Connexions entre vos outils existants",
      "Rapports et alertes envoyés automatiquement",
      "Documentation et formation de vos équipes",
    ],
    steps: [
      { title: "Repérer ce qui se répète", text: "Nous listons avec vous les tâches qui prennent du temps et reviennent chaque jour." },
      { title: "Dessiner les scénarios", text: "Déclencheur, étapes, résultat : chaque automatisation est écrite et validée avant d’être construite." },
      { title: "Construire et relier", text: "Nous développons le CRM et les automatisations, puis nous les branchons à vos outils." },
      { title: "Mesurer et ajuster", text: "Nous suivons le temps gagné et les erreurs évitées, puis nous ajustons les scénarios." },
    ],
    faq: [
      { q: "Faut-il changer nos outils actuels ?", a: "Pas forcément. Nous relions d’abord ce que vous utilisez déjà, et nous ne remplaçons que ce qui bloque." },
      { q: "Un CRM, c’est pour les grandes entreprises ?", a: "Non. Un CRM simple aide surtout les petites équipes à ne plus oublier un client ni une relance." },
      { q: "Que se passe-t-il si une automatisation échoue ?", a: "Chaque scénario prévoit une alerte : la bonne personne est prévenue et peut reprendre la main." },
    ],
  },
  {
    slug: "motion-design",
    universe: "motion",
    title: "Motion design",
    one: "une vidéo en motion design",
    menu: "Films de présentation et publicités",
    short: "Vidéos de présentation, publicités et animations de logo.",
    tagline: "Votre offre expliquée en quelques secondes, et en images.",
    intro:
      "Une vidéo animée fait comprendre ce qu'un texte met des minutes à expliquer. Nous écrivons le message, dessinons les scènes et les animons, pour votre site, vos présentations et vos réseaux sociaux.",
    tags: ["Vidéo de présentation", "Publicité", "Réseaux sociaux"],
    seo: {
      title: "Création de vidéos motion design",
      description:
        "Vidéos de présentation, démonstrations d'application, publicités animées et animations de logo. TrillionX réalise votre vidéo motion design de A à Z.",
    },
    situations: [
      { title: "Votre offre est difficile à expliquer", text: "Une vidéo courte qui montre le problème, votre solution et ce qu'elle change." },
      { title: "Vous lancez une application ou un produit", text: "Une démonstration animée qui présente l'interface sans les lenteurs d'une capture d'écran." },
      { title: "Vous voulez exister sur les réseaux", text: "Des formats courts, horizontaux, carrés et verticaux, pensés pour chaque plateforme." },
    ],
    deliverables: [
      "Script et message clé",
      "Storyboard et direction artistique",
      "Animation et habillage sonore",
      "Animation de logo",
      "Déclinaisons 16:9, 1:1 et 9:16",
      "Fichiers prêts à publier",
    ],
    steps: [
      { title: "Écrire le message", text: "Ce que la vidéo doit faire comprendre, à qui, et en combien de secondes." },
      { title: "Dessiner les scènes", text: "Un storyboard image par image, validé avant l'animation." },
      { title: "Animer", text: "Les éléments prennent vie, le rythme s'installe, le son accompagne." },
      { title: "Livrer tous les formats", text: "Une version pour chaque usage, site, présentation ou réseaux sociaux." },
    ],
    faq: [
      { q: "Peut-on commander uniquement une vidéo ?", a: "Oui. Le motion design est un service à part entière, même sans site ni application." },
      { q: "Quelle durée pour une vidéo ?", a: "Une vidéo de présentation dure le plus souvent entre 30 et 90 secondes. Les formats réseaux sociaux sont plus courts." },
      { q: "Pouvez-vous animer notre logo ?", a: "Oui. Une animation de logo de quelques secondes sert d'ouverture ou de signature à toutes vos vidéos." },
    ],
  },
];
