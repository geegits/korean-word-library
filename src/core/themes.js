/* ---------- visual styles and icons ---------- */
const COLORS = ["#a8322f", "#138552", "#c06a14", "#1c35a8", "#2a7fc4", "#7434b0", "#a32a62", "#0f7f86"];
// For the ninth to twelfth levels, in every style.
const MORE_COLORS = ["#55661a", "#1f2f5c", "#8a6500", "#5b6470"];
// Styles students can pick. page and accent colour the pages, colors the tiles (all eight different, one for each of the first levels),
// places are the four places on its map, ground and path are its colours, scenery is what grows between the places,
// and y says which part of the picture to show in a wide banner. The pictures are in #scenes.
// Each drawing's address has an ending that changes when the drawing does, so that devices can keep it until then.
const ART = JSON.parse($("#art").textContent);
const drawing = name => `art/${name}-${ART[name]}.webp`;
const RED = "#d3222a",
  GREEN = "#1c7a38",
  BLUE = "#1757b8",
  PURPLE = "#6d35c9",
  ORANGE = "#b85200",
  PINK = "#c72a78",
  TEAL = "#0c7180",
  BROWN = "#7a4520";
const THEMES = {
  // The order they show in: Chuseok moon, the other Korean ones, then the rest. y is where the first page's banner starts, as a part
  // of the picture's height: just above the character's head.
  moon: {
    name: "Chuseok moon",
    places: ["Moon-viewing hill", "Lantern path", "Songpyeon kitchen", "Ssireum ring"],
    ground: "#8f93ff",
    path: "#fff0b8",
    scenery: ["pampas", "lantern", "star"],
    page: "#dcdcff",
    accent: PURPLE,
    y: 0.095,
    colors: [PURPLE, PINK, BLUE, ORANGE, GREEN, RED, TEAL, BROWN],
  },
  hanok: {
    name: "Hanok village",
    places: ["Village school", "Market", "Kite workshop", "Folk games yard"],
    ground: "#b5ee51",
    path: "#f7e2b4",
    scenery: ["onggi", "azalea", "tree"],
    page: "#d3f0ff",
    accent: PINK,
    y: 0.245,
    colors: [PINK, BLUE, GREEN, ORANGE, PURPLE, TEAL, RED, BROWN],
  },
  palace: {
    name: "Palace garden",
    places: ["Royal library", "Lotus pond", "Drum tower", "Palace gate"],
    ground: "#a5e58a",
    path: "#f6e6c4",
    scenery: ["blossom-tree", "lotus", "park-bush"],
    page: "#d2f7f2",
    accent: RED,
    y: 0.315,
    colors: [RED, TEAL, PURPLE, GREEN, BLUE, ORANGE, PINK, BROWN],
  },
  river: {
    name: "Han River park",
    places: ["Riverside library", "Convenience store", "Ramyeon corner", "Bike path"],
    ground: "#b5ee51",
    path: "#e9e4dc",
    scenery: ["ginkgo", "gimbap", "bicycle"],
    page: "#d3f0ff",
    accent: TEAL,
    y: 0.3,
    colors: [TEAL, ORANGE, BLUE, PINK, GREEN, PURPLE, RED, BROWN],
  },
  night: {
    name: "Seoul at night",
    places: ["Bookshop café", "Night market", "Street food tent", "K-pop stage"],
    ground: "#a393ff",
    path: "#fff0b8",
    scenery: ["street-lamp", "light-stick", "tteokbokki"],
    page: "#e0d8ff",
    accent: PINK,
    y: 0.345,
    colors: [PINK, PURPLE, TEAL, ORANGE, BLUE, RED, GREEN, BROWN],
  },
  jeju: {
    name: "Jeju Island",
    places: ["Stone-wall village", "Tangerine farm", "Haenyeo beach", "Pony field"],
    ground: "#b5ee51",
    path: "#e9e4dc",
    scenery: ["hallabong", "canola", "seashell"],
    page: "#d3f0ff",
    accent: ORANGE,
    y: 0.275,
    colors: [ORANGE, TEAL, BLUE, GREEN, PINK, PURPLE, RED, BROWN],
  },
  admiral: {
    name: "Admiral Yi Sun-sin",
    places: ["Admiral's study", "Lookout tower", "Shipyard", "Turtle ship"],
    ground: "#f5dc9a",
    path: "#fffaf0",
    scenery: ["signal-kite", "drum", "pine"],
    page: "#d3ebff",
    accent: RED,
    y: 0.13,
    colors: [RED, BLUE, TEAL, ORANGE, PURPLE, GREEN, PINK, BROWN],
  },
  sejong: {
    name: "King Sejong",
    places: ["Royal library", "Hangul school", "Inventors' workshop", "Star-watching tower"],
    ground: "#a5e58a",
    path: "#f6e6c4",
    scenery: ["hangul-blocks", "brush", "blossom-tree"],
    page: "#d6f7fa",
    accent: PURPLE,
    y: 0.215,
    colors: [PURPLE, RED, TEAL, ORANGE, BLUE, GREEN, PINK, BROWN],
  },
  puppy: {
    name: "Puppy picnic",
    places: ["Picnic blanket", "Toy shop", "Kennel workshop", "Agility park"],
    ground: "#b5ee51",
    path: "#f7d99a",
    scenery: ["tree", "flowers", "daisies"],
    page: "#cdeeff",
    accent: RED,
    y: 0.135,
    colors: [RED, GREEN, ORANGE, BLUE, BROWN, PURPLE, TEAL, PINK],
  },
  library: {
    name: "Magic library",
    places: ["Book tower", "Potion shop", "Spell workshop", "Broom field"],
    ground: "#cc9af8",
    path: "#fdf0d0",
    scenery: ["purple-bush", "books", "mushrooms"],
    page: "#ecdcff",
    accent: PURPLE,
    y: 0.165,
    colors: [PURPLE, RED, GREEN, BLUE, BROWN, PINK, ORANGE, TEAL],
  },
  race: {
    name: "Race day",
    places: ["Petrol station", "Garage", "Mechanic's workshop", "Race track"],
    ground: "#9be853",
    path: "#f5cf95",
    scenery: ["tree", "tyres", "flowers"],
    page: "#ffe58a",
    accent: RED,
    y: 0.365,
    colors: [RED, BLUE, "#2b2b2b", PINK, GREEN, ORANGE, TEAL, PURPLE],
  },
  fairy: {
    name: "Fairy garden",
    places: ["Flower school", "Mushroom market", "Fairy workshop", "Butterfly races"],
    ground: "#86c955",
    path: "#fbe9c6",
    scenery: ["tulip", "mushrooms", "daisies"],
    page: "#d3d6ff",
    accent: PINK,
    y: 0.05,
    colors: [PINK, PURPLE, GREEN, ORANGE, BLUE, BROWN, RED, TEAL],
  },
  cat: {
    name: "Star cat",
    places: ["Star school", "Moon market", "Rocket workshop", "Comet slide"],
    ground: "#b490f6",
    path: "#ffffff",
    scenery: ["planet", "star", "cloud", "crater"],
    page: "#ffd6ec",
    accent: PURPLE,
    y: 0.04,
    colors: [PURPLE, ORANGE, PINK, BROWN, TEAL, BLUE, RED, GREEN],
  },
  jungle: {
    name: "Jungle adventure",
    places: ["Treehouse", "River", "Stone cave", "Waterfall"],
    ground: "#b4ea55",
    path: "#edc98a",
    scenery: ["leaves", "rock", "tree"],
    page: "#ffe9c2",
    accent: GREEN,
    y: 0.095,
    colors: [GREEN, BROWN, RED, PINK, TEAL, ORANGE, BLUE, PURPLE],
  },
  soccer: {
    name: "Soccer stadium",
    places: ["Changing room", "Team shop", "Training ground", "Stadium"],
    ground: "#66d646",
    path: "#f7dc7c",
    scenery: ["flag", "park-bush", "ball"],
    page: "#c9f2bb",
    accent: BLUE,
    y: 0.225,
    colors: [BLUE, GREEN, PURPLE, PINK, "#2b2b2b", RED, ORANGE, TEAL],
  },
  basketball: {
    name: "Basketball court",
    places: ["Clubhouse", "Sneaker shop", "Hoop workshop", "Arena"],
    ground: "#8fbf5c",
    path: "#f0b896",
    scenery: ["park-bush", "basketball", "tree"],
    page: "#ffd3bf",
    accent: PURPLE,
    y: 0.2,
    colors: [ORANGE, PURPLE, RED, TEAL, GREEN, BROWN, BLUE, PINK],
  },
};
// Opened from an iPad's Home Screen. Only iPads and iPhones have navigator.standalone, and no iPhone's screen is this wide.
document.documentElement.classList.toggle("ipad-app", !!navigator.standalone && Math.min(screen.width, screen.height) >= 700);
// Opened from the Home Screen of an iPhone with round corners. Those screens are more than twice as long as they're wide.
document.documentElement.classList.toggle(
  "round-app",
  !!navigator.standalone && Math.max(screen.width, screen.height) > 2 * Math.min(screen.width, screen.height),
);
let theme = "";
// The style's character, for games where it talks to the student or is the one to steer.
const friendPicture = (id = theme) => drawing(`themes/${id}-friend`);
const sadPicture = (id = theme) => drawing(`themes/${id}-sad`); // the same character, after losing a heart
// Pictures used by single games, whatever the style.
const GAME_PICTURES = Object.keys(ART)
  .filter(name => name.startsWith("games/"))
  .map(drawing);
