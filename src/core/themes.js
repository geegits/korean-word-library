/* ---------- visual styles and icons ---------- */
const COLORS = ["#a8322f", "#138552", "#c06a14", "#1c35a8", "#2a7fc4", "#7434b0", "#a32a62", "#0f7f86"];
// Styles students can pick. page and accent colour the pages, colors the tiles, heroName is what the character is called,
// places are the four places on its map,
// and y says which part of the picture to show in a wide banner. The pictures are in #scenes.
const SCENES = JSON.parse($("#scenes").textContent);
const RED = "#d3222a",
  GREEN = "#1c7a38",
  BLUE = "#1757b8",
  PURPLE = "#6d35c9",
  ORANGE = "#b85200",
  PINK = "#c72a78",
  TEAL = "#0c7180",
  BROWN = "#7a4520";
const THEMES = {
  puppy: {
    name: "Puppy picnic",
    places: ["Picnic blanket", "Toy shop", "Kennel workshop", "Agility park"],
    heroName: "puppy",
    page: "#cdeeff",
    accent: RED,
    y: "22%",
    colors: [RED, GREEN, ORANGE, BLUE, BROWN, PURPLE, TEAL, PINK],
  },
  library: {
    name: "Magic library",
    places: ["Book tower", "Potion shop", "Spell workshop", "Broom field"],
    heroName: "owl",
    page: "#ecdcff",
    accent: PURPLE,
    y: "25%",
    colors: [PURPLE, RED, GREEN, BLUE, BROWN, PINK, ORANGE, TEAL],
  },
  race: {
    name: "Race day",
    places: ["Petrol station", "Garage", "Mechanic's workshop", "Race track"],
    heroName: "race car",
    page: "#ffe58a",
    accent: RED,
    y: "72%",
    colors: [RED, BLUE, "#2b2b2b", RED, GREEN, ORANGE, BLUE, PURPLE],
  },
  fairy: {
    name: "Fairy garden",
    places: ["Flower school", "Mushroom market", "Fairy workshop", "Butterfly races"],
    heroName: "fairy",
    page: "#d3d6ff",
    accent: PINK,
    y: "28%",
    colors: [PINK, PURPLE, GREEN, PINK, BLUE, PURPLE, RED, TEAL],
  },
  cat: {
    name: "Star cat",
    places: ["Star school", "Moon market", "Rocket workshop", "Comet slide"],
    heroName: "cat",
    page: "#ffd6ec",
    accent: PURPLE,
    y: "20%",
    colors: [PURPLE, ORANGE, PINK, PURPLE, TEAL, BLUE, PINK, GREEN],
  },
  jungle: {
    name: "Jungle adventure",
    places: ["Treehouse", "River", "Stone cave", "Waterfall"],
    heroName: "monkey",
    page: "#ffe9c2",
    accent: GREEN,
    y: "30%",
    colors: [GREEN, BROWN, RED, GREEN, TEAL, ORANGE, BLUE, PURPLE],
  },
  soccer: {
    name: "Soccer stadium",
    places: ["Changing room", "Team shop", "Training ground", "Stadium"],
    heroName: "soccer ball",
    page: "#c9f2bb",
    accent: BLUE,
    y: "50%",
    colors: [BLUE, GREEN, PURPLE, BLUE, "#2b2b2b", RED, ORANGE, TEAL],
  },
  basketball: {
    name: "Basketball court",
    places: ["Clubhouse", "Sneaker shop", "Hoop workshop", "Arena"],
    heroName: "basketball",
    page: "#ffd3bf",
    accent: PURPLE,
    y: "38%",
    colors: [ORANGE, PURPLE, RED, PURPLE, GREEN, ORANGE, BLUE, PINK],
  },
};
// Only iPads and iPhones have navigator.standalone.
document.documentElement.classList.toggle("home-screen", !!navigator.standalone);
let theme = "";
// The style's character, for games where it talks to the student or is the one to steer.
const friendPicture = () => `art/themes/${theme}-friend.webp`;
// Pictures used by single games, whatever the style.
const GAME_PICTURES = ["alien", "ghost", "gift", "hammer", "miner", "mole", "mound", "plane", "rocket"].map(
  name => `art/games/${name}.webp`,
);
const artwork = (src, cls = "") => el("img", { class: cls, src, alt: "", draggable: false });
const gamePicture = (name, cls) => artwork(`art/games/${name}.webp`, cls);
const mapPicture = () => `art/maps/${theme}.webp`;
const scene = id => `url("${SCENES[id]}")`;
// Uses the style picked on this device, or Puppy picnic.
function dress() {
  const saved = prefs.get("theme"),
    root = document.documentElement;
  theme = Object.hasOwn(SCENES, saved || "") ? saved : "puppy";
  const t = THEMES[theme];
  COLORS.splice(0, 8, ...t.colors);
  if (root.dataset.theme !== theme) {
    root.dataset.theme = theme;
    root.style.setProperty("--scene", scene(theme));
  }
  for (const k of ["page", "accent", "y"]) root.style.setProperty("--" + k, t[k] || "");
}
// Behind a game goes only the open right side of the picture (1672 by 941, open from about 870), so words are easy to read.
function backdrop() {
  const s = game.style,
    k = Math.max(innerWidth / 800, innerHeight / 941);
  s.backgroundImage = scene(theme);
  s.backgroundSize = `${1672 * k}px ${941 * k}px`;
  s.backgroundPosition = "100% 45%";
}
// A picture button for each style. Tapping one uses it, then calls done.
const styleTiles = done =>
  el(
    "div",
    { class: "styles" },
    ...Object.entries(THEMES).map(([id, t]) => {
      const i = el("i");
      i.style.backgroundImage = scene(id);
      return el(
        "button",
        {
          "aria-pressed": String(id === theme),
          onclick: () => {
            prefs.set("theme", id);
            dress();
            done();
          },
        },
        i,
        el("span", {}, t.name),
      );
    }),
  );
function chooseStyle(then) {
  const d = el(
    "dialog",
    { class: "light wide" },
    el("h2", {}, "Choose your style"),
    styleTiles(() => {
      d.close();
      then?.();
    }),
    el("div", { class: "row" }, el("button", { class: "btn", onclick: () => d.close() }, "Close")),
  );
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
}
// then: what to do once a style is picked, for pages that need drawing again.
const styleButton = then => el("button", { class: "btn", onclick: () => chooseStyle(then) }, "🎨 Choose your style");
const bookBg = c =>
  `url("${svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 100"><rect x="4" y="10" width="242" height="87" rx="18" fill="#111"/><rect x="4" y="3" width="242" height="86" rx="18" fill="${c}" stroke="#111" stroke-width="6"/></svg>`)}")`;
const I = {
  pause: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.5 8v8M14.5 8v8"/></svg>',
  on: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
  off: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/></svg>',
  full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  tick: '<svg viewBox="0 0 30 30"><path d="M5 16l7 8L26 5"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg>',
  star: '<svg viewBox="0 0 42 42"><path d="M21 4l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/></svg>',
  cross: '<svg viewBox="0 0 30 30"><path d="M7 7l16 16M23 7L7 23"/></svg>',
};
const mark = ok => svgEl(ok ? I.tick : I.cross, "mark " + (ok ? "ok" : "no"));
