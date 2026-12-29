/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k.includes("-")) e.setAttribute(k, v);
    else e[k] = v;
  }
  e.append(...kids.filter(k => k != null));
  return e;
}
// Opens a window on top of the page. Tapping around it closes it, unless it's busy, when its Close button is off too.
// The page behind it can't scroll: base.css sees to that.
function openWindow(d) {
  const isOutside = e => {
    const { left, right, top, bottom } = d.getBoundingClientRect();
    return e.target === d && (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom);
  };
  let began = false; // outside too, so that dragging out of it, as when highlighting words, doesn't close it
  d.addEventListener("pointerdown", e => (began = isOutside(e)));
  d.addEventListener("click", e => began && isOutside(e) && !d.querySelector(".row .btn:disabled") && d.close());
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
}
const svgEl = (html, cls) => {
  const d = el("div", { class: cls || "" });
  d.innerHTML = html;
  return d;
};
const STAR = '<path d="M21 3l5.5 12 13 1.5-9.7 8.9 2.6 12.9L21 32l-11.4 6.3 2.6-12.9-9.7-8.9 13-1.5z"/>'; // in a viewBox of 0 0 42 42
const shuffle = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
// Splits a list into parts of about the same size.
function chunks(pairs, size) {
  const n = Math.ceil(pairs.length / size),
    out = Array.from({ length: n }, () => []);
  pairs.forEach((p, i) => out[i % n].push(p));
  return out;
}
const svgUrl = s => "data:image/svg+xml," + encodeURIComponent(s);
const clean = s =>
  String(s || "")
    .normalize("NFC")
    .trim();
const prefs = {
  get(k) {
    try {
      return localStorage.getItem("kwl-" + k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem("kwl-" + k, v);
    } catch {}
  },
  remove(k) {
    try {
      localStorage.removeItem("kwl-" + k);
    } catch {}
  },
};
// Fetches pictures for the page after this one, once each, behind anything this page needs.
const early = new Set();
function loadEarly(pictures) {
  if (navigator.connection?.saveData) return;
  for (const src of pictures) {
    if (!src || early.has(src)) continue;
    early.add(src);
    const im = new Image();
    im.fetchPriority = "low";
    im.src = src;
  }
}
// Shows a shimmering placeholder in the box until its pictures have loaded, or failed to.
function holdPlace(box, ...images) {
  const waiting = images.filter(im => !im.complete);
  if (!waiting.length) return box;
  box.classList.add("loading");
  const loaded = im =>
    new Promise(done => ["load", "error"].forEach(e => im.addEventListener(e, done, { once: true })));
  Promise.all(waiting.map(loaded)).then(() => box.classList.remove("loading"));
  return box;
}
function pic(pair) {
  const d = el("div", { class: "pic" });
  if (pair.img) {
    const im = el("img", { src: pair.img, alt: "", draggable: false });
    d.append(im);
    holdPlace(d, im);
  } else if (pair.emoji) d.append(el("span", {}, pair.emoji));
  return d;
}
const hasPic = p => !!(p.img || clean(p.emoji));
const ready = p => clean(p.word) && hasPic(p);
// Android's menu for saving a picture, when it's held. base.css stops the one on iPhones and iPads.
document.addEventListener("contextmenu", e => e.pointerType === "touch" && e.preventDefault());
