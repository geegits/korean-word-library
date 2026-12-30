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
// Most pictures also come in AVIF, a much smaller file. This uses it wherever a tiny one shows that the device can, which iPads can
// from iPadOS 16.
let showsAvif = false;
function choosePictures() {
  return new Promise(done => {
    const im = new Image();
    im.onerror = done;
    im.onload = () => {
      const avif = (file, ending = "") => file.replace(/\.\w+$/, ending + ".avif");
      for (const s of sets) {
        if (s.lightCover) s.cover = avif(s.cover);
        for (const p of [...s.pairs, ...(s.distractors || []), s.diagram || {}]) if (p.light) p.img = avif(p.img, p.light === 1 ? "" : p.light);
      }
      for (const p of LESSON_WORDS) if (p.light) p.img = avif(p.img, p.light === 1 ? "" : p.light);
      showsAvif = true;
      done();
    };
    im.src =
      "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=";
  });
}
const saveBest = () => prefs.set("best", JSON.stringify(Object.fromEntries(sets.map(s => [s.id, s.best]))));
