# Application de la règle d'inclusion

Règle : README, « Candidats inclus » : depuis le **2026-12-05** (décision de Julien), un candidat déclaré est retenu si
sa moyenne des sondages de premier tour (`npm run sondages`, 30 jours, sondages où il est testé, au moins deux, sans
arrondi) atteint **2 %** ; le critère des parlementaires du parti est abandonné. Situation au **2027-01-02**, réexaminée
à chaque mise à jour hebdomadaire.

Fiches en attente (README, « Candidats inclus ») : un candidat retenu n'a sa fiche qu'après avoir publié un programme,
même partiel, ou un site de campagne. Au **2026-12-05** : Teddy Riner (déclaré le 2026-11-09 ; programme et équipe
annoncés « dans les semaines qui suivent » ; aucun programme ni site de campagne trouvé dans une page lue le 2026-12-05 ;
il maintient sa candidature malgré plusieurs départs de son équipe, [LCP, 2026-12-01](https://lcp.fr/actualites/presidentielle-departs-en-serie-dans-l-equipe-de-campagne-de-teddy-riner-446152)). Dominique de Villepin, qui a présenté 258 propositions le 2026-11-20, a
sa fiche. Depuis le 2026-12-19, Teddy Riner n'est plus retenu (moyenne sous 2 %, voir ci-dessous) : aucune fiche en attente.

Changement de règle du **2026-12-05** : seuil de 2 % sur la moyenne des sondages, pour tous. Moyenne de 9 sondages
publiés du 9 novembre au 1er décembre (`veille/sondages.json`) : **sortie de Nicolas Dupont-Aignan** (1,67 % sur
9 sondages), **de Fabien Roussel** (1,56 % sur 9 sondages ; il était inclus au titre des députés du PCF) et **de Delphine
Batho** (testée dans aucun sondage de la période ; incluse au titre de son mandat de députée) : fiches conservées,
`inclus: non`. Restent, de justesse, Marine Tondelier (2,11 %) et Dominique de Villepin (2,00 %, 5 sondages). Aucune
entrée : Natacha Polony (1,5 %, 2 sondages) et François Asselineau (1,5 %, 1 sondage) restent sous le seuil.

Contrôle du **2027-01-02** (mise à jour 2026-S53) : **une sortie**, aucune entrée. Moyenne de 9 sondages publiés du 6 au
21 décembre (`veille/sondages.json`, 1 sondage ajouté : Elabe pour BFMTV et La Tribune Dimanche, 10 – 11 déc., première
hypothèse à 15 candidats, publié le 2026-12-12 et omis jusqu'ici ; aucun sondage de premier tour publié depuis le 2026-12-21
trouvé par les recherches du 2027-01-02). **Dominique de Villepin** sort : 1,94 % sur 8 sondages (les sondages de fin novembre
et du 1er décembre, où il était à 2 ou 3 %, sortent de la fenêtre de 30 jours) ; `inclus: non`, fiche conservée, conformément
à la décision de Julien du 2026-12-26 d'appliquer la règle telle quelle. Le Présitrack OpinionWay pour Les Echos et Radio
Classique (8 – 9 déc.) reste de côté : la notice ne dit pas quelle colonne est publiée ([notice 10424](https://www.commission-des-sondages.fr/files/notices/2026/decembre/10424-pres-presitrack-vague-5-opinionway-10-decembre.pdf)).
**Calendrier** : premier tour le 11 avril 2027, second le 25 avril ; décret de convocation attendu fin janvier
([info.gouv.fr, modifiée le 2026-12-28](https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles)).

Contrôle du **2026-12-26** (mise à jour 2026-S52) : **une entrée**, aucune sortie. Moyenne de 11 sondages publiés du
26 novembre au 21 décembre (`veille/sondages.json`, 1 sondage ajouté : Toluna Harris Interactive pour M6, RTL et L'Express,
15 – 17 déc., hypothèse 1, Attal et Philippe candidats ; seul sondage de premier tour publié depuis le 2026-12-17 trouvé par les
recherches du 2026-12-26). **Dominique de Villepin** revient : 2,05 % sur 10 sondages (2 % chez Toluna ; les sondages du 19 au
23 novembre, où il était à 1 %, sortent de la fenêtre de 30 jours) ; `inclus: oui`, fiche conservée. Teddy Riner (1,55 %) et
Marine Tondelier (1,75 %, retirée) restent sous le seuil. **Bernard Cazeneuve** a officialisé le 2026-12-18 son soutien à Raphaël
Glucksmann (« J'appelle donc à ce rassemblement », [LCP, 2026-12-18](https://lcp.fr/actualites/presidentielle-2027-bernard-cazeneuve-officialise-son-soutien-a-la-candidature-de)).
**Bruno Le Maire** ne sera pas candidat et salue la candidature de David Lisnard « sans annoncer de ralliement formel »
(LCI, 2026-12-22, [Économie Matin, 2026-12-23](https://www.economiematin.fr/david-lisnard-bruno-le-maire-salue-candidature-presidentielle)).
**Calendrier** : selon un communiqué de l'Élysée, le premier tour aura lieu le 11 avril 2027 et le second le 25 avril (au lieu
des 18 avril et 2 mai) ; le décret de convocation doit paraître d'ici le 31 janvier ([LCP, 2026-12-23](https://lcp.fr/actualites/presidentielle-2027-les-dates-de-l-election-avancees-aux-11-et-25-avril-annonce-l-elysee)).

Contrôle du **2026-12-19** (mise à jour 2026-S51) : **trois sorties**, aucune entrée. Moyenne de 12 sondages publiés du
19 novembre au 17 décembre (`veille/sondages.json`, 3 sondages ajoutés : OpinionWay pour CNews, 14 – 15 déc., hypothèse unique ;
YouGov pour Le HuffPost, 9 – 15 déc., scénario principal ; Ifop-Fiducial pour LCI, Le Figaro et Sud Radio, 14 – 16 déc., offre
élargie). **Marine Tondelier** sort : les adhérents des Écologistes ont approuvé le 2026-12-13 l'accord de coalition avec La
France insoumise (67 %, participation de 75 %), par lequel elle « renonce à se présenter en 2027 au profit de Jean-Luc Mélenchon »
([Public Sénat, 2026-12-13](https://publicsenat.fr/actualites/politique/presidentielle-67-des-adherents-ecologistes-approuvent-la-coalition-avec-lfi-et-jean-luc-melenchon)) :
statut `retiré`, `inclus: non` (sa moyenne, 1,90 % sur 10 sondages, est aussi sous le seuil). **Dominique de Villepin** sort :
1,95 % sur 10 sondages (2,00 % la semaine précédente) ; `inclus: non`, fiche conservée. **Teddy Riner** (fiche en attente) n'est
plus retenu : 1,85 % sur 10 sondages. Le Présitrack OpinionWay (vague 5, terrain du 8 au 9 décembre) n'a toujours pas pu être
relevé ; il ne peut pas faire repasser Villepin au-dessus de 2 % (score de 1 à 2 % selon un agrégateur ; avec 2 %, la moyenne
resterait de 1,95 %). Bernard Cazeneuve soutiendrait Raphaël Glucksmann selon un titre de LCP du 2026-12-18 relevé par la veille (page non lue, à vérifier). **Marine Le
Pen** : le 2026-12-16, la Cour de cassation a écarté ses questions prioritaires de constitutionnalité ; le pourvoi sera examiné
le 4 mars, décision attendue environ un mois plus tard ([LCP, 2026-12-16](https://lcp.fr/actualites/presidentielle-2027-la-cour-de-cassation-se-penchera-finalement-bien-sur-le-sort)).
Primaire de la droite et du centre : elle n'aura pas lieu ; Gabriel Attal maintient sa candidature (titres de LCP du 2026-12-14
et du site de campagne du 2026-12-15).

Contrôle du **2026-12-12** (mise à jour 2026-S50) : aucune entrée ni sortie. Moyenne de 11 sondages publiés du 12 novembre
au 10 décembre (`veille/sondages.json`, 4 sondages ajoutés : Ipsos bva pour le CEVIPOF, la Fondation Jean-Jaurès, l'Institut
Montaigne et Le Monde, 26 nov. – 3 déc. ; Toluna Harris Interactive pour M6, RTL et L'Express, 2 – 3 déc. ; Odoxa pour la
presse régionale, Public Sénat et Le Nouvel Obs, 2 – 3 déc. ; Ifop-Fiducial pour LCI et Sud Radio, 7 – 9 déc.). Restent de
justesse : **Dominique de Villepin** (2,00 % exactement, 7 sondages), Marine Tondelier (2,05 %) et Teddy Riner (2,06 %,
8 sondages ; fiche toujours en attente : aucun programme ni site de campagne trouvé par une recherche du 2026-12-12).
Le baromètre Présitrack OpinionWay pour Les Echos et Radio Classique (vague 5, 10 déc.) n'a pas pu être relevé (PDF refusé à
l'outil, page de l'institut en fourchettes) : demandé dans `veille/a-recuperer.md`, il peut faire passer Villepin sous le seuil.
**Marine Tondelier** : le vote des adhérents des Écologistes sur l'accord avec LFI se poursuit jusqu'au dimanche 13 décembre
([LCP, 2026-12-10](https://lcp.fr/actualites/presidentielle-2027-les-ecologistes-votent-jusqu-a-dimanche-pour-valider-l-accord-avec), titre relevé par la veille) : sortie à la mise à jour du 2026-12-19 si l'accord est validé.
**Marine Le Pen** : selon le titre de LCP du 2026-12-11 relevé par la veille (page non lue), la Cour de cassation pourrait se
prononcer sur son pourvoi « début avril ».

Contrôle du **2026-12-05** (mise à jour 2026-S49) : aucune entrée ni sortie. **Marine Tondelier** a annoncé le 2026-11-30
un accord de coalition avec La France insoumise autour de la candidature de Jean-Luc Mélenchon ; l'accord « doit encore être
validé par les adhérents écologistes à la mi-décembre » ([LCP, 2026-12-01](https://lcp.fr/actualites/presidentielle-legislatives-ukraine-6e-republique-ce-que-contient-l-accord-entre-les)),
du 10 au 13 décembre, après quoi elle « ne sera officiellement plus candidate » ([La Gazette France (AFP), 2026-12-01](https://www.lagazettefrance.fr/article/presidentielle-accord-entre-lfi-et-les-ecologistes-prets-a-soutenir-melenchon)) :
elle reste incluse jusqu'au résultat du vote, puis sortira (statut `retiré`, ralliement à Jean-Luc Mélenchon). Deux nouveaux
sondages : Cluster17 pour Politico (24 – 26 nov., hypothèse 1 : Villepin 3 %, Riner, Polony, Dupont-Aignan, Roussel,
Tondelier 2 %) et Ifop-Fiducial pour LCI, Le Figaro et Sud Radio (27 – 30 nov., offre élargie : Villepin, Tondelier 2 %,
Riner, Roussel, Dupont-Aignan 1,5 %, Polony 1 %) : Villepin, Riner et Dupont-Aignan restent inclus ; Natacha Polony
n'atteint 2 % que chez Cluster17 (un seul institut) et reste non incluse. Karim Bouamrane (non inclus) a retiré sa
candidature et soutient Raphaël Glucksmann selon les titres de LCP et de franceinfo relevés par la veille (pages non lues).
Primaire de la droite et du centre : toujours rien d'acté après le dîner du 2026-11-30 autour de Gérard Larcher.

Contrôle du **2026-11-28** (mise à jour 2026-S48) : **sortie de François Ruffin**, qui a retiré sa candidature le
2026-11-21 (« Face au risque du pire, je retire ma candidature à l'élection présidentielle »), sans se rallier à un
autre candidat ([Orange Actualités (L'Express), 2026-11-21](https://actu.orange.fr/politique/presidentielle-2027-francois-ruffin-annonce-le-retrait-de-sa-candidature-l-express-via-6medias-CNT000002tWgKp.html)) : fiche conservée, statut `retiré`.
Aucune entrée. Deux nouveaux sondages : Toluna Harris Interactive pour M6, RTL et L'Express (18 – 19 nov.,
hypothèse 1 : Riner 4 %, Villepin 1 %, Dupont-Aignan 1 % ; Villepin 2 % dans les hypothèses 2 et 3) et OpinionWay
pour CNews (25 – 26 nov., hypothèse unique : Villepin 2 %, Riner 2 %, Dupont-Aignan 2 %) : Riner, Villepin et
Dupont-Aignan restent inclus. Primaire de la droite et du centre : calendrier (janvier) non acté
([LCP, 2026-11-18](https://lcp.fr/actualites/presidentielle-2027-entre-gabriel-attal-bruno-retailleau-et-david-lisnard-une-primaire)).

Contrôle du **2026-11-21** (mise à jour 2026-S47) : **entrée de Dominique de Villepin** (fiche à rédiger) ; aucune
sortie. Il a déclaré sa candidature le 2026-11-20 en conférence de presse (« Je suis candidat à l'élection
présidentielle de 2027. », [LCP, 2026-11-20](https://lcp.fr/actualites/presidentielle-2027-dominique-de-villepin-officiellement-candidat-a-l-elysee-445372)) et atteint 2 % chez deux instituts sur le dernier mois : Toluna Harris
Interactive (3 – 5 nov.) et YouGov pour Le HuffPost (12 – 17 nov.) ; 1,5 % chez Ifop-Fiducial (13 – 16 nov.).
Teddy Riner est confirmé : 4 % chez Ifop-Fiducial et 3 % chez YouGov. La notice CSA du 2026-11-10 (n° 10366), lue
dans le dossier de documents, ne contient aucune intention de vote (question « bonne ou mauvaise chose » sur la
candidature de Riner). Sondage Elabe du 14 novembre (notice 10375) non lu (le site de la Commission boucle en
redirection). Marine Tondelier se dit le 2026-11-18 « prête » à une coalition autour de Jean-Luc Mélenchon mais
reste candidate jusqu'au vote des adhérents (10 – 13 décembre 2026).

Contrôle du **2026-11-14** (mise à jour 2026-S46) : aucune entrée ni sortie. Sondage Toluna Harris Interactive pour
M6 et RTL (terrain du 3 au 5 novembre 2026, 2 101 inscrits), cinq hypothèses : Le Pen 34 – 36 %, Mélenchon 18 – 19 %,
Philippe 11 – 14 %, Glucksmann 11 – 13 %, Attal 6 – 10 %, Lisnard 9 %, Retailleau 5 – 10 %, Zemmour 3 – 4 %,
Tondelier 2 – 3 %, Roussel 1 – 2 %, Villepin 2 %, Dupont-Aignan 1 – 2 % (relevé sur une notice en diapositives : Le Pen, Mélenchon et Philippe confirmés par
[Politique Matin, 2026-11-10](https://www.politiquematin.fr/presidentielle-2027-sondage-harris-melenchon-19-primaire-centre-10-novembre))
([notice de la Commission des sondages](https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10362-pres-iv-toluna-harris-interactive-9-novembre.pdf)).
Teddy Riner, candidat déclaré le 2026-11-09 : 2 % dans le sondage Cluster17 pour Politico (dates de terrain non données par l'article) ([Euronews, 2026-11-12](https://fr.euronews.com/2026/11/12/presidentielle-2027-teddy-riner-rattrape-par-le-fisc-un-premier-combat-sur-le-terrain-poli)) ;
un second institut (CSA, 4 % selon le titre du JDD du 2026-11-12) n'a pas pu être lu ; voir le contrôle complémentaire ci-dessous.
Éric Zemmour a officialisé sa candidature sur TF1 le 2026-11-10 (déjà inclus).

Contrôle complémentaire du **2026-11-14**, qui remplace le précédent : **entrée de Nicolas Dupont-Aignan et de Teddy Riner** au titre des sondages (fiches à rédiger) ; aucune
sortie. Relevé refait sur les notices de la Commission des sondages et les rapports des instituts (12 sondages,
terrains du 14 octobre au 12 novembre 2026), repérés par la page Wikipédia « Liste de sondages sur l'élection
présidentielle française de 2027 », qui ne sert que de relevé. Le sondage Ifop pour LCI publié le 2026-11-03 a été
réalisé du 27 au 29 octobre.

Jusqu'au 2026-12-05, le critère « parti » se lisait ainsi : le parti doit **porter la candidature** (candidat déclaré
sous son étiquette ou investi par lui). Ce critère est abandonné depuis.

## Sondages retenus

Premier tour, en % des suffrages exprimés, toutes hypothèses publiées. Relevé qui servait l'ancienne règle (2 % chez
deux instituts, jusqu'au 2026-12-05) ; la moyenne qui décide désormais se calcule sur `veille/sondages.json`.

| institut | commanditaire | terrain | échantillon | hypothèses | source |
|----------|---------------|---------|-------------|------------|--------|
| Elabe | BFMTV, La Tribune Dimanche | 14 – 16 oct. | 1 701 | 6 | [notice 10324](https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10324-pres-iv-elabe-17-octobre.pdf) |
| Cluster17 | Le Point | 14 – 15 oct. | 1 187 inscrits | 5 | [notice 10325](https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10325-pres-focus-droite-et-centre-cluster17-le-point-18-octobre.pdf) |
| Ifop-Fiducial | LCI, Le Figaro, Sud Radio | 17 – 19 oct. | 1 928 | 8 | [notice 10327](https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10327-pres-barometre-election-v7-ifop-20-octobre.pdf) |
| Toluna Harris Interactive | M6, RTL | 19 – 21 oct. | 2 094 | 5 | [notice 10332](https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10332-pres-iv-toluna-harris-interactive-23-octobre.pdf) |
| OpinionWay | CNews | 21 – 22 oct. | 1 033 | 1 | [notice 10333](https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10333-pres-iv-opinionway-cnews-22-octobre.pdf) |
| Ipsos bva | Le Parisien | 21 – 22 oct. | 1 500 | 4 | [notice 10338](https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10338-pres-iv-ipsos-bva-le-parisien-24-octobre.pdf) |
| Cluster17 | Politico | 19 – 22 oct. | 2 817 inscrits | 3 | [notice 10339](https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10339-pres-iv-cluster17-politico-26-octobre.pdf) |
| Ifop | LCI | 27 – 29 oct. | 1 501 | 4 | [notice 10352](https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10352-pres-iv-ifop-lci-3-novembre.pdf) |
| Toluna Harris Interactive | M6, RTL | 3 – 5 nov. | 2 101 | 5 | [notice 10362](https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10362-pres-iv-toluna-harris-interactive-9-novembre.pdf) |
| OpinionWay | Les Echos, Radio Classique | 9 – 10 nov. | 1 017 | 3 | [rapport Présitrack, vague 4](https://f.dviz.factoviz.com/UserFiles/0/9/2/2027/OpinionWay%20pour%20Les%20Echos%20et%20Radio%20Classique%20-%20Barom%C3%A8tre%20Pr%C3%A9sitrack%202027%20Vague%204%20-%20Novembre%202026.pdf) |
| Cluster17 | Politico | 9 – 10 nov. | 1 164 inscrits | 4 | [rapport Cluster17](https://cluster17.com/wp-content/uploads/2026/11/Sondage_Cluster17_ITV_P2027-Politico.pdf) |
| OpinionWay | CNews | 10 – 12 nov. | 1 001 | 2 | [notice 10371](https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10371-pres-iv-opinionway-cnews-12-novembre.pdf) |
| YouGov | Le HuffPost | 12 – 17 nov. | 952 inscrits | 5 | [rapport YouGov](https://ygo-assets-websites-editorial-emea.yougov.net/documents/R%C3%A9sultats_YouGov_pour_le_HuffPost_Intentions_de_vote_Novembre_2026_17.11.2026.pdf) |
| Ifop-Fiducial | TF1-LCI, Le Figaro, Sud Radio | 13 – 16 nov. | 1 690 inscrits | 5 | [notice 10384](https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10384-pres-iv-ifop-18-novembre.pdf) |
| Toluna Harris Interactive | M6, RTL, L'Express | 18 – 19 nov. | 2 088 inscrits | 3 | [rapport Toluna, vague 10](https://tolunacorporate.com/wp-content/uploads/2026/11/Rapport-Toluna-Barometre-Presidentielle-2027-Vague-10-M6-RTL-LExpress-23-novembre-2026.pdf) |
| OpinionWay | CNews | 25 – 26 nov. | 912 inscrits | 1 | [notice 10400](https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf) |
| Cluster17 | Politico | 24 – 26 nov. | 1 534 inscrits | 5 | [rapport Cluster17](https://cluster17.com/wp-content/uploads/2026/11/Sondage_Cluster17_ITV_P2027-_Politico_Novembre.pdf) |
| Ifop-Fiducial | LCI, Le Figaro, Sud Radio | 27 – 30 nov. | 1 694 inscrits | 7 | [rapport Ifop, vague 8](https://www.ifopgroup.com/wp-content/uploads/2026/12/122961-resultats-ensemble.pdf) |
| Ipsos bva | CEVIPOF, Fondation Jean-Jaurès, Institut Montaigne, Le Monde | 26 nov. – 3 déc. | 12 490 inscrits | 5 | [rapport Ipsos, vague 4](https://www.ipsos.com/sites/default/files/ct/news/documents/2026-12/enquete-electorale-francaise-2026-vague-4-rapport-complet-web.pdf) |
| Toluna Harris Interactive | M6, RTL, L'Express | 2 – 3 déc. | 2 103 inscrits | 6 | [rapport Toluna, vague 11](https://tolunacorporate.com/wp-content/uploads/2026/12/Rapport-Toluna-Harris-Interactive-Barometre-Presidentielle-2027-Vague-11-M6-RTL-LExpress-7-decembre-2026-1.pdf) |
| Odoxa | presse régionale, Public Sénat, Le Nouvel Obs | 2 – 3 déc. | 1 202 inscrits | 3 | [rapport Odoxa](https://www.odoxa.fr/wp-content/uploads/2026/12/Odoxa-pour-la-Presse-Regionale-Public-Senat-et-le-Nouvel-Obs-Intentions-de-vote-a-lelection-presidentielle-de-2027.pdf) |
| Ifop-Fiducial | LCI, Sud Radio | 7 – 9 déc. | 1 884 inscrits | 5 | [notice 10423](https://www.commission-des-sondages.fr/files/notices/2026/decembre/10423-pres-iv-ifop-lci-10-decembre.pdf) |

Huit instituts distincts : Cluster17, Elabe, Ifop, Ipsos bva, Odoxa, OpinionWay, Toluna Harris Interactive, YouGov (ajouté le
2026-11-21 ; les fourchettes du tableau suivant n'ont été mises à jour que pour les candidats dont l'inclusion change
ou se confirme : Villepin, Riner).

## Inclus au titre des sondages (moyenne d'au moins 2 %)

Moyenne de `npm run sondages` au 2027-01-02 : 9 sondages publiés du 6 au 21 décembre 2026, une hypothèse
par sondage, sur les seuls sondages où le candidat est testé ; moyenne exacte, au centième.

| candidat              | parti              | moyenne | sondages | fiche |
|-----------------------|--------------------|---------|----------|-------|
| Marine Le Pen         | RN                 | 30,83 % | 9 | `le-pen-marine` |
| Jean-Luc Mélenchon    | LFI                | 17,89 % | 9 | `melenchon-jean-luc` |
| David Lisnard         | Nouvelle Énergie   | 16,17 % | 9 | `lisnard-david` |
| Raphaël Glucksmann    | Place publique     | 10,94 % | 9 | `glucksmann-raphael` |
| Édouard Philippe      | Horizons           | 6,67 %  | 9 | `philippe-edouard` |
| Gabriel Attal         | Renaissance        | 3,5 %   | 8 | `attal-gabriel` |
| Éric Zemmour          | Reconquête         | 3,11 %  | 9 | `zemmour-eric` |
| Bruno Retailleau      | LR                 | 3 %     | 8 | `retailleau-bruno` |

Autres candidats testés : Dominique de Villepin 1,94 % (8 ; sorti le 2027-01-02), Marine Tondelier 1,75 % (6 ; retirée),
Nicolas Dupont-Aignan 1,72 % (9), Fabien Roussel 1,61 % (9), Teddy Riner 1,44 % (8), Natacha Polony 1,13 % (4), Nathalie
Arthaud 0,93 % (7). Delphine Batho n'est testée dans aucun.

## Non inclus à ce jour

| candidat               | raison | sources |
|------------------------|--------|---------|
| Karim Bouamrane        | Candidature portée par son mouvement « La France humaine et forte » ; le PS, dont il est membre, a désigné Raphaël Glucksmann par la primaire du 2026-10-11 | [Repère 2027](https://repere2027.fr/candidats/karim-bouamrane/) ; [Toute l'Europe, 2026-10-11](https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-l-eurodepute-raphael-glucksmann-remporte-largement-la-primaire-de-la-gauche-sociale-democrate/) |
| Marine Tondelier | Retrait de sa candidature : accord de coalition avec LFI approuvé par les adhérents le 2026-12-13, au profit de Jean-Luc Mélenchon (statut `retiré`, fiche `tondelier-marine` conservée, `inclus: non`) | [Public Sénat, 2026-12-13](https://publicsenat.fr/actualites/politique/presidentielle-67-des-adherents-ecologistes-approuvent-la-coalition-avec-lfi-et-jean-luc-melenchon) |
| Dominique de Villepin | Moyenne des sondages de 1,94 % au 2027-01-02 (sous le seuil) ; inclus du 2026-11-21 au 2026-12-19 puis du 2026-12-26 au 2027-01-02 ; fiche `villepin-dominique` conservée, `inclus: non` | `veille/sondages.json` |
| Teddy Riner | Moyenne des sondages de 1,85 % au 2026-12-19, 1,55 % au 2026-12-26 (sous le seuil) ; retenu jusque-là avec une fiche en attente (ni programme ni site de campagne), aucune fiche rédigée | `veille/sondages.json` |
| Nicolas Dupont-Aignan | Moyenne des sondages de 1,67 % au 2026-12-05 (sous le seuil de 2 %) ; inclus jusque-là au titre des sondages (2 % chez au moins deux instituts) ; fiche `dupont-aignan-nicolas` conservée, `inclus: non` | `veille/sondages.json` |
| Fabien Roussel | Moyenne des sondages de 1,56 % au 2026-12-05 ; inclus jusque-là au titre des députés du PCF, critère abandonné le 2026-12-05 ; fiche `roussel-fabien` conservée, `inclus: non` | `veille/sondages.json` |
| Delphine Batho | Testée dans aucun sondage de la période ; incluse jusque-là au titre de son mandat de députée (Génération écologie), critère abandonné le 2026-12-05 ; fiche `batho-delphine` conservée, `inclus: non` | `veille/sondages.json` |
| François Ruffin | Retrait de sa candidature le 2026-11-21 (statut `retiré`, fiche `ruffin-francois` conservée) ; Debout ! remplissait le critère des parlementaires | [Orange Actualités (L'Express), 2026-11-21](https://actu.orange.fr/politique/presidentielle-2027-francois-ruffin-annonce-le-retrait-de-sa-candidature-l-express-via-6medias-CNT000002tWgKp.html) |
| Olivier Becht          | Non testé dans les sondages ; député, candidat indépendant (« Mon parti, ce sont les Français ») | [Parlons Politique](https://www.parlons-politique.fr/elections/candidature-presidentielle-2027-olivier-becht-mise-sur-lindependance-pour-convaincre-les-electeurs-eloignes-des-partis_27747/) |
| Bernard Cazeneuve      | Ne se présente pas (il « a un temps envisagé de se présenter », LCP) : soutien officialisé à Raphaël Glucksmann le 2026-12-18 (« J'appelle donc à ce rassemblement ») | [LCP, 2026-12-18](https://lcp.fr/actualites/presidentielle-2027-bernard-cazeneuve-officialise-son-soutien-a-la-candidature-de) |
| Xavier Bertrand        | Pas encore déclaré ; annonce une candidature indépendante | [LCP, 2026-08-27](https://lcp.fr/actualites/2027-figure-de-la-droite-xavier-bertrand-confirme-qu-il-sera-candidat-a-l-election) |
| Lydie Massard          | Union démocratique bretonne : non testée dans les sondages | [Wikipédia](https://en.wikipedia.org/wiki/Lydie_Massard) |
| Nathalie Arthaud, François Asselineau, Clara Egger, Francis Lalanne, Antoine Mikolajczak, Florian Philippot, Natacha Polony et les autres candidats déclarés | Moyenne des sondages sous 2 % ou non testés (au 2026-12-05 : Polony 1,5 % sur 2 sondages, Asselineau 1,5 % sur 1, Arthaud 0,78 %) | [LCP, liste des candidats](https://lcp.fr/actualites/presidentielle-2027-la-liste-des-candidats-deja-en-lice-et-des-pretendants-436373) ; [Élections 2027](https://elections2027.com/sondages) |

## Pressentis à surveiller

Bruno Le Maire n'est plus pressenti : il ne sera pas candidat (LCI, 2026-12-22, [Économie Matin, 2026-12-23](https://www.economiematin.fr/david-lisnard-bruno-le-maire-salue-candidature-presidentielle)).

Scores relevés dans les sondages listés plus haut ; aucun ne compte tant que la candidature n'est pas déclarée.

| personnalité | situation | scores testés | sources |
|--------------|-----------|---------------|---------|
| François Hollande | décision annoncée pour décembre ou janvier | 6,5 % (Cluster17, 19 – 22 oct.) ; 10 % (Ifop, 17 – 19 oct.) | [LCP, liste des candidats](https://lcp.fr/actualites/presidentielle-2027-la-liste-des-candidats-deja-en-lice-et-des-pretendants-436373) |
| Christine Lagarde | testée par Cluster17 seulement | 8 – 14 % (Cluster17, 9 – 10 nov.) | [rapport Cluster17](https://cluster17.com/wp-content/uploads/2026/11/Sondage_Cluster17_ITV_P2027-Politico.pdf) |
| Xavier Bertrand | voir « Non inclus » | non testés en premier tour | |
| Élisabeth Borne ; Jordan Bardella en cas de retrait de Marine Le Pen | | non testés en premier tour | [LCP, liste des candidats](https://lcp.fr/actualites/presidentielle-2027-la-liste-des-candidats-deja-en-lice-et-des-pretendants-436373) |
