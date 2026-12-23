import type { DetailGroup, DetailShot, ProjectDetails } from "./types";

/**
 * BoutikFlow en détail. Tout le texte vient du « Guide des fonctionnalités » de BoutikFlow, fourni par
 * TrillionX le 20 décembre 2026 ; seules les tournures propres au papier (« ce guide ») sont adaptées
 * au site, et les 18 fonctionnalités du sommaire sont réunies en six familles. Les captures sont celles
 * du guide : une boutique de démonstration (« Ma Boutique Démo ») et des clients fictifs.
 */

const dir = "/realisations/boutikflow";

function shot(
  file: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
  extra: Pick<DetailShot, "bare"> = {},
): DetailShot {
  return { src: `${dir}/${file}`, width, height, alt, caption, ...extra };
}

/** Les deux colonnes de chaque page du guide : la boutique sans logiciel de gestion, puis avec BoutikFlow. */
function sides(without: string[], withFlow: string[]): DetailGroup[] {
  return [
    { title: "Sans logiciel de gestion", tone: "before", items: without },
    { title: "Avec BoutikFlow", tone: "after", items: withFlow },
  ];
}

export const boutikflow: ProjectDetails = {
  overview: {
    title: "BoutikFlow en bref",
    text: "Caisse, stock, clients, dettes, finances, équipe et vitrine en ligne : toute votre boutique dans une seule application, sur ordinateur, tablette ou téléphone.",
    facts: [
      "Fonctionne même sans internet",
      "Orange Money, MTN Money et Wave",
      "Ordinateur, tablette et téléphone",
      "En français ou en anglais",
    ],
  },

  cards: {
    title: "Une boutique sans logiciel de gestion, au quotidien",
    lead: "Un cahier, une calculatrice, un téléphone et la mémoire du patron. Ça fonctionne… jusqu’au jour où :",
    items: [
      {
        title: "La caisse ne tombe pas juste",
        text: "Les totaux se font à la main, les paiements mobiles se mélangent aux espèces, et personne ne sait d’où vient l’écart.",
      },
      {
        title: "Le stock se découvre vide",
        text: "La rupture se constate devant le client, et l’on rachète ce qui dort déjà en réserve.",
      },
      {
        title: "Les dettes s’oublient",
        text: "Le crédit noté sur un bout de papier se perd ; le client conteste, la relation s’abîme.",
      },
      {
        title: "On ne sait pas ce qu’on gagne",
        text: "La recette est connue, le bénéfice est deviné : loyer, salaires et achats ne sont jamais déduits.",
      },
      {
        title: "Impossible de déléguer",
        text: "Confier la caisse, c’est tout montrer ou tout surveiller. Le patron ne peut jamais s’absenter.",
      },
      {
        title: "Les clients ne voient rien",
        text: "Les photos partent une à une sur WhatsApp, déjà périmées le lendemain. Le client qui hésite le soir achète ailleurs.",
      },
    ],
  },

  comparison: {
    title: "Avant et après BoutikFlow",
    before: "Sans logiciel de gestion",
    after: "Avec BoutikFlow",
    rows: [
      { before: "Le cahier de ventes et la calculatrice", after: "Une caisse qui calcule, encaisse et enregistre tout" },
      {
        before: "Le stock compté à la main, une fois par an",
        after: "Un stock à jour à chaque vente, avec alertes de rupture",
      },
      { before: "Des reçus écrits à la main, ou pas de reçu", after: "Des reçus imprimés, ticket ou A4, avec votre logo" },
      {
        before: "Les dettes notées sur un bout de papier",
        after: "Chaque dette suivie au franc près, avec reçus de versement",
      },
      { before: "Les numéros clients éparpillés", after: "Un fichier clients avec achats, statut et WhatsApp" },
      {
        before: "« Combien ai-je gagné ce mois-ci ? »",
        after: "Chiffre d’affaires, dépenses et solde net calculés en direct",
      },
      {
        before: "Un seul accès pour toute l’équipe",
        after: "Un compte par personne, des droits par rôle, des marges protégées",
      },
      {
        before: "Des photos envoyées une à une sur WhatsApp",
        after: "Une vitrine en ligne, un QR code et la commande WhatsApp",
      },
      {
        before: "La coupure internet qui bloque tout",
        after: "Des ventes qui continuent hors connexion, puis se synchronisent",
      },
      { before: "Le patron obligé d’être toujours présent", after: "Toute la boutique suivie à distance, sur téléphone" },
    ],
  },

  modules: {
    title: "BoutikFlow de A à Z",
    lead: "De l’inscription à la vitrine en ligne, chaque fonctionnalité face au problème qu’elle règle, avec les écrans d’une boutique de démonstration.",
    unit: ["fonctionnalité", "fonctionnalités"],
    families: [
      {
        title: "Démarrer et piloter",
        modules: [
          {
            number: "01",
            title: "Ouvrir sa boutique",
            summary: "Votre boutique prête en quelques minutes",
            intro: "Pas d’installation, pas de technicien : un nom de boutique, un compte, et vous pouvez vendre.",
            groups: sides(
              [
                "Les logiciels de caisse classiques s’installent sur un seul ordinateur, souvent avec l’aide d’un technicien.",
                "Les données vivent sur cette machine : une panne, un vol ou un virus, et tout l’historique disparaît.",
                "Tout le monde partage le même accès (ou aucun) : impossible de savoir qui a fait quoi.",
              ],
              [
                "Inscription en 2 étapes : le nom de la boutique, puis le compte du propriétaire.",
                "Un identifiant unique est créé pour la boutique (ex. « boutique-awa-mode ») : c’est votre adresse de connexion.",
                "Un mot de passe personnel pour chaque membre de l’équipe.",
                "Les données sont enregistrées sur le serveur : changez d’ordinateur ou de téléphone, tout est toujours là.",
                "Rien à installer : BoutikFlow s’ouvre dans le navigateur, sur ordinateur, tablette ou téléphone.",
              ],
            ),
            steps: [
              {
                title: "Nommez votre boutique",
                text: "Le nom s’affiche sur vos reçus, dans l’application et sur votre vitrine en ligne.",
              },
              {
                title: "Créez votre compte",
                text: "Vous devenez propriétaire de la boutique, avec accès à toutes les fonctionnalités.",
              },
              {
                title: "Ajoutez vos produits",
                text: "Un par un ou en groupe, avec photo et prix : la caisse est prête à encaisser.",
              },
            ],
            shots: [
              shot(
                "01-inscription.webp",
                1600,
                1235,
                "Écran d’inscription de BoutikFlow, Ouvrir ma boutique : le nom de la boutique et l’identifiant créé automatiquement.",
                "Ouvrir ma boutique. Le nom choisi génère automatiquement l’identifiant de la boutique.",
              ),
              shot(
                "01-connexion.webp",
                1600,
                1000,
                "Écran de connexion de BoutikFlow en mode sombre : boutique, e-mail et mot de passe.",
                "Connexion. Boutique, e-\u2060mail et mot de passe, ici en mode sombre.",
              ),
            ],
          },
          {
            number: "02",
            title: "Tableau de bord",
            summary: "Toute la santé de votre boutique en un coup d’œil",
            intro: "Chaque matin, ouvrez BoutikFlow et sachez où vous en êtes, sans refaire un seul calcul.",
            groups: sides(
              [
                "Connaître la recette du mois, c’est additionner des pages de cahier — et le total est rarement juste.",
                "On confond chiffre d’affaires et bénéfice : on croit gagner de l’argent alors que les dépenses mangent la marge.",
                "Personne ne sait quels produits se vendent le mieux, ni à quelle heure la boutique est la plus fréquentée.",
                "Les ruptures de stock se découvrent devant le client.",
              ],
              [
                "Chiffre d’affaires, bénéfice net, dépenses et marge calculés automatiquement, avec l’évolution par rapport à la période précédente.",
                "Période au choix : 7, 30 ou 90 jours, tout l’historique ou des dates personnalisées.",
                "Courbe des ventes et répartition par moyen de paiement.",
                "Meilleures ventes et heures d’affluence : quoi racheter, quand renforcer l’équipe.",
                "Dernières ventes, aperçu des clients et alertes stock dès l’accueil.",
              ],
            ),
            shots: [
              shot(
                "02-accueil.webp",
                1600,
                1000,
                "Accueil de BoutikFlow : chiffre d’affaires sur 30 jours, bénéfice net, dépenses, marge produits, courbe des ventes et répartition des paiements.",
                "Accueil. Chiffre d’affaires sur 30 jours, bénéfice net, dépenses, marge produits, courbe des ventes et répartition par moyen de paiement.",
              ),
            ],
            parts: [
              {
                title: "Ce que vos ventes vous apprennent",
                shots: [
                  shot(
                    "02-accueil-suite.webp",
                    1600,
                    1235,
                    "Suite de l’accueil de BoutikFlow : meilleures ventes, heures d’affluence, dernières ventes, aperçu des clients et alertes de stock.",
                    "Plus bas sur l’accueil. Meilleures ventes, heures d’affluence, dernières ventes, aperçu des clients et alertes stock.",
                  ),
                ],
                points: [
                  {
                    title: "Meilleures ventes",
                    text: "Le classement des produits les plus vendus sur la période, en quantité et en montant : vous savez quoi racheter en priorité.",
                  },
                  {
                    title: "Heures d’affluence",
                    text: "Le nombre de ventes heure par heure : vous savez quand renforcer la caisse et quand faire les inventaires.",
                  },
                  {
                    title: "Vos clients",
                    text: "Combien de clients VIP, actifs et nouveaux, d’un seul regard, avec les dernières ventes à côté.",
                  },
                  {
                    title: "Alertes stock",
                    text: "Les produits en rupture ou presque épuisés, avec le nombre d’unités restantes — avant que le client ne le remarque.",
                  },
                ],
                note: {
                  title: "Des chiffres réservés à ceux qui doivent les voir",
                  text: "L’accueil est réservé au propriétaire et au gérant. Vous pouvez en plus masquer la marge et le chiffre d’affaires à certains rôles (voir « Confidentialité financière »).",
                },
              },
            ],
          },
        ],
      },
      {
        title: "Vendre",
        modules: [
          {
            number: "03",
            title: "Vendre : la caisse",
            summary: "Une caisse rapide qui calcule, encaisse et met le stock à jour",
            intro: "Touchez les produits, choisissez le moyen de paiement, encaissez. BoutikFlow s’occupe du reste.",
            groups: sides(
              [
                "Les totaux se font à la calculatrice : une erreur de frappe, et c’est la boutique qui paie.",
                "Le stock n’est pas mis à jour au moment de la vente : on promet des articles qu’on n’a plus.",
                "Les paiements Orange Money se mélangent aux espèces ; le soir, la caisse ne tombe pas juste.",
                "Quand un client paie seulement une partie, le reste est noté… quelque part.",
                "L’argent sorti de la caisse pour payer un livreur disparaît des comptes.",
              ],
              [
                "Grille de produits avec photo, prix et quantité disponible ; recherche par nom ou SKU.",
                "Panier avec quantités, remise et client (de votre fichier, ou « client de passage »).",
                "Paiement en espèces, Orange Money ou carte.",
                "Trois modes : Total, Partiel (le reste devient automatiquement une dette) ou Différé.",
                "Stock déduit instantanément, sans jamais vendre plus que le disponible — même si deux vendeurs encaissent en même temps.",
                "Sortie de caisse enregistrée dans les finances, avec catégorie, montant et motif.",
              ],
            ),
            shots: [
              shot(
                "03-vendre.webp",
                1600,
                1235,
                "Écran Vendre de BoutikFlow : la grille des produits avec photo, prix et stock disponible, le panier et le total à droite.",
                "Vendre. Les produits avec leur stock disponible à gauche ; le panier, le client et le total à droite.",
              ),
            ],
            parts: [
              {
                title: "Paiement partiel, crédit et sorties de caisse",
                shots: [
                  shot(
                    "03-panier-partiel.webp",
                    960,
                    2140,
                    "Panier de BoutikFlow en mode Partiel : une cliente sélectionnée, 150 000 GNF payés par Orange Money et 83 000 GNF restant dus.",
                    "Panier. Cliente sélectionnée, mode Partiel : 150 000 GNF payés par Orange Money, 83 000 GNF de reste dû.",
                  ),
                  shot(
                    "03-sortie-de-caisse.webp",
                    1080,
                    1000,
                    "Fenêtre Sortie de caisse : catégorie, montant de 50 000 GNF et motif obligatoire.",
                    "Sortie de caisse. Catégorie, montant et motif obligatoire : chaque franc qui sort est justifié et apparaît dans les finances.",
                  ),
                ],
                points: [
                  {
                    tag: "Total",
                    title: "Le client paie tout",
                    text: "La vente est réglée immédiatement, dans le moyen de paiement choisi.",
                  },
                  {
                    tag: "Partiel",
                    title: "Il paie une partie",
                    text: "Vous saisissez le montant payé ; le reste devient une dette à son nom, sans aucune ressaisie.",
                  },
                  {
                    tag: "Différé",
                    title: "Il paiera plus tard",
                    text: "Le client emporte la marchandise : toute la vente passe en dette, suivie jusqu’au dernier versement.",
                  },
                ],
                note: {
                  title: "Un exemple suivi de bout en bout",
                  text: "Aïcha Touré achète pour 233 000 GNF et paie 150 000 GNF par Orange Money. BoutikFlow crée automatiquement une dette de 83 000 GNF à son nom, visible dans « Dettes » et sur sa fiche client. Son premier versement apparaît dans « Dettes clients ».",
                },
              },
            ],
          },
          {
            number: "04",
            title: "Reçus de vente",
            summary: "Un reçu professionnel pour chaque vente",
            intro: "Ticket ou A4, avec votre logo : le client repart avec une preuve claire, et vous aussi.",
            groups: sides(
              [
                "Pas de reçu, ou un reçu écrit à la main que personne ne peut relire.",
                "En cas de litige, c’est la parole du client contre celle du vendeur.",
                "Pour une vente à crédit, rien n’indique ce qui a été payé et ce qui reste dû.",
              ],
              [
                "Reçu généré automatiquement après chaque vente : numéro unique, date, vendeur, client.",
                "Deux formats : ticket thermique 80 mm ou feuille A4.",
                "Logo et nom de votre boutique en en-tête.",
                "Détail des articles, sous-total, total et moyen de paiement.",
                "Vente à crédit : montant payé et reste dû, avec la mention « Vente à crédit – paiement partiel ».",
                "Réimpression à tout moment depuis l’historique des ventes.",
              ],
            ),
            notes: [
              {
                title: "Bon à savoir",
                text: "Le reçu s’imprime aussi quand internet est coupé : une vente faite hors connexion a son reçu immédiatement. Les versements sur une dette ont leur propre reçu (voir « Dettes clients »).",
              },
            ],
            shots: [
              shot(
                "04-recu-de-vente.webp",
                1000,
                1302,
                "Reçu de vente BoutikFlow au format ticket 80 mm : les articles, le total, le montant payé et le reste dû d’une vente à crédit.",
                "Reçu de vente au format ticket 80 mm : la vente à crédit d’Aïcha Touré, avec le reste dû mis en évidence.",
              ),
            ],
          },
        ],
      },
      {
        title: "Catalogue et stock",
        modules: [
          {
            number: "05",
            title: "Produits et stock",
            summary: "Un inventaire juste, en temps réel",
            intro: "Chaque vente, chaque entrée et chaque retour met le stock à jour. Vous savez toujours ce que vous avez — et ce que ça vaut.",
            groups: sides(
              [
                "L’inventaire se fait à la main, quand on y pense, et il est faux dès le lendemain.",
                "On ignore la valeur de la marchandise en boutique et la marge sur chaque article.",
                "Les prix changent selon le vendeur ou la mémoire du jour.",
                "On rachète ce qui dort en réserve et on oublie ce qui part le plus vite.",
              ],
              [
                "Fiche produit complète : photo, prix de vente, prix d’achat, marge, stock et catégorie.",
                "Indicateurs en direct : valeur du stock, unités en stock, alertes (ruptures et stocks faibles).",
                "Recherche par nom, SKU ou code-barres ; filtres par catégorie et niveau de stock.",
                "Scanner par caméra : la caméra du téléphone ou de l’ordinateur lit le code-barres.",
                "Produit par produit : en vente ou non, visible ou non sur votre vitrine.",
                "Export du catalogue en un clic (fichier CSV, ouvrable dans Excel).",
              ],
            ),
            shots: [
              shot(
                "05-catalogue.webp",
                1600,
                1126,
                "Catalogue produits de BoutikFlow : valeur du stock, nombre de produits, unités, alertes, filtres par catégorie et liste des produits.",
                "Catalogue produits. Valeur du stock, alertes, filtres par catégorie et actions rapides : étiquette, détails, modification.",
              ),
            ],
            parts: [
              {
                title: "Ajouter un produit, ou trente d’un coup",
                shots: [
                  shot(
                    "05-nouveau-produit.webp",
                    1000,
                    1717,
                    "Fenêtre Nouveau produit : photo, SKU, code-barres, prix de vente et d’achat, catégorie et visibilité sur la vitrine.",
                    "Nouveau produit. Photo, SKU généré si vide, code-barres scannable, prix d’achat et marge estimée, visibilité vitrine.",
                  ),
                  shot(
                    "05-creer-en-groupe.webp",
                    1600,
                    1126,
                    "Fenêtre Créer des produits en groupe : plusieurs lignes avec le nom, le prix, le stock et la catégorie.",
                    "Créer en groupe. Plusieurs produits sur une seule page : le nom et le prix suffisent, le reste est facultatif.",
                  ),
                  shot(
                    "05-fiche-produit.webp",
                    1000,
                    1717,
                    "Fiche d’un produit dans BoutikFlow : photo, SKU, prix de vente, prix d’achat, marge, stock et catégorie.",
                    "Fiche produit. Prix de vente, prix d’achat, marge, stock, catégorie et visibilité vitrine.",
                  ),
                ],
                points: [
                  {
                    title: "Marge visible tout de suite",
                    text: "Saisissez le prix d’achat : BoutikFlow calcule la marge de chaque article (masquable pour certains rôles).",
                  },
                  {
                    title: "SKU et code-barres",
                    text: "Un SKU est généré automatiquement ; le code-barres du fabricant se scanne avec la caméra.",
                  },
                  {
                    title: "Une photo, partout",
                    text: "La photo du produit apparaît dans la caisse, dans le catalogue et sur votre vitrine en ligne.",
                  },
                  {
                    title: "Un prix unique pour tous",
                    text: "Le prix est fixé dans la fiche : chaque vendeur encaisse le même montant, et toute remise apparaît sur le reçu.",
                  },
                  {
                    title: "Un stock fiable",
                    text: "Ventes, entrées de stock et retours mettent la quantité à jour : le stock affiché est celui de la réalité.",
                  },
                ],
              },
            ],
          },
          {
            number: "06",
            title: "Réception de stock et étiquettes",
            summary: "Réceptionner et étiqueter en quelques secondes",
            intro: "Les livraisons fournisseurs et l’étiquetage ne sont plus des corvées.",
            groups: sides(
              [
                "À chaque livraison, il faut recompter et corriger chaque ligne du cahier de stock.",
                "Les articles n’ont pas d’étiquette : on demande le prix au patron à chaque client.",
                "Sans code-barres, retrouver un produit prend du temps, surtout quand le catalogue grandit.",
              ],
              [
                "Entrée de stock groupée : la quantité reçue s’ajoute au stock existant, sans l’écraser.",
                "Un motif accompagne l’entrée (ex. « Livraison fournisseur »).",
                "Étiquettes avec nom, code-barres et prix, prêtes à imprimer.",
                "Formats thermique 50 × 30 mm ou planche A4 de 24 ou 40 étiquettes, en autant d’exemplaires que nécessaire.",
                "Étiquette téléchargeable en image (PNG).",
              ],
            ),
            shots: [
              shot(
                "06-entree-de-stock.webp",
                1000,
                1241,
                "Fenêtre Entrée de stock groupée : les produits avec la quantité reçue, et le motif de l’entrée.",
                "Entrée de stock groupée. Recherchez, indiquez les quantités reçues, validez : tout le stock est à jour.",
              ),
              shot(
                "06-etiquettes.webp",
                1000,
                1365,
                "Fenêtre d’impression des étiquettes SKU : format thermique ou planche A4, nombre d’exemplaires et aperçu de l’étiquette avec code-barres et prix.",
                "Étiquettes SKU. Ticket thermique ou planches A4, avec code-barres et prix.",
              ),
            ],
          },
          {
            number: "07",
            title: "Catégories",
            summary: "Des rayons bien rangés, pour vous et pour vos clients",
            intro: "Un catalogue organisé se gère mieux, se vend mieux et se consulte plus vite.",
            groups: sides(
              [
                "Les produits sont mélangés : on cherche, on perd du temps, le client attend.",
                "Impossible de savoir quel rayon pèse le plus dans le stock.",
                "Sur WhatsApp, le client reçoit des photos en vrac, sans classement.",
              ],
              [
                "Créez vos rayons (Alimentation, Beauté, Électronique…) et classez chaque produit.",
                "Pour chaque catégorie : nombre de produits, unités en stock et part du catalogue.",
                "Repérez les produits sans catégorie et votre plus grand rayon.",
                "Les catégories servent de filtres dans le catalogue, l’historique des ventes et sur la vitrine en ligne.",
              ],
            ),
            shots: [
              shot(
                "07-categories.webp",
                1600,
                1126,
                "Écran Catégories de produits : nombre de catégories, produits classés, plus grand rayon, et une carte par rayon.",
                "Catégories. 7 rayons, 50 produits classés, et pour chacun le nombre de produits et d’unités en stock.",
              ),
            ],
          },
        ],
      },
      {
        title: "Clients et ventes",
        modules: [
          {
            number: "08",
            title: "Clients",
            summary: "Connaître ses clients pour mieux les fidéliser",
            intro: "Vos clients sont votre premier capital. BoutikFlow retient qui ils sont, ce qu’ils achètent et ce qu’ils vous doivent.",
            groups: sides(
              [
                "Les numéros sont éparpillés entre le téléphone du patron et ceux des vendeurs.",
                "On ne sait pas qui sont les meilleurs clients, ni ceux qui ne reviennent plus.",
                "Pour relancer quelqu’un, il faut retrouver son numéro, puis ce qu’il a acheté et ce qu’il doit.",
              ],
              [
                "Fichier clients : nom, téléphone, e-mail, notes et date d’arrivée.",
                "Statuts Nouveau, Régulier, VIP, Inactif, filtrables en un clic.",
                "Pour chacun : total des achats, nombre d’achats et dernière activité.",
                "Bouton WhatsApp pour écrire au client directement.",
                "Sur la fiche : ses dettes, l’historique de ses règlements et l’encaissement d’un versement.",
              ],
            ),
            notes: [
              {
                title: "Un geste, un message",
                text: "Le bouton WhatsApp ouvre la conversation avec le client : annoncer un arrivage, remercier un fidèle ou rappeler gentiment un solde, sans chercher son numéro.",
              },
            ],
            shots: [
              shot(
                "08-clients.webp",
                1600,
                1126,
                "Écran Clients de BoutikFlow : le nombre de clients par statut et le fichier clients avec téléphone, statut, achats et dernière activité.",
                "Clients. Achats cumulés, nombre d’achats, statut et dernière activité de chaque client.",
              ),
              shot(
                "08-fiche-client.webp",
                1000,
                1717,
                "Fiche d’un client : coordonnées, statut VIP, dettes et règlements.",
                "Fiche client. Coordonnées, statut VIP et toutes ses dettes, réglées ou en attente.",
              ),
            ],
          },
          {
            number: "09",
            title: "Dettes clients",
            summary: "Le crédit client, enfin sous contrôle",
            intro: "Le crédit fait vivre beaucoup de boutiques… et en fragilise d’autres. BoutikFlow suit chaque franc prêté jusqu’au dernier versement.",
            groups: sides(
              [
                "Les dettes vivent dans un cahier ou dans la mémoire : on oublie, on se trompe, on se dispute.",
                "Le client affirme avoir déjà payé, et personne ne peut prouver le contraire.",
                "Impossible de savoir combien d’argent est dehors au total, ni qui relancer en premier.",
                "Les remboursements en plusieurs fois s’embrouillent au fil des semaines.",
              ],
              [
                "Chaque vente partielle ou différée crée automatiquement la dette, liée au client et à la vente.",
                "Suivi : reste à encaisser, déjà encaissé, dettes ouvertes, taux de recouvrement.",
                "Filtres par statut (en attente, partiel, soldée), vendeur et période ; recherche par client.",
                "Versements en plusieurs fois : espèces, Orange Money, MTN Money, Wave, carte ou virement.",
                "Progression « % réglé » et reste dû mis à jour à chaque versement.",
                "Reçu de versement et récapitulatif « Dette soldée » imprimables.",
              ],
            ),
            shots: [
              shot(
                "09-dettes.webp",
                1600,
                1126,
                "Écran Dettes clients : reste à encaisser, déjà encaissé, dettes ouvertes, taux de recouvrement, et la liste des créances avec leur progression.",
                "Dettes clients. Reste à encaisser, montant déjà recouvré, taux de recouvrement, et chaque créance avec sa progression.",
              ),
            ],
            parts: [
              {
                title: "Un versement, un reçu, une preuve",
                shots: [
                  shot(
                    "09-versement.webp",
                    1095,
                    1015,
                    "Fenêtre Enregistrer un règlement : le solde restant de 83 000 GNF, le montant du versement et le mode de paiement.",
                    "Encaisser un versement. Le solde restant est rappelé ; montant et mode de paiement au choix.",
                  ),
                  shot(
                    "09-confirmation.webp",
                    875,
                    800,
                    "Confirmation Versement enregistré : 50 000 GNF d’Aïcha Touré, 60 % réglé, reste 33 000 GNF.",
                    "Confirmation immédiate. 50 000 GNF reçus d’Aïcha Touré : 60 % réglé, reste 33 000 GNF.",
                  ),
                  shot(
                    "09-recu-de-versement.webp",
                    1000,
                    1347,
                    "Reçu de versement sur une dette : montant de la dette, déjà payé, ce versement et reste à payer.",
                    "Reçu de versement. Montant de la dette, déjà payé, ce versement et reste à payer, en ticket ou en A4.",
                  ),
                  shot(
                    "09-recapitulatif.webp",
                    1000,
                    1333,
                    "Récapitulatif d’une dette entièrement payée : le détail des versements et le tampon Dette soldée.",
                    "Récapitulatif. Quand tout est payé : le détail des versements et le tampon « Dette soldée ».",
                  ),
                ],
              },
            ],
          },
          {
            number: "10",
            title: "Historique des ventes et retours",
            summary: "Chaque vente retrouvée en quelques secondes",
            intro: "Qui a vendu quoi, à qui, quand et comment : l’historique complet, filtrable et exportable.",
            groups: sides(
              [
                "Retrouver une vente d’il y a trois semaines, c’est feuilleter des pages de cahier.",
                "Impossible de savoir quel vendeur a vendu quoi, ni avec quel moyen de paiement.",
                "Les retours se règlent « à l’arrangement », sans trace, et l’article ne revient pas en stock.",
              ],
              [
                "Historique complet : n° de reçu, client, vendeur, produits, date, paiement et montant.",
                "Périodes rapides : aujourd’hui, hier, cette semaine, ce mois, cette année ou dates précises.",
                "Filtres par client, produit, catégorie, vendeur, moyen de paiement et type de vente.",
                "Export CSV pour votre comptable ou vos propres tableaux.",
                "Détail de chaque vente et réimpression du reçu.",
                "Retour produit : articles, quantités et motif ; la marchandise revient en stock.",
              ],
            ),
            shots: [
              shot(
                "10-historique.webp",
                1600,
                1126,
                "Historique des ventes de BoutikFlow : filtres, export CSV et liste des ventes avec client, produits, date, paiement et montant.",
                "Historique des ventes. Toutes les ventes, filtrables et exportables, avec trois actions : détail, reçu, retour.",
              ),
            ],
            parts: [
              {
                title: "Détail d’une vente et retour produit",
                shots: [
                  shot(
                    "10-detail-vente.webp",
                    1000,
                    1457,
                    "Fenêtre Détails de la vente : articles, client, vendeur, moyen de paiement, total et date, avec le bouton du reçu.",
                    "Détail de la vente. Articles, client, vendeur, moyen de paiement, total et date ; réimpression du reçu en un clic.",
                  ),
                  shot(
                    "10-retour-produit.webp",
                    1000,
                    1311,
                    "Fenêtre Retour produit : les articles et les quantités à retourner, le motif obligatoire et la réintégration en stock.",
                    "Retour produit. Choix des articles et des quantités, motif obligatoire, réintégration en stock.",
                  ),
                ],
                points: [
                  {
                    title: "Une preuve pour chaque vente",
                    text: "Le numéro de reçu relie la vente, le client, le vendeur et le paiement.",
                  },
                  {
                    title: "Des retours encadrés",
                    text: "Retours ouverts au propriétaire, au gérant, aux caissiers et aux gestionnaires de stock ; l’annulation d’une vente reste réservée au propriétaire et au gérant.",
                  },
                  {
                    title: "Prêt pour le comptable",
                    text: "Un export CSV de la période voulue, ouvrable dans Excel ou Google Sheets.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Gestion",
        modules: [
          {
            number: "11",
            title: "Finances et trésorerie",
            summary: "Savoir enfin combien la boutique gagne vraiment",
            intro: "Recettes, dépenses, solde : tout l’argent qui entre et qui sort, au même endroit.",
            groups: sides(
              [
                "Loyer, salaires, factures et fournisseurs sont payés au fil de l’eau, sans être notés.",
                "La recette du jour est connue, pas le bénéfice réel une fois tout payé.",
                "L’argent de la boutique et l’argent personnel se mélangent.",
                "Impossible de présenter des chiffres fiables à un associé ou à une banque.",
              ],
              [
                "Revenus, dépenses, solde net et marge produits sur la période choisie.",
                "Flux de trésorerie : entrées, sorties et solde, jour après jour.",
                "Répartition des dépenses : fournisseurs, salaires, loyer et charges, factures…",
                "Ventes, versements de dettes et sorties de caisse enregistrés automatiquement.",
                "Ajout d’un mouvement en quelques secondes, avec recherche et filtres par type et catégorie.",
              ],
            ),
            shots: [
              shot(
                "11-finances.webp",
                1600,
                1126,
                "Écran Finance et trésorerie : revenus, dépenses, solde net, marge produits, flux de trésorerie et répartition des dépenses.",
                "Finances. Revenus, dépenses, solde net et marge ; flux de trésorerie et répartition des dépenses par catégorie.",
              ),
            ],
            parts: [
              {
                title: "Enregistrer une recette ou une dépense",
                shots: [
                  shot(
                    "11-mouvement.webp",
                    1095,
                    1200,
                    "Fenêtre Nouveau mouvement : argent reçu ou sorti, type, montant, paiement, référence et description.",
                    "Nouveau mouvement. Argent reçu ou sorti, type, montant, moyen de paiement, référence et description.",
                  ),
                ],
                points: [
                  {
                    title: "Entrées",
                    text: "Ventes (automatiques), versements de dettes (automatiques), autres revenus.",
                  },
                  {
                    title: "Sorties",
                    text: "Achat fournisseur, salaire / rémunération, loyer et charges, factures (eau, électricité, internet), remboursement, autre dépense.",
                  },
                  {
                    title: "Depuis la caisse",
                    text: "Le bouton « Sortie de caisse » de l’écran Vendre crée directement la dépense, sans quitter la vente.",
                  },
                ],
                note: {
                  title: "Pourquoi c’est important",
                  text: "Un chiffre d’affaires élevé ne veut pas dire une boutique rentable. En enregistrant aussi les dépenses, BoutikFlow affiche votre solde net réel : ce qui reste vraiment une fois le loyer, les salaires et les fournisseurs payés. Le module Finances est réservé au propriétaire et au gérant.",
                },
              },
            ],
          },
          {
            number: "12",
            title: "Équipe et rôles",
            summary: "Déléguer sans perdre le contrôle",
            intro: "Chaque employé a son propre accès, avec exactement les droits de son poste.",
            groups: sides(
              [
                "Tout le monde utilise le même accès : impossible de savoir qui a vendu, encaissé ou modifié un prix.",
                "Pour confier la caisse, il faut tout montrer, y compris les marges et la trésorerie.",
                "Quand un employé s’en va, il garde ses accès… ou il faut tout changer.",
                "Le patron ne peut jamais s’absenter l’esprit tranquille.",
              ],
              [
                "Un compte par membre : nom, e-\u2060mail, téléphone et mot de passe personnels.",
                "Six rôles prêts à l’emploi, du propriétaire à l’employé.",
                "Le menu s’adapte au rôle : chacun ne voit que ce qui le concerne.",
                "Activer ou suspendre un accès en un clic ; changer le mot de passe d’un membre.",
                "Chaque vente porte le nom du vendeur ; les droits sont vérifiés par le serveur, pas seulement à l’écran.",
              ],
            ),
            shots: [
              shot(
                "12-equipe.webp",
                1600,
                824,
                "Écran Gestion d’équipe : trois membres avec leur rôle, leurs coordonnées et leur interrupteur actif ou suspendu.",
                "Gestion d’équipe. Une caissière, un gestionnaire de stock et la propriétaire : chacun son rôle, son accès et son interrupteur actif / suspendu.",
              ),
            ],
            parts: [
              {
                title: "Chaque rôle voit ce qu’il doit voir",
                shots: [
                  shot(
                    "12-vue-caissier.webp",
                    1600,
                    1000,
                    "BoutikFlow vu par un caissier, en mode sombre : un menu réduit et l’écran Vendre.",
                    "Vue caissier. Le menu se limite à Vendre, Produits, Catégories, Clients, Dettes et Ventes : ni accueil, ni finances, ni équipe.",
                  ),
                  shot(
                    "12-inviter.webp",
                    1000,
                    1237,
                    "Fenêtre Inviter un membre : nom, e-mail, mot de passe, téléphone et rôle.",
                    "Inviter un membre. Nom, e-\u2060mail, mot de passe, téléphone et rôle.",
                  ),
                ],
                table: {
                  head: ["Rôle", "Ce qu’il peut faire"],
                  rows: [
                    [
                      "Propriétaire",
                      "Tout : ventes, stock, clients, dettes, finances, équipe et paramètres de la boutique.",
                    ],
                    [
                      "Gérant",
                      "Comme le propriétaire (accueil, finances, équipe), sauf modifier les paramètres de la boutique.",
                    ],
                    [
                      "Caissier",
                      "Vendre, encaisser les dettes, gérer les clients, enregistrer les retours ; consulter produits et ventes.",
                    ],
                    [
                      "Gestionnaire de stock",
                      "Produits, catégories, entrées de stock et retours ; consulter les ventes.",
                    ],
                    [
                      "Vendeur / gestionnaire de stock",
                      "Vendre et gérer le stock : les deux casquettes pour les petites équipes.",
                    ],
                    ["Employé", "Vendre, enregistrer des clients et encaisser les versements des dettes."],
                  ],
                },
              },
            ],
          },
          {
            number: "13",
            title: "Confidentialité financière",
            summary: "Vos marges restent votre secret",
            intro: "Vous choisissez, rôle par rôle, qui peut voir les chiffres sensibles de la boutique.",
            groups: sides(
              [
                "Un vendeur qui voit le prix d’achat connaît votre marge… et peut la révéler aux clients ou aux concurrents.",
                "Le chiffre d’affaires circule dans l’équipe et crée des tensions.",
                "Pour cacher ces chiffres, le patron finit par tout faire lui-même.",
              ],
              [
                "Cochez les rôles qui ne doivent pas voir la marge, le prix d’achat, le chiffre d’affaires et le module Finances.",
                "Le réglage s’applique à tous les membres du rôle.",
                "Masquage côté serveur : ces chiffres ne sont même pas envoyés à l’appareil de l’employé.",
                "Vos employés travaillent normalement : vendre, encaisser, gérer le stock.",
              ],
            ),
            keyTitle: "Ce que vous pouvez masquer",
            keyPoints: [
              { title: "Marge", text: "Le bénéfice par article et la marge globale." },
              { title: "Prix d’achat", text: "Ce que vous payez à vos fournisseurs." },
              { title: "Chiffre d’affaires", text: "Le total de vos ventes sur la période." },
              { title: "Finances", text: "Le module trésorerie en entier." },
            ],
            shots: [
              shot(
                "13-confidentialite.webp",
                1560,
                800,
                "Réglage Confidentialité financière : une case à cocher par rôle pour masquer les chiffres sensibles.",
                "Confidentialité financière, dans les paramètres. Une case par rôle : gérant, caissier, gestionnaire de stock, vendeur / gestionnaire de stock, employé.",
              ),
            ],
          },
          {
            number: "14",
            title: "Paramètres de la boutique",
            summary: "Une boutique à votre image",
            intro: "Nom, logo, couleur, contact : réglés une seule fois, repris partout.",
            groups: sides(
              [
                "Reçus anonymes, sans logo ni coordonnées : la boutique ne se distingue pas.",
                "Les clients ne savent pas quand vous êtes ouverts, si vous livrez, ni comment payer.",
                "Les mêmes informations se répètent à la main, message après message.",
              ],
              [
                "Identité : nom, logo, slogan, couleur d’accent et numéro WhatsApp.",
                "Le logo apparaît sur les reçus, dans le menu et sur la vitrine en ligne.",
                "Contenu de la vitrine : « À propos », horaires, livraison, paiements acceptés — un champ vide masque la section.",
                "Mon profil et mot de passe modifiables à tout moment.",
              ],
            ),
            shots: [
              shot(
                "14-identite.webp",
                1560,
                1430,
                "Paramètres, Identité de la boutique : nom, logo, slogan, couleur d’accent et numéro WhatsApp.",
                "Identité de la boutique. Nom, logo, slogan, couleur et numéro WhatsApp pour vos clients.",
              ),
              shot(
                "14-page-vitrine.webp",
                1000,
                1391,
                "Paramètres, Ma page vitrine : lien à partager, QR code, présentation, horaires, livraison et paiements acceptés.",
                "Ma page vitrine. Lien à partager, QR code à imprimer, horaires, livraison et paiements acceptés.",
              ),
            ],
          },
        ],
      },
      {
        title: "Vitrine, mobilité et sécurité",
        modules: [
          {
            number: "15",
            title: "Vitrine en ligne et QR code",
            summary: "Votre boutique ouverte 24 h/24, sur le téléphone de vos clients",
            intro: "Une page publique avec tous vos produits, sans créer de site internet ni rien installer.",
            groups: sides(
              [
                "Les photos des produits partent une par une sur WhatsApp, à chaque client.",
                "Les prix et la disponibilité changent, mais les vieilles photos continuent de circuler.",
                "Un site internet coûte cher et demande un développeur.",
                "Le client qui hésite le soir ne peut rien consulter : la vente est perdue.",
              ],
              [
                "Une page publique créée automatiquement : logo, slogan, badge « Boutique vérifiée ».",
                "Vos produits avec photo, prix et catégorie, à jour avec votre catalogue ; recherche et filtres.",
                "« Commander sur WhatsApp » : la commande arrive directement sur votre numéro.",
                "Partage d’un produit ou de la boutique : WhatsApp, Facebook ou lien.",
                "Horaires, livraison, paiements acceptés et QR code à imprimer.",
              ],
            ),
            shots: [
              shot(
                "15-vitrine.webp",
                1600,
                1000,
                "Vitrine publique d’une boutique BoutikFlow : l’en-tête avec le logo, le slogan, les horaires, la livraison et les moyens de paiement.",
                "Vitrine publique. L’en-tête de la boutique : logo, slogan, commandes servies, horaires, livraison et moyens de paiement.",
              ),
            ],
            parts: [
              {
                title: "Vos produits, prêts à être commandés",
                shots: [
                  shot(
                    "15-catalogue-en-ligne.webp",
                    1600,
                    1118,
                    "Catalogue de la vitrine en ligne : recherche, catégories et produits avec photo et prix.",
                    "Catalogue en ligne. Recherche, catégories et prix ; un clic ouvre la fiche du produit.",
                  ),
                  shot(
                    "15-fiche-produit.webp",
                    1600,
                    1000,
                    "Fiche d’un produit sur la vitrine en ligne : grande photo, prix, disponibilité, bouton Commander sur WhatsApp et partage.",
                    "Fiche produit. Grande photo, prix, disponibilité, commande WhatsApp et partage (WhatsApp, Facebook, lien).",
                  ),
                  shot(
                    "15-qr-code.webp",
                    855,
                    1355,
                    "Le QR code de la vitrine, prêt à imprimer.",
                    "QR code. À imprimer et afficher : un scan ouvre votre vitrine.",
                  ),
                ],
              },
            ],
          },
          {
            number: "16",
            title: "Mode hors connexion",
            summary: "Internet coupé ? Vous continuez à vendre",
            intro: "Les coupures de réseau ne bloquent plus la caisse : les ventes sont gardées sur l’appareil, puis envoyées dès le retour de la connexion.",
            groups: sides(
              [
                "Quand le réseau tombe, les applications en ligne se bloquent et la file d’attente s’allonge.",
                "On repasse au cahier « pour l’instant »… et ces ventes ne sont jamais ressaisies.",
                "Le stock et la caisse ne correspondent plus à la réalité.",
              ],
              [
                "La caisse fonctionne sans internet : les ventes sont enregistrées sur l’appareil.",
                "Une barre indique l’état : « Hors ligne — 1 en attente de synchronisation ».",
                "Le reçu s’imprime immédiatement, même hors connexion.",
                "Au retour du réseau, tout part automatiquement vers le serveur : « Synchronisé ».",
                "Journal de synchronisation : les 500 dernières opérations hors ligne et leur confirmation.",
              ],
            ),
            shots: [
              shot(
                "16-journal.webp",
                1200,
                610,
                "Journal de synchronisation : deux ventes faites hors connexion, confirmées par le serveur.",
                "Journal de synchronisation. Chaque vente faite hors ligne, confirmée par le serveur.",
              ),
            ],
            parts: [
              {
                title: "Une vente sans connexion, en trois temps",
                shots: [
                  shot(
                    "16-hors-ligne.webp",
                    640,
                    820,
                    "BoutikFlow sur téléphone, hors ligne : une vente en attente de synchronisation.",
                    "1. Hors ligne. La vente est enregistrée sur le téléphone, en attente d’envoi.",
                    { bare: true },
                  ),
                  shot(
                    "16-en-attente.webp",
                    640,
                    820,
                    "BoutikFlow sur téléphone : le nombre de ventes en attente et la dernière synchronisation.",
                    "2. En attente. Nombre de ventes à envoyer et dernière synchronisation.",
                    { bare: true },
                  ),
                  shot(
                    "16-synchronise.webp",
                    640,
                    820,
                    "BoutikFlow sur téléphone, réseau revenu : synchronisé, aucune vente en attente.",
                    "3. Réseau revenu. Tout est envoyé : « Synchronisé », 0 en attente.",
                    { bare: true },
                  ),
                ],
                note: {
                  title: "Vérifié pour le guide des fonctionnalités",
                  text: "Deux ventes ont été passées sans connexion, reçu compris, puis synchronisées automatiquement au retour du réseau : stock, historique et finances étaient à jour.",
                },
              },
            ],
          },
          {
            number: "17",
            title: "Sur téléphone et tablette",
            summary: "Toute la boutique dans votre poche",
            intro: "BoutikFlow s’adapte à l’écran : ordinateur à la caisse, téléphone dans la réserve ou en déplacement.",
            groups: sides(
              [
                "Le patron doit être en boutique pour savoir ce qui s’y passe.",
                "Un logiciel de caisse classique ne tourne que sur l’ordinateur où il est installé.",
                "Équiper chaque vendeur d’un ordinateur coûte cher.",
              ],
              [
                "Interface pensée pour le téléphone, avec une barre de navigation en bas de l’écran.",
                "Caisse mobile avec panier flottant : un simple téléphone suffit pour vendre.",
                "Chiffres, ventes et dettes suivis à distance, en temps réel.",
                "Installable sur l’écran d’accueil, comme une application.",
              ],
            ),
            steps: [
              {
                title: "Ouvrez BoutikFlow dans le navigateur",
                text: "Sur Android comme sur iPhone, connectez-vous à votre boutique depuis le navigateur du téléphone.",
              },
              {
                title: "Ajoutez-le à l’écran d’accueil",
                text: "Une icône BoutikFlow apparaît parmi vos applications : un appui, et la caisse s’ouvre.",
              },
            ],
            parts: [
              {
                title: "BoutikFlow sur téléphone",
                shots: [
                  shot(
                    "17-accueil.webp",
                    640,
                    1385,
                    "Accueil de BoutikFlow sur téléphone : chiffre d’affaires, bénéfice net et dépenses.",
                    "Accueil sur téléphone.",
                    { bare: true },
                  ),
                  shot(
                    "17-vendre.webp",
                    640,
                    1385,
                    "Écran Vendre de BoutikFlow sur téléphone, avec le panier flottant.",
                    "Vendre, panier flottant.",
                    { bare: true },
                  ),
                  shot(
                    "17-dettes.webp",
                    640,
                    1385,
                    "Dettes clients sur téléphone : reste à encaisser, taux de recouvrement et créances.",
                    "Dettes clients.",
                    { bare: true },
                  ),
                  shot(
                    "17-vitrine.webp",
                    640,
                    1385,
                    "La vitrine d’une boutique BoutikFlow, vue par un client sur son téléphone.",
                    "Vitrine, côté client.",
                    { bare: true },
                  ),
                ],
              },
            ],
          },
          {
            number: "18",
            title: "Confort et sécurité",
            summary: "Agréable à utiliser, sérieux sur la sécurité",
            intro: "Un outil que l’on ouvre toute la journée doit être confortable — et protéger ce qu’il contient.",
            groups: sides(
              [
                "Les chiffres de la boutique traînent dans des cahiers que tout le monde peut lire, ou perdre.",
                "Un outil dans une seule langue ne convient pas à toute l’équipe.",
                "Une panne de téléphone ou d’ordinateur, et des mois d’historique disparaissent.",
              ],
              [
                "Mode clair ou sombre, au choix de chacun.",
                "Français ou anglais, en un clic.",
                "Sons et vibrations de confirmation à l’encaissement, réglables.",
              ],
            ),
            keyTitle: "Des protections sérieuses",
            keyPoints: [
              { title: "Boutiques isolées", text: "Chaque boutique a ses propres données : aucune autre ne peut y accéder." },
              {
                title: "Droits vérifiés par le serveur",
                text: "Un employé ne peut pas dépasser son rôle, même en contournant l’écran.",
              },
              { title: "Un accès par personne", text: "Mots de passe personnels, accès suspendus ou modifiés en un clic." },
              {
                title: "Stock protégé",
                text: "Deux ventes simultanées du dernier article : une seule passe, le stock ne devient jamais faux.",
              },
              {
                title: "Données sur serveur",
                text: "Téléphone perdu ou ordinateur en panne : ventes, stock et clients sont intacts.",
              },
              {
                title: "Chiffres confidentiels",
                text: "Marge, prix d’achat et chiffre d’affaires masqués aux rôles de votre choix.",
              },
            ],
            shots: [
              shot(
                "18-mode-sombre.webp",
                1600,
                1000,
                "Tableau de bord de BoutikFlow en mode sombre.",
                "Mode sombre. Le même tableau de bord, plus reposant pour les yeux en fin de journée.",
              ),
            ],
          },
        ],
      },
    ],
    note: "Les captures montrent une boutique de démonstration et des clients fictifs.",
  },

  cta: {
    // Texte écrit pour le site le 22 décembre 2026 : À VALIDER par TrillionX.
    title: ["Demandez votre", "démonstration."],
    text: "TrillionX vous présente BoutikFlow sur ordinateur ou sur téléphone : la caisse, le stock et les ventes de votre boutique.",
  },

  brochure: { href: "/fiches/boutikflow-guide-des-fonctionnalites.pdf", size: "7,3 Mo" },
};
