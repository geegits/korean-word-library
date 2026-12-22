/* ---------- storage ---------- */
// Opened as a file, sets live in this browser. Opened on claude.ai, they live online and sync between devices.
// build.py makes the online page, which has data-mode="auto": visitors get the games ("play") with the words
// published in #published, and people who can edit the page get the editor ("edit") with their drafts from the database.
// data-mode on <html>: "auto" is the page on Claude (games, or the editor for its owner), "kids" is the games-only page on GitHub, none is the offline file.
const AUTO = document.documentElement.dataset.mode === "auto", KIDS = document.documentElement.dataset.mode === "kids";
let MODE = document.documentElement.dataset.mode ? "play" : "full", online = false, owner = false, preview = false, drafts = [], draftsReady = false;
let cloud = null, assets = null, downloads = null, queue = Promise.resolve();
const fresh = new WeakSet();
let db = null, sets = [], storageOk = true;
const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const store = (n, m) => db.transaction(n, m).objectStore(n);
async function load() {
  if (MODE === "play") return loadPublished();
  try {
    const open = indexedDB.open("korean-word-library", 1);
    open.onupgradeneeded = () => { open.result.createObjectStore("sets", { keyPath: "id" }); open.result.createObjectStore("meta"); };
    db = await req(open);
    sets = (await req(store("sets").getAll())).sort((a, b) => a.created - b.created);
    if (!await req(store("meta").get("seeded"))) {
      seed();
      for (const s of sets) await req(store("sets", "readwrite").put(s));
      await req(store("meta", "readwrite").put(1, "seeded"));
    }
    navigator.storage?.persist?.().catch(() => {});
  } catch (e) { console.error(e); storageOk = false; if (!sets.length) seed(); }
}
function seed() { for (const s of STARTERS) sets.push(makeSet(s.title, s.pairs.map(p => makePair(...p)))); }
const published = () => JSON.parse($("#published").textContent);
function loadPublished() {
  let best = {}; try { best = JSON.parse(prefs.get("best")) || {}; } catch {}
  sets = published().map(s => ({ ...s, best: best[s.id] || {} }));
}
// What visitors may see: finished pairs only, always in the same key order so two versions can be compared.
const publishable = list => list.map(s => ({ id: s.id, title: s.title, perRound: s.perRound, speed: s.speed,
  pairs: s.pairs.filter(ready).map(p => ({ id: p.id, word: clean(p.word), ...(p.asset ? { asset: p.asset } : p.art ? { art: p.art } : { emoji: p.emoji }), ...(clean(p.sentence) ? { sentence: clean(p.sentence) } : {}) })),
  ...(diagramPairs(s).length > 1 ? { diagram: { asset: s.diagram.asset, points: diagramPairs(s).map(({ x, y, word }) => ({ x, y, word: clean(word) })) } } : {}) })).filter(s => s.pairs.length > 1);
