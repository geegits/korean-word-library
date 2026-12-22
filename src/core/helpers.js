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
const svgEl = (html, cls) => {
  const d = el("div", { class: cls || "" });
  d.innerHTML = html;
  return d;
};
const shuffle = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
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
};
function pic(pair) {
  const d = el("div", { class: "pic" });
  const src = srcOf(pair);
  if (src) d.append(el("img", { src, alt: "", draggable: false }));
  else if (pair.emoji) d.append(el("span", {}, pair.emoji));
  return d;
}
const srcOf = p => p.img || (p.asset ? "/_blob/" + p.asset : "");
const hasPic = p => !!(srcOf(p) || clean(p.emoji));
const ready = p => clean(p.word) && hasPic(p);
// In-page dialogs: the browser's own pop-ups are blocked in the online version.
function ask(message, yes) {
  return new Promise(done => {
    const d = el(
      "dialog",
      { class: "light" },
      el("p", {}, message),
      el(
        "div",
        { class: "row" },
        yes ? el("button", { class: "btn", onclick: () => d.close("") }, "Cancel") : null,
        el("button", { class: "btn main", onclick: () => d.close("yes") }, yes || "OK"),
      ),
    );
    d.addEventListener("close", () => {
      d.remove();
      done(d.returnValue === "yes");
    });
    document.body.append(d);
    d.showModal();
  });
}
