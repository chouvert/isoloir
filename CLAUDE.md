# Consignes pour Claude — L’Isoloir (présidentielle 2027)

**L’Isoloir** : base Markdown versionnée des candidats à la présidentielle française de 2027 (premier tour le
2027-04-11 selon l’Élysée, décret à paraître ; 18 avril jusqu’au 2026-12-23), destinée à une interface (Astro sur GitHub Pages, à venir) avec un parcours qui aide
l'utilisateur à trouver les candidats proches de ses positions. Propriétaire : Julien (fusionne les PR).
Langue de travail : français.

## Où sont les règles
Ne pas les recopier ici : elles font foi dans les fichiers suivants.
- `README.md` : conventions, règle d'inclusion des candidats, sources, propositions phares.
- `referentiel/dilemmes.md` : 13 dilemmes et **règles de rattachement** (orientation principale,
  départage, position de la campagne, `aucune` / `pas de position`).
- `referentiel/questions.md` (30 questions-clés), `themes.md`, `preoccupations.md`,
  `methode-proximite.md`, `faisabilite.md`, `candidats-inclus.md` (règle : moyenne des sondages ≥ 2 %, depuis le 2026-12-05).
- `candidats/_modele.md` : gabarit. Fiches de référence conformes : `tondelier-marine.md`,
  `ruffin-francois.md`, `roussel-fabien.md`.

## Identité
- Nom : L’Isoloir ; toute interface, page ou visuel suit `identite/charte.md` (neutralité en tête :
  aucune couleur de candidat ou de parti ; couleurs dans `identite/couleurs.json` ; logos dans `identite/`).

## Commandes
```sh
npm install
npm run valider          # contrôle des données (0 erreur exigé)
npm run comparatifs      # régénérer comparatifs/ et donnees/base.json après toute modification de fiche
node --test tests/*.test.mjs   # ou npm test (188 tests)
npm run veille -- --sortie <dossier>   # collecte de veille (le workflow quotidien la lance sur la branche veille)
npm run sondages         # moyenne des sondages (veille/sondages.json) pour le rapport hebdomadaire
cd site && npm install && npm run build   # site Astro (lit donnees/base.json et identite/)
cd site && npm run dev                    # aperçu local sur http://localhost:4321/isoloir/
```

