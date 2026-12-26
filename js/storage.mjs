// storage.mjs — Zustand in localStorage (laden/speichern/zurücksetzen)
const KEY = 'tourenzeit.v2';

const kopie = (x) => JSON.parse(JSON.stringify(x));

// Gespeicherter Stand über die Vorgaben gelegt. Die App speichert bei jedem Aufruf,
// deshalb steht bei allen bisherigen Nutzern die alte, zu knappe Pausen-Vorgabe
// (5 min je Stunde, keine Pause) im Speicher. Genau diese Kombination wird einmal
// auf die neue Vorgabe gehoben; eigene Werte bleiben.
export function uebernehmeStand(roh, vorgaben) {
  const stand = { ...kopie(vorgaben), ...(roh || {}) };
  if (roh && !roh.pausenStand) {
    if (Number(roh.pauseAutoMinProStunde) === 5 && !(roh.benanntePausen || []).length) {
      stand.pauseAutoMinProStunde = vorgaben.pauseAutoMinProStunde;
      stand.benanntePausen = kopie(vorgaben.benanntePausen);
    }
    stand.pausenStand = vorgaben.pausenStand;
  }
  return stand;
}

export function loadState(fallback) {
  try {
    return uebernehmeStand(JSON.parse(localStorage.getItem(KEY)), fallback);
  } catch {
    return uebernehmeStand(null, fallback);
  }
}

export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* Speicher voll/blockiert */ }
}

export function clearState() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
