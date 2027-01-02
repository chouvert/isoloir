# Sujets émergents

Registre tenu par la mise à jour hebdomadaire (`CLAUDE.md`, « Mise à jour hebdomadaire ») : chaque
information retenue dans la veille reçoit un sujet, et ce tableau compte les sujets semaine après semaine.
Il sert à décider quand proposer une évolution du référentiel, sans refaire les recherches.
Spec : `docs/superpowers/specs/2026-11-07-veille-hebdomadaire-design.md`, § 3.

## Déclencheurs d'une proposition

- **Sujet nouveau** : non couvert, abordé par au moins 3 candidats, ou par 2 candidats deux semaines de suite.
- **Dilemme qui ne départage plus** : tous les candidats inclus sauf un sur la même option, ou plus des deux
  tiers en `pas de position` après le 2027-01-15.
- **Question dépassée** : rendue sans objet par un événement (réforme votée, décision de justice…).
- **Nouveau thème** : seulement si un sujet ne relève d'aucun des 9 thèmes ; la proposition inclut alors la
  modification du budget de points du parcours (`scripts/lib/parcours.mjs`) et de ses tests.

Au plus un changement de référentiel par semaine, dans une PR « Référentiel : … ». Un sujet refusé par Julien
est noté « refusé le AAAA-MM-JJ » dans la colonne décision et n'est plus proposé sauf fait nouveau.

## Registre

