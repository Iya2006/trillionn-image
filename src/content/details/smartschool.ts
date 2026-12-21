import type { DetailModule, DetailShot, ProjectDetails } from "./types";

/**
 * SmartSchool en détail. Tout le texte vient du « Catalogue des fonctionnalités » de SmartSchool
 * (édition décembre 2026), fourni par TrillionX le 20 décembre 2026 : ses neuf parties, ses 53 fiches
 * et leurs captures. Les captures montrent un établissement de démonstration peuplé d'élèves fictifs ;
 * les coordonnées y sont masquées. Fichier préparé avec le catalogue : en cas de nouvelle édition,
 * reprendre le texte fiche par fiche.
 */

const dir = "/realisations/smartschool";

/** Une capture du catalogue et sa légende ; le texte de remplacement reprend la légende. */
function shot(
  file: string,
  width: number,
  height: number,
  caption: string,
  extra: Pick<DetailShot, "bare" | "compact"> = {},
): DetailShot {
  return {
    src: `${dir}/${file}`,
    width,
    height,
    alt: `Écran de SmartSchool : ${caption.split(" › ").join(", ")}.`,
    caption,
    ...extra,
  };
}

type Fiche = {
  number: string;
  title: string;
  summary: string;
  badge?: string;
  /** Comment l'école travaille sans logiciel. */
  without: string;
  /** Ce que cela lui coûte. */
  risks: string[];
  /** Ce que fait SmartSchool, à l'écran. */
  with: string[];
  shots: DetailShot[];
};

/** Une fiche du catalogue : sans logiciel, les risques, avec SmartSchool, puis les captures. */
function fiche({ without, risks, with: after, ...rest }: Fiche): DetailModule {
  return {
    ...rest,
    groups: [
      { title: "Sans logiciel", tone: "before", text: without },
      { title: "Les risques", tone: "risk", items: risks },
      { title: "Avec SmartSchool", tone: "after", items: after },
    ],
  };
}

