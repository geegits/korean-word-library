/* ---------- sound ---------- */
let muted = prefs.get("muted") === "1",
  ac;
function startAudio() {
  if (document.hidden && onApple()) throw new Error("in the background");
  if (onApple()) keepAwake(); // first, so that silent mode doesn't mute what follows
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    // Stays connected, and silent. Without it, the first sound after any silence makes Safari set up the speaker again, which
    // holds up the page for a moment and makes moving things jerk.
    ac.createGain().connect(ac.destination);
  }
  // Only if it needs it, as this holds up the page for a moment, even if it's running already.
  if (ac.state !== "running") ac.resume().catch(() => {});
}
/* iPhones and iPads have two traps:
   - Their media player appears, even on the lock screen and after the sound ends, for any <audio> clip of about a second or more, and for
     every sound if navigator.audioSession.type is "playback". So there, words are played the way tones are, and the type isn't set.
   - Silent mode mutes tones, but not while a clip plays. So half a second of silence, too short for the media player, plays over and over. */
const onApple = () => isApple() && isPhoneOrTablet();
let quiet;
function keepAwake() {
  if (muted) return;
  if (!quiet) {
    quiet = new Audio(SILENCE);
    quiet.loop = true;
  }
  if (quiet.paused) quiet.play().catch(() => {});
}
// After a while in the background, tones can stay silent there. So they're shut down on the way out and started afresh on the way back.
document.addEventListener("visibilitychange", () => {
  if (!onApple()) return;
  if (document.hidden) {
    if (!ac) return;
    hush();
    quiet?.pause();
    ac.close().catch(() => {});
    ac = null;
  } else if (quiet && !muted) startAudio();
});
// Starting afresh may have to wait for a tap.
document.addEventListener("click", () => ac && ac.state !== "running" && !muted && onApple() && startAudio(), true);
// Plays frequency f after t seconds, for d seconds, sliding to another frequency if one is given.
function tone(f, t = 0, d = 0.14, type = "sine", v = 0.14, to = f) {
  if (muted) return;
  try {
    startAudio();
    const o = ac.createOscillator(),
      g = ac.createGain(),
      at = ac.currentTime + t;
    o.type = type;
    o.frequency.setValueAtTime(f, at);
    o.frequency.exponentialRampToValueAtTime(to, at + d);
    g.gain.setValueAtTime(v, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + d);
    o.connect(g).connect(ac.destination);
    o.start(at);
    o.stop(at + d);
  } catch {}
}
// Rushing air: hiss, with only the part around one frequency let through. It swells, then fades. f to `to` is how it slides.
let hiss;
function wind(f, to, t = 0, d = 0.3, v = 0.3) {
  if (muted) return;
  try {
    startAudio();
    if (!hiss) {
      hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const data = hiss.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const s = ac.createBufferSource(),
      band = ac.createBiquadFilter(),
      g = ac.createGain(),
      at = ac.currentTime + t;
    s.buffer = hiss;
    s.loop = true;
    band.type = "bandpass";
    band.frequency.setValueAtTime(f, at);
    band.frequency.exponentialRampToValueAtTime(to, at + d);
    g.gain.setValueAtTime(0.001, at);
    g.gain.exponentialRampToValueAtTime(v, at + d * 0.35);
    g.gain.exponentialRampToValueAtTime(0.001, at + d);
    s.connect(band).connect(g).connect(ac.destination);
    s.start(at);
    s.stop(at + d);
  } catch {}
}
// ok and no can start a little later, to follow another sound.
const snd = {
  drop: () => tone(260, 0, 0.1, "triangle"),
  ok: (at = 0) => {
    tone(660, at);
    tone(990, at + 0.09, 0.2);
  },
  no: (at = 0) => {
    tone(220, at, 0.2, "triangle");
    tone(165, at + 0.14, 0.28, "triangle");
  },
  // A heart breaking: three notes going down.
  sad: () => {
    tone(392, 0.1, 0.22, "triangle");
    tone(330, 0.32, 0.22, "triangle");
    tone(262, 0.54, 0.5, "triangle");
  },
  // A toy hammer: squeezed, then let go.
  squeak: () => {
    tone(700, 0.09, 0.09, "triangle", 0.2, 1700);
    tone(1500, 0.19, 0.13, "triangle", 0.14, 800);
  },
  // A miner's claw: the rope running out, then the claw closing.
  unwind: () => tone(620, 0, 0.25, "triangle", 0.12, 240),
  grab: () => tone(190, 0, 0.09, "square", 0.07, 120),
  takeoff: () => {
    wind(250, 1800, 0, 1.1, 0.35);
    tone(90, 0, 1, "triangle", 0.12, 260);
  },
  swoosh: () => wind(500, 2600, 0, 0.32, 0.4),
  // A blade: a quick rush of air with a bright ring.
  slice: () => {
    wind(2200, 9000, 0, 0.14, 0.6);
    tone(3400, 0.02, 0.12, "triangle", 0.07, 1500);
  },
  // Bumping into a cloud.
  puff: () => {
    wind(1400, 250, 0, 0.3, 0.4);
    tone(260, 0, 0.2, "sine", 0.2, 90);
  },
  // Being chased: a heartbeat, louder as danger gets nearer (from 0 to 1), and running into a wall.
  heart: near => {
    tone(70, 0, 0.12, "sine", 0.18 + near * 0.3, 45);
    tone(60, 0.16, 0.12, "sine", 0.12 + near * 0.2, 40);
  },
  crash: () => tone(140, 0, 0.25, "square", 0.1, 40),
  // Boots on a ball, and a fish landing in a bucket.
  kick: () => {
    tone(150, 0, 0.12, "sine", 0.4, 55);
    wind(900, 300, 0, 0.12, 0.3);
  },
  splash: () => {
    wind(700, 2400, 0, 0.22, 0.35);
    tone(420, 0, 0.12, "sine", 0.15, 180);
  },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.32)),
};
// Each text has its own clip in #clips, so it sounds the same everywhere. Without one, the device's own voice is used.
const CLIPS = JSON.parse($("#clips").textContent);
const voice = new Audio();
const loaded = {};
let saying = 0,
  word; // the one playing, on an iPhone or iPad
