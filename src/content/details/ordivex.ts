import type { DetailShot, ProjectDetails } from "./types";

/**
 * OrdiveX en détail. Tout le texte vient de la brochure « OrdiveX, présentation des fonctionnalités »
 * (édition décembre 2026), fournie par TrillionX le 19 décembre 2026 ; seules les tournures propres
 * au papier (« dans cette brochure ») sont adaptées au site. Les captures sont celles de la brochure :
 * les noms des employés et des patients y sont déjà floutés.
 */

const dir = "/realisations/ordivex";

function shot(
  file: string,
  width: number,
  height: number,
  alt: string,
  extra: Pick<DetailShot, "caption" | "bare" | "compact"> = {},
): DetailShot {
  return { src: `${dir}/${file}`, width, height, alt, ...extra };
}

export const ordivex: ProjectDetails = {
  overview: {
    title: "OrdiveX en bref",
    text: "OrdiveX est le logiciel de gestion de pharmacie conçu en Guinée par TrillionX. Il réunit dans une seule solution la vente au comptoir, l’encaissement, les stocks, les commandes, la traçabilité, la comptabilité, le personnel et l’analyse de l’activité.",
    pillars: [
      {
        title: "Ventes",
        text: "Point de vente rapide, encaissement en espèces, Orange Money ou MTN Mobile Money, reçus, devis et ventes à crédit.",
      },
      {
        title: "Stocks",
        text: "Suivi des quantités et des lots, inventaires, alertes de péremption et suggestions de réapprovisionnement.",
      },
      {
        title: "Pilotage",
        text: "Tableau de bord, statistiques, contrôle de gestion, comptabilité et rapports imprimables.",
      },
    ],
    facts: [
      "19 modules dans un seul logiciel",
      "Ordinateur, tablette et téléphone",
      "Fonctionne sans connexion",
      "Accès protégé par code PIN",
    ],
  },

  comparison: {
    title: "Pourquoi passer à OrdiveX",
    lead: "OrdiveX remplace les cahiers et les calculs à la main par un suivi automatique, consultable à tout moment.",
    before: "Avec les cahiers",
    after: "Avec OrdiveX",
    rows: [
      {
        before: "Erreurs de calcul au moment d’encaisser",
        after: "Total, remise et monnaie à rendre calculés automatiquement",
      },
      {
        before: "Cahier perdu, mouillé, brûlé ou pages déchirées",
        after: "Données enregistrées dans le logiciel et synchronisées",
      },
      {
        before: "Longues recherches pour retrouver une vente ou une ordonnance",
        after: "Recherche immédiate par patient, médecin, produit ou numéro",
      },
      { before: "Ruptures de stock découvertes trop tard", after: "Alertes de stock bas et suggestions de commande" },
      { before: "Produits périmés oubliés en rayon", after: "Alertes de péremption et suivi de chaque lot" },
      {
        before: "Écarts de caisse difficiles à expliquer",
        after: "Caisse détaillée par mode de paiement et clôture chaque jour",
      },
      {
        before: "Des heures perdues à compter et à recopier",
        after: "Inventaires, rapports et statistiques calculés par le logiciel",
      },
    ],
  },

  flow: {
    title: "Le circuit du médicament",
    lead: "Chaque vente met à jour le stock et prépare la commande suivante : du bon de commande jusqu’à la caisse, tout est relié dans OrdiveX.",
    core: "Le stock se met à jour à chaque étape",
    steps: [
      { title: "Bon de commande", text: "PDF envoyé au fournisseur" },
      { title: "Réception", text: "Facture et lots enregistrés" },
      { title: "Stock en réserve", text: "Par lot et date d’expiration", via: "transfert" },
      { title: "Rayon", text: "Stock vendable" },
      {
        title: "Vente au comptoir",
        text: "Le stock baisse aussitôt",
        branch: { via: "encaissement", title: "Caisse et compta", text: "Recette par mode de paiement" },
      },
      { title: "Alertes", text: "Rupture et péremption", via: "bouton Commander" },
    ],
    caption: "La vente fait baisser le stock du rayon. Les alertes et les suggestions transforment ce besoin en bon de commande, puis la réception remplit à nouveau la réserve.",
    strengths: {
      title: "Pensé pour les pharmacies guinéennes",
      items: [
        { title: "Orange Money et MTN MoMo", text: "Intégrés au point de vente." },
        { title: "Conçu pour la conformité DNPM", text: "Licence sur les reçus, archivage 10 ans." },
        { title: "Pensé pour les coupures", text: "Le logiciel continue sans Internet." },
      ],
    },
  },

  modules: {
    title: "Les 19 modules d’OrdiveX",
    lead: "L’équipe dispose d’informations claires pour organiser le travail, suivre les performances et mieux contrôler les opérations.",
    families: [
      {
        title: "Ventes et encaissement",
        modules: [
          {
            number: "02",
            title: "Point de vente et gestion des ventes",
            summary: "Vendre vite, encaisser par tous les moyens, imprimer le reçu",
            intro: "Le point de vente sert un client en quelques secondes, du choix des produits jusqu’au reçu.",
            groups: [
              {
                title: "Choisir les produits",
                items: [
                  "Fiches produits avec le nom, le prix à la boîte, la quantité disponible au rayon et la marge.",
                  "Un clic sur la fiche ajoute une unité au panier ; les boutons « + » et « − » ajustent la quantité.",
                  "Recherche par nom et filtres par catégorie, par exemple antalgiques ou anti-inflammatoires.",
                  "Tri par ordre alphabétique, prix croissant ou décroissant, stock faible ou stock élevé.",
                  "Recherche d’un produit à partir d’une photo d’ordonnance.",
                  "Mention OTC (sans ordonnance) ou Rx (sur ordonnance) sur chaque produit.",
                ],
              },
              {
                title: "Encaisser",
                items: [
                  "Détail du panier : sous-total, remise et total à payer.",
                  "Six modes de règlement : espèces, Orange Money, MTN MoMo, paiement mixte, assurance et crédit.",
                  "Boutons de montant rapide (montant exact, 50 000, 100 000, 200 000 et 500 000 GNF) et calcul automatique de la monnaie à rendre.",
                  "Validation du paiement et reçu de vente imprimé aussitôt, avec le nom, l’adresse, le téléphone et la licence DNPM de la pharmacie.",
                ],
              },
              {
                title: "Servir plusieurs clients",
                items: [
                  "Plusieurs paniers ouverts en même temps, un par client.",
                  "Passage d’un panier à l’autre et reprise d’une vente précédente pour la finaliser.",
                  "Mise en attente d’une vente, puis reprise plus tard.",
                ],
              },
              {
                title: "Fonctions complémentaires",
                items: [
                  "Ticket de devis quand un client veut seulement connaître le prix d’un ou plusieurs produits.",
                  "Vente à crédit rattachée au dossier du patient ou du client, qui affiche son crédit autorisé et ses dettes en cours.",
                ],
              },
            ],
            shots: [
              shot(
                "02-point-de-vente.webp",
                1600,
                675,
                "Écran Point de vente d’OrdiveX : fiches produits avec le prix à la boîte, le stock au rayon et la mention OTC, panier avec sous-total, remise et total à payer, six modes de règlement et boutons de montant rapide.",
              ),
            ],
          },
          {
            number: "03",
            title: "Caisse journalière et clôture",
            summary: "Contrôler les recettes par mode de paiement et clôturer la journée",
            intro: "La caisse journalière indique exactement ce que la pharmacie doit avoir en tiroir, sur ses comptes mobiles et en banque.",
            groups: [
              {
                items: [
                  "Solde total théorique et recette totale de la journée, tous canaux confondus.",
                  "Transactions du jour : heure, numéro de vente, articles, remise, montant net et mode de paiement, avec export CSV.",
                  "Caisse espèces (tiroir) : ventes directes, dettes encaissées, entrées et sorties manuelles, retours remboursés, puis total attendu en tiroir.",
                  "Paiements numériques : ventes et dettes réglées par Orange Money et par MTN MoMo.",
                  "Banque : ventes et dettes réglées par virement.",
                  "Créances du jour : ventes à crédit, couvertures d’assurance en attente et dettes restantes.",
                  "Entrées et sorties manuelles de caisse, hors ventes.",
                  "Statistiques de clôture : ventes par heure, répartition des paiements et historique des clôtures.",
                  "Clôture de la journée pour arrêter les comptes et récapituler les opérations.",
                ],
              },
            ],
            shots: [
              shot(
                "03-caisse-journaliere.webp",
                1600,
                989,
                "Écran Caisse journalière d’OrdiveX : solde total théorique et recette totale de la journée, montants par mode de paiement, et transactions du jour avec l’heure, le numéro de vente, le montant net et le mode de paiement.",
              ),
            ],
          },
          {
            number: "08",
            title: "Ordonnances, patients et assurances",
            summary: "Archiver les ordonnances, suivre les patients et le tiers payant",
            intro: "OrdiveX archive les ordonnances, tient le dossier de chaque patient et suit le tiers payant des assurances.",
            groups: [
              {
                title: "Ordonnances",
                items: [
                  "Enregistrement de chaque ordonnance : patient, médecin, médicaments, renouvelable ou non, statut.",
                  "Indicateurs : total, en attente, dispensées et ordonnances du jour.",
                  "Recherche par patient, médecin ou médicament, et filtre par dates.",
                  "Archivage numérique avec conservation sur 10 ans, et export.",
                ],
              },
              {
                title: "Dossiers patients",
                items: [
                  "Fiche patient : date de naissance, allergies, adresse et ordonnances.",
                  "Historique : total dépensé, nombre de visites, panier moyen et dernière visite.",
                  "Onglets achats, dettes en cours et ordonnances, avec le crédit autorisé du patient.",
                  "Rattachement à une assurance et suivi des ventes à crédit.",
                  "Données de santé protégées, réservées au personnel habilité ; import et export CSV.",
                ],
              },
              {
                title: "Assurances et tiers payant",
                items: [
                  "Fiche de chaque organisme : code, contact référent, téléphone, e-mail et adresse.",
                  "Taux de couverture, mode de règlement (par exemple échelonné) et conditions de prise en charge.",
                  "Suivi par organisme : total facturé, total encaissé et solde restant.",
                  "Vue globale : tiers payant facturé, règlements reçus et encours restant à recouvrer.",
                ],
              },
            ],
            keyPoints: [
              { title: "10 ans", text: "Les ordonnances sont archivées numériquement et conservées 10 ans." },
              { title: "Allergies", text: "Elles sont notées dans le dossier de chaque patient." },
              { title: "Tiers payant", text: "Facturé, encaissé et restant à recouvrer, pour chaque assurance." },
            ],
            shots: [
              shot(
                "08-ordonnances.webp",
                1600,
                675,
                "Écran Gestion des ordonnances d’OrdiveX : archivage numérique conservé 10 ans, compteurs total, en attente, dispensées et du jour, recherche par patient, médecin ou médicament, et liste des ordonnances avec leur statut.",
              ),
            ],
          },
        ],
      },
      {
        title: "Stocks et approvisionnement",
        modules: [
          {
            number: "04",
            title: "Catalogue des produits",
            summary: "Créer et gérer les fiches produits, les prix et les marges",
            intro: "Le catalogue centralise toutes les fiches produits et affiche la valeur du stock de la pharmacie.",
            groups: [
              {
                items: [
                  "Indicateurs : nombre de produits référencés, valeur du stock à l’achat et à la vente, profit potentiel et produits en rupture.",
                  "Création d’un produit : nom commercial, marque ou laboratoire, forme galénique, dosage, catégorie, statut OTC ou Rx, prix d’achat, prix de vente et seuil minimum de stock.",
                  "Saisie de plusieurs produits à la fois sous forme de grille.",
                  "Liste filtrable par catégorie, forme, statut et type (Rx ou OTC), triée de A à Z.",
                  "Pour chaque produit : code, nom, marque, forme, catégorie, statut, prix de vente, prix d’achat, marge, prochain lot et date d’expiration.",
                  "Fiche détaillée de chaque produit, modification et suppression.",
                  "Import de données, export de la liste en PDF ou en CSV.",
                ],
              },
            ],
            keyPoints: [
              { title: "OTC ou Rx", text: "Chaque produit indique s’il se vend avec ou sans ordonnance." },
              { title: "Seuil minimum", text: "Le seuil de chaque produit sert aux alertes de stock bas." },
              { title: "PDF et CSV", text: "La liste des produits s’exporte, et les données s’importent." },
            ],
            shots: [
              shot(
                "04-catalogue.webp",
                1600,
                989,
                "Écran Catalogue produits d’OrdiveX : valeur du stock à l’achat et à la vente, profit potentiel, produits en rupture, filtres, et liste des produits avec la marque, la forme, la catégorie, le statut et le prix de vente.",
              ),
            ],
          },
          {
            number: "05",
            title: "Gestion des stocks",
            summary: "Suivre les quantités en réserve et en rayon, lot par lot",
            intro: "La gestion des stocks suit chaque produit en temps réel, par emplacement et par lot.",
            groups: [
              {
                items: [
                  "Indicateurs : produits référencés, produits en stock, stocks bas, ruptures et produits qui expirent dans moins de 90 jours.",
                  "Détection des incohérences de stock sur le mois.",
                  "Pour chaque produit : stock, seuil minimum, lots actifs, prochaine date d’expiration et prix de vente.",
                  "Filtres par état, emplacement, catégorie et forme.",
                  "Entrée de stock manuelle, ajout de stock depuis une fiche produit, import d’un fichier CSV et export PDF.",
                  "Transfert vers le rayon, produit par produit ou en une seule fois, pour mettre à jour le stock disponible à la vente.",
                  "Historique des mouvements de chaque produit et détail de ses lots.",
                ],
              },
            ],
            keyPoints: [
              {
                title: "Réserve et rayon",
                text: "Le stock vendable passe au rayon produit par produit ou en une seule fois.",
              },
              { title: "90 jours", text: "Les produits qui expirent dans moins de 90 jours sont signalés." },
              { title: "Suivi par lot", text: "Lots actifs et prochaine date d’expiration pour chaque produit." },
            ],
            shots: [
              shot(
                "05-stocks.webp",
                1600,
                974,
                "Écran Gestion des stocks d’OrdiveX : produits référencés, en stock, stocks bas, ruptures et expirations proches, boutons d’entrée de stock et de transfert vers le rayon, et liste des produits avec le stock, le seuil minimum, les lots actifs et la prochaine expiration.",
              ),
            ],
          },
          {
            number: "06",
            title: "Inventaire physique",
            summary: "Compter le stock réel et voir les écarts aussitôt",
            intro: "L’inventaire physique compare le stock compté sur place avec le stock enregistré, et calcule les écarts en temps réel.",
            groups: [
              {
                items: [
                  "Lancement d’un inventaire complet de la pharmacie.",
                  "Inventaire partiel : par forme pharmaceutique, par catégorie, par fournisseur ou par famille thérapeutique.",
                  "Sélection manuelle des produits à compter.",
                  "Saisie rapide des quantités constatées, avec recherche par nom ou par code.",
                  "Rapports d’inventaire consultables et imprimables.",
                ],
              },
            ],
          },
          {
            number: "07",
            title: "Réapprovisionnement et commandes",
            summary: "Savoir quoi commander, en quelle quantité et avec quelle urgence",
            intro: "OrdiveX calcule quoi commander à partir de la consommation des 30 derniers jours, pour éviter les ruptures.",
            groups: [
              {
                items: [
                  "Pour chaque produit : stock actuel et seuil minimum, consommation par jour, jours de stock restants et quantité suggérée, modifiable.",
                  "Niveau d’urgence : urgent quand il reste moins de 7 jours de stock, prioritaire sous 14 jours, sinon normal.",
                  "Total à commander et sélection des produits par case à cocher.",
                  "Bouton Commander pour passer directement au bon de commande.",
                ],
              },
            ],
            shots: [
              shot(
                "07-reapprovisionnement.webp",
                1600,
                1000,
                "Écran Suggestions de réapprovisionnement d’OrdiveX : pour chaque produit, le stock actuel, la consommation par jour, les jours restants, la quantité suggérée, le niveau d’urgence et un bouton Commander.",
              ),
            ],
          },
          {
            number: "09",
            title: "Fournisseurs, bons de commande et factures",
            summary: "Passer les commandes et suivre les factures fournisseurs",
            intro: "OrdiveX gère les achats de bout en bout, du choix du fournisseur jusqu’au suivi de sa facture.",
            groups: [
              {
                title: "Fournisseurs",
                items: [
                  "Fiches fournisseurs, avec recherche par nom, agrément ou téléphone.",
                  "Pour chacun : nombre de commandes, total des achats, délai de paiement et score.",
                ],
              },
              {
                title: "Bons de commande",
                items: [
                  "Création d’une commande depuis un fournisseur ou depuis les suggestions : date, produits et quantités.",
                  "Bon de commande généré automatiquement en PDF, prêt à envoyer.",
                  "Suivi du statut (en attente, reçue, annulée) et de la date de livraison prévue.",
                  "Indicateurs : commandes en attente, commandes reçues et valeur en attente ; import et export CSV.",
                ],
              },
              {
                title: "Factures fournisseurs",
                items: [
                  "Enregistrement des factures, par saisie ou import CSV.",
                  "Statut de chaque facture (brouillon, validée, payée) et total validé, avec correction possible.",
                  "Filtres par statut et par fournisseur, export PDF et CSV.",
                ],
              },
            ],
            shots: [
              shot(
                "09-fournisseurs.webp",
                1600,
                1000,
                "Écran Achats et fournisseurs d’OrdiveX : fournisseurs actifs, commandes en cours et montant des achats, puis une fiche par fournisseur avec ses commandes, ses achats, son délai de paiement et un bouton Commander.",
              ),
            ],
          },
          {
            number: "10",
            title: "Traçabilité et pharmacovigilance",
            summary: "Tracer les lots, gérer les rappels, les stupéfiants et l’audit",
            intro: "Ce module suit chaque lot jusqu’au patient et réunit les outils de contrôle des produits sensibles.",
            groups: [
              {
                items: [
                  "Indicateurs : médicaments expirés, expirations sous 90 jours, pertes financières, rappels actifs, lots actifs et stupéfiants.",
                  "Suivi lot-à-patient : tracer un lot ou une facture.",
                  "Rappels de lot et déclarations à l’ANSS.",
                  "Liste détaillée des produits expirés et lancement d’une procédure de destruction, avec procès-verbal.",
                  "Registre des substances contrôlées (stupéfiants et précurseurs) : chaque entrée et chaque sortie y est tracée et datée.",
                  "Journal d’audit, rapports d’audit, suivi de la conformité et planification.",
                ],
              },
            ],
            keyPoints: [
              { title: "Lot-à-patient", text: "Chaque lot se trace jusqu’au patient, comme chaque facture." },
              { title: "Stupéfiants", text: "Registre des substances contrôlées, avec entrées et sorties datées." },
              {
                title: "Destruction",
                text: "Les produits expirés suivent une procédure de destruction avec procès-verbal.",
              },
            ],
            shots: [
              shot(
                "10-tracabilite.webp",
                1600,
                1000,
                "Écran Traçabilité et pharmacovigilance d’OrdiveX : médicaments expirés, pertes financières, rappels et lots actifs, boutons Rappel de lot et Déclaration ANSS, registre des substances contrôlées et journal des mouvements.",
              ),
            ],
          },
          {
            number: "17",
            title: "Alertes",
            summary: "Centraliser tout ce qui demande une action",
            intro: "Les alertes signalent tout ce qui demande une vérification ou une action, sans attendre l’inventaire.",
            groups: [
              {
                items: [
                  "Produits proches de la péremption et expirations critiques.",
                  "Stocks bas et ruptures, y compris les ruptures qui touchent de nombreux produits.",
                  "Compteur de notifications en haut de chaque écran et accès direct à chaque alerte.",
                  "Seuils réglables : stock minimum par produit et nombre de jours d’alerte avant expiration.",
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Pilotage et finances",
        modules: [
          {
            number: "01",
            title: "Tableau de bord",
            summary: "Ventes du jour, chiffre du mois et alertes en un coup d’œil",
            intro: "Le tableau de bord montre l’activité de la pharmacie d’un coup d’œil, dès l’ouverture du logiciel.",
            groups: [
              {
                items: [
                  "Ventes du jour et chiffre d’affaires du mois, avec la marge.",
                  "Nombre de produits actifs et d’alertes actives à traiter.",
                  "Courbe des ventes des 15 derniers jours.",
                  "Modes de paiement du mois en graphique en anneau, pour voir les moyens les plus utilisés.",
                  "Top des produits du mois, avec le montant vendu.",
                  "Alertes récentes : ruptures, stocks bas, expirations proches ou critiques.",
                  "Liste des stocks bas avec un accès direct pour agir, et un bouton Nouvelle vente.",
                ],
              },
            ],
            keyPoints: [
              { title: "15 jours de ventes", text: "La courbe montre l’évolution récente de l’activité." },
              {
                title: "Alertes dès l’ouverture",
                text: "Ruptures, stocks bas et expirations s’affichent sur le tableau de bord.",
              },
              { title: "Nouvelle vente", text: "Un bouton pour passer directement au point de vente." },
            ],
            shots: [
              shot(
                "01-tableau-de-bord.webp",
                1600,
                1000,
                "Écran Tableau de bord d’OrdiveX : ventes du jour, chiffre d’affaires du mois, produits actifs et alertes actives, courbe des ventes des 15 derniers jours, modes de paiement du mois en anneau, top des produits, alertes récentes et stocks bas.",
              ),
            ],
          },
          {
            number: "11",
            title: "Pilotage et contrôle de gestion",
            summary: "Analyser l’activité sur la période choisie",
            intro: "Le centre de décision donne une vue unifiée de l’activité, sur la période choisie.",
            groups: [
              {
                items: [
                  "Périodes : aujourd’hui, cette semaine, ce mois, le mois dernier ou dates personnalisées.",
                  "Chiffre d’affaires, bénéfice estimé et nombre d’articles vendus.",
                  "Valeur du stock à l’achat et à la vente, entrées et sorties de stock, retours de médicaments.",
                  "Ventilation des paiements et top 10 des produits vendus.",
                  "Ruptures, stocks bas et produits en stock non vendus sur la période.",
                  "Détail des ventes, aide à la commande et historique des stocks.",
                ],
              },
            ],
            keyPoints: [
              {
                title: "Période au choix",
                text: "Aujourd’hui, la semaine, le mois, le mois dernier ou des dates précises.",
              },
              { title: "Top 10", text: "Les dix produits les plus vendus sur la période choisie." },
              { title: "Stock dormant", text: "Les produits en stock qui ne se sont pas vendus sur la période." },
            ],
            shots: [
              shot(
                "11-pilotage.webp",
                1600,
                1000,
                "Écran Pilotage et contrôle de gestion d’OrdiveX : choix de la période, chiffre d’affaires, bénéfice estimé, articles vendus, valeur du stock, ventilation des paiements et top 10 des produits vendus.",
              ),
            ],
          },
          {
            number: "12",
            title: "Comptabilité et finances",
            summary: "Tenir le journal, les dépenses, les recettes et la balance",
            intro: "La comptabilité générale réunit le journal comptable, les dépenses, les recettes et les rapports financiers.",
            groups: [
              {
                items: [
                  "Journal comptable : date, catégorie, libellé, référence, débit, crédit et utilisateur ; les ventes y apparaissent avec leur référence.",
                  "Suivi des dépenses et des recettes, et balance.",
                  "Totaux sur la période choisie : recettes, dépenses, solde net et nombre d’écritures.",
                  "Rapports financiers et export PDF.",
                ],
              },
            ],
            shots: [
              shot(
                "12-comptabilite.webp",
                1600,
                1000,
                "Écran Comptabilité générale d’OrdiveX : onglets journal comptable, dépenses, recettes, balance et rapports, totaux de la période, et journal des écritures avec la date, la catégorie, le libellé, la référence, le débit et le crédit.",
              ),
            ],
          },
          {
            number: "13",
            title: "Historique des ventes, retours et mouvements",
            summary: "Retrouver chaque vente, gérer les retours et les entrées ou sorties de caisse",
            intro: "Chaque vente, chaque retour et chaque mouvement d’argent hors vente reste retrouvable et justifié.",
            groups: [
              {
                title: "Historique des ventes",
                items: [
                  "Toutes les transactions : numéro, date, heure, articles, remise, total, mode de paiement, statut et synchronisation.",
                  "Recherche par patient ou médicament, filtres par mode de paiement, statut et mois.",
                  "Indicateurs du mois : chiffre d’affaires net, marge brute et panier moyen.",
                  "Détail de chaque vente, rapports avancés, export PDF et CSV.",
                ],
              },
              {
                title: "Retours de médicaments",
                items: [
                  "Retour possible jusqu’à 72 heures après la vente.",
                  "Suivi des retours et des remboursements du mois.",
                ],
              },
              {
                title: "Mouvements manuels",
                items: [
                  "Registre des dépôts (entrées) et des dépenses (sorties) hors vente.",
                  "Pour chaque opération : date et heure, objet, montant, mode de règlement, utilisateur, pièce justificative et observations.",
                  "Totaux, solde net et export PDF ou CSV.",
                ],
              },
            ],
          },
          {
            number: "14",
            title: "Rapports, analytique et métriques business",
            summary: "Suivre le chiffre d’affaires, les marges et la santé financière",
            intro: "Les rapports transforment les ventes en indicateurs pour décider : chiffre d’affaires, marges, stock et recouvrement.",
            groups: [
              {
                title: "Rapports et analytique",
                items: [
                  "Chiffre d’affaires du mois en cours et évolution par rapport au mois précédent.",
                  "Évolution du chiffre d’affaires et de la marge sur 6 mois.",
                  "Chiffre d’affaires par catégorie et taux de marge brute.",
                  "Top des produits sur toute la période d’utilisation.",
                ],
              },
              {
                title: "Métriques business",
                items: [
                  "Bénéfice brut, coût des marchandises, chiffre d’affaires net cumulé, marge globale, moyenne journalière et nombre de transactions.",
                  "Recette du jour, panier moyen, créances en cours et taux de recouvrement.",
                  "Indicateurs de santé : marge brute, rotation du stock, santé du stock et recouvrement.",
                  "Tendance des ventes, répartition par mode de paiement et compte de résultat.",
                  "Suivi des risques, filtre par période et export CSV.",
                ],
              },
            ],
            shots: [
              shot(
                "14-metriques.webp",
                1600,
                1000,
                "Écran Métriques business d’OrdiveX : bénéfice brut total, chiffre d’affaires net cumulé, marge globale, moyenne journalière, recette du jour, panier moyen, créances, et indicateurs de santé : marge brute, rotation du stock, santé du stock et recouvrement.",
              ),
            ],
          },
        ],
      },
      {
        title: "Organisation et administration",
        modules: [
          {
            number: "15",
            title: "Ressources humaines",
            summary: "Gérer les employés, la paie, les avances, les congés et les présences",
            intro: "Le module RH gère le personnel de la pharmacie, de la fiche employé jusqu’à la paie.",
            groups: [
              {
                items: [
                  "Employés : fiche, rôle (pharmacien, caissier, administrateur…), statut et salaire mensuel ; recherche et export PDF.",
                  "Paie et avances sur salaire : motif, date d’accord, montant remboursé et reste à rembourser.",
                  "Congés et absences : calendrier du mois avec congé payé, maladie, maternité, absence injustifiée, retard et permission.",
                  "Présences : pointage des heures d’arrivée et de départ, heures travaillées et statut de chaque employé.",
                  "Tableau de bord RH et comptabilité liée au personnel.",
                ],
              },
            ],
            keyPoints: [
              { title: "Fiche employé", text: "Rôle, statut et salaire mensuel de chaque membre de l’équipe." },
              { title: "Avances sur salaire", text: "Montant remboursé et reste à rembourser, avance par avance." },
              { title: "Pointage", text: "Heures d’arrivée et de départ, et heures travaillées." },
            ],
            shots: [
              shot(
                "15-ressources-humaines.webp",
                1600,
                1000,
                "Écran Ressources humaines d’OrdiveX : onglets employés, paie, avances, congés et présences, et une fiche par employé avec son rôle et son statut, noms floutés.",
              ),
            ],
          },
          {
            number: "16",
            title: "Centre d’impression",
            summary: "Imprimer listes, rapports, factures, tickets et bons de commande",
            intro: "Le centre d’impression réunit en un seul endroit les documents à imprimer au quotidien.",
            groups: [
              {
                items: [
                  "Listes des produits en rupture et à stock bas.",
                  "Liste des produits proches de la date d’expiration.",
                  "Inventaire complet.",
                  "Rapport de caisse journalier.",
                  "Factures et tickets.",
                  "Procès-verbaux de destruction.",
                  "Bons de commande.",
                ],
              },
            ],
          },
          {
            number: "18",
            title: "Équipes et sessions de travail",
            summary: "Organiser le travail par équipe : matin, soir et nuit",
            intro: "OrdiveX organise le travail par équipe (matin, soir et nuit) et rattache chaque vente à l’équipe en service.",
            groups: [
              {
                items: [
                  "Ouverture d’une session propre à chaque équipe.",
                  "Planning du jour, tâches et affectation de chaque employé à une équipe.",
                  "Ventes enregistrées dans la session de l’équipe concernée, pour distinguer les opérations de chacune.",
                  "Suivi des absences, historique des ventes et rapport rapide par équipe.",
                ],
              },
            ],
            shots: [
              shot(
                "18-equipes.webp",
                1600,
                1000,
                "Écran Gestion des équipes d’OrdiveX : bouton d’ouverture de session, onglets planning, équipes, tâches, absences, historique des ventes et rapport rapide, et tableau des employés avec leur rôle et leur équipe, noms floutés.",
              ),
            ],
          },
          {
            number: "19",
            title: "Paramètres et administration",
            summary: "Configurer la pharmacie, les utilisateurs, la sécurité et les seuils",
            intro: "Les paramètres adaptent OrdiveX à chaque pharmacie et définissent qui peut faire quoi.",
            groups: [
              {
                items: [
                  "Identité de la pharmacie : nom, adresse, slogan, téléphone, e-mail, numéro de licence DNPM, pharmacien responsable et logo, repris sur les reçus.",
                  "Onglets de réglage : utilisateurs, permissions, tarification, sécurité, cloud et synchronisation, SMS.",
                  "Seuils d’alerte : stock minimum et nombre de jours d’alerte avant expiration.",
                  "Diagnostic du poste de travail.",
                ],
              },
            ],
            keyPoints: [
              {
                title: "Seuils réglables",
                text: "Stock minimum et jours d’alerte avant expiration, selon chaque pharmacie.",
              },
              {
                title: "Sécurité et permissions",
                text: "Des onglets dédiés aux utilisateurs, aux permissions et à la sécurité.",
              },
              { title: "Cloud et synchronisation", text: "Un onglet pour régler la synchronisation des données." },
            ],
            shots: [
              shot(
                "19-parametres.webp",
                1600,
                908,
                "Écran Paramètres et administration d’OrdiveX : onglets pharmacie, utilisateurs, tarification, sécurité, cloud et synchronisation, SMS et permissions, et formulaire d’identité de la pharmacie avec son logo.",
              ),
              shot(
                "recu-de-vente.webp",
                720,
                618,
                "Reçu de vente imprimé par OrdiveX : nom, adresse, téléphone et licence DNPM de la pharmacie, numéro du reçu, date, client et mode de paiement.",
                {
                  caption: "Sur chaque reçu : le nom, l’adresse, le téléphone et la licence DNPM de la pharmacie.",
                  bare: true,
                  compact: true,
                },
              ),
            ],
          },
        ],
      },
    ],
    note: "Les seuils d’alerte cités sur cette page, comme les 90 jours avant expiration, se règlent dans les paramètres selon les besoins de chaque pharmacie.",
  },

  access: {
    title: "Accès, sécurité et disponibilité",
    lead: "OrdiveX s’utilise partout dans la pharmacie, protège ses données et continue de fonctionner quand Internet coupe.",
    items: [
      {
        title: "Ordinateur, tablette et téléphone",
        text: "La version mobile permet aussi de vendre et d’afficher le reçu depuis un téléphone.",
      },
      {
        title: "Identifiant, mot de passe et code PIN",
        text: "Connexion par identifiant et mot de passe, puis code PIN de l’utilisateur.",
      },
      {
        title: "Rôles et permissions",
        text: "Administrateur, pharmacien, caissier : chaque utilisateur a ses permissions.",
      },
      {
        title: "Mode hors connexion",
        text: "En cas de coupure, le logiciel continue de fonctionner et le signale à l’écran.",
      },
      {
        title: "Synchronisation",
        text: "L’état « En ligne », l’heure de la dernière synchronisation et l’état de chaque vente restent visibles.",
      },
      {
        title: "Conçu pour la conformité DNPM",
        text: "Licence DNPM sur les reçus, ordonnances archivées 10 ans, registre des substances contrôlées.",
      },
      { title: "Données de santé protégées", text: "Les dossiers patients sont réservés au personnel habilité." },
      { title: "Paiements mobiles intégrés", text: "Orange Money et MTN MoMo directement au comptoir." },
    ],
    shot: shot(
      "version-mobile.webp",
      1600,
      900,
      "Version mobile d’OrdiveX sur deux téléphones : une vente validée et son reçu de vente, avec le badge Mode hors connexion.",
      { bare: true },
    ),
  },

  cta: {
    label: "Demander une démonstration",
    title: ["Demandez votre", "démonstration."],
    text: "TrillionX vous présente OrdiveX directement dans votre pharmacie, sur ordinateur, tablette ou téléphone.",
    // Les deux numéros de la brochure (ils figurent aussi dans site.phones).
    phones: ["+224 627 17 13 97", "+224 610 93 55 24"],
  },

  brochure: { href: "/fiches/ordivex-presentation-des-fonctionnalites.pdf", size: "4,9 Mo" },
};