export const smartschool: ProjectDetails = {
  overview: {
    title: "SmartSchool en bref",
    text: "SmartSchool réunit dans un seul logiciel ce qu’une école tient aujourd’hui dans des registres, des cahiers, des classeurs et des groupes WhatsApp : élèves, enseignants, finances, évaluations, vie scolaire et administration, avec un espace pour chacun.",
    facts: [
      "53 fonctions, en 9 parties",
      "10 profils d’utilisateurs, chacun avec son espace",
      "Sur téléphone, tablette et ordinateur",
      "Reçus de paiement vérifiables par QR code",
    ],
  },

  cards: {
    title: "Qui utilise SmartSchool",
    lead: "Chacun a son espace : il y trouve ce qui le concerne, et seulement cela.",
    items: [
      { title: "Fondateur et direction", text: "Pilotage, finances, résultats, validation des décisions." },
      { title: "Administration", text: "Élèves, classes, enseignants, emploi du temps, paramètres." },
      { title: "Comptable", text: "Frais, encaissements, reçus, impayés, dépenses, salaires, rapports." },
      { title: "Surveillant", text: "Cours du jour, appels, incidents, pointage." },
      { title: "Secrétariat", text: "Dossiers des élèves, classes, annuaire." },
      { title: "Bibliothécaire", text: "Catalogue, prêts, retards." },
      { title: "Informaticien", text: "Parc informatique, pannes, salles." },
      { title: "Enseignant", text: "Cours, notes, appel, devoirs, fiches de paie." },
      { title: "Parent", text: "Notes, absences, paiements et reçus de ses enfants." },
      { title: "Élève", text: "Cours, notes, devoirs, absences." },
    ],
  },

  modules: {
    title: "Tout ce que fait SmartSchool, fonction par fonction",
    lead: "Ce que chaque fonction change pour une école qui travaille encore sur papier.",
    unit: ["fiche", "fiches"],
    families: [
      {
        title: "Piloter l’école",
        lead: "Savoir à tout moment où en est l’établissement — argent, effectifs, présences, discipline — sans avoir à le demander à chacun.",
        modules: [
          fiche({
            number: "01",
            title: "Le tableau de bord de la direction",
            summary: "Tout ce qui compte pour diriger l’école, sur un seul écran, dès la connexion",
            without: "Pour savoir où en est l’école, le directeur doit demander : au comptable ce qui a été encaissé, au surveillant qui est absent, au censeur où en sont les notes. Les chiffres arrivent tard, à l’oral ou sur un bout de papier, et ne concordent pas toujours entre eux.",
            risks: [
              "Décider à l’aveugle : un trou de trésorerie ou une vague d’impayés se découvre en fin de trimestre.",
              "Dépendre d’une seule personne pour connaître les chiffres de sa propre école.",
              "Finances, présences et discipline suivies chacune dans son cahier, sans vue d’ensemble.",
            ],
            with: [
              "Recettes, dépenses et résultat net de l’année, impayés à relancer, présence observée, effectifs d’élèves, d’enseignants et de classes.",
              "Une « voix du centre » qui signale d’elle-même ce qui demande une action — par exemple un taux de recouvrement critique et le montant à relancer.",
              "Les autres domaines d’un coup d’œil : prêts de la bibliothèque, pannes du parc informatique, incidents des 90 derniers jours, avancement de la centralisation des notes.",
              "Un radar financier, une console d’alertes, le rendement pédagogique par cycle, la répartition des encaissements par mode de paiement et le suivi des familles inscrites sur leur espace.",
              "Des raccourcis vers les actions du jour : communication, paiements, agenda.",
              "Tous les chiffres sont calculés à partir des opérations réellement saisies : personne ne les recopie.",
            ],
            shots: [
              shot("01-tableau-de-bord-de-supervision-vue.webp", 1440, 900, "Tableau de bord de supervision — vue complète de l’interface"),
            ],
          }),
        ],
      },
      {
        title: "Les élèves et leurs familles",
        lead: "De l’inscription à la carte scolaire, chaque élève a un dossier unique, complet et retrouvable en quelques secondes.",
        modules: [
          fiche({
            number: "02",
            title: "L’inscription d’un élève",
            summary: "Un formulaire unique, un matricule automatique, les bons frais appliqués",
            without: "L’inscription se fait sur une fiche papier ou dans un grand registre. Le numéro de l’élève est attribué à la main, la photo est collée, et les frais à payer sont calculés de tête selon que l’élève est nouveau ou ancien.",
            risks: [
              "Deux élèves avec le même numéro, ou des numéros sautés.",
              "Fiches perdues, illisibles ou incomplètes : pas de contact parent le jour d’une urgence.",
              "Erreurs sur les frais : un nouvel élève qui ne paie pas l’inscription, un ancien qui la paie à tort.",
            ],
            with: [
              "Identité, date et lieu de naissance, sexe, classe, adresse, groupe sanguin, contacts, et le parent ou tuteur — au même endroit.",
              "« Nouvel élève » ou « Réinscription » : SmartSchool applique le bon frais (inscription ou réinscription) en plus de la scolarité.",
              "Matricule attribué automatiquement et unique dans l’école — ou celui de l’école, si elle a déjà sa propre numérotation.",
              "Photo prise directement avec la caméra ou choisie dans les fichiers ; sinon, le parent l’enverra depuis son espace.",
              "Les frais à facturer sont choisis dès l’inscription (cantine, transport, fournitures…).",
              "L’espace de l’élève s’ouvre avec son matricule et un mot de passe défini par l’école : il n’existe aucun mot de passe par défaut.",
            ],
            shots: [
              shot("02-eleves-nouvelle-inscription.webp", 1160, 814, "Élèves › Nouvelle inscription"),
            ],
          }),
          fiche({
            number: "03",
            title: "Le répertoire des élèves",
            summary: "Tous les élèves de l’école, retrouvés en une seconde",
            without: "Pour retrouver un élève, on feuillette les registres classe par classe. Connaître l’effectif exact demande de compter, et les listes de classe sont recopiées à chaque changement.",
            risks: [
              "Effectifs faux : élèves partis toujours comptés, nouveaux oubliés.",
              "Recherches longues pendant qu’un parent attend au guichet.",
              "Des listes de classe différentes d’un cahier à l’autre.",
            ],
            with: [
              "La liste de tous les élèves avec photo, matricule, sexe, classe et statut.",
              "Recherche instantanée par nom ; filtre par classe en un clic, avec l’effectif de chaque classe.",
              "Compteurs en tête de page : total, nouvelles inscriptions, absents et présents du jour.",
              "Depuis la liste : ouvrir le dossier, modifier, accéder aux cartes et à la galerie photos.",
            ],
            shots: [
              shot("03-eleves-repertoire-des-eleves.webp", 1160, 814, "Élèves › Répertoire des élèves"),
            ],
          }),
          fiche({
            number: "04",
            title: "Le dossier de l’élève",
            summary: "Une seule fiche réunit ce que chaque service savait séparément",
            without: "Les informations d’un élève sont éparpillées : la fiche d’inscription au secrétariat, les notes chez les professeurs, les paiements chez le comptable, les absences chez le surveillant.",
            risks: [
              "Impossible de répondre vite et complètement à un parent.",
              "Informations contradictoires d’un service à l’autre.",
              "L’historique disparaît avec le cahier qui le contenait.",
            ],
            with: [
              "Identité, coordonnées, parents et tuteurs, avec le contact principal signalé.",
              "Accès direct à ses notes et évaluations, à ses bulletins par trimestre et à son emploi du temps.",
              "Ajout d’un parent, carte scolaire et QR code accessibles depuis la fiche.",
              "Un bouton « Contacter » pour écrire à la famille.",
            ],
            shots: [
              shot("04-eleves-dossier-de-eleve.webp", 1160, 814, "Élèves › Dossier de l’élève"),
            ],
          }),
          fiche({
            number: "05",
            title: "Les cartes scolaires à QR code",
            summary: "Les cartes de toute une classe, prêtes à imprimer, en un clic",
            without: "Les cartes sont faites à l’extérieur, une par une, ou pas du tout. Les informations sont recopiées à la main chez l’imprimeur, et la carte ne sert qu’à être montrée.",
            risks: [
              "Coût et délai : une carte à refaire pour chaque faute.",
              "Erreurs de nom, de classe ou de date de naissance.",
              "Une carte facile à imiter, qui ne prouve rien.",
            ],
            with: [
              "Toutes les cartes d’une classe générées d’un coup, avec une seule confirmation pour toute la classe (« Imprimer les 263 cartes »).",
              "Chaque carte porte le nom de l’école et l’année, la photo, le matricule, la classe, la date de naissance, l’adresse, le groupe sanguin et un QR code.",
              "Le QR code contient le matricule : il sert au scan des présences.",
              "Le modèle se règle dans les paramètres : portrait, paysage ou compact, thème de couleurs, image en filigrane, champs affichés, position du logo, mention en bas de carte — de même pour les badges des enseignants.",
            ],
            shots: [
              shot("05-eleves-recuperation-des-cartes-les-cartes.webp", 1160, 814, "Élèves › Récupération des cartes — les cartes d’une classe, prêtes à imprimer"),
              shot("05-parametres-cartes-scolaires-reglage-du-modele.webp", 1160, 814, "Paramètres › Cartes scolaires — réglage du modèle, avec aperçu"),
            ],
          }),
          fiche({
            number: "06",
            title: "Les familles et les parents",
            summary: "Chaque parent relié à tous ses enfants, joignable en un clic",
            without: "Les numéros des parents sont notés sur la fiche d’inscription, parfois dans le téléphone personnel du directeur. Quand une famille a plusieurs enfants, personne ne fait le lien.",
            risks: [
              "Impossible de joindre un parent en cas d’urgence : numéro changé ou jamais noté.",
              "Frères et sœurs non reliés : relances en double, réductions familiales oubliées.",
              "Coordonnées des familles éparpillées dans les téléphones du personnel.",
            ],
            with: [
              "Un répertoire des familles : parent, téléphone, profession, enfants inscrits, état du compte d’accès.",
              "La fiche du parent regroupe tous ses enfants et leur répartition par classe.",
              "Message direct au parent depuis sa fiche.",
              "Chaque parent dispose de son propre espace (voir « L’espace parent »).",
            ],
            shots: [
              shot("06-academique-familles-repertoire.webp", 1160, 814, "Académique › Familles — répertoire"),
              shot("06-familles-profil-un-parent-et-de.webp", 1160, 814, "Familles › Profil d’un parent et de ses enfants"),
            ],
          }),
          fiche({
            number: "07",
            title: "La galerie photos",
            summary: "Les photos de toute l’école au même endroit, et la liste de celles qui manquent",
            without: "Les photos d’identité sont collées sur les fiches ou gardées dans le téléphone d’un agent. Personne ne sait qui n’a pas encore fourni la sienne.",
            risks: [
              "Dossiers et cartes sans photo.",
              "Photos perdues avec le téléphone qui les contenait.",
              "Relances au hasard, faute de liste.",
            ],
            with: [
              "Les photos des élèves, des enseignants et des parents, classe par classe.",
              "Taux de complétude par catégorie et liste des photos manquantes.",
              "Les parents envoient la photo de leur enfant depuis leur espace ; l’administration la valide avant qu’elle s’affiche (onglet « En attente »).",
            ],
            shots: [
              shot("07-academique-galerie-photos.webp", 1160, 814, "Académique › Galerie photos"),
            ],
          }),
        ],
      },
      {
        title: "Les enseignants et le personnel",
        lead: "Qui travaille dans l’école, qui enseigne quoi, qui était présent — et ce que cela change sur la paie.",
        modules: [
          fiche({
            number: "08",
            title: "Les enseignants",
            summary: "Un dossier complet par enseignant, de son recrutement à sa rémunération",
            without: "Le dossier de chaque enseignant est dans une chemise : contrat, diplômes, contacts. Ses heures et ses classes sont notées ailleurs, et sa paie encore ailleurs.",
            risks: [
              "Dossiers incomplets, contrats introuvables.",
              "Impossible de dire rapidement qui enseigne quoi, et combien d’heures.",
              "Des salaires calculés sur des bases contestables.",
            ],
            with: [
              "Un annuaire : spécialité, type de contrat, statut, matricule attribué automatiquement.",
              "Un profil complet avec carte et QR code, aperçu des présences mois par mois et rémunération (mensuelle fixe ou à l’heure).",
              "Pour un enseignant payé à l’heure : heures par semaine et tarif horaire, classe par classe ; un tarif manquant est signalé « à compléter » avant la paie.",
              "Carte d’enseignant, QR code et message direct depuis le profil.",
            ],
            shots: [
              shot("08-academique-enseignants-annuaire.webp", 1160, 814, "Académique › Enseignants — annuaire"),
              shot("08-enseignants-profil-un-enseignant.webp", 1160, 814, "Enseignants › Profil d’un enseignant"),
            ],
          }),
          fiche({
            number: "09",
            title: "Le personnel et les rôles",
            summary: "Chacun son rôle, chacun son espace, et une masse salariale connue",
            without: "Le personnel administratif — comptable, surveillant, secrétaire, bibliothécaire — est géré à l’oral. Souvent, plusieurs personnes écrivent dans le même cahier, sans que l’on sache qui a noté quoi.",
            risks: [
              "Tout le monde a accès à tout : n’importe qui peut lire ou modifier les finances.",
              "Une masse salariale mal connue.",
              "Aucun moyen de savoir qui a fait une opération.",
            ],
            with: [
              "Une vue RH : effectif, comptes ayant accès au système, masse salariale, répartition par rôle.",
              "Chaque membre reçoit un rôle — fondateur, directeur général, directeur des études, administrateur, comptable, surveillant, bibliothécaire, informaticien, secrétaire — et n’accède qu’à son espace.",
              "Un même employé peut cumuler plusieurs responsabilités (rôles secondaires).",
              "Un recrutement en cinq étapes : rôle, identité, contrat et rémunération, accès au logiciel, validation.",
              "Le personnel sans accès au logiciel — gardien, chauffeur, agent d’entretien — est enregistré lui aussi, pour la paie.",
            ],
            shots: [
              shot("09-academique-personnel-pilotage-rh.webp", 1160, 814, "Académique › Personnel — pilotage RH"),
            ],
          }),
          fiche({
            number: "10",
            title: "La salle des profs : les affectations",
            summary: "Chaque matière de chaque classe a son enseignant — et on le voit",
            without: "La répartition des cours se fait sur un tableau ou une feuille Excel en début d’année. Un poste non pourvu se découvre quand une classe se retrouve sans professeur.",
            risks: [
              "Des matières sans enseignant pendant des semaines.",
              "Deux enseignants pour le même cours, ou un enseignant surchargé.",
              "Aucune vue claire par cycle.",
            ],
            with: [
              "Pour chaque classe : les matières, l’enseignant affecté et le taux de couverture.",
              "Indicateurs : enseignants affectés, total des affectations, postes vacants, couverture globale.",
              "Filtre par cycle : primaire, collège, lycée.",
              "Ces affectations alimentent l’emploi du temps, la saisie des notes et la paie.",
            ],
            shots: [
              shot("10-academique-salle-des-profs.webp", 1160, 814, "Académique › Salle des profs"),
            ],
          }),
          fiche({
            number: "11",
            title: "Le pointage des enseignants par QR code",
            summary: "Arrivées et départs enregistrés en scannant un badge",
            without: "Les arrivées sont notées sur un cahier de présence à l’entrée — quand il est rempli. Les heures sont parfois écrites après coup, ou par un collègue.",
            risks: [
              "Retards et absences non tracés, ou signés par quelqu’un d’autre.",
              "Des contestations sur la paie sans aucune preuve.",
              "Un cahier facile à falsifier.",
            ],
            with: [
              "Le badge de l’enseignant est scanné avec la caméra d’un téléphone ou d’un ordinateur : arrivée et départ sont horodatés.",
              "Mode automatique (arrivée puis départ), ou saisie manuelle quand c’est nécessaire.",
              "Récapitulatif du jour (pointés, présents, arrivées, départs) et historique.",
            ],
            shots: [
              shot("11-academique-pointage-enseignants.webp", 1160, 814, "Académique › Pointage enseignants"),
            ],
          }),
          fiche({
            number: "12",
            title: "Les absences des enseignants et les retenues",
            summary: "Un cours non assuré est signalé, tranché, et compté juste sur la paie",
            without: "Quand un professeur n’assure pas son cours, le surveillant le signale de vive voix. La retenue sur salaire dépend de la mémoire de chacun, au moment de la paie.",
            risks: [
              "Des cours non assurés sans aucune conséquence.",
              "Des retenues injustes ou oubliées, sources de conflit avec le personnel.",
              "Aucune trace de la décision prise.",
            ],
            with: [
              "La surveillance signale le cours non assuré ; la direction tranche : retenue confirmée ou signalement écarté.",
              "Tant qu’un signalement n’est pas validé, aucun franc ne bouge.",
              "Une absence justifiée n’entraîne aucune retenue.",
              "Pour un enseignant payé à l’heure, la retenue porte sur les heures réellement prévues ce jour-là dans son emploi du temps, pas sur une journée forfaitaire.",
              "Les retenues confirmées passent toutes seules dans la préparation de la paie.",
            ],
            shots: [
              shot("12-vie-scolaire-absences-des-enseignants-aucun.webp", 1160, 814, "Vie scolaire › Absences des enseignants (aucun signalement en attente dans la démonstration)"),
            ],
          }),
        ],
      },
      {
        title: "L’organisation pédagogique",
        lead: "Classes, matières, emploi du temps et cours réellement donnés : la structure de l’année, tenue à jour au même endroit.",
        modules: [
          fiche({
            number: "13",
            title: "Les classes et les effectifs",
            summary: "Effectif, capacité et encadrement de chaque classe, en temps réel",
            without: "Les effectifs sont comptés à la main, la capacité des salles n’est pas suivie, et la liste de classe est recopiée pour chaque professeur.",
            risks: [
              "Des classes surchargées sans que la direction le sache.",
              "Des listes de classe fausses ou périmées.",
              "Professeur principal et chefs de classe inconnus d’une partie de l’équipe.",
            ],
            with: [
              "Toutes les classes avec effectif, capacité et taux d’occupation.",
              "Le profil de la classe : effectif, garçons et filles, nombre de matières, professeur principal, chefs de classe.",
              "Des onglets Élèves, Matières, Emploi du temps et Statistiques pour chaque classe.",
            ],
            shots: [
              shot("13-academique-classes-et-effectifs.webp", 1160, 814, "Académique › Classes et effectifs"),
              shot("13-classes-profil-une-classe.webp", 1160, 814, "Classes › Profil d’une classe"),
            ],
          }),
          fiche({
            number: "14",
            title: "La configuration d’une classe",
            summary: "Les tarifs de chaque classe fixés une fois pour toutes",
            without: "Les tarifs de chaque classe sont sur une affiche ou dans la tête du comptable, et changent d’un cycle à l’autre.",
            risks: [
              "Deux élèves de la même classe facturés différemment.",
              "Un frais oublié : cantine, transport, uniforme.",
              "Désaccords entre secrétariat et comptabilité.",
            ],
            with: [
              "Pour chaque classe, le montant de chaque type de frais : inscription, réinscription, scolarité, cantine, transport, uniforme, fournitures, activités…",
              "Laisser un montant à 0 : ce frais n’est pas facturé à cette classe.",
              "Les mêmes montants se modifient aussi depuis la comptabilité : il n’existe qu’une seule grille.",
            ],
            shots: [
              shot("14-classes-configurer-une-classe-frais-de.webp", 1160, 814, "Classes › Configurer une classe — frais de scolarité"),
            ],
          }),
          fiche({
            number: "15",
            title: "Les matières et le programme",
            summary: "Les matières, coefficients et volumes horaires de l’école, par cycle",
            without: "Les matières et leurs coefficients figurent dans un document ou dans la mémoire du censeur ; ils varient selon le cycle.",
            risks: [
              "Un mauvais coefficient, et toutes les moyennes sont fausses.",
              "Des volumes horaires non respectés.",
            ],
            with: [
              "Le catalogue des matières de l’école, par cycle : primaire, collège, lycée.",
              "Pour chaque matière : code, coefficient, volume horaire hebdomadaire, cycle.",
              "Ces valeurs servent directement aux moyennes, aux bulletins et à l’emploi du temps.",
            ],
            shots: [
              shot("15-academique-programme-et-matieres.webp", 1160, 814, "Académique › Programme et matières"),
            ],
          }),
          fiche({
            number: "16",
            title: "L’emploi du temps",
            summary: "Construit, généré et diffusé à tous, sans recopie",
            without: "L’emploi du temps est fait au tableau ou sur papier, puis recopié pour chaque classe et chaque professeur. Chaque changement oblige à tout refaire.",
            risks: [
              "Un professeur prévu dans deux classes à la même heure.",
              "Des heures de matière qui manquent.",
              "Plusieurs versions en circulation.",
            ],
            with: [
              "La semaine type de chaque classe : matière, enseignant, salle, pause.",
              "Génération automatique à partir des affectations et des disponibilités des enseignants, à vérifier avant publication.",
              "Possibilité de déposer un emploi du temps existant au format PDF.",
              "L’emploi du temps s’affiche automatiquement dans les espaces des enseignants, des élèves et des parents.",
            ],
            shots: [
              shot("16-academique-emploi-du-temps-une-classe.webp", 1160, 814, "Académique › Emploi du temps d’une classe"),
              shot("16-emploi-du-temps-emplois-du-temps.webp", 1160, 814, "Emploi du temps › Emplois du temps générés, à vérifier avant publication"),
            ],
          }),
          fiche({
            number: "17",
            title: "Les séances pédagogiques",
            summary: "Savoir quels cours ont réellement eu lieu",
            without: "On ne sait pas vraiment quels cours ont été donnés. Le cahier de textes n’est pas toujours rempli, et personne n’a le temps de le contrôler.",
            risks: [
              "Un programme non terminé en fin d’année.",
              "Des cours annulés jamais rattrapés.",
              "Aucune preuve en cas de réclamation des parents.",
            ],
            with: [
              "Chaque cours prévu devient une séance : à venir, en cours, effectuée, annulée, reportée, remplacée ou non effectuée.",
              "Totaux : séances prévues, effectuées, annulées, et présents/absents enregistrés à l’appel.",
              "Filtres par date, enseignant, classe, matière et statut.",
              "Distinct du pointage : on sait à la fois si le professeur était là et si le cours a eu lieu.",
            ],
            shots: [
              shot("17-vie-scolaire-seances-pedagogiques.webp", 1160, 814, "Vie scolaire › Séances pédagogiques"),
            ],
          }),
        ],
      },
      {
        title: "La vie scolaire",
        lead: "Présences, discipline, agenda et communication : le quotidien de l’école, tracé sans paperasse.",
        modules: [
          fiche({
            number: "18",
            title: "L’appel et les présences des élèves",
            summary: "L’appel fait sur téléphone, suivi en direct par la direction",
            without: "L’appel se fait sur une feuille, quand il est fait. La feuille remonte — ou pas — au surveillant, qui recopie dans un registre. Les parents apprennent l’absence parfois des semaines plus tard.",
            risks: [
              "Un élève absent sans que personne ne le remarque : un vrai risque pour sa sécurité.",
              "Des feuilles perdues, des absences impossibles à prouver en conseil de classe.",
              "Un taux de présence inconnu.",
            ],
            with: [
              "L’enseignant fait l’appel sur son téléphone : Présent, Absent ou Retard pour chaque élève, d’un geste.",
              "L’appel se fait cours par cours, ou par demi-journée (matin, après-midi).",
              "La direction voit quelles classes ont fait l’appel et lesquelles non, avec présents, absents et taux de présence.",
              "Les seuils se règlent : par exemple, retard après 10 minutes, absence au-delà de 30.",
              "Les absences apparaissent dans l’espace du parent et dans celui de l’élève.",
            ],
            shots: [
              shot("18-espace-enseignant-appel-une-classe.webp", 1200, 900, "Espace enseignant › Appel d’une classe"),
              shot("18-presences-suivi-de-appel-du-jour.webp", 1160, 814, "Présences › Suivi de l’appel du jour par la direction"),
            ],
          }),
          fiche({
            number: "19",
            title: "La discipline et la surveillance",
            summary: "Les incidents déclarés, suivis et conservés",
            without: "Les incidents sont notés dans un cahier de discipline — quand ils sont notés. Les sanctions dépendent du surveillant présent ce jour-là.",
            risks: [
              "Pas d’historique : un élève récidiviste n’est pas repéré.",
              "Des parents informés tard, ou pas du tout.",
              "Des décisions contestées faute de traces.",
            ],
            with: [
              "Le surveillant déclare l’incident depuis son espace : élève, type, gravité, description.",
              "L’administration suit les incidents par gravité et par statut, et voit ceux qui attendent un traitement.",
              "L’espace surveillant réunit aussi les cours du jour (prévus, non assurés, appel fait), le signalement d’un cours non assuré, le pointage des enseignants et l’historique des appels avec la liste nominative.",
              "Le surveillant travaille sans accès au reste de l’administration.",
            ],
            shots: [
              shot("19-espace-surveillant-cours-du-jour-et.webp", 1440, 410, "Espace surveillant — cours du jour et historique des appels"),
              shot("19-vie-scolaire-incidents-signales-par-la.webp", 1160, 814, "Vie scolaire › Incidents — signalés par la surveillance, traités ou à traiter"),
            ],
          }),
          fiche({
            number: "20",
            title: "L’agenda, les événements et les activités",
            summary: "Réunions, examens, fêtes et activités du jour annoncés à tous",
            without: "Les réunions, examens et fêtes sont annoncés par affiche ou de bouche à oreille. Le programme de la journée n’est écrit nulle part.",
            risks: [
              "Parents et enseignants pas informés, ou informés trop tard.",
              "Deux événements prévus le même jour.",
            ],
            with: [
              "Un agenda de l’école : réunion, examen, fête, compétition, congé, journée pédagogique, sport…",
              "Pour chaque événement : date, horaires, lieu et public visé.",
              "Un événement publié est notifié et apparaît dans les espaces des enseignants, des parents et des élèves.",
              "Le journal des activités du jour (levée du drapeau, activités, clubs) avec heure et statut de publication.",
            ],
            shots: [
              shot("20-academique-agenda-et-evenements-scolaires.webp", 1160, 814, "Académique › Agenda et événements scolaires"),
              shot("20-academique-activites-du-jour.webp", 1160, 814, "Académique › Activités du jour"),
            ],
          }),
          fiche({
            number: "21",
            title: "Les fournitures scolaires",
            summary: "La bonne liste, pour la bonne classe, directement chez les parents",
            without: "La liste des fournitures est photocopiée et distribuée aux élèves. Elle se perd, ou c’est celle d’une autre classe qui circule.",
            risks: [
              "Des parents qui achètent les mauvaises fournitures.",
              "Des élèves sans leur matériel à la rentrée.",
            ],
            with: [
              "La liste des fournitures par classe : article, quantité, prix indicatif, obligatoire ou non.",
              "Elle s’affiche directement dans les espaces des parents et des élèves de la classe.",
            ],
            shots: [
              shot("21-academique-fournitures-par-classe.webp", 1160, 814, "Académique › Fournitures par classe"),
            ],
          }),
          fiche({
            number: "22",
            title: "La communication interne",
            summary: "Messages, demandes et réponses suivis, au lieu de groupes WhatsApp",
            without: "Les consignes passent par des groupes WhatsApp, des notes au tableau ou des appels. Pour récupérer les sujets d’examen ou les disponibilités, il faut courir après chaque professeur.",
            risks: [
              "Des messages perdus dans le flot, des informations internes dans des groupes privés.",
              "Aucun suivi : qui a répondu, qui n’a pas répondu ?",
            ],
            with: [
              "Une messagerie interne à l’établissement, avec les messages non lus.",
              "Des « demandes » adressées aux enseignants — disponibilités pour l’emploi du temps, dépôt des sujets d’examen — avec le suivi des réponses et des validations.",
              "Les disponibilités collectées servent directement à générer l’emploi du temps.",
              "Un onglet dédié aux échanges avec les parents.",
            ],
            shots: [
              shot("22-academique-communication.webp", 1160, 814, "Académique › Communication"),
            ],
          }),
        ],
      },
      {
        title: "Les évaluations et les résultats",
        lead: "De la note saisie par l’enseignant au bulletin et à la décision de passage, sans recopie ni calcul à la main.",
        modules: [
          fiche({
            number: "23",
            title: "La saisie des notes par les enseignants",
            summary: "Chaque enseignant saisit ses notes, l’école les reçoit aussitôt",
            without: "Chaque professeur tient son carnet de notes, calcule ses moyennes à la main et les recopie sur des fiches qu’il remet à l’administration.",
            risks: [
              "Erreurs de calcul et de recopie.",
              "Un carnet perdu, et ce sont toutes les notes du trimestre qui disparaissent.",
              "Des bulletins qui attendent le dernier professeur.",
            ],
            with: [
              "L’enseignant choisit sa classe et sa matière, puis l’évaluation créée par l’administration : la liste des élèves s’affiche.",
              "Il saisit la note de chaque élève, ou coche « Absent ».",
              "Il ne voit que ses classes et ses matières.",
              "L’historique de ses évaluations enregistrées reste consultable.",
            ],
            shots: [
              shot("23-espace-enseignant-saisie-des-notes-grille.webp", 1200, 900, "Espace enseignant › Saisie des notes — grille d’une classe"),
            ],
          }),
          fiche({
            number: "24",
            title: "La centralisation des notes et le calcul des moyennes",
            summary: "Des moyennes calculées automatiquement, selon une règle affichée",
            without: "Le censeur rassemble les fiches de tous les professeurs et calcule les moyennes, souvent tard le soir avant le conseil de classe.",
            risks: [
              "Une erreur de coefficient change le rang d’un élève.",
              "Des jours de travail à chaque fin de trimestre.",
              "Des contestations de parents impossibles à vérifier.",
            ],
            with: [
              "Le suivi par classe et par trimestre : évaluations totales, centralisées, en attente, taux de centralisation.",
              "Un calcul automatique et expliqué à l’écran : les notes d’un même type (devoir, interrogation, composition, examen, travaux pratiques, exposé) sont moyennées puis pondérées par leur coefficient.",
              "Un type d’évaluation sans note est exclu du calcul, et le nombre de devoirs d’un même type ne change pas son poids.",
              "Moyenne générale = somme des moyennes par matière × coefficient, divisée par la somme des coefficients.",
              "Pour chaque classe, une grille élève par élève : moyenne de chaque matière, moyenne générale, rang et mention, avec la moyenne de la classe et l’écart entre la plus basse et la plus haute note.",
              "Chaque évaluation a un statut : planifiée, publiée, centralisée (elle compte dans les moyennes) ou annulée.",
              "Les coefficients se règlent dans les paramètres de notation.",
            ],
            shots: [
              shot("24-evaluations-centralisation-des-notes-les-epreuves.webp", 1160, 814, "Évaluations › Centralisation des notes — les épreuves du trimestre et leur statut"),
              shot("24-centralisation-grille-une-classe-moyennes-par.webp", 1160, 814, "Centralisation › Grille d’une classe — moyennes par matière, moyenne générale, rang"),
            ],
          }),
          fiche({
            number: "25",
            title: "Le centre des examens",
            summary: "Les sujets reçus, validés et relancés ; le calendrier des épreuves établi",
            without: "Les sujets d’examen sont remis sur papier ou sur clé USB, parfois la veille. Le calendrier des épreuves est affiché au tableau.",
            risks: [
              "Des sujets manquants découverts au dernier moment.",
              "Des sujets qui circulent de main en main.",
              "Salles et surveillants mal répartis.",
            ],
            with: [
              "Demande des sujets aux enseignants, dépôt en ligne, validation ou rejet par l’administration.",
              "Le compte des sujets reçus, validés, en attente et manquants — avec « Voir qui manque » et « Relancer les retardataires ».",
              "Le calendrier des épreuves : dates, salles, surveillants, horaires.",
            ],
            shots: [
              shot("25-evaluations-centre-des-examens.webp", 1160, 814, "Évaluations › Centre des examens"),
              shot("25-centre-des-examens-calendrier-des-epreuves.webp", 1160, 814, "Centre des examens › Calendrier des épreuves"),
            ],
          }),
          fiche({
            number: "26",
            title: "Les bulletins et les résultats de fin d’année",
            summary: "Des bulletins officiels générés, et des décisions de passage sans erreur",
            without: "Les bulletins sont remplis à la main ou dans Word, élève par élève. Les rangs, le classement annuel et les décisions de passage sont calculés à la main.",
            risks: [
              "Des erreurs de moyenne, de rang ou de décision de passage.",
              "Des bulletins qui sortent des semaines après la fin du trimestre.",
              "Des bulletins faciles à falsifier.",
            ],
            with: [
              "Bulletins par classe et par période (trimestre ou semestre) ou annuels, générés à partir des notes centralisées, avec rang, mention et appréciations.",
              "Quatre modèles : Classique, Moderne, Officiel guinéen (aux couleurs nationales), Minimaliste (économe en encre) ; en-tête, signatures et filigrane réglables.",
              "Résultats de fin d’année : classement annuel, fiche de résultats de la classe, bulletin annuel de chaque élève, résultats des examens nationaux.",
              "Le bulletin PDF détaille les notes de chaque type, les moyennes, le rang, la mention, la meilleure et la plus faible moyenne de la classe, et un graphique de l’élève comparé à la classe.",
              "Un QR code imprimé reprend le numéro du bulletin, l’élève, la classe, la moyenne et le rang.",
              "Pas de rang faux : le classement n’apparaît que lorsque toutes les matières de l’épreuve ont été remontées.",
              "Les bulletins publiés apparaissent dans les espaces des parents et des élèves.",
            ],
            shots: [
              shot("26-evaluations-bulletins-une-classe-classes-par.webp", 1160, 814, "Évaluations › Bulletins d’une classe, classés par rang"),
              shot("26-parametres-documents-choix-du-modele-de.webp", 1160, 814, "Paramètres › Documents — choix du modèle de bulletin"),
              shot("26-le-bulletin-pdf-une-eleve-1er.webp", 1000, 1280, "Le bulletin PDF d’une élève, 1er trimestre (coordonnées de l’école masquées)", { bare: true, compact: true }),
            ],
          }),
          fiche({
            number: "27",
            title: "Un système de notation à vos règles",
            summary: "Barème, passage, mentions et coefficients définis une fois pour toute l’école",
            without: "Les règles — barème, mentions, note de passage — sont connues de quelques personnes et appliquées différemment d’un professeur à l’autre.",
            risks: [
              "Des élèves jugés selon des règles différentes.",
              "Des décisions de passage contestables.",
            ],
            with: [
              "Un barème par cycle (sur 10, sur 20 ou sur 100) et une note de passage par cycle.",
              "Les mentions, les types d’évaluation et leur poids, les coefficients des matières.",
              "Le classement par classe ou par niveau (toutes les classes de 7e, par exemple), et une notation par lettres possible au collège.",
              "Le contenu affiché sur les bulletins.",
            ],
            shots: [
              shot("27-parametres-systeme-de-notation.webp", 1160, 814, "Paramètres › Système de notation"),
            ],
          }),
          fiche({
            number: "28",
            title: "L’archive scolaire",
            summary: "Un classeur numérique permanent, année après année",
            without: "Les anciens registres et bulletins sont rangés dans des cartons. Retrouver le relevé d’un ancien élève prend des jours — quand on le retrouve.",
            risks: [
              "Des archives détruites par l’humidité, les termites ou un incendie.",
              "Impossible de délivrer une attestation ou un duplicata.",
            ],
            with: [
              "Un classeur par année scolaire et par classe.",
              "Pour chaque élève : dossier, bulletins et présences, consultables des années plus tard.",
            ],
            shots: [
              shot("28-evaluations-archive-scolaire.webp", 1160, 814, "Évaluations › Archive scolaire"),
              shot("28-archive-classeur-une-classe.webp", 1160, 814, "Archive › Classeur d’une classe"),
            ],
          }),
          fiche({
            number: "29",
            title: "L’assistant de fin d’année",
            summary: "Passer d’une année à l’autre en dix étapes guidées",
            without: "La fin d’année est un chantier : faire les comptes, calculer les passages, créer les nouvelles classes, relancer les réinscriptions, recopier les listes.",
            risks: [
              "Des oublis et des erreurs qui se répercutent sur toute l’année suivante.",
              "Des impayés de l’année passée perdus de vue.",
              "Des élèves placés dans la mauvaise classe.",
            ],
            with: [
              "Dix étapes : vérification, clôture comptable, nouvelle année scolaire, calcul des résultats, promotions, choix des filières, campagne de réinscription, génération des frais, archivage, validation finale.",
              "Chaque étape reflète l’état réel des données, avec des contrôles bloquants et des avertissements.",
              "Rien n’est définitif tant que la direction ne l’a pas explicitement validé.",
            ],
            shots: [
              shot("29-classes-assistant-de-fin-annee-scolaire.webp", 1160, 814, "Classes › Assistant de fin d’année scolaire"),
            ],
          }),
        ],
      },
      {
        title: "Les finances",
        lead: "Chaque franc qui entre ou qui sort est facturé, encaissé, justifié et visible — c’est souvent là que l’école perd le plus sans logiciel.",
        modules: [
          fiche({
            number: "30",
            title: "Les frais et les tarifs",
            summary: "Une grille tarifaire claire, la même pour tous",
            without: "La grille tarifaire est sur une feuille ou dans la tête du comptable. Les frais annexes (cantine, transport, uniforme) sont gérés au cas par cas.",
            risks: [
              "Des tarifs appliqués différemment selon la personne au guichet : deux élèves d’une même classe facturés différemment.",
              "Des frais oubliés, donc jamais encaissés.",
            ],
            with: [
              "Des types de frais — scolarité, inscription, réinscription, cantine, transport, uniforme… — obligatoires ou facultatifs, avec leur fréquence (mensuelle, trimestrielle, annuelle).",
              "Un « tarif libre » pour les ventes au prix du moment.",
              "Le tableau des tarifs classe par classe, avec une alerte si une classe n’a pas de tarif pour un frais obligatoire.",
              "En tête : total facturé, total encaissé, reste à recouvrer, taux de recouvrement.",
            ],
            shots: [
              shot("30-comptabilite-frais-et-tarifs-types-de.webp", 1160, 842, "Comptabilité › Frais et tarifs — types de frais"),
              shot("30-frais-et-tarifs-ce-que-coute.webp", 1160, 842, "Frais et tarifs › Ce que coûte l’année, classe par classe"),
            ],
          }),
          fiche({
            number: "31",
            title: "Les factures et les échéanciers",
            summary: "Chaque famille sait ce qu’elle doit, et quand",
            without: "Il n’y a pas de facture : le parent paie ce qu’il peut, et le solde est noté dans un cahier.",
            risks: [
              "Le parent et l’école ne sont pas d’accord sur ce qui reste à payer.",
              "Des paiements en plusieurs fois impossibles à suivre.",
            ],
            with: [
              "Une facture numérotée par élève et par type de frais, avec son statut : en attente, partiellement payée, payée, en retard.",
              "« Facturer une classe » : toute une classe facturée en une fois.",
              "Des échéanciers : paiement en tranches avec dates d’échéance, et suivi de chaque tranche.",
            ],
            shots: [
              shot("31-frais-et-tarifs-factures.webp", 1160, 842, "Frais et tarifs › Factures"),
              shot("31-frais-et-tarifs-suivi-des-echeanciers.webp", 1160, 842, "Frais et tarifs › Suivi des échéanciers"),
            ],
          }),
          fiche({
            number: "32",
            title: "L’encaissement d’un paiement",
            summary: "Chaque paiement enregistré au moment où il est reçu, quel que soit le moyen",
            without: "Le caissier encaisse, écrit un reçu sur un carnet à souches et reporte le montant dans un cahier. Les paiements Orange Money ou MTN Money sont vérifiés sur le téléphone de quelqu’un.",
            risks: [
              "De l’argent encaissé mais jamais enregistré, par oubli ou par fraude.",
              "Un même paiement saisi deux fois.",
              "Une caisse impossible à reconstituer en fin de journée.",
            ],
            with: [
              "Recherche de l’élève, puis sa situation : facturé, payé, reste à payer, taux.",
              "Choix de la facture, éventuellement de la tranche, et du mode de paiement : espèces, virement, Orange Money, MTN Money, chèque — liste réglable.",
              "Le reçu est produit immédiatement après validation.",
              "Un bouton « Corriger » pour appliquer une remise ou rectifier un encaissement erroné.",
            ],
            shots: [
              shot("32-comptabilite-encaissement-la-situation-des-eleves.webp", 1160, 842, "Comptabilité › Encaissement — la situation des élèves d’une classe"),
              shot("32-encaissement-enregistrer-un-paiement.webp", 1160, 804, "Encaissement › Enregistrer un paiement"),
            ],
          }),
          fiche({
            number: "33",
            title: "Le reçu de paiement infalsifiable",
            summary: "Un reçu que n’importe qui peut vérifier en scannant son QR code",
            without: "Le reçu est écrit à la main sur un carnet que n’importe qui peut acheter au marché.",
            risks: [
              "De faux reçus présentés par des parents, ou de l’argent détourné par un agent.",
              "Des litiges « j’ai payé » impossibles à trancher.",
              "Des reçus illisibles ou perdus.",
            ],
            with: [
              "Un reçu numéroté : élève, classe, parent, motif, mode de paiement, montant en chiffres et en lettres, total de la facture, déjà payé, reste à payer.",
              "Un code de vérification et un QR code : en le scannant, on ouvre la page de vérification SmartSchool, qui confirme « Reçu authentique » et affiche les vraies informations.",
              "Cachet et signature de l’école, filigrane à son nom.",
              "Le reçu peut aussi être vérifié en saisissant son numéro sur la page de vérification.",
              "Le parent retrouve l’historique de ses paiements et de ses reçus dans son espace.",
            ],
            shots: [
              shot("33-le-recu-de-paiement-pdf-coordonnees.webp", 1000, 1419, "Le reçu de paiement (PDF) — coordonnées masquées", { bare: true }),
              shot("33-la-page-de-verification-ouverte-par.webp", 560, 900, "La page de vérification ouverte par le QR code", { bare: true }),
            ],
          }),
          fiche({
            number: "34",
            title: "L’encaissement de toute une classe",
            summary: "Une classe entière encaissée sur un seul écran, sans doublon",
            without: "Quand une classe paie le même frais (examen, sortie), le caissier fait la tournée avec une liste papier et coche au stylo.",
            risks: [
              "Un élève encaissé deux fois.",
              "Des élèves oubliés.",
            ],
            with: [
              "La saisie des paiements de toute une classe sur un seul écran, avec le mode de paiement et la référence.",
              "Ce que chaque élève a déjà réglé s’affiche avant la saisie, pour ne jamais encaisser deux fois le même frais.",
            ],
            shots: [
              shot("34-encaissement-encaisser-une-classe.webp", 1160, 842, "Encaissement › Encaisser une classe"),
            ],
          }),
          fiche({
            number: "35",
            title: "La caisse et l’historique des paiements",
            summary: "Ce qui est entré, par quel moyen, et ce qui est sorti",
            without: "Le cahier de caisse est tenu par une seule personne. Pour savoir combien est entré en Orange Money ce mois-ci, il faut tout additionner.",
            risks: [
              "Des écarts de caisse inexpliqués.",
              "Une seule personne sait vraiment ce qu’il y a dans la caisse.",
            ],
            with: [
              "Total encaissé, total décaissé, solde net, nombre de paiements, factures impayées.",
              "La répartition par mode de paiement : espèces, virement, Orange Money, MTN Money, chèque.",
              "Les derniers paiements, les reçus et soldes par élève, les décaissements et les réductions.",
            ],
            shots: [
              shot("35-encaissement-gestion-des-paiements.webp", 1160, 842, "Encaissement › Gestion des paiements"),
            ],
          }),
          fiche({
            number: "36",
            title: "Les impayés et les relances",
            summary: "Savoir qui doit quoi, depuis quand, et relancer en un clic",
            without: "Le comptable parcourt le cahier pour trouver qui n’a pas payé, puis appelle les parents un par un — ou renvoie les enfants à la maison.",
            risks: [
              "Des millions jamais recouvrés, faute de suivi.",
              "Des relances oubliées, ou adressées au mauvais parent.",
              "Des tensions avec les familles.",
            ],
            with: [
              "La liste de tous les impayés : élève, classe, type de frais, parent et téléphone, montant dû, payé, reste, retard en jours, statut.",
              "Filtres par classe, type de frais et statut ; export CSV.",
              "« Notifier les parents » et « Relancer les impayés » en un clic.",
              "Une messagerie avec les familles consacrée aux paiements : rappels envoyés, réponses des parents, historique par famille.",
            ],
            shots: [
              shot("36-comptabilite-suivi-des-impayes.webp", 1160, 842, "Comptabilité › Suivi des impayés"),
              shot("36-comptabilite-messages-aux-familles.webp", 1160, 842, "Comptabilité › Messages aux familles"),
            ],
          }),
          fiche({
            number: "37",
            title: "Les autres entrées",
            summary: "Les petites ventes encaissées avec la même rigueur que la scolarité",
            without: "Livres, uniformes ou tenues de sport sont vendus « à côté », sans reçu ni trace.",
            risks: [
              "Des recettes qui n’apparaissent nulle part.",
              "Des stocks qui diminuent sans explication.",
            ],
            with: [
              "La vente d’un article à tarif libre à un élève, au prix du moment.",
              "L’argent entre en caisse, séparé de la scolarité, et le total de l’année est suivi.",
            ],
            shots: [
              shot("37-comptabilite-autres-entrees.webp", 1160, 842, "Comptabilité › Autres entrées"),
            ],
          }),
          fiche({
            number: "38",
            title: "Les réinscriptions",
            summary: "Les anciens élèves réinscrits et facturés, classe par classe",
            without: "À la rentrée, on recopie la liste des anciens élèves et on recalcule leurs frais un par un.",
            risks: [
              "Des élèves oubliés dans les listes.",
              "Des frais de réinscription jamais facturés.",
            ],
            with: [
              "La liste, par classe, des élèves admis ou redoublants à réinscrire, et le choix de filière.",
              "« Confirmer » crée le dossier de la nouvelle année et génère les factures des frais obligatoires selon la grille de la classe.",
              "Le paiement suit ensuite le circuit normal de l’encaissement.",
            ],
            shots: [
              shot("38-comptabilite-reinscriptions.webp", 1160, 842, "Comptabilité › Réinscriptions"),
            ],
          }),
          fiche({
            number: "39",
            title: "Les dépenses",
            summary: "Chaque sortie d’argent justifiée et validée",
            without: "Les dépenses sont payées en liquide sur la caisse, avec ou sans facture, et notées quand on y pense.",
            risks: [
              "Des sorties d’argent non justifiées.",
              "Impossible de connaître le vrai résultat de l’école.",
            ],
            with: [
              "Chaque dépense : date, libellé, catégorie (transport, équipement, fournitures, communication…), fournisseur, montant, moyen de paiement.",
              "Un circuit de validation : en attente d’approbation, validée, payée ou rejetée.",
              "Totaux et filtres : aujourd’hui, cette semaine, ce mois, par moyen de paiement (espèces, virement, chèque, mobile money).",
            ],
            shots: [
              shot("39-comptabilite-depenses.webp", 1160, 842, "Comptabilité › Dépenses"),
            ],
          }),
          fiche({
            number: "40",
            title: "Les salaires et la paie",
            summary: "Une paie juste, calculée avec les heures, les primes, les avances et les absences",
            without: "La paie est calculée sur un cahier ou dans Excel ; les avances sont notées sur des bouts de papier, et les heures des vacataires sont recomptées chaque mois.",
            risks: [
              "Des avances oubliées au moment de payer.",
              "Des erreurs sur les heures des enseignants payés à l’heure.",
              "Des contestations sans justificatif.",
            ],
            with: [
              "Le personnel et son mode de rémunération : mensuel fixe, ou à l’heure — au collège et au lycée, le salaire se calcule sur les heures de l’emploi du temps.",
              "« Préparer la paie » : jour de paie, reste à verser, déjà payé, salaires à compléter.",
              "Net à payer = salaire + primes − absences non justifiées − avances déjà versées.",
              "Primes et avances enregistrées une fois, déduites automatiquement.",
              "Bulletins de paie et historique des salaires ; chaque enseignant retrouve ses fiches de paie dans son espace.",
            ],
            shots: [
              shot("40-salaires-preparer-la-paie.webp", 1160, 842, "Salaires › Préparer la paie"),
              shot("40-salaires-personnel-et-remuneration.webp", 1160, 842, "Salaires › Personnel et rémunération"),
            ],
          }),
          fiche({
            number: "41",
            title: "Le tableau de bord financier",
            summary: "La santé financière de l’école, sans attendre le bilan",
            without: "Le fondateur demande au comptable « combien on a », et attend la fin du mois pour une réponse approximative.",
            risks: [
              "Des difficultés de trésorerie découvertes trop tard.",
              "Des décisions prises sans chiffres fiables.",
            ],
            with: [
              "Total encaissé, total dépensé, solde disponible, autres entrées.",
              "La courbe des entrées et des sorties mois par mois, les modes d’encaissement, le recouvrement classe par classe.",
              "Période au choix : année, trimestre, mois ou dates personnalisées.",
            ],
            shots: [
              shot("41-comptabilite-tableau-de-bord-financier.webp", 1160, 842, "Comptabilité › Tableau de bord financier"),
            ],
          }),
          fiche({
            number: "42",
            title: "Les rapports et les exports",
            summary: "Les rapports du mois prêts à imprimer, sans les rédiger",
            without: "Les rapports pour le fondateur, les associés ou les partenaires sont faits à la main, à partir des cahiers.",
            risks: [
              "Des rapports tardifs, ou faux.",
              "Des chiffres impossibles à vérifier.",
            ],
            with: [
              "Rapport mensuel : encaissements, dépenses, solde net, impayés restants, détail par classe et historique des transactions ; rapport annuel et clôture annuelle.",
              "Rapport de caisse journalier, rapport mensuel, rapport par classe.",
              "Impression en PDF et export CSV, lisible dans Excel.",
            ],
            shots: [
              shot("42-rapports-rapport-financier-mensuel-aout-2026.webp", 1160, 842, "Rapports › Rapport financier mensuel (août 2026)"),
              shot("42-rapports-exports-rapport-journalier.webp", 1160, 842, "Rapports › Exports — rapport journalier"),
            ],
          }),
        ],
      },
      {
        title: "Les espaces de chacun",
        lead: "Enseignants, parents, élèves et personnel ont chacun leur espace : ils y trouvent ce qui les concerne, et seulement cela.",
        modules: [
          fiche({
            number: "43",
            title: "L’espace enseignant",
            summary: "Tout ce dont l’enseignant a besoin, sur son téléphone",
            without: "L’enseignant reçoit son emploi du temps sur papier et ses listes de classe photocopiées ; pour la moindre information, il passe au bureau.",
            risks: [
              "Des informations qui ne lui parviennent pas, ou trop tard.",
              "Du temps perdu en allers-retours et en recopies.",
            ],
            with: [
              "Vue d’ensemble : ses classes, ses matières, ses heures par semaine, ses élèves et ses affectations.",
              "Son emploi du temps, ses classes, la saisie des notes, ses séances (avec présents, absents et retards) et l’appel.",
              "Les devoirs avec pièces jointes, le dépôt de ses sujets d’examen et leur statut, les messages de l’administration, les événements et les activités.",
              "« Mes paiements » : ses fiches de paie.",
              "Il n’a accès ni à l’administration ni à la comptabilité de l’école.",
            ],
            shots: [
              shot("43-espace-enseignant-vue-ensemble.webp", 1200, 900, "Espace enseignant › Vue d’ensemble"),
              shot("43-espace-enseignant-mon-emploi-du-temps.webp", 1200, 900, "Espace enseignant › Mon emploi du temps"),
              shot("43-espace-enseignant-mes-seances-historique.webp", 1200, 900, "Espace enseignant › Mes séances — historique"),
              shot("43-espace-enseignant-devoirs.webp", 1200, 900, "Espace enseignant › Devoirs"),
            ],
          }),
          fiche({
            number: "44",
            title: "L’espace parent",
            summary: "Suivre la scolarité de ses enfants sans se déplacer",
            without: "Le parent doit se rendre à l’école pour savoir si son enfant vient en classe, ce qu’il a eu en composition et ce qu’il reste à payer.",
            risks: [
              "Un parent informé trop tard des absences ou des mauvaises notes.",
              "Des déplacements et des files d’attente.",
              "Des désaccords sur les paiements.",
            ],
            with: [
              "Un tableau de bord par enfant : moyenne, assiduité, paiements.",
              "Notes, bulletins, absences jour par jour, emploi du temps, devoirs, fournitures, photos, événements et activités.",
              "La situation financière : total facturé, payé et restant, factures et échéancier, historique des paiements et des reçus.",
              "Une messagerie avec l’école, et l’envoi de la photo de l’enfant.",
              "Un seul compte pour tous ses enfants inscrits.",
            ],
            shots: [
              shot("44-espace-parent-tableau-de-bord-moyenne.webp", 1200, 900, "Espace parent › Tableau de bord — moyenne générale et moyennes par matière"),
              shot("44-espace-parent-bulletin-du-trimestre.webp", 1200, 900, "Espace parent › Bulletin du trimestre"),
              shot("44-espace-parent-paiements.webp", 1200, 900, "Espace parent › Paiements"),
              shot("44-espace-parent-presences-et-absences.webp", 1200, 900, "Espace parent › Présences et absences"),
            ],
          }),
          fiche({
            number: "45",
            title: "L’espace élève",
            summary: "L’élève suit sa propre scolarité",
            without: "L’élève recopie l’emploi du temps, oublie les devoirs, et ne découvre sa moyenne qu’en recevant le bulletin.",
            risks: [
              "Des devoirs oubliés.",
              "Un élève qui ne sait pas où il en est avant qu’il soit trop tard.",
            ],
            with: [
              "Ses cours du jour, sa moyenne, ses absences, son taux de présence.",
              "Ses notes, son bulletin par trimestre, son emploi du temps, ses absences, sa scolarité (factures et paiements).",
              "Les devoirs, les messages, les fournitures, les ressources pédagogiques, les événements et les activités.",
              "Il consulte : il ne modifie rien, et ne voit que ce qui le concerne.",
            ],
            shots: [
              shot("45-espace-eleve-tableau-de-bord.webp", 1180, 900, "Espace élève › Tableau de bord"),
              shot("45-espace-eleve-mes-notes-matiere-par.webp", 1180, 900, "Espace élève › Mes notes, matière par matière"),
              shot("45-espace-eleve-bulletin-du-trimestre.webp", 1180, 900, "Espace élève › Bulletin du trimestre"),
            ],
          }),
          fiche({
            number: "46",
            title: "Les espaces du personnel",
            summary: "Bibliothèque, informatique, secrétariat : chacun son outil de travail",
            without: "Le bibliothécaire tient un cahier de prêts, l’informaticien note les pannes sur des papiers, le secrétariat cherche les dossiers dans les armoires.",
            risks: [
              "Des livres prêtés et jamais rendus.",
              "Des pannes oubliées, du matériel perdu.",
              "Des dossiers introuvables.",
            ],
            with: [
              "Bibliothèque : ouvrages et exemplaires, prêts en cours, retards, et « Envoyer les rappels » en un clic.",
              "Informatique : inventaire du parc, équipements en panne, tickets, salles informatiques.",
              "Secrétariat et scolarité : recherche des dossiers d’élèves (nom, prénom, matricule), classes, enseignants, présence globale.",
              "Surveillance : voir « La discipline et la surveillance ».",
              "Chacun travaille dans son espace, sans accès à l’administration générale.",
            ],
            shots: [
              shot("46-espace-bibliothecaire.webp", 1440, 900, "Espace bibliothécaire"),
              shot("46-espace-informaticien-indicateurs-du-parc.webp", 1440, 348, "Espace informaticien — indicateurs du parc"),
              shot("46-espace-secretariat-et-scolarite-indicateurs-et.webp", 1440, 410, "Espace secrétariat et scolarité — indicateurs et dossiers récents"),
            ],
          }),
        ],
      },
      {
        title: "Mise en place, sécurité et accès",
        lead: "Démarrer vite avec les données existantes, régler SmartSchool aux règles de l’école, et protéger ce qui doit l’être.",
        modules: [
          fiche({
            number: "47",
            title: "L’inscription de l’établissement et la connexion",
            summary: "Une école inscrite en trois étapes, et un accès simple pour chacun",
            without: "Mettre en place un logiciel suppose souvent un installateur, un serveur dans l’école et des semaines d’attente.",
            risks: [
              "Des démarrages qui n’aboutissent jamais.",
              "Des mots de passe partagés entre plusieurs personnes.",
            ],
            with: [
              "Inscription en ligne en trois étapes — établissement, administrateur, mot de passe — vérifiée par l’équipe SmartSchool avant activation.",
              "Connexion avec un identifiant, un e-mail ou un numéro de téléphone.",
              "Enseignants et parents se connectent avec leur téléphone, leur e-mail ou leur matricule ; un code d’établissement les oriente s’ils ont des liens avec plusieurs écoles.",
              "Chacun n’accède qu’aux données de l’établissement auquel il se connecte : les données de chaque école restent séparées.",
            ],
            shots: [
              shot("47-inscrire-son-etablissement.webp", 1440, 900, "Inscrire son établissement"),
              shot("47-connexion-des-enseignants-et-des-parents.webp", 840, 900, "Connexion des enseignants et des parents"),
            ],
          }),
          fiche({
            number: "48",
            title: "L’identité, l’apparence et le calendrier de l’école",
            summary: "SmartSchool aux couleurs, au rythme et aux horaires de l’école",
            without: "Chaque document est mis en forme à la main ; les dates des trimestres et des vacances circulent sur papier.",
            risks: [
              "Des documents sans en-tête officiel, faciles à imiter.",
              "Des dates de trimestre différentes selon les services.",
            ],
            with: [
              "Identité : nom, type (public, privé, franco-arabe), cycles — maternelle comprise —, logo, cachet officiel, coordonnées et code de connexion de l’établissement.",
              "Apparence : thèmes, couleurs, police.",
              "Années scolaires, découpage en trimestres ou en semestres, vacances.",
              "Horaires : début et fin des cours, durée d’un cours, une ou plusieurs pauses, seuils de retard et d’absence, jours ouvrés.",
            ],
            shots: [
              shot("48-parametres-identite-de-etablissement.webp", 1160, 814, "Paramètres › Identité de l’établissement"),
              shot("48-parametres-annees-et-trimestres.webp", 1160, 814, "Paramètres › Années et trimestres"),
              shot("48-parametres-emploi-du-temps-et-horaires.webp", 1160, 814, "Paramètres › Emploi du temps et horaires"),
            ],
          }),
          fiche({
            number: "49",
            title: "Les réglages financiers",
            summary: "La devise, les moyens de paiement et les règles financières de l’école",
            without: "Les règles — pénalités de retard, réductions pour fratrie, moyens de paiement acceptés — changent selon la personne au guichet.",
            risks: [
              "Des réductions accordées sans règle.",
              "Des moyens de paiement non suivis.",
            ],
            with: [
              "Devise (franc guinéen, franc CFA, euro, dollar) et fréquence de paiement par défaut.",
              "Les modes de paiement acceptés, en liste modifiable.",
              "Types de frais, pénalités, réductions, salaires, et la sécurité des reçus.",
            ],
            shots: [
              shot("49-parametres-finance-et-comptabilite.webp", 1160, 814, "Paramètres › Finance et comptabilité"),
            ],
          }),
          fiche({
            number: "50",
            title: "La sécurité et les accès",
            summary: "Chacun voit ce qui le concerne, et chaque action laisse une trace",
            without: "Tout le monde ouvre les mêmes cahiers, ou le même ordinateur avec le même mot de passe.",
            risks: [
              "Des données confidentielles (salaires, notes, paiements) lues par n’importe qui.",
              "Des modifications sans auteur connu.",
            ],
            with: [
              "Des rôles et des permissions : chaque rôle a son espace ; la matrice peut retirer un accès, jamais en accorder un en douce.",
              "Une politique de mots de passe, la gestion des sessions et un journal d’audit.",
              "Les données de chaque école sont isolées de celles des autres écoles.",
            ],
            shots: [
              shot("50-parametres-securite-et-gestion-des-acces.webp", 1160, 814, "Paramètres › Sécurité et gestion des accès"),
            ],
          }),
          fiche({
            number: "51",
            title: "L’import et l’export des données",
            summary: "Démarrer avec les listes existantes, et repartir avec ses données",
            without: "Passer à un logiciel fait peur : il faudrait ressaisir des centaines d’élèves à la main.",
            risks: [
              "Des semaines de ressaisie, et autant d’erreurs.",
              "Des données prisonnières d’un logiciel.",
            ],
            with: [
              "Import des élèves depuis un fichier CSV, à partir d’un modèle fourni : chaque élève est placé dans sa classe et reçoit son matricule ; les frais suivent le choix inscription ou réinscription. Les parents s’ajoutent ensuite.",
              "Export en CSV, qui s’ouvre directement dans Excel : élèves, classes, notes et bulletins, paiements.",
              "Les fichiers ne contiennent que les données de l’établissement.",
            ],
            shots: [
              shot("51-parametres-import-export.webp", 1160, 814, "Paramètres › Import / Export"),
            ],
          }),
          fiche({
            number: "52",
            title: "Sur téléphone, tablette et ordinateur",
            summary: "Les mêmes fonctions, adaptées à chaque écran",
            without: "Les informations sont dans un bureau, sur un cahier ou un seul ordinateur.",
            risks: [
              "Rien n’est consultable dès qu’on quitte l’école.",
            ],
            with: [
              "SmartSchool s’utilise sur téléphone, tablette et ordinateur, avec un menu adapté à chaque écran.",
              "Il s’installe comme une application, avec une icône sur l’écran d’accueil.",
              "Le directeur en voyage, le parent au travail, l’enseignant en classe : chacun accède à son espace.",
            ],
            shots: [
              shot("52-espace-parent-sur-telephone-accueil-menu.webp", 1500, 1053, "L’espace parent sur téléphone : accueil, menu, situation de l’enfant", { bare: true }),
            ],
          }),
          fiche({
            number: "53",
            title: "Quand Internet est coupé",
            summary: "Continuer à travailler sans connexion, puis tout synchroniser",
            badge: "En cours de mise en service",
            without: "Un logiciel en ligne s’arrête dès que la connexion tombe — et les coupures sont fréquentes.",
            risks: [
              "Plus d’encaissement ni d’appel pendant les coupures.",
              "Un retour au papier, puis une double saisie.",
            ],
            with: [
              "Une application installée sur les ordinateurs de l’école : chaque poste travaille avec ou sans Internet, sur une base de données locale.",
              "Au retour de la connexion, les postes se synchronisent seuls avec le serveur.",
              "La page « Synchronisation » liste les postes installés ; les rares modifications qui n’ont pas pu être fusionnées automatiquement y attendent le choix de l’administration.",
              "Cette fonction est développée ; sa mise en service est en cours. Demandez sa disponibilité pour votre école.",
            ],
            shots: [
              shot("53-synchronisation-des-postes-de-ecole.webp", 1160, 814, "Synchronisation des postes de l’école"),
            ],
          }),
        ],
      },
    ],
    note: "Les captures viennent de SmartSchool, dans un établissement de démonstration peuplé d’élèves fictifs : les numéros de téléphone et les adresses e-mail y sont masqués, et les notes, les bulletins et les incidents montrés sont des données de démonstration. Le catalogue décrit les fonctions disponibles en décembre 2026.",
  },

  cta: {
    label: "Demander une démonstration",
    title: ["Pilotez votre école.", "Simplement."],
    text: "Élèves, enseignants, finances, évaluations, vie scolaire et administration : un seul logiciel, un espace pour chacun, sur ordinateur comme sur téléphone.",
  },

  brochure: { href: "/fiches/smartschool-catalogue-des-fonctionnalites.pdf", size: "11,8 Mo" },
};
