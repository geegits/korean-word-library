// Tries to highlight, save and zoom, on each kind of page. In the home screen app none of it works, and in a browser it's left alone.
// test_screens.py runs this.
const problems = [];
const check = (what, right) => right || problems.push(what);
const stopped = (type, on = document.body) => {
  const e = new Event(type, { bubbles: true, cancelable: true });
  on.dispatchEvent(e);
  return e.defaultPrevented;
};
const app = DEVICE.app,
  place = document.querySelector("h1, h2, p") || document.body,
  say = app ? "doesn't stop" : "stops";
for (const type of ["contextmenu", "selectstart", "dragstart", "gesturestart", "gesturechange"]) check(`It ${say} ${type}`, stopped(type, place) === app);
const style = getComputedStyle(place);
if (app) {
  check("Text can be highlighted", style.webkitUserSelect === "none");
  check("It can be zoomed or bounced", style.touchAction === "pan-x pan-y" && style.overscrollBehaviorY === "none");
}
check(`It ${app ? "can" : "can't"} be zoomed with two fingers`, document.querySelector("meta[name=viewport]").content.includes("user-scalable=no") === app);

// The second of two quick taps is refused, as holding it brings up the magnifying glass, and it's clicked instead.
const target = document.createElement("button");
let clicks = 0;
target.onclick = () => clicks++;
document.body.append(target);
const touch = type => {
  const e = new Event(type, { bubbles: true, cancelable: true }),
    touches = [{ clientX: 200, clientY: 200 }];
  Object.defineProperties(e, { changedTouches: { value: touches }, touches: { value: touches } });
  target.dispatchEvent(e);
  return e.defaultPrevented;
};
if (window.changedAt !== undefined || typeof changedAt !== "undefined") changedAt -= 1000;
check("The first tap is refused", !touch("touchstart"));
touch("touchend");
check(`A second quick tap is ${app ? "allowed" : "refused"}`, touch("touchstart") === app);
touch("touchend");
check(`The second tap clicks ${clicks} times`, clicks === (app ? 1 : 0));
target.remove();

// The bar across the top that stops the system's blur. It can't be seen, and only shows as itself in a real app, so its rules are read
// from the page: where they apply, and that nothing else changes them.
const strip = document.querySelector("#top-strip");
if (strip) {
  const found = [];
  const look = (rules, when) => {
    for (const rule of rules) {
      if (rule.cssRules?.length && !rule.selectorText) look(rule.cssRules, [...when, rule.conditionText]);
      else if (rule.selectorText && strip.matches(rule.selectorText) && !/^(\*|:root|html|body)/.test(rule.selectorText)) found.push({ when: when.join(" and "), style: rule.style });
    }
  };
  for (const sheet of document.styleSheets) look(sheet.cssRules, []);
  check(`${found.length} rules change the strip at the top, not 2`, found.length === 2);
  const [usual, inApp] = found;
  check("The strip at the top isn't hidden in a browser", usual?.style.display === "none" && !usual.when);
  check(`The strip at the top is for ${inApp?.when}`, /-webkit-touch-callout: ?none/.test(inApp?.when) && /display-mode: ?standalone/.test(inApp?.when));
  // As it would be in the app.
  if (inApp) strip.style.cssText = inApp.style.cssText;
  const now = getComputedStyle(strip),
    { left, top, width, height } = strip.getBoundingClientRect();
  check(`The strip at the top is at ${[left, top, width, height]}`, !left && !top && width === document.documentElement.clientWidth && height === 12);
  check("The strip at the top is hidden, or behind something", now.display === "block" && now.position === "fixed" && now.visibility === "visible" && now.opacity === "1" && now.zIndex === "2147483647");
  check("The strip at the top has no colour, or can be seen", !/, 0\)$|transparent/.test(now.backgroundColor) && now.webkitBackgroundClip === "text" && now.pointerEvents === "none");
  strip.style.cssText = "";
} else check("There's no strip at the top", !document.querySelector("#game"));
return { problems };
