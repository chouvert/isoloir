// Tests de la moyenne des sondages du rapport hebdomadaire.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { erreursReleve, fenetre, moyennes, rapportSondages, arrondiDemiPoint, controleInclusion } from '../scripts/lib/sondages.mjs';

const sondage = (publie, scores, extra = {}) => ({
  institut: 'Institut', commanditaire: 'Média', terrain: [publie, publie], publie,
  echantillon: '1 000', hypothese: 'H1', lien: 'https://exemple.fr/notice.pdf', scores, ...extra,
});

test('arrondi au demi-point', () => {
  assert.equal(arrondiDemiPoint(12.24), 12);
  assert.equal(arrondiDemiPoint(12.25), 12.5);
  assert.equal(arrondiDemiPoint(12.76), 13);
});

test('moyenne simple, tri décroissant, candidat testé dans moins de la moitié signalé', () => {
  const l = moyennes([
    sondage('2026-11-01', { A: 30, B: 10, C: 3 }),
    sondage('2026-11-05', { A: 31, B: 12 }),
    sondage('2026-11-10', { A: 33, B: 11 }),
  ]);
  assert.deepEqual(l.map((x) => [x.candidat, x.moyenne, x.nombre, x.partiel]),
    [['A', 31.5, 3, false], ['B', 11, 3, false], ['C', 3, 1, true]]);
});

test('fenêtre de 30 jours, élargie à 60 si vide', () => {
  const releve = [sondage('2026-09-20', { A: 1 }), sondage('2026-10-26', { A: 2 })];
  assert.deepEqual(fenetre(releve, '2026-11-24').sondages.map((s) => s.publie), ['2026-10-26']);
  assert.equal(fenetre(releve, '2026-11-24').elargi, false);
  const r = fenetre([sondage('2026-10-01', { A: 1 })], '2026-11-24');
  assert.equal(r.elargi, true);
  assert.equal(r.sondages.length, 1);
  assert.equal(fenetre([sondage('2026-09-01', { A: 1 })], '2026-11-24').sondages.length, 0);
});

test('rapport : section et ligne de résumé', () => {
  const { section, resume } = rapportSondages([
    sondage('2026-11-03', { A: 30.5, B: 10 }), sondage('2026-11-12', { A: 31 }),
  ], '2026-11-24');
  assert.match(section, /^## Sondages — moyenne/);
  assert.match(section, /\| A \| 31 % \| 30,75 % \| 2 \| atteint \|/);
  assert.match(section, /\| B \| 10 % \| 10 % \| 1 \| non atteint \|/);
  assert.match(section, /pas une prédiction/);
  assert.equal(resume, 'Sondages (moyenne de 2 sondages, du 03/11 au 12/11) : A 31 %, B 10 %');
  assert.equal(rapportSondages([], '2026-11-24').resume, 'Sondages : aucun sondage trouvé');
});

test('contrôle du relevé', () => {
  assert.deepEqual(erreursReleve([]), []);
  assert.deepEqual(erreursReleve([sondage('2026-11-03', { A: 30 })]), []);
  const e = erreursReleve([sondage('2026-11-03', { A: 130 }, { lien: 'notice', terrain: ['2026-11-05', '2026-11-04'] })]);
  assert.equal(e.length, 3);
});

test('seuil des 2 % : moyenne exacte, pas l\'arrondi ; au moins deux sondages', () => {
  const l = moyennes([
    sondage('2026-11-01', { A: 2, B: 1.5, C: 2, D: 5 }),
    sondage('2026-11-05', { A: 2, B: 2 }),
    sondage('2026-11-10', { A: 2, B: 2, C: 1.9 }),
  ]);
  const par = Object.fromEntries(l.map((x) => [x.candidat, x]));
  assert.equal(par.A.retenu, true, 'pile 2 % : retenu');
  assert.equal(par.B.moyenne, 2, 'arrondi au demi-point : 2 %');
  assert.equal(par.B.retenu, false, 'mais 1,83 % exact : non retenu');
  assert.equal(par.C.retenu, false, '1,95 % : non retenu');
  assert.equal(par.D.retenu, false, '5 % dans un seul sondage : non retenu');
  // Somme flottante qui tombe juste sous 2 (0,1 + 0,2 …) : tolérée.
  const f = moyennes([sondage('2026-11-01', { E: 1.7 }), sondage('2026-11-02', { E: 2.1 }), sondage('2026-11-03', { E: 2.2 })]);
  assert.equal(f[0].retenu, true);
});

test('contrôle de l\'inclusion contre les fiches', () => {
  const lignes = moyennes([
    sondage('2026-11-01', { 'Marine Le Pen': 33, 'Fabien Roussel': 1.5, 'Teddy Riner': 3, 'Éric Zemmour': 3 }),
    sondage('2026-11-05', { 'Marine Le Pen': 31, 'Fabien Roussel': 2, 'Teddy Riner': 2, 'Éric Zemmour': 3 }),
  ]);
  const fiches = [
    { id: 'le-pen-marine', nom: 'Marine Le Pen', inclus: true, statut: 'déclaré' },
    { id: 'roussel-fabien', nom: 'Fabien Roussel', inclus: true, statut: 'déclaré' },
    { id: 'batho-delphine', nom: 'Delphine Batho', inclus: true, statut: 'déclaré' },
    { id: 'zemmour-eric', nom: 'Eric  Zemmour', inclus: false, statut: 'déclaré' },
    { id: 'ruffin-francois', nom: 'François Ruffin', inclus: false, statut: 'retiré' },
  ];
  const { entrees, sorties, sansFiche } = controleInclusion(lignes, fiches);
  assert.deepEqual(sorties.map((x) => [x.id, x.ligne ? x.ligne.nombre : null]), [['roussel-fabien', 2], ['batho-delphine', null]]);
  assert.deepEqual(entrees.map((x) => x.id), ['zemmour-eric'], 'nom rapproché sans accents ni espaces doubles');
  assert.deepEqual(sansFiche.map((l) => l.candidat), ['Teddy Riner']);
  const { section } = rapportSondages([
    sondage('2026-11-01', { 'Fabien Roussel': 1.5 }), sondage('2026-11-05', { 'Fabien Roussel': 2 }),
  ], '2026-11-24', { fiches });
  assert.match(section, /\*\*sortie\*\* : Fabien Roussel \(`roussel-fabien`\), 1,75 % sur 2 sondages/);
  assert.match(section, /\*\*sortie\*\* : Delphine Batho \(`batho-delphine`\), non testé/);
});

test('candidat à la candidature retirée signalé dans le tableau et le résumé', () => {
  const fiches = [
    { id: 'tondelier-marine', nom: 'Marine Tondelier', statut: 'retiré', inclus: false },
    { id: 'roussel-fabien', nom: 'Fabien Roussel', statut: 'déclaré', inclus: false },
  ];
  const { section, resume } = rapportSondages([
    sondage('2026-11-01', { 'Marine Tondelier': 2, 'Fabien Roussel': 1.5 }),
    sondage('2026-11-05', { 'Marine Tondelier': 2, 'Fabien Roussel': 2 }),
  ], '2026-11-24', { fiches });
  assert.match(section, /\| Marine Tondelier \(candidature retirée\) \| 2 % /);
  assert.match(section, /\| Fabien Roussel \| /);
  assert.match(resume, /Marine Tondelier \(candidature retirée\) 2 %/);
  assert.doesNotMatch(section, /\*\*entrée\*\* : Marine Tondelier/);
});
