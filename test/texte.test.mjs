// Sichert die sicherheitsrelevanten Aussagen der Oberfläche.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const lies = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8').replace(/\s+/g, ' ');
const html = lies('index.html');

test('Fußzeile trennt DAV-Grundzeit und eigene Zuschläge', () => {
  assert.match(html, /Grundzeit nach DAV: 300 Hm\/h auf, 500 Hm\/h ab, 4 km\/h eben/);
  assert.match(html, /Zuschläge[^.]*keine DAV-Werte/);
  // Herkunft der Zuschläge ist noch nicht bestätigt
  assert.doesNotMatch(html, /Erfahrungswerte/);
});
test('T2: Hinweis auf Zeitreserve in der Zusammenfassung', () => {
  assert.match(lies('js/ui.mjs'), /Ohne Zeitreserve gerechnet/);
});
test('README behauptet keine unbelegten Abgleiche mehr', () => {
  const readme = lies('README.md');
  assert.doesNotMatch(readme, /Skitourenguru|alle in den Einstellungen kalibrierbar/);
});
