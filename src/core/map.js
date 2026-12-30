/* ---------- the map of games ---------- */
// Each kind of game is a place on the map, in this order along the path.
const GROUPS = ["Learn the words", "Match and choose", "Spell and build", "Action games"];
// Fetches a set's pictures and audio early, so they are ready when a game starts.
function preload(s) {
  loadClips(s);
  const fetchPicture = src =>
    new Promise(done => {
      const im = new Image();
      im.onload = im.onerror = done;
      im.src = src;
    });
  // The set's own pictures come first. On slow wifi, the drawings for all the games would hold them up.
  const own = [...s.pairs, ...(s.distractors || []), s.diagram || {}].filter(p => p.img);
  Promise.all([friendPicture(), ...own.map(p => p.img)].map(fetchPicture)).then(() => [...GAME_ICONS, ...GAME_PICTURES].forEach(fetchPicture));
}
// open: the kind of game whose list to show at once, if any.
function menu(s, open) {
  if (visit({ set: s.id })) return;
  const last = GAMES[s.last],
    played = GROUPS.indexOf(last?.group);
  stopGame();
  dress();
  const walks = hasVillage(); // whether this style's map is one to walk around, in village/walk.js
  const places = GROUPS.map((group, i) => {
    const place = THEMES[theme].places[i];
    return el(
      "button",
      { class: i === played ? "place played" : "place", onclick: walks ? null : () => openPlace(s, group, place) },
      walks ? null : readyArt(placePicture(i), "building"),
      // The style's character waits where the student last played.
      i === played && !walks ? readyArt(friendPicture(), "here") : null,
      el(
        "span",
        {},
        el("b", {}, group),
        el("small", {}, place),
        i === played ? el("em", {}, `Last played: ${last.name}`) : null,
      ),
    );
  });
  const map = el("div", { class: "map" }, ...places);
  app.replaceChildren(
    el(
      "nav",
      { class: "top-bar" },
      el(
        "div",
        {},
        backButton("All sets", () => setList(s.level, s)),
        styleButton(() => menu(s)),
      ),
    ),
    el("div", { class: "page wide" }, el("h1", { class: "step-title" }, s.title), map),
  );
  startScroll();
  if (walks) {
    const drawn = again => {
      noVillages = !again;
      if (!app.hidden && map.isConnected) menu(s);
    };
    walkMap(map, places, played, i => openPlace(s, GROUPS[i], THEMES[theme].places[i]), drawn);
  } else drawMap(map, places);
  preload(s); // after the map, so its own pictures come first
  places[played]?.focus({ preventScroll: true });
  if (open) openPlace(s, open, THEMES[theme].places[GROUPS.indexOf(open)]);
}
// Fills the map's space, whatever its shape: the places in a square, or a zigzag on a tall phone, or a row on a wide one.
// Then it draws the path between them, and puts scenery in the gaps.
function drawMap(map, places) {
  const { ground, path, scenery } = THEMES[theme],
    drawings = [...map.querySelectorAll("img"), ...scenery.map(name => readyArt(sceneryPicture(name)))],
    under = el("div", { class: "under" });
  map.prepend(under);
  map.style.setProperty("--ground", ground);
  map.style.setProperty("--path", path);
  let drawn;
  const draw = () => {
    const w = map.clientWidth,
      h = map.clientHeight;
    if (!w || !h) return;
    map.style.setProperty("--part", Math.min(w, h) / 100 + "px"); // for the size of the labels
    map.classList.toggle("little", w <= 500 || h <= 400);
    if (map.classList.contains("loading") || drawn === `${w} ${h}`) return;
    drawn = `${w} ${h}`;
    map.dataset.shape = w / h < 0.72 ? "tall" : w / h > 2.2 ? "wide" : "square";
    // Where each drawing really is, as it can be narrower than its image, and its label.
    const spots = places.map(p => {
      const im = $(".building", p),
        label = $("span", p),
        k = Math.min(im.offsetWidth / (im.naturalWidth || 1), im.offsetHeight / (im.naturalHeight || 1)),
        iw = im.naturalWidth * k,
        top = p.offsetTop + im.offsetTop;
      return {
        x: p.offsetLeft + (p.offsetWidth - iw) / 2,
        y: top,
        w: iw,
        h: p.offsetTop + label.offsetTop + label.offsetHeight - top,
      };
    });
    const unit = Math.min(12, Math.sqrt(w * h) / 100), // the road and scenery stop growing when the buildings do
      most = Math.max(16, Math.round((w * h) / 130000)),
      points = spots.map(b => [b.x + b.w / 2, b.y + b.h * 0.6]);
    // The path stops at the near side of the last place, as some have gaps it would show through.
    const reach = spots[3].w * 0.28;
    points[3][0] += Math.max(-reach, Math.min(reach, points[2][0] - points[3][0]));
    const line = roadThrough(points);
    under.innerHTML = `<svg width="${w}" height="${h}"><path class="edge" d="${line}" stroke-width="${4.6 * unit}"/><path class="road" d="${line}" stroke-width="${3.7 * unit}"/></svg>`;
    const road = $("path", under),
      length = road.getTotalLength(),
      steps = Array.from({ length: 80 }, (_, i) => road.getPointAtLength((length * i) / 79)),
      taken = [...spots];
    const size = 10 * unit;
    let n = 0;
    // Always the same scatter for the same shape, so nothing jumps about.
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let tries = 0; tries < 600 && n < most; tries++) {
      const s = size * (tries < 200 ? 0.8 + random() * 0.3 : 0.6), // smaller ones fit the gaps that are left
        x = random() * (w - s),
        y = random() * (h - s),
        apart = b => x > b.x + b.w || x + s < b.x || y > b.y + b.h || y + s < b.y;
      if (!taken.every(apart)) continue;
      if (steps.some(q => Math.hypot(q.x - x - s / 2, q.y - y - s / 2) < s / 2 + 3 * unit)) continue;
      const im = artwork(sceneryPicture(scenery[n++ % scenery.length]));
      im.decoding = "sync";
      im.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px`;
      under.append(im);
      taken.push({ x: x - s * 0.4, y: y - s * 0.4, w: s * 1.8, h: s * 1.8 });
    }
  };
  new ResizeObserver(draw).observe(map);
  if (drawings.every(im => im.complete)) return draw();
  // The path and scenery go between the buildings, so everything waits for all the drawings, then appears together.
  map.classList.add("loading", "fades");
  Promise.allSettled(drawings.map(im => im.decode())).then(() => {
    map.classList.remove("loading");
    draw();
  });
}
// A smooth line through the middle of each place, for an SVG path.
function roadThrough(points) {
  return points
    .map(([x, y], i) => {
      if (!i) return `M${x} ${y}`;
      const [a, b] = points[i - 1];
      if (Math.abs(y - b) < 40) return `C${a + (x - a) / 3} ${b + 40} ${a + ((x - a) * 2) / 3} ${y - 40} ${x} ${y}`;
      return `C${a} ${(b + y) / 2} ${x} ${(b + y) / 2} ${x} ${y}`;
    })
    .join("");
}
// The games at one place, on top of the map.
function openPlace(s, group, place) {
  const d = el(
    "dialog",
    { class: "light wide" },
    el("h2", {}, group),
    el("p", {}, place),
    el(
      "div",
      { class: "games" },
      ...gamesFor(s)
        .filter(m => GAMES[m].group === group)
        .map(m =>
          el(
            "button",
            {
              class: m === s.last ? "played" : "",
              onclick: () => {
                d.close();
                play(s, m);
              },
            },
            gameIcon(m),
            GAMES[m].name,
            m === s.last ? el("em", {}, "Last played") : null,
          ),
        ),
    ),
    el("div", { class: "row" }, el("button", { class: "btn", onclick: () => d.close() }, "Back to the map")),
  );
  screenChanged(); // so that a quick extra tap on a place doesn't start a game
  openWindow(d);
}
