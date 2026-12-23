/* ---------- saved data ---------- */
// The word sets come with the page. Best results and choices are kept on this device.
const loadBest = () => {
  try {
    return JSON.parse(prefs.get("best")) || {};
  } catch {
    return {};
  }
};
const best = loadBest();
const sets = JSON.parse($("#sets").textContent).map(s => ({ ...s, best: best[s.id] || {} }));
const saveBest = () => prefs.set("best", JSON.stringify(Object.fromEntries(sets.map(s => [s.id, s.best]))));