// The icon for each game, on its button in the menu.
const GAME_ICONS = Object.keys(ART)
  .filter(name => name.startsWith("icons/"))
  .map(drawing);
const artwork = (src, cls = "") => el("img", { class: cls, src, alt: "", draggable: false });
const gamePicture = (name, cls) => artwork(drawing(`games/${name}`), cls);
const gameIcon = mode => artwork(drawing(`icons/${mode}`), "game-icon");
const placePicture = (i, id = theme) => drawing(`maps/${id}-${i + 1}`);
const sceneryPicture = name => drawing(`scenery/${name}`);
const mapPictures = (id = theme) =>
  hasVillage(id)
    ? [friendPicture(id)]
    : [...[0, 1, 2, 3].map(i => placePicture(i, id)), ...THEMES[id].scenery.map(sceneryPicture), friendPicture(id)];
const scene = id => `url("${drawing(`themes/${id}`)}")`;
// For holdPlace(), as a background can't say when it has loaded.
const scenePicture = id => readyArt(drawing(`themes/${id}`));
// Drawings that are fetched before they're needed. The same ones are shown every time, so that they appear at once.
const readied = {};
function readyArt(src, cls) {
  if (!readied[src]) {
    const im = (readied[src] = artwork(src));
    im.decoding = "sync"; // shows with the rest of the page, instead of a moment later
    im.onerror = () => delete readied[src]; // so it's tried again next time
  }
  if (cls) readied[src].className = cls;
  return readied[src];
}
// A small copy of each style's character, for choosing between them and for the button.
const smallFriend = id => readyArt(drawing(`themes/${id}-friend-small`));
// The map's drawings depend only on the style, so they can be ready long before a set is chosen.
function loadMap() {
  if (!navigator.connection?.saveData) mapPictures().forEach(src => readyArt(src));
  // A map in 3D has nothing to fetch, but takes a moment to make. The page that's opening comes first.
  if (hasVillage()) setTimeout(() => hasVillage() && readyVillage().catch(() => {}), 600);
}
function loadStyles() {
  if (!navigator.connection?.saveData) Object.keys(THEMES).forEach(id => smallFriend(id));
}
// The style picked on this device, if there is one. chosen is for browsers that don't let the site save it.
let chosen = "";
function pickedStyle() {
  const saved = chosen || prefs.get("theme") || "";
  return Object.hasOwn(THEMES, saved) ? saved : "";
}
// Uses the picked style, or Chuseok moon, which matches the icon.
function dress() {
  const root = document.documentElement;
  theme = pickedStyle() || "moon";
  const t = THEMES[theme];
  COLORS.splice(0, 8, ...t.colors);
  if (root.dataset.theme !== theme) {
    root.dataset.theme = theme;
    root.style.setProperty("--scene", scene(theme));
  }
  for (const k of ["page", "accent", "y"]) root.style.setProperty("--" + k, t[k] || "");
}
// Sets that teach colours get plain tiles, so 빨강 (red) is never written on a blue one.
const COLOUR_WORDS =
  /^(빨강|주황|노랑|초록|파랑|보라|분홍|검정|하양|갈색|회색|(빨간|주황|노란|초록|파란|보라|분홍|검은|검정|하얀|흰)색)$/;
