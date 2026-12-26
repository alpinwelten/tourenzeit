import { test } from 'node:test';
import assert from 'node:assert/strict';
import { uebernehmeStand } from '../js/storage.mjs';

const NEU = { hmAuf: 1000, pausenStand: 2, pauseAutoMinProStunde: 7.5, benanntePausen: [{ name: 'Gipfelpause', dauerMin: 30 }] };

test('T2: gespeicherte alte Voreinstellung (5 min, keine Pause) wird einmal angehoben', () => {
  const s = uebernehmeStand({ hmAuf: 700, pauseAutoMinProStunde: 5, benanntePausen: [] }, NEU);
  assert.equal(s.hmAuf, 700);
  assert.equal(s.pauseAutoMinProStunde, 7.5);
  assert.deepEqual(s.benanntePausen, NEU.benanntePausen);
  assert.equal(s.pausenStand, 2);
});
test('T2: eigene Pausenwerte bleiben unangetastet', () => {
  const eigen = uebernehmeStand({ pauseAutoMinProStunde: 10, benanntePausen: [] }, NEU);
  assert.equal(eigen.pauseAutoMinProStunde, 10);
  assert.deepEqual(eigen.benanntePausen, []);
  const mitPause = uebernehmeStand({ pauseAutoMinProStunde: 5, benanntePausen: [{ name: 'Hütte', dauerMin: 45 }] }, NEU);
  assert.equal(mitPause.pauseAutoMinProStunde, 5);
  assert.equal(mitPause.benanntePausen[0].name, 'Hütte');
});
test('T2: nach der Umstellung bewusst gewählte 5 min bleiben', () => {
  const s = uebernehmeStand({ pausenStand: 2, pauseAutoMinProStunde: 5, benanntePausen: [] }, NEU);
  assert.equal(s.pauseAutoMinProStunde, 5);
  assert.deepEqual(s.benanntePausen, []);
});
test('ohne gespeicherten Stand gelten die Vorgaben, Listen sind Kopien', () => {
  const s = uebernehmeStand(null, NEU);
  assert.deepEqual(s, NEU);
  s.benanntePausen.push({});
  assert.equal(NEU.benanntePausen.length, 1);
});
