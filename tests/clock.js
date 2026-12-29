// A pretend clock, so that no test has to guess how long something takes. screens.swift puts this in every page before the page's own code.
// Timers and the time of day run as usual, until skip() moves them on. The things a pretend clock can't hurry, such as pictures, the
// browser's history and the drawing of the page, are waited for with until() and soon(), however busy the Mac is.
const { wait, skip } = (() => {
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
  // Moves the clock on, and runs everything that was due in that time, in order.
  async function skip(ms) {
    const to = now() + ms;
    while (true) {
      const next = [...timers].filter(([, t]) => t.due <= to).sort(([, a], [, b]) => a.due - b.due)[0];
      if (!next) break;
      skipped += Math.max(0, next[1].due - now());
      run(next[0]);
      await wait(0); // for anything that follows from it
    }
    skipped += Math.max(0, to - now());
    for (const [id, t] of timers) {
      stop(t.handle);
      set(id, t);
    }
    await wait(0);
  }
  return { wait, skip };
})();
// Waits for something to be true, and says whether it was in the end. The long limit is only ever reached when something's wrong.
async function soon(ready, most = 15000) {
  for (const end = performance.now() + most; ; await wait(20)) {
    if (ready()) return true;
    if (performance.now() > end) return false;
  }
}
async function until(ready) {
  if (!(await soon(ready))) throw new Error(`Waited too long: ${ready}`);
}
// Until the page has been drawn, including anything that measures it first.
const drawn = () => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
// Until a page is ready to look at: its pictures have arrived, its timers have run for a moment, and it's been drawn.
async function settled(ms = 250) {
  const near = im => im.checkVisibility() && im.getBoundingClientRect().top < innerHeight;
  await soon(() => [...document.images].every(im => im.complete || !near(im)));
  await skip(ms);
  await drawn();
}