function plainTiles(set) {
  if (set.pairs.filter(p => COLOUR_WORDS.test(clean(p.word))).length > 2) COLORS.fill("#6b6259");
}
// Behind a game goes only the open right side of the picture (1672 by 941, open from about 870), so words are easy to read.
function backdrop() {
  const s = game.style,
    k = Math.max(innerWidth / 800, innerHeight / 941);
  s.backgroundImage = scene(theme);
  s.backgroundSize = `${1672 * k}px ${941 * k}px`;
  s.backgroundPosition = "100% 45%";
}
// What this page needs to change to a style.
const stylePictures = id => [
  scenePicture(id),
  smallFriend(id), // on the style button
  ...($(".map") ? mapPictures(id) : [friendPicture(id)]).map(src => readyArt(src)),
];
// Changes to a style, then calls done, which draws the page again. It first waits a moment for the style's pictures, so that the
// page doesn't change bit by bit, then fades from one to the other if the browser can.
let picked;
async function pickStyle(id, tile, done) {
  picked = tile;
  const loaded = Promise.allSettled(stylePictures(id).map(im => im.decode()));
  await Promise.race([loaded, new Promise(late => setTimeout(late, 1500))]);
  if (picked !== tile || !tile.isConnected) return; // another one was tapped in the meantime, or the page was left
  const change = () => {
    chosen = id;
    prefs.set("theme", id);
    dress();
    done();
  };
  if (document.startViewTransition) document.startViewTransition(change).ready.catch(() => {});
  else change();
}
// A button that uses a style, then calls done.
const styleTile = (id, done, ...inside) =>
  el(
    "button",
    {
      onpointerdown: () => stylePictures(id), // a moment before the tap
      onclick: e => {
        const tile = e.currentTarget;
        for (const b of tile.parentNode.children) b.setAttribute("aria-pressed", String(b === tile));
        pickStyle(id, tile, done);
      },
    },
    ...inside,
  );