## Site (`site/`)
- Astro statique, publié sur GitHub Pages (`.github/workflows/site.yml`) à chaque fusion sur `main`.
- Ne recopie aucune donnée : tout passe par `site/src/lib/donnees.js` (lecture de `donnees/base.json`).
- Suit `identite/charte.md` et le design system « L’Isoloir » : ordre alphabétique, aucune couleur de candidat,
  polices servies par le site (pas de Google Fonts, rien n'est envoyé à un tiers).
- Parcours « Me situer » : `site/src/scripts/parcours.ts`, qui n'invente aucune règle de calcul et appelle
  `scripts/lib/parcours.mjs`, `proximite.mjs` et `duels.mjs` ; réponses en mémoire seulement (aucun stockage, contrôlé par `npm run valider`).

## Git et GitHub
- Dépôt `chouvert/isoloir`. Une PR par fiche (ou par lot de relecture).
- Travailler dans une worktree : `git fetch origin main` puis `git worktree add -b <branche> <dossier> FETCH_HEAD`
  (`origin/main` n'existe pas localement : utiliser FETCH_HEAD).
- PR via l'API REST : `gh api repos/chouvert/isoloir/pulls -f base=main -f head=<b> -f title=… -f body=…`
  (GraphQL bloqué). Vérifier la CI : `gh api …/commits/<sha>/check-runs`.
- Impossible de supprimer une branche distante (403) : c'est Julien qui le fait.
- Commits signés `-c user.name=Julien -c user.email=julien.terset@gmail.com`.

## Recherche web
- WebFetch n'accepte qu'une URL apparue d'abord dans un résultat de WebSearch.
- fr.wikipedia est bloqué : utiliser en.wikipedia. curl vers les sites de presse ou de partis est refusé
  par le proxy : ne pas contourner ; demander le fichier à Julien (il peut le déposer dans le Project claude.ai).
- WebFetch tronque les longs PDF (≈ 94 000 caractères) : le signaler (« chapitre N non lu »).
- **Documents déposés** (toute session) : dossier Google Drive « Isoloir — sources » (connecteur Google Drive, dossier
  `17TmZ8a3Ot7wowVFimu11rQnJ8UXIn4WS`), **en lecture seule** : ne jamais déplacer, renommer ni supprimer un fichier
  (le connecteur ne le peut pas sur les fichiers de Julien). L'état de lecture est tenu dans le registre
  `veille/drive-lus.md` : un fichier du dossier (sous-dossiers compris) **reste à lire tant que son identifiant Drive
  n'y figure pas**, ou y figure `en cours`, quelle que soit sa date. Lister le dossier, comparer les identifiants au
  registre, lire les fichiers manquants ; chaque fichier lu reçoit une ligne (id, nom, candidat(s), source d'origine,
  état `lu`, `en cours` ou `illisible`, date, PR) dans le commit qui en intègre le contenu. Lecture étalée : `en cours`,
  la note dit ce qui reste. Une session dédiée à un candidat relit aussi les lignes du registre qui le concernent.
  Citer **la source d'origine** (URL, média, date indiqués dans le document), jamais le fichier déposé ; ne jamais
  recopier ces documents dans le dépôt (dossier privé, droits d'auteur).
- Jamais citer une page non lue ; guillemets mot pour mot ; ÉlyséeScope exclu ; agrégateurs
  (votons-2027, repere2027, monvote2027…) seulement pour repérer des sources ou comme relevé signalé.

## Méthode de travail (économe en quota)
1. **Rédaction** : un agent par fiche, au plus deux en parallèle (le quota Pro s'épuise vite).
   Prompt : lire ce fichier, le gabarit, une fiche de référence ; ne toucher que sa fiche ; pas de git ;
   finir par `npm run valider`. Avant d'ouvrir la PR : `npm run comparatifs` et committer le résultat
   (la CI vérifie qu'ils sont à jour).
2. **Vérification indépendante** : un agent neuf qui n'a pas vu la rédaction. Contrôle complet des
   dilemmes, des phares et des attributions (qui parle) ; citations vérifiées par échantillon, contrôle
   complet seulement si l'échantillon révèle des erreurs. Prompt : lire ce fichier, README, `dilemmes.md`,
   `questions.md`, le gabarit, **sans fiche de référence** (la grille suffit) ; rapport sans liste des
   citations exactes (leur nombre seulement). Coût observé : ≈ 165 000 à 205 000 tokens par fiche.
   - **Contrôle rapide** de fiches déjà relues : **un seul agent pour toutes**, qui ne lit que l'en-tête,
     les dilemmes, les phares et les évolutions de chaque fiche (Grep puis Read avec offset/limit), avec
     une ou deux recherches d'actualité par candidat (≈ 120 000 tokens pour quatre fiches).
   - **Fin de vérification** : s'il ne reste que deux ou trois pages à lire (vérificateur coupé par le
     quota, point à confirmer), les lire soi-même (WebSearch puis WebFetch ciblé) plutôt que lancer un agent.
   - Agent coupé par le quota : le reprendre par SendMessage après la remise à zéro, sans en relancer un neuf.
3. **Corrections** : les appliquer soi-même (Edit ciblés) ou par un agent neuf qui ne lit que la fiche
   et la liste des corrections. **Ne pas relancer le rédacteur** (SendMessage recharge toute sa
   conversation, ≈ 300 000 tokens).
4. Arbitrer les points litigieux selon le référentiel, harmoniser entre fiches, ouvrir la PR,
   présenter à Julien les changements de rattachement et de phares (ce sont eux qui changent les scores).

## Mise à jour hebdomadaire
Cette section fait foi pour les tâches planifiées du samedi et du dimanche. Spec :
`docs/superpowers/specs/2026-11-07-veille-hebdomadaire-design.md` ; plan : `docs/superpowers/plans/2026-11-07-veille-hebdomadaire.md`.

**Rattrapage du dimanche** : si une PR « Mise à jour AAAA-Sxx » de la semaine existe (ouverte ou fusionnée), ne rien faire.
Sinon, reprendre depuis la branche `maj-AAAA-Sxx` si elle existe (les candidats déjà commités sont faits), sinon tout faire.

1. **Préparer.** Branche `maj-AAAA-Sxx` depuis `main` (semaine ISO du jour). Lire le journal de la semaine sur la branche
   `veille` (`git fetch origin veille` puis `git show FETCH_HEAD:AAAA-Sxx.md`), et celui de la semaine précédente pour le
   reliquat ; lire `referentiel/candidats-inclus.md` et `referentiel/sujets-emergents.md`. Sources muettes en tête du
   journal : les compenser par une ou deux recherches web chacune. **Candidats sans `programme_url`** : une recherche web
   « programme » + nom + mois chacun (aucune source ne surveille l'apparition de leur programme pour Le Pen, Retailleau
   et Zemmour) ; un programme paru → `programme_url` dans la fiche et source `programme` dans `veille/sources.yml`.
   **Documents déposés** : lire les fichiers du dossier Google Drive « Isoloir — sources » absents de `veille/drive-lus.md`
   (règle « Documents déposés » de la section Recherche web) et les traiter comme des informations du journal (étape 3) ;
   mettre à jour le registre et `veille/a-recuperer.md` (voir étape 6). Beaucoup de fichiers nouveaux : lecture étalée,
   ceux des candidats retenus et liés aux dilemmes d'abord.
2. **Candidats.** Relever les sondages de premier tour de la semaine (institut, dates de terrain, score), les déclarations,
   retraits et primaires ; appliquer la règle d'inclusion du README.
   - Sortie : fiche conservée, `inclus: non`, candidat déplacé dans « Non inclus » de `candidats-inclus.md` avec la raison ;
     statut `retiré` s'il renonce. Seul critère : la moyenne des sondages (≥ 2 %, au moins deux sondages, sans arrondi ;
     README), signalée par `npm run sondages` ; les parlementaires du parti ne comptent plus.
   - Entrée : ajout à `candidats-inclus.md` ; fiche dans une PR séparée la même session si le quota le permet (au plus une
     par semaine), sinon signalée dans la PR et rédigée la semaine suivante. **Pas de fiche** tant que le candidat n'a
     publié ni programme (même partiel) ni site de campagne : « fiche en attente » (README) ; vérifier chaque semaine si
     la condition est remplie.
   - Primaire : le vainqueur reste ou entre, les autres sortent (statut `retiré` s'ils se rallient).
   - **Moyenne des sondages.** Ajouter à `veille/sondages.json` (relevé cumulé, déjà rempli les semaines précédentes) chaque
     sondage de premier tour publié depuis le dernier relevé par un institut reconnu (Ifop, Elabe, Ipsos bva, Odoxa,
     OpinionWay, Toluna Harris Interactive, Cluster17, Verian…), lu sur la notice de la Commission des sondages ou la
     publication de l'institut : institut, commanditaire, terrain, date de publication, échantillon, **une seule hypothèse**
     (celle que l'institut met en avant, sinon la plus proche des candidats retenus) et les scores lus, jamais inventés
     (score illisible : laissé de côté). Puis `npm run sondages` : moyenne simple par candidat sur 30 jours (60 si aucun,
     signalé), arrondie au demi-point, nombre de sondages, « testé dans N sondage(s) seulement » sous la moitié. Recopier
     sa section dans la PR et sa ligne « Résumé » dans le résumé final. Ces chiffres décident de l'inclusion (entrées et
     sorties listées sous le tableau, à appliquer dans les fiches et `candidats-inclus.md`), jamais des positions.
3. **Fiches.** Pour chaque candidat ayant des entrées dans le journal : classer chaque information (nouvelle mesure,
   revirement, annonce dédiée candidate aux phares, sans objet) ; ouvrir au plus **8 liens** retenus, les plus récents et
   les plus importants d'abord (programme, annonce dédiée, revirement), le reste reporté ; appliquer la grille R1 à R5 ;
   `derniere_maj` au jour ; revirement consigné dans « Évolutions ». **Commit après chaque candidat.** Candidat sans entrée :
   ne pas ouvrir sa fiche.
   **Programmes d'abord, hors plafond** : les informations « **Programme** » du journal (page nouvelle, modifiée, apparue,
   blocs communs modifiés) ne comptent pas dans les 8 liens et passent avant le reste. Chaque page est lue en entier ;
   sinon (tronquée, refusée) : le programme du candidat est demandé dans `veille/a-recuperer.md` (une seule ligne par
   candidat, lien direct de la page ou du PDF, dans la limite de 5 demandes de l'étape 6, les programmes d'abord).
   Programme entier nouveau, ou plus de 10 pages nouvelles ou modifiées d'un même candidat : lecture étalée sur plusieurs
   samedis, pages liées aux dilemmes et aux questions-clés d'abord, le reste noté `à relire` ou `non lu`. Mettre à
   jour `programme_lu`, `programme_lu_le` et la section « Couverture du programme » de la fiche (une page lue qui a changé
   depuis, ou lue seulement par extraits, est `à relire`). « Page retirée » : vérifier si la mesure est abandonnée (revirement) ou seulement déplacée.
4. **Sujets.** Attribuer un sujet à chaque information retenue ; mettre à jour `referentiel/sujets-emergents.md`.
5. **Vérification.** Un agent neuf contrôle uniquement les rattachements modifiés, les phares modifiés et les entrées ou
   sorties de candidats (sources lues, règles appliquées). Appliquer ses corrections soi-même.
6. **Clôture.** `npm run valider`, `npm run comparatifs`, `npm test` ; PR « Mise à jour AAAA-Sxx », corps ci-dessous. Semaine
   sans changement : PR quand même, avec le seul état des sources et « Aucun changement cette semaine ».
   **À récupérer** : noter dans `veille/a-recuperer.md` les documents qui n'ont pas pu être lus (PDF tronqué, article
   réservé aux abonnés, page refusée aux robots, source muette depuis au moins 7 jours) **et qui peuvent changer les
   résultats** (programme, annonce dédiée, seule source d'un candidat) ; au plus 5 demandés à la fois, les plus importants
   d'abord. Chaque document a son **lien direct** (URL de la page ou du PDF, pas une page d'accueil ni un résultat de
   recherche) : Julien l'ouvre et l'enregistre sans chercher. Un document reçu passe à `traité` ; un document demandé sans réponse depuis deux samedis est `abandonné`, sauf un
   programme. Le résumé final de la tâche (notification) contient la ligne « Sondages (moyenne de N sondages, du JJ/MM au
   JJ/MM) : … » donnée par `npm run sondages` et se termine par « N document(s) à récupérer » s'il y en a.

**Seconde PR « Référentiel : … »** (au plus une par semaine), si un déclencheur de `sujets-emergents.md` est atteint : depuis
la branche hebdomadaire ; élément rédigé selon les règles de `dilemmes.md` ou `questions.md` ; position ou rattachement sourcé
des candidats inclus ; préoccupation liée si besoin ; gabarit `_modele.md` ; **`referentiel/version.yml` à la date du jour** ;
vérification par un agent neuf centrée sur la neutralité des options. Corps : pourquoi (extrait du registre), l'élément
proposé, le tableau des rattachements, l'effet sur le parcours (les utilisateurs refont le parcours).

**Corps de la PR hebdomadaire** (Julien la lit en 15 minutes ; sans réponse de sa part, les recommandations s'appliquent).
Quatre parties, dans cet ordre, puis les changements à valider :

```markdown
## 1. Candidats retenus et pressentis
Retenus (tous, ordre alphabétique) :
| candidat | parti | critère | changement cette semaine |
Pressentis à surveiller :
| personnalité | situation | à surveiller |
Sondages retenus : institut, commanditaire, dates de terrain, fourchette, lien de la notice.

## Sondages — moyenne
(section produite par `npm run sondages` : tableau candidat / moyenne / sondages, sondages utilisés avec lien, rappel
qu'un sondage n'est pas une prédiction et que la liste se limite aux sondages accessibles en ligne)

## Programmes
| candidat | page | nouvelle ou modifiée | lue | effet sur la fiche |
Programmes non lus en entier (avertissements de `npm run valider`) : candidat, `programme_lu`, ce qui reste (couverture ou demande).

## 2. Sujets émergents
Déclencheurs atteints : sujet, candidats, suite donnée (PR « Référentiel », reporté).
Sujets nouveaux de la semaine :
| sujet | thème | candidats | couvert par |

## 3. Fichiers à stocker dans Google Drive
À ouvrir puis enregistrer en PDF dans le dossier Drive « Isoloir — sources » (le nom du fichier n'a pas d'importance) :
| document | lien | pourquoi | ce qu'on en attend |
Facultatifs (pages non lues, moins importantes) : titre et lien direct.
Documents déposés lus cette semaine (ajoutés à `veille/drive-lus.md`) : titre, source d'origine, fiche(s) concernée(s), état ; restant à lire : titre, ce qui reste.

## 4. Sources lues
| source | pages lues (liens) | ce qui en a été tiré |
Sources muettes : source, muette depuis, compensation.

## 5. Changements à valider
Ce qui modifie les scores : | candidat | dilemme | avant | après | justification | source |
Phares modifiés : | candidat | ancien | nouveau | motif |
À arbitrer : 1. … — recommandation : …   (trois points au plus)

<details><summary>Le reste</summary>
Propositions ajoutées ou précisées par fiche, informations reportées à la semaine suivante, contrôles (`npm run valider`, `npm test`).
</details>
```

## Grille de relecture d'une fiche
- R1 Dilemmes : orientation principale (euros > ordre de présentation ; départage entre plusieurs
  chiffrages) ; autres options mentionnées ; une idée par option ; `aucune` réservé.
- R2 Qui parle : candidat, programme, équipe, parti qui l'a investi (sauf primaire ouverte ou coalition) ;
  élu à titre personnel ou militant local = « (indice : …) » ; « avant la candidature » signalé.
- R2 bis Texte court (duels) : présent pour chaque rattachement qui a une proposition, sauf si celle-ci ne porte pas
  l'option ; une phrase à l'infinitif, ≤ 200 caractères, langage courant, fidèle à la proposition référencée (rien
  d'emprunté à la justification), sans mot de jugement ni formule du candidat (`referentiel/anonymisation.md`).
- R3 Phares : résumé du candidat, sinon 3 annonces dédiées les plus récentes au contenu vérifiable ;
  commentaire des annonces écartées.
- R4 Sources (voir plus haut). R5 Actualité depuis `derniere_maj` ; mettre `derniere_maj` à jour.

## État au 2026-10-31 et suite
- 12 fiches dans `main`. Relecture transversale terminée : lot A (PR #21) et
  lot B (Glucksmann, Attal, Lisnard ; contrôle rapide de Roussel, Tondelier, Batho, Ruffin) (PR #22), fusionnés.
- Décisions de Julien (2026-10-31) : phares limités aux annonces postérieures à la déclaration (README) ;
  quotas d'immigration de travail = option A de D-immig-travail.
- **À faire, dans l'ordre :**
  1. Harmonisation faite le 2026-10-31 (PR `harmonisation`) : Philippe D-immig-travail → A ; Ruffin
     D-env-electricite → D ; Tondelier D-secu-budget → A et D-educ-niveau → A ; Roussel D-educ-niveau B
     maintenu (fragile, à revoir dès une mesure de campagne).
  2. Mélenchon : mise à jour et relecture après le 2026-11-06.
  3. Tondelier : réexamen après le vote des adhérents des Écologistes (10–13 décembre 2026).
  4. Le Pen : audience de la Cour de cassation le 2026-12-16.
  5. Candidats à surveiller : Cazeneuve (inclus dès sa déclaration), Bertrand, Polony (1–1,5 %), Hollande,
     Bardella si retrait de Le Pen. Réexaminer `candidats-inclus.md` à chaque vague de sondages.
  6. Duels à l'aveugle (spec et plan : `docs/superpowers/`) : données (PR `duels-donnees`) puis moteur
     (PR `duels-moteur`). Une option sans proposition dans le tableau des dilemmes = pas de duel ;
     un texte qui trahit son auteur dans `comparatifs/duels.md` → terme dans `referentiel/anonymisation.md` ;
     texte trop long ou reconnaissable → colonne `texte court` (reformulation neutre, ≤ 300 car.).
  7. Identité « L’Isoloir » (2026-10-31, PR #28 conception, PR #29 réalisation) : charte, couleurs, logos, design system.
  8. Veille hebdomadaire (spec et plan du 2026-11-07) : collecte quotidienne sur la branche `veille`, procédure ci-dessus.
     Reste : éprouver `veille/sources.yml` au premier lancement, puis créer les tâches planifiées (samedi et dimanche 6 h).
     Plus tard : une issue GitHub par information (le JSONL de la veille est prévu pour).
  9. Parcours simplifié (spec et plan du 2026-11-15, retours des bêta-testeurs) : PR 1 `parcours-simplifie` (trois étapes,
     réglettes facultatives, 4 duels avec leur contexte). Reste : PR 2 « Duels en langage courant : règles » (texte court
     obligatoire ≤ 200 car., glossaire), à fusionner le même jour que le premier lot de textes courts (PR 3, lots de 3 fiches).
  10. Suivi des programmes (spec et plan du 2026-11-15 ; PR #53, #57 et « Programmes : couverture et règle du samedi ») :
     source `programme` de la veille (empreinte des pages), `programme_lu` et couverture dans les fiches, contrôlés par
     `npm run valider`. Reste la remise à niveau (tâche 8 du plan), une fiche par session et par PR : Mélenchon d'abord
     (chapitre 2, « Relocaliser les productions essentielles… » ; livre à déposer dans le Drive, le site refuse l'outil),
     puis les fiches `partiel` par sondage décroissant.
  11. Plus tard : propositions comparables (étiquette « sujet »), analyse de faisabilité (début 2027, même date
     pour tous).
