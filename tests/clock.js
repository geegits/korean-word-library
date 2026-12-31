// A pretend clock, so that no test has to guess how long something takes. screens.swift puts this in every page before the page's own code.
// Timers and the time of day run as usual, until skip() moves them on. The things a pretend clock can't hurry, such as pictures, the
// browser's history and the drawing of the page, are waited for with until() and soon(), however busy the Mac is.
const { wait, skip, race, awaitsFrame } = (() => {
  const { setTimeout: start, clearTimeout: stop } = window,
    realNow = Date.now,
    timers = new Map();
  let skipped = 0,
    last = 0;
  const now = () => realNow() + skipped;
  const set = (id, t) => (t.handle = start(() => run(id), Math.max(0, t.due - now())));
  function run(id) {
    const t = timers.get(id);
    if (!t) return;
    stop(t.handle);
    if (t.every) {
      t.due += t.every;
      set(id, t);
    } else timers.delete(id);
    try {
      t.does();
    } catch (e) {
      reportError(e);
    }
  }
  const add = (does, ms, every, more) => {
    const id = ++last + 1e6,
      t = { does: () => does(...more), due: now() + (+ms || 0), every };
    timers.set(id, t);
    set(id, t);
    return id;
  };
  const end = id => {
    if (timers.has(id)) stop(timers.get(id).handle);
    timers.delete(id);
  };
  window.setTimeout = (does, ms, ...more) => add(does, ms, 0, more);
  window.setInterval = (does, ms, ...more) => add(does, ms, Math.max(1, +ms || 0), more);
  window.clearTimeout = window.clearInterval = end;
  Date.now = now;
  // Really waits, for the browser itself to do something.
  const wait = ms => new Promise(done => start(done, ms));
  // Lets everything that's ready to run do so. A timer of 0 would do as well, but browsers make those take longer.
  const { port1, port2 } = new MessageChannel(),
    turns = [];
  port1.onmessage = () => turns.shift()();
  const turn = () => new Promise(done => (turns.push(done), port2.postMessage(0)));
  // Moves the clock on, and runs everything that was due in that time, in order.
  async function skip(ms) {
    const to = now() + ms;
    while (true) {
      const next = [...timers].filter(([, t]) => t.due <= to).sort(([, a], [, b]) => a.due - b.due)[0];
      if (!next) break;
      skipped += Math.max(0, next[1].due - now());
      run(next[0]);
      await turn(); // for anything that follows from it
    }
    skipped += Math.max(0, to - now());
    for (const [id, t] of timers) {
      stop(t.handle);
      set(id, t);
    }
    await turn();
  }
  // Makes a game's own time run this many times faster. It's told how long each frame took, just as on a slow device.
  const realTime = performance.now.bind(performance),
    frame = window.requestAnimationFrame.bind(window),
    cancel = window.cancelAnimationFrame.bind(window),
    waiting = new Set(),
    watched = new Set();
  let speed = 1,
    from = 0,
    gained = 0;
  const gameTime = t => gained + from + (t - from) * speed;
  const race = times => {
    const t = realTime();
    gained = gameTime(t) - t;
    from = t;
    speed = times;
    for (const a of document.getAnimations()) if (begins.has(a)) a.startTime = begins.get(a);
  };
  // The same for what glider() in src/core/game-tools.js moves. It goes by the browser's own clock, and says when each movement began.
  const { get: timeNow } = Object.getOwnPropertyDescriptor(AnimationTimeline.prototype, "currentTime"),
    { get: begun, set: begin } = Object.getOwnPropertyDescriptor(Animation.prototype, "startTime"),
    begins = new WeakMap();
  Object.defineProperty(AnimationTimeline.prototype, "currentTime", { get() { return gameTime(timeNow.call(this)); } });
  Object.defineProperty(Animation.prototype, "startTime", {
    get() {
      return begins.get(this) ?? begun.call(this);
    },
    set(t) {
      begins.set(this, t);
      const real = timeNow.call(document.timeline);
      this.playbackRate = speed;
      begin.call(this, real - (gameTime(real) - t) / speed);
    },
  });
  performance.now = () => gameTime(realTime());
  window.requestAnimationFrame = does => {
    const id = frame(t => {
      waiting.delete(id);
      does(gameTime(t));
    });
    waiting.add(id);
    return id;
  };
  window.cancelAnimationFrame = id => {
    waiting.delete(id);
    cancel(id);
  };
  // Whether the page has asked to be told when the screen is next drawn, or when something on it changes size or comes into view.
  for (const name of ["ResizeObserver", "IntersectionObserver"]) {
    window[name] = class extends window[name] {
      #seen = new Set();
      observe(e, ...more) {
        super.observe(e, ...more);
        this.#seen.add(e);
        watched.add(e);
      }
      unobserve(e) {
        super.unobserve(e);
        this.#seen.delete(e);
        watched.delete(e);
      }
      disconnect() {
        super.disconnect();
        for (const e of this.#seen) watched.delete(e);
        this.#seen.clear();
      }
    };
  }
  const awaitsFrame = () => {
    for (const e of watched) if (!e.isConnected) watched.delete(e);
    return waiting.size + watched.size > 0;
  };
  return { wait, skip, race, awaitsFrame };
})();
// Waits for something to be true, and says whether it was in the end. The long limit is only ever reached when something's wrong.
async function soon(ready, most = 15000) {
  // Most things take a moment, so it looks more often at first.
  for (let left = most, ms = 2; ; await wait(ms)) {
    if (ready()) return true;
    if ((left -= ms) < 0) return false;
    if (most - left > 40) ms = 20;
  }
}
async function until(ready) {
  if (!(await soon(ready))) throw new Error(`Waited too long: ${ready}`);
}
// The same, but it moves the clock on while it waits, for things that come after a pause.
async function hurry(ready) {
  for (let i = 0; i < 500 && !ready(); i++) await skip(20);
  return ready() || soon(ready);
}
// Until the page has been drawn, if anything on it is waiting for that. If not, there's nothing to wait for, as asking where something
// is always gives its latest place. Most pages are like this, and waiting for the screen every time took most of a minute.
async function drawn() {
  for (let i = 0; i < 2 && awaitsFrame(); i++) await new Promise(done => requestAnimationFrame(done));
}
// Until a page is ready to look at: its pictures have arrived, its timers have run for a moment, and it's been drawn.
async function settled(ms = 250) {
  const near = im => im.checkVisibility() && im.getBoundingClientRect().top < innerHeight;
  // Going on as soon as the last one arrives, instead of looking every so often, took a third off the longest test.
  for (let late; (late = [...document.images].find(im => !im.complete && near(im))); ) {
    const arrives = new Promise(done => ["load", "error"].forEach(what => late.addEventListener(what, () => done(true), { once: true })));
    if (!(await Promise.race([arrives, soon(() => late.complete || !late.isConnected)]))) break;
  }
  await skip(ms);
  await drawn();
}