// Every character, each in its style's colour. picked marks the one in use.
const friendTiles = (done, picked) =>
  el(
    "div",
    { class: "friends" },
    ...Object.entries(THEMES).map(([id, t]) => {
      const im = artwork(drawing(`themes/${id}-friend-small`)), // its own copy, as the style button has one too
        tile = styleTile(id, done, holdPlace(el("i", {}, im), im), el("span", {}, t.name));
      tile.style.setProperty("--tile", t.page);
      if (picked) tile.setAttribute("aria-pressed", String(id === picked));
      return tile;
    }),
  );
function chooseStyle(then) {
  const d = el(
    "dialog",
    { class: "light pick" },
    el("h2", {}, "Who do you want to play with?"),
    friendTiles(() => {
      d.close();
      then?.();
    }, theme),
    el("div", { class: "row" }, el("button", { class: "btn", onclick: () => d.close() }, "Close")),
  );
  openWindow(d);
}
// then: what to do once a style is picked, for pages that need drawing again.
function styleButton(then) {
  loadStyles();
  return el("button", { class: "btn style-button", onclick: () => chooseStyle(then) }, smallFriend(theme), "Change character");
}
const bookBg = c =>
  `url("${svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 100" preserveAspectRatio="none"><rect x="4" y="10" width="242" height="87" rx="18" fill="#111"/><rect x="4" y="3" width="242" height="86" rx="18" fill="${c}" stroke="#111" stroke-width="6"/></svg>`)}")`;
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
const PRINTER =
  '<svg viewBox="0 0 24 24"><path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7z"/></svg>';
const mark = ok => svgEl(ok ? I.tick : I.cross, "mark " + (ok ? "ok" : "no"));
