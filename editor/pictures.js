/* ---------- pictures ---------- */
let uploads = 0; // pictures on their way into a set
async function shrink(file, max) {
  const url = URL.createObjectURL(file);
  try {
    const im = new Image();
    im.src = url;
    await im.decode();
    const w = im.naturalWidth || 500,
      h = im.naturalHeight || 500,
      k = Math.min(1, max / Math.max(w, h));
    const c = el("canvas", { width: Math.max(1, Math.round(w * k)), height: Math.max(1, Math.round(h * k)) }),
      x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(im, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(r, "image/jpeg", 0.88));
  } finally {
    URL.revokeObjectURL(url);
  }
}
async function upload(file, max = 640) {
  newest = { id: "", text: "" }; // a new set is being edited now, even if it's left before the picture arrives
  uploads++;
  try {
    return await send(file, max);
  } finally {
    uploads--;
  }
}
async function send(file, max) {
  let blob;
  try {
    blob = await shrink(file, max);
  } catch {
    await ask(`“${file.name}” couldn't be opened as a picture. Try a JPG or PNG.`);
    return "";
  }
  try {
    return (await api("picture", blob)).asset;
  } catch (e) {
    await ask("The picture wasn't added. " + e.message);
    return "";
  }
}
function pick(many, then) {
  const i = el("input", { type: "file", accept: "image/*", multiple: many });
  i.onchange = () => i.files.length && then([...i.files]);
  i.click();
}
async function setPicture(p, file) {
  const asset = await upload(file);
  if (!asset) return;
  remember();
  Object.assign(p, { asset, emoji: "" });
  draw();
  touch();
}
// A picture's file name as a word: "아이스_커피 (1).png" is 아이스 커피. Names that aren't Korean don't count.
function wordFrom(file) {
  const name = clean(
    clean(file.name)
      .replace(/\.[^.]+$/, "")
      .replace(/\s*\(\d+\)$/, "")
      .replace(/[_\s]+/g, " "),
  );
  return /[가-힣]/.test(name) ? name : "";
}
// Each picture goes to the word it's named after. Other pictures become new words.
async function addPictures(files) {
  const s = set(),
    added = [];
  for (const f of files) {
    const asset = await upload(f);
    if (asset) added.push({ word: wordFrom(f), asset });
  }
  if (!added.length) return;
  remember();
  s.pairs = s.pairs.filter(started);
  const same = w => clean(w).replace(/[^\p{L}\p{N}]/gu, ""), // spaces and punctuation don't matter
    filled = new Set();
  let matched = 0,
    skipped = 0,
    blank;
  for (const { word, asset } of added) {
    let p = word && [...s.pairs, ...extras(s)].find(p => same(p.word) === same(word));
    if (p && filled.has(p)) {
      skipped++;
      continue;
    }
    if (p) {
      Object.assign(p, { asset, emoji: "" });
      matched++;
    } else {
      p = { id: uid(), word, asset };
      s.pairs.push(p);
      if (!word) blank ||= p;
    }
    filled.add(p);
  }
  draw();
  touch();
  if (blank) $(`[data-id="${blank.id}"] .word`)?.focus();
  const notes = [
    matched ? `Added ${matched === 1 ? "1 picture" : matched + " pictures"} to words already in this set.` : "",
    skipped ? `Skipped ${skipped === 1 ? "1 extra picture" : skipped + " extra pictures"} with the same name.` : "",
  ].filter(Boolean);
  if (notes.length) toast(notes.join(" "), "Undo", undo);
}