const assetsIn = list => new Set(list.flatMap(s => [...s.pairs.map(p => p.asset), s.diagram?.asset]).filter(Boolean));
// The page saves itself by rebuilding its own source with the new words in it.
function pageSource(list) {
  const esc = t => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"), end = "<" + "/script>";
  return `<!DOCTYPE html>
<html lang="en" data-mode="auto">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Korean Word Library</title>
<meta name="claude:search" content="${esc($('meta[name="claude:search"]').content)}">
<style id="css">${$("#css").textContent}</style>
</head>
<body>
<main id="app"></main>
<div id="game" hidden></div>
<input type="file" id="file" hidden>
<script type="application/json" id="published">${JSON.stringify(list).replace(/</g, "\\u003c")}${end}
<script type="application/json" id="scenes">${$("#scenes").textContent}${end}
<script id="code">${$("#code").textContent}${end}
</body>
</html>
`;
}
async function publishSets(button) {
  button.disabled = true; button.textContent = "Saving…";
  try {
    await queue;
    const list = publishable(sets), old = assetsIn(published()), keep = new Set([...assetsIn(list), ...assetsIn(sets)]);
    const artifact = await claude.use("artifact"); if (!artifact) throw { code: "capability_disabled" };
    try { sessionStorage.setItem("kwl-published", "1"); } catch {}
    await artifact.publish(pageSource(list)); // this page then reloads to the new version
    $("#published").textContent = JSON.stringify(list);
    old.forEach(id => keep.has(id) || assets?.delete(id).catch(() => {}));
    if (view === "home") home(true);
  } catch (e) {
    console.error(e); try { sessionStorage.removeItem("kwl-published"); } catch {}
    if (e?.code === "conflict") return;
    if (view === "home") home(true);
    ask(e?.code === "rate_limited" ? "That was too soon after the last time. Wait a minute, then try again." : `Your words couldn't be marked as ready, but they're still saved here. Try again, or ask Claude for help. (${e?.code || "unknown error"})`);
  }
}
async function openEditor() {
  preview = false; MODE = "edit"; online = true; view = "loading";
  if (draftsReady) sets = drafts; else { sets = []; await loadCloud(); }
  home();
}
function openPreview() { drafts = sets; preview = true; MODE = "play"; online = false; loadPublished(); home(); }
async function canEdit() {
  try {
    const [user, a] = await Promise.all([claude.use("user"), claude.use("assets")]);
    return !!a || !!(await user?.canEdit());
  } catch (e) { console.error(e); return false; }
}
async function start() {
  dress();
  const known = AUTO && prefs.get("owner") === "1";
  await load();
  if (!known) home(); else app.replaceChildren(el("div", { class: "page" }, el("p", { role: "status" }, "Opening your library…")));
  if (!AUTO || !window.claude?.use) return known && home();
  const slow = known && setTimeout(() => view === "loading" && home(), 10000);
  owner = await canEdit(); clearTimeout(slow); prefs.set("owner", owner ? 1 : 0);
  if (owner && view !== "game") openEditor(); else if (view === "loading") home();
}
async function loadCloud() {
  const wait = msg => app.replaceChildren(el("div", { class: "page" }, el("h1", {}, "Korean Word Library"), el("p", { role: "status" }, msg)));
  wait("Opening your library…");
  const slow = setTimeout(() => wait("Still opening your library. Check that you're online and signed in to Claude."), 10000);
  claude.use("assets").then(a => assets = a); claude.use("downloads").then(d => downloads = d);
  cloud = await claude.use("db");
  if (!cloud) { clearTimeout(slow); storageOk = false; return; }
  return new Promise(done => cloud.collection("sets").onSnapshot(snap => {
    if (!snap.docs.length && snap.metadata?.fromCache) return;
    clearTimeout(slow);
    const list = snap.docs.map(d => busySet?.id === d.id ? busySet : { title: "", created: 0, perRound: 8, speed: "slow", best: {}, pairs: [], ...JSON.parse(JSON.stringify(d.data())), id: d.id });
    // Saved pairs may leave out the parts they don't use.
    list.forEach(s => s.pairs.forEach(p => Object.assign(p, { word: p.word || "", img: p.img || "", asset: p.asset || "", art: p.art || "", emoji: p.emoji || "", sentence: p.sentence || "" })));
    (preview ? drafts : sets).filter(s => (fresh.has(s) || s === busySet) && !list.some(l => l.id === s.id)).forEach(s => list.push(s));
    list.sort((a, b) => a.created - b.created); draftsReady = true;
    if (preview) drafts = list; else sets = list;
    if (view === "home" && !preview) home(true);
    done();
  }, e => { console.error(e); clearTimeout(slow); storageOk = false; done(); }));
}
// Each save sends only the parts it changed, so a best time from the iPad can't overwrite edits made on the Mac.
function save(set, keys = ["title", "perRound", "speed", "pairs", "diagram"]) {
  if (MODE === "play") return prefs.set("best", JSON.stringify(Object.fromEntries(sets.map(s => [s.id, s.best]))));
  if (!online) return saveLocal(set);
  const run = async () => {
    if (!cloud) return false;
    try {
      const isNew = fresh.has(set), all = isNew ? ["title", "perRound", "speed", "pairs", "diagram", "best", "created"] : keys;
      const data = JSON.parse(JSON.stringify(Object.fromEntries(all.map(k => [k, set[k] ?? null])))), doc = cloud.doc("sets/" + set.id);
      await (isNew ? doc.set(data) : doc.update(data));
      fresh.delete(set); return storageOk = true;
    } catch (e) { console.error(e); storageOk = false; return false; }
  };
  return queue = queue.then(run);
}
const dropAsset = id => { if (id && !assetsIn(published()).has(id)) assets?.delete(id).catch(() => {}); };
async function saveLocal(set) {
  try { await req(store("sets", "readwrite").put(set)); return true; }
  catch (e) { console.error(e); storageOk = false; return false; }
}
async function drop(set) {
  if (online) {
    sets = sets.filter(s => s !== set); const isNew = fresh.has(set); fresh.delete(set);
    return queue = queue.then(async () => {
      try { if (!isNew) await cloud.doc("sets/" + set.id).delete(); assetsIn([set]).forEach(dropAsset); }
      catch (e) { console.error(e); storageOk = false; }
    });
  }
  sets = sets.filter(s => s !== set); try { await req(store("sets", "readwrite").delete(set.id)); } catch { storageOk = false; } }