// Everything a set can say.
const textsIn = set =>
  [...set.pairs, ...(set.distractors || []), ...(set.diagram?.points || [])]
    .flatMap(p => [clean(p.word), clean(p.sentence)])
    .filter(Boolean);
// Fetches a set's clips early, so that they play at once.
function loadClips(set) {
  for (const text of textsIn(set)) {
    if (!CLIPS[text] || loaded[text]) continue;
    loaded[text] = CLIPS[text];
    fetch(CLIPS[text])
      .then(r => (r.ok ? r.blob() : Promise.reject(new Error("clip " + r.status))))
      .then(b => (loaded[text] = URL.createObjectURL(b)))
      .catch(() => delete loaded[text]);
  }
}
function hush() {
  saying++;
  if (voice.src !== MOMENT) voice.pause(); // that one is left to finish, as cutting it off holds up the page
  word?.stop();
  word = null;
  if (window.speechSynthesis?.speaking || window.speechSynthesis?.pending) speechSynthesis.cancel();
}
function speak(text) {
  if (muted || (document.hidden && onApple())) return;
  text = clean(text);
  hush();
  if (!CLIPS[text]) return deviceSpeak(text);
  const mine = saying,
    // If something else was said in the meantime, a clip that didn't play no longer matters.
    clip = () => {
      if (mine !== saying) return;
      voice.src = loaded[text] || CLIPS[text];
      voice.play().catch(() => mine === saying && deviceSpeak(text));
    };
  if (onApple()) sayWord(loaded[text] || CLIPS[text], mine).catch(clip);
  else clip();
}
// Plays a clip the way tones are played. It fails if that isn't working, and then the clip is played the usual way.
async function sayWord(url, mine) {
  startAudio();
  const now = ac,
    sound = await now.decodeAudioData(await (await fetch(url)).arrayBuffer());
  if (now.state !== "running") await Promise.race([now.resume(), new Promise(r => setTimeout(r, 400))]);
  if (mine !== saying) return;
  if (now.state !== "running") throw new Error("sound is " + now.state);
  word = now.createBufferSource();
  word.buffer = sound;
  word.connect(now.destination);
  word.start();
}
function deviceSpeak(text) {
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ko-KR";
  u.rate = 0.8;
  const ko = speechSynthesis.getVoices().filter(v => v.lang.startsWith("ko")),
    v = ko.find(v => /yuna|유나|google|sunhi/i.test(v.name)) || ko[0];
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
window.speechSynthesis?.getVoices();
// iPads only allow sound that starts during a tap, until the same player has been used in one. So on Start, play a moment of silence.
const silence = seconds => {
  const n = seconds * 8000,
    d = new DataView(new ArrayBuffer(44 + n)),
    text = (at, s) => [...s].forEach((c, i) => d.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF");
  d.setUint32(4, 36 + n, true);
  text(8, "WAVEfmt ");
  d.setUint32(16, 16, true);
  d.setUint16(20, 1, true);
  d.setUint16(22, 1, true);
  d.setUint32(24, 8000, true);
  d.setUint32(28, 8000, true);
  d.setUint16(32, 1, true);
  d.setUint16(34, 8, true);
  text(36, "data");
  d.setUint32(40, n, true);
  new Uint8Array(d.buffer, 44).fill(128);
  return URL.createObjectURL(new Blob([d], { type: "audio/wav" }));
};
const SILENCE = silence(0.5),
  MOMENT = silence(0.05); // over before a game has anything moving, as Safari holds up the page when a clip ends or is cut off
let unlocked = false; // once is enough, and it holds up the page for a moment
const unlockSpeech = set => {
  if (muted) return;
  try {
    startAudio(); // now, so that it's awake before the first sound
  } catch {}
  if (!unlocked) {
    voice.src = MOMENT;
    voice.play().then(
      () => (unlocked = true),
      () => {},
    );
  }
  // The device's own voice can cut off a clip, so it's only woken if this set needs it.
  if (window.speechSynthesis && textsIn(set).some(text => !CLIPS[text])) {
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
  }
};