| sujet | thème | semaines | candidats | couvert par | décision |
|-------|-------|----------|-----------|-------------|----------|
| Mix électrique et sortie du nucléaire (calendrier du 100 % renouvelables) | env | 2026-S45 | Mélenchon | D-env-electricite, Q-env-nuc, Q-env-renouv | |
| Règle verte dans la Constitution | env | 2026-S45 | Mélenchon | D-env-rythme, Q-instit-constit | |
| Service national ou conscription | europe | 2026-S45, 2026-S46, 2026-S48 | Mélenchon (S45) ; Philippe (S46 : service militaire volontaire, écart avec un service obligatoire) ; S48 : Philippe (service national « obligatoire et universel », 250 000 réservistes) | non couvert |  |
| Objectif de dépenses militaires de l'OTAN (5 % du PIB) | europe | 2026-S45 | Mélenchon | Q-europe-defense | |
| Effort de défense : massification, armements européens | europe | 2026-S46 | Philippe | D-europe-defense, Q-europe-defense | |
| Moratoire sur des règles européennes | europe | 2026-S45 | Mélenchon | D-europe-regles, Q-europe-traites | |
| Avenir institutionnel de la Nouvelle-Calédonie | instit | 2026-S45 | Mélenchon | non couvert | |
| Pétitions citoyennes débattues au Parlement | instit | 2026-S45 | Mélenchon | Q-instit-referend | |
| Prévention et dépistage des cancers, santé environnementale | sante | 2026-S45, 2026-S49 | Batho (parti : Génération écologie) ; S49 : Attal (fonds de prévention financé par les taxes sur le tabac et l'alcool, dépistage du cancer du poumon, essais cliniques en 90 jours) | non couvert | |
| Effectifs de la fonction publique (recrutements ou suppressions de postes) | eco | 2026-S46, 2026-S47, 2026-S48, 2026-S50 | Roussel (+500 000), Tondelier (+250 000 à 350 000), Zemmour (−800 000), Attal (−100 000), Mélenchon (22 Md€ pour les services publics) ; déjà dans les fiches Philippe, Retailleau ; S47 : Philippe (−250 000 sur le quinquennat, confirmé), Villepin (« rénovation de la fonction publique », fiche à rédiger) ; S48 : Lisnard (réduction nette d'environ 400 000 postes) ; S50 : Lisnard (750 000 postes en moins dont 300 000 agents réaffectés, soit −450 000), Retailleau (programme : non-remplacement et IA dans l'État) | non couvert (en partie D-eco-dette, Q-eco-deficit) | déclencheur « sujet nouveau » atteint : PR « Référentiel : effectifs de la fonction publique » (2026-11-14) |
| Orientation scolaire et voie professionnelle (collège unique, bac pro) | educ | 2026-S46 | Philippe (orientation dès la 5e), Zemmour (fin du collège unique), Mélenchon (bac pro en 4 ans) | non couvert | déclencheur atteint, reporté (un changement de référentiel par semaine) ; PR « Référentiel » proposée en 2026-S47 |
| Plan d'investissement de transition chiffré et taxes sur les secteurs émetteurs | env | 2026-S46 | Glucksmann | D-env-rythme, Q-env-climat | |
| Taxation des très grands patrimoines | eco | 2026-S46 | Glucksmann | Q-eco-patrimoine | |
| Épargne réglementée fléchée (livret de souveraineté) | eco | 2026-S46 | Glucksmann | non couvert | |
| Loi de programmation écologique | env | 2026-S46 | Glucksmann | non couvert | |
| « République écologique » dans la Constitution | instit | 2026-S46 | Glucksmann | Q-instit-constit | |
| Concentration des médias | instit | 2026-S46, 2026-S47 | Glucksmann (S46, entretien non lu) ; Tondelier (S47, plafond de titres et de chaînes par groupe) | non couvert | |
| Salaire et recrutement des enseignants | educ | 2026-S46 | Philippe, Attal, Roussel, Glucksmann | D-educ-niveau, Q-educ-enseign | |
| Évaluations, fondamentaux, autonomie des établissements | educ | 2026-S46 | Philippe, Lisnard | D-educ-niveau | |
| Organisation du ministère (ministère du savoir) | educ | 2026-S46 | Lisnard | non couvert | |
| Parcoursup et sélection à l'université | educ | 2026-S46, 2026-S47, 2026-S48, 2026-S50 | Glucksmann (S46) ; Philippe (S47 : « assumer la sélection à l'université ») ; S48 : Retailleau (suppression de Parcoursup, dépêche AFP non lue) ; S50 : Retailleau (livret Enseignement supérieur lu : suppression de Parcoursup) | Q-educ-univ |  |
| Mixité sociale dans l'enseignement privé | educ | 2026-S46 | Glucksmann | non couvert | |
| Téléphone portable à l'école | educ | 2026-S46 | Philippe | non couvert | |
| Prisons et exécution des peines | secu | 2026-S46, 2026-S48 | Philippe, Zemmour, Attal ; S48 : Philippe (30 000 places) | D-secu-budget, Q-secu-justice |  |
| Magistrats, greffiers, juges de paix | secu | 2026-S46, 2026-S50 | Tondelier, Philippe ; S50 : Attal (« Recruter 3 000 magistrats et greffiers », titre de mesure) | D-secu-budget, Q-secu-justice | |
| Effectifs de police et de gendarmerie | secu | 2026-S46 | Roussel, Glucksmann | D-secu-budget, Q-secu-effectifs | |
| LBD et polices municipales | secu | 2026-S46 | Roussel | non couvert | |
| Déserts médicaux : installation, délégation de tâches | sante | 2026-S46, 2026-S48 | Tondelier, Zemmour ; S48 : Philippe (semaine de solidarité, régulation en dernier recours) | D-sante-deserts, Q-sante-acces |  |
| Retraites : âge, durée, capitalisation | social | 2026-S46, 2026-S47, 2026-S48, 2026-S50, 2026-S51 | Philippe, Lisnard (S46) ; Le Pen (capitalisation obligatoire, départ de 60 à 62 ans), Philippe (livret du 2026-11-18), Lisnard (tribune non lue) (S47) ; S48 : Lisnard (tribune lue : capitalisation collective obligatoire), Attal (durée de cotisation plutôt qu'âge légal, page non lue) ; S50 : Retailleau (programme : mesures d'âge et capitalisation), Lisnard (capitalisation, environ 40 % des retraites à terme), Attal (moitié de l'intéressement vers l'épargne retraite, titre) ; S51 : Lisnard (meeting de Lyon : étage de capitalisation « obligatoire et individuel », choix de l'âge de départ) | D-social-retraites, Q-social-retraite |  |
| Gestion des retraites par les partenaires sociaux | social | 2026-S46 | Philippe | non couvert | |
| Chômage et RSA, apprentissage | social | 2026-S46 | Philippe, Zemmour | D-social-chomage, Q-social-chomage | |
| Congés et temps partiel après une naissance | social | 2026-S46 | Philippe | Q-social-famille | |
| Salaire net : financement de la protection sociale | eco | 2026-S46 | Philippe | D-eco-pouvoir-achat, Q-social-smic | |
| Aides énergie aux ménages (chèque, électrification, véhicule électrique) | env | 2026-S46 | Glucksmann, Philippe | D-eco-pouvoir-achat (en partie) | |
| Nucléaire et renouvelables | env | 2026-S46 | Philippe | D-env-electricite, Q-env-nuc, Q-env-renouv | |
| Prix du carbone aux frontières | env | 2026-S46 | Philippe | non couvert | |
| Agences de l'État et normes | eco | 2026-S46 | Philippe | non couvert | |
| Innovation, IA, agence de recherche de rupture | eco | 2026-S46, 2026-S47, 2026-S48, 2026-S50 | Lisnard ; S47 : Tondelier (IA et droits d'auteur) ; S48 : Attal (plan IA, puissance de calcul européenne, tuteur IA), Dupont-Aignan (fonds souverain pour l'IA, préférence nationale dans les marchés publics), Philippe (assistant IA en santé, services publics) ; S50 : Attal (plan IA et salaires, page non lue), Retailleau (IA dans l'État, livret IA) | Q-eco-ia | déclencheur « sujet nouveau » atteint (S48 : au moins 3 candidats) : PR Référentiel (2026-11-28) |
| Niveau de l'immigration et référendum migratoire | immig | 2026-S46 | Zemmour | Q-immig-niveau, Q-instit-referend | |
| Ukraine : vote des populations sur les frontières | europe | 2026-S46 | Mélenchon | Q-europe-ukraine | |
| Services publics de proximité (guichet à 15 minutes) | instit | 2026-S46 | Tondelier | non couvert | |
| Culture | non classé | 2026-S46, 2026-S47 | Tondelier (S46 : propositions non lues ; S47 : livret lu, +1 Md€ pour la culture) | non couvert | |
| Régularisation des travailleurs sans papiers | immig | 2026-S47 | Glucksmann (proposition de loi PS reprise dans son programme) | D-immig-travail | |
| Vidéoprotection algorithmique et reconnaissance faciale | secu | 2026-S47 | Philippe | non couvert | |
| Aides à la famille et à la naissance (allocation dès le premier enfant, prêt à taux zéro) | social | 2026-S47, 2026-S48, 2026-S50, 2026-S52 | Philippe ; S48 : Attal (1 000 € par nouveau-né, livret garde d'enfant, pensions alimentaires ; pages en partie non lues) ; S50 : Lisnard (relance de la politique familiale, déplafonnement du quotient familial, accueil, logement familial), Retailleau (« revenu familial » remplaçant 12 dispositifs, doublé au troisième enfant, congé de naissance de six mois ; « pacte famille »), Attal (page « 1 000 € de l'État à chaque nouveau-né » modifiée) ; S52 : Retailleau (livret Famille lu en entier : revenu familial de 240 € par enfant dès le premier, conditionné à cinq ans d'activité ; congé de naissance jusqu'aux six mois de l'enfant à 70 % du salaire) | Q-social-famille | déclencheur « sujet nouveau » atteint : PR « Référentiel : politique familiale » (2026-12-12) |
| Zéro artificialisation nette | env | 2026-S47, 2026-S53 | Philippe (suppression) ; S53 : Retailleau (suppression, livret Agriculture lu) | non couvert | deux candidats, semaines non consécutives : déclencheur non atteint |
| Pauvreté : garantie d'autonomie, blocage des prix et des loyers | social | 2026-S47, 2026-S48 | Mélenchon (plan de LFI) ; S48 : Mélenchon (plan lu : garantie d'autonomie, interdiction des coupures d'énergie) | D-eco-pouvoir-achat (en partie) |  |
| Relocalisation industrielle par filière (textile) | eco | 2026-S47 | Mélenchon (plan de LFI) | non couvert | |
| Intelligence artificielle et droits d'auteur | eco | 2026-S47 | Tondelier (livret culture) | Q-eco-ia | |
| Secret de l'instruction et médias | secu | 2026-S48 | Le Pen (sanctionner le recel de violation du secret par les médias) | non couvert | |
| Vaccinations obligatoires (papillomavirus) | sante | 2026-S48, 2026-S49 | Philippe ; S49 : Attal (vaccination obligatoire de 11 à 14 ans, filles et garçons) | non couvert | deux candidats, mais un seul par semaine : déclencheur non atteint |
| Équilibre de l'Assurance maladie, dépassements d'honoraires | sante | 2026-S48 | Philippe | non couvert | |
| État-providence climatique (congé climatique, catastrophes naturelles) | env | 2026-S48 | Tondelier (journal de campagne ; livret non lu) | D-env-rythme (en partie) | |
| Prix de l'électricité et des carburants plafonnés ou stables | env | 2026-S48 | Attal (prix de l'électricité stables cinq ans), Mélenchon (carburant plafonné à 1,70 €) | D-eco-pouvoir-achat (en partie) | |
| Défense européenne (dôme antimissile, parapluie nucléaire) | europe | 2026-S48 | Attal | D-europe-defense | |
| Politique étrangère, Russie, francophonie | europe | 2026-S48 | Dupont-Aignan (parti) | Q-europe-ukraine (en partie) | |
| Sortie de la PAC, prix agricoles garantis | env | 2026-S48 | Dupont-Aignan (parti) | non couvert | |
| Conseil des territoires, pouvoir des élus locaux | instit | 2026-S48 | Glucksmann (article non lu), Attal (suppression d'un échelon) | D-instit-participation (en partie) | |
| Taille du gouvernement | instit | 2026-S48 | Lisnard | non couvert | |
| Naturalisation et nationalité non automatique ; déchéance de nationalité | immig | 2026-S48, 2026-S51 | Philippe ; S51 : Lisnard (déchéance étendue aux crimes et délits graves et répétés des naturalisés récents, RTL et meeting de Lyon) | Q-immig-nation | |
| Investissement des communes | eco | 2026-S48 | Roussel (article non lu) | non couvert | |
| Reconnaissance de l'État de Palestine | europe | 2026-S49 | Le Pen (revenir sur la reconnaissance tant que le Hamas gouverne) | non couvert | |
| Accession à la propriété et fiscalité immobilière (plus-values, statut du bailleur) | social | 2026-S49 | Attal (Fédération française du bâtiment) | Q-social-logement (en partie) | |
| Sortie de l'OTAN et aide à l'Ukraine dans l'accord LFI – Écologistes | europe | 2026-S49 | Mélenchon (accord de coalition, à ratifier) ; Tondelier (signataire, retrait prévu) | D-europe-defense, Q-europe-ukraine | |
| Proportionnelle aux élections législatives | instit | 2026-S50 | Glucksmann (votée avant toute dissolution) | D-instit-participation, Q-instit-scrutin | |
| Référendums réguliers et consultations citoyennes (votations) | instit | 2026-S50 | Philippe (votations annuelles, article 11 bis), Glucksmann (référendum d'initiative citoyenne et délibératif), Lisnard (référendum d'initiative populaire sur le modèle suisse), Attal (référendums, titre de mesure) | D-instit-participation, Q-instit-referend | |
| Assurance maladie : mise en concurrence avec des assureurs | sante | 2026-S50 | Lisnard (libre choix « dès le premier euro » dans un panier de soins garanti, France 2) | non couvert | |
| Immigration de travail : système à points, métiers en tension | immig | 2026-S50 | Retailleau (système à points, quotas, saisonniers), Villepin (contrats territoriaux sur les métiers en tension) | D-immig-travail | |
| Libre choix de l'école, carte scolaire, financement par élève | educ | 2026-S50 | Lisnard (abrogation de la carte scolaire, crédit scolarité) | D-educ-niveau (en partie) | |
| Violences sexuelles sur les enfants ; protection de l'enfance | secu | 2026-S50, 2026-S51 | Attal (plan du 2026-12-11, page non lue) ; S51 : Retailleau (thème « Protéger nos enfants » du 2026-12-15 : contrôle annuel des adultes au contact d'enfants, prévention du passage à l'acte, aide sociale à l'enfance) | non couvert | 2 candidats, un par semaine : déclencheur non atteint selon la lecture retenue (voir PR 2026-S51, « À arbitrer ») |
| Laïcité (loi de 1905) | instit | 2026-S50 | Attal (vidéo du 2026-12-09, page non lue) | non couvert | |
| Temps de travail : fin des 35 heures, durée négociée dans l'entreprise | social | 2026-S52 | Philippe (fin des 35 heures par accord d'entreprise, tournée dans le Nord, AFP) ; Retailleau (titre d'un entretien relayé par LR, « 30 minutes de travail en plus par jour ne vont tuer personne. », 2026-12-02, page non lue) | non couvert | deux candidats la même semaine : déclencheur non atteint |
| Police : réorganisation et contrôle des abus ; présomption de légitime défense des forces de l'ordre | secu | 2026-S52 | Mélenchon (entretien au Grand Continent du 2026-12-21, rapporté par LCP : police « profondément rééduquée et réorganisée », critique de la présomption de légitime défense ; sans mesure précise) | non couvert (en partie Q-secu-effectifs) | |
| Construction de logements (objectif chiffré) | social | 2026-S52 | Philippe (4 millions de logements en dix ans, AFP) | Q-social-logement | |
| Produits phytosanitaires : fin de l'objectif Ecophyto, retour de certains néonicotinoïdes | env | 2026-S53 | Retailleau (livret Agriculture : acétamipride, autorisations au cas par cas, reconnaissance mutuelle des autorisations européennes) | D-env-rythme (en partie) | |
| Politique agricole commune : budget, aides couplées, élargissement à l'Ukraine | env | 2026-S53 | Retailleau (PAC « sanctuarisée », forfait petit agriculteur à 3 000 €, refus de l'Ukraine dans le marché agricole) | non couvert | |
| Gouverner par ordonnances ; durée du mandat présidentiel (septennat) | instit | 2026-S53 | Lisnard (« largement par ordonnances » dès l'été 2027, septennat « renouvelable une fois », Grand Continent via LCP) | Q-instit-constit (septennat) | |
