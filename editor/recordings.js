/* ---------- recordings ---------- */
// Plays the clip students will hear, making it if needed. Without one, this uses the computer's own voice.
const voice = new Audio();
let playing = null; // the Play button whose sound is on
function showPlaying(button) {
  if (playing) playing.textContent = "Play";
  playing?.classList.remove("on");
  playing = button;
  if (playing) playing.textContent = "Playing…";
  playing?.classList.add("on");
}
for (const event of ["ended", "pause", "error"])
  voice.addEventListener(event, () => (voice.paused || voice.ended) && showPlaying(null));
const playButton = (text, label = "Play") =>
  el("button", { class: "play", title: label, "aria-label": label, onclick: e => speak(text(), e.currentTarget) }, "Play");
// Play, and the way to other recordings. Each of texts gives a word or sentence when pressed, and Play says the first.
const soundButtons = (...texts) =>
  el(
    "div",
    { class: "sound", role: "group", "aria-label": "Recording" },
    playButton(texts[0]),
    el(
      "button",
      {
        class: "quiet",
        title: "Make new recordings to choose from",
        onclick: () => chooseTake(...texts.map(t => t())),
      },
      "Try new takes",
    ),
  );
async function speak(text, button) {
  text = clean(text);
  if (!text) return toast("Type a word first.");
  voice.pause();
  speechSynthesis.cancel();
  try {
    const res = await fetch("/api/speech", { method: "POST", headers: { "X-Editor": "1" }, body: text });
    if (!res.ok) throw new Error((await res.json()).error);
    voice.src = URL.createObjectURL(await res.blob());
    voice.onended = () => URL.revokeObjectURL(voice.src);
    await voice.play();
    showPlaying(button);
  } catch (e) {
    if (e.name === "AbortError") return; // another word was chosen
    toast(`This is your computer's voice, not the one students hear. ${e.message}`);
    deviceSpeak(text, button);
  }
}
function deviceSpeak(text, button) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ko-KR";
  u.rate = 0.8;
  const v = speechSynthesis.getVoices().filter(v => v.lang.replace("_", "-").startsWith("ko"));
  u.voice = v.find(v => /yuna|유나|google|sunhi/i.test(v.name)) || v[0] || null;
  u.onstart = () => showPlaying(button);
  u.onend = u.onerror = () => playing === button && showPlaying(null);
  speechSynthesis.speak(u);
}

/* ---------- choosing how a word is said ---------- */
function chooseTake(...texts) {
  texts = [...new Set(texts.map(clean))].filter(Boolean);
  if (!texts.length) return toast("Type a word first.");
  const d = el(
    "dialog",
    { class: "takes", "aria-label": "Choose how it sounds" },
    ...texts.map((text, i) => takesFor(text, i === 0)),
    el("div", { class: "end" }, el("button", { class: "btn", onclick: () => d.close() }, "Done")),
  );
  d.addEventListener("close", () => {
    voice.pause();
    d.remove();
  });
  document.body.append(d);
  d.showModal();
}
async function keepTake(text, id) {
  if (!(await save())) throw new Error("Not saved yet, as your other changes couldn't be saved first. Try again in a moment.");
  const state = await api("take", JSON.stringify({ text, id }));
  noteEdited(current ? [current] : []);
  took(state);
  say(changed ? "Saved. Not published yet" : "Saved");
}
// One word or sentence, with the clip in use and the takes made so far.
function takesFor(text, now) {
  const list = el("ul"),
    message = el("p", { class: "hint", role: "status" }),
    more = el("button", { class: "btn", onclick: make }, "Make four takes");
  let used = "",
    made = 0;
  function add(take, name) {
    const use = el("button", { class: "btn", "data-take": take.id, onclick: () => choose(take.id) });
    const play = () => {
      showPlaying(null);
      voice.onended = null;
      voice.src = "data:audio/mp4;base64," + take.audio;
      voice.play().catch(() => {});
    };
    list.append(el("li", {}, el("button", { class: "quiet play", onclick: play }, name), use));
  }
  function mark() {
    for (const b of list.querySelectorAll("[data-take]")) {
      b.disabled = b.dataset.take === used;
      b.textContent = b.disabled ? "In use" : "Use this one";
    }
  }
  async function make() {
    more.disabled = true;
    message.textContent = "Making four takes…";
    try {
      const { current, takes } = await api("takes", text);
      if (!used) {
        used = current.id;
        add(current, "Current recording");
      }
      for (const t of takes) add(t, `Take ${++made}, ${t.slow ? "slow" : "normal speed"}`);
      mark();
      message.textContent = "";
      more.textContent = "Make four more";
    } catch (e) {
      message.textContent = e.message;
    }
    more.disabled = false;
  }
  async function choose(id) {
    try {
      await keepTake(text, id);
      used = id;
      mark();
      message.textContent = changed ? "Saved. Students will hear it once you publish." : "Saved.";
    } catch (e) {
      message.textContent = e.message;
    }
  }
  if (now) make();
  return el("section", {}, el("h2", { lang: "ko" }, text), list, message, more);
}

/* ---------- recording your own voice ---------- */
const LONGEST = 20; // seconds
const LISTEN = "Listen, then use it or record again.";
const MIC = "microphone chosen";
// What the microphone heard, as a WAV that Python can read. It's made louder first, so that a quiet microphone loses nothing.
async function asWav({ samples: heard, rate: from }) {
  const loudest = heard.reduce((most, s) => Math.max(most, Math.abs(s)), 0);
  if (loudest < 0.0005) throw new Error("The microphone is silent. Check that it's the right one, plugged in and turned up.");
  const rate = 24000,
    mixer = new OfflineAudioContext(1, Math.ceil((heard.length / from) * rate), rate),
    source = mixer.createBufferSource(),
    louder = mixer.createGain();
  source.buffer = mixer.createBuffer(1, heard.length, from);
  source.buffer.copyToChannel(heard, 0);
  louder.gain.value = 0.9 / loudest;
  source.connect(louder).connect(mixer.destination);
  source.start();
  const samples = (await mixer.startRendering()).getChannelData(0),
    file = new DataView(new ArrayBuffer(44 + samples.length * 2)),
    word = (at, text) => [...text].forEach((c, i) => file.setUint8(at + i, c.charCodeAt()));
  word(0, "RIFF");
  file.setUint32(4, 36 + samples.length * 2, true);
  word(8, "WAVEfmt ");
  file.setUint32(16, 16, true);
  file.setUint16(20, 1, true);
  file.setUint16(22, 1, true);
  file.setUint32(24, rate, true);
  file.setUint32(28, rate * 2, true);
  file.setUint16(32, 2, true);
  file.setUint16(34, 16, true);
  word(36, "data");
  file.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => file.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true));
  return new Uint8Array(file.buffer);
}
function inBase64(bytes) {
  let text = "";
  for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(text);
}
const micProblem = e =>
  e.name === "NotAllowedError"
    ? "The microphone is off for this app. In System Settings, open Privacy & Security, then Microphone, and turn it on for Miss Lee's Word Studio."
    : e.name === "NotFoundError"
      ? "This computer has no microphone."
      : e.message;
const pause = ms => new Promise(done => setTimeout(done, ms));
// Listens the whole time the window is open, and remembers the last moment. So a take can include the sound just before Record and just
// after Stop, and a short sound isn't missed. onLevel gets how loud it is, from 0 to 1.
const EARS = `registerProcessor("ears", class extends AudioWorkletProcessor {
  process([input]) {
    if (input.length) this.port.postMessage(input.map(c => c.slice()));
    return true;
  }
})`;
async function openMic(deviceId, onLevel, onLost) {
  if (!navigator.mediaDevices) throw new Error("Quit Word Studio and open it again to use the microphone.");
  // As it sounds, without the changes made for phone calls, which can take out soft sounds such as ㅎ.
  const plain = { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    ask = more => navigator.mediaDevices.getUserMedia({ audio: { ...plain, ...more } }),
    stream = await (deviceId ? ask({ deviceId: { exact: deviceId } }).catch(() => ask()) : ask()),
    track = stream.getAudioTracks()[0],
    listener = new AudioContext(),
    module = URL.createObjectURL(new Blob([EARS], { type: "text/javascript" }));
  let parts = [], // [the sound from each input of the microphone], a few milliseconds long
    length = 0,
    recording = false,
    heardAt = 0,
    awake = false,
    loudest = 0,
    shownAt = 0;
  const mic = {
    id: track.getSettings().deviceId,
    works: () => track.readyState === "live" && performance.now() - heardAt < 1000,
    start(before) {
      while (parts.length && length - parts[0][0].length > before * listener.sampleRate) length -= parts.shift()[0].length;
      if (!before) [parts, length] = [[], 0];
      recording = true;
    },
    stop() {
      recording = false;
      // A box with several inputs often has a microphone in only one, so use the loudest.
      const inputs = (parts[0] || []).map((_, i) => {
        const all = new Float32Array(length);
        let at = 0;
        for (const p of parts) {
          all.set(p[i] || p[0], at);
          at += p[0].length;
        }
        return all;
      });
      [parts, length] = [[], 0];
      const power = all => all.reduce((sum, s) => sum + s * s, 0);
      return { samples: inputs.sort((a, b) => power(b) - power(a))[0] || new Float32Array(), rate: listener.sampleRate };
    },
    close() {
      track.onended = null;
      track.stop();
      if (listener.state !== "closed") listener.close();
    },
  };
  try {
    await listener.audioWorklet.addModule(module);
    const ears = new AudioWorkletNode(listener, "ears"),
      source = listener.createMediaStreamSource(stream);
    ears.port.onmessage = ({ data }) => {
      heardAt = performance.now();
      for (const input of data) for (const s of input) loudest = Math.max(loudest, Math.abs(s));
      awake ||= loudest > 0;
      parts.push(data);
      length += data[0].length;
      while (!recording && length > listener.sampleRate / 2) length -= parts.shift()[0].length;
      if (heardAt - shownAt > 60) {
        onLevel(Math.max(0, Math.min(1, 1 + Math.log10(loudest || 1e-9) / 3))); // from -60 to 0 decibels
        [loudest, shownAt] = [0, heardAt];
      }
    };
    source.connect(ears).connect(listener.destination); // it plays nothing, but Safari needs somewhere for it to go
    await listener.resume();
    // For its first moments a microphone gives silence, then often a thump as it turns on, so wait until both are over.
    for (let waited = 0; waited < 3000 && !awake; waited += 50) await pause(50);
    await pause(600);
    track.onended = onLost;
  } catch (e) {
    mic.close();
    throw e;
  }
  URL.revokeObjectURL(module);
  return mic;
}
// Each of items is { text, letter }: what to say, and the letter students tap to hear it, if there is one. Keeping one moves on to the next.
function recordVoice(items) {
  const done = new Set(),
    waiting = new Map(), // the take of each one that hasn't been used yet
    big = el("p", { class: "to-say", lang: "ko" }),
    note = el("p", { class: "hint" }),
    message = el("p", { class: "hint", role: "status" }),
    start = el("button", { class: "btn record", onclick: () => (recording ? stop() : record()) }),
    hear = el("button", { class: "btn", onclick: play }, "Play mine"),
    keep = el("button", { class: "btn main", onclick: use }, "Use this one"),
    old = el("button", { class: "quiet", onclick: e => (voice.pause(), speak(items[at].text, e.currentTarget)) }, "Play"),
    level = el("i"),
    which = el("select", { "aria-label": "Microphone", onchange: () => (window.keep(MIC, [which.value]), getReady()) }),
    list = el(
      "div",
      { class: "to-record", role: "group", "aria-label": "What to record" },
      ...items.map(({ text }, i) => el("button", { lang: "ko", onclick: () => show(i) }, text)),
    );
  let at = 0,
    mic = null,
    recording = false,
    limit = 0,
    busy = false,
    closed = false;
  function buttons() {
    const take = waiting.get(at);
    start.textContent = recording ? "Stop" : take ? "Record again" : "Record";
    start.classList.toggle("on", recording);
    start.disabled = busy;
    hear.hidden = keep.hidden = !take || recording;
    keep.disabled = busy;
    old.disabled = which.disabled = busy || recording;
    [...list.children].forEach((b, i) => {
      b.disabled = busy || recording;
      b.classList.toggle("done", done.has(i) && !waiting.has(i));
      b.classList.toggle("waiting", waiting.has(i));
      b.setAttribute("aria-current", String(i === at));
      b.setAttribute("aria-label", items[i].text + (waiting.has(i) ? ", recorded but not used yet" : done.has(i) ? ", recorded" : ""));
    });
  }
  function show(i, words = "") {
    at = i;
    voice.pause();
    const { text, letter } = items[at];
    big.textContent = text;
    note.textContent = letter ? `Students hear this when they tap ${letter}.` : "";
    note.hidden = !letter;
    message.textContent = words || (waiting.has(at) ? LISTEN : "");
    buttons();
  }
  function play() {
    showPlaying(null);
    voice.onended = null;
    voice.src = "data:audio/mp4;base64," + waiting.get(at).audio;
    voice.play().catch(() => {});
  }
  // Done when the window opens, and again if the microphone was off or has been unplugged.
  async function getReady() {
    busy = true;
    message.textContent = "Getting the microphone ready…";
    buttons();
    mic?.close();
    mic = null;
    try {
      const opened = await openMic(
        recall(MIC)[0],
        loud => (level.style.transform = `scaleX(${loud})`),
        () => recording && stop(),
      );
      if (closed) return opened.close();
      mic = opened;
      const all = (await navigator.mediaDevices.enumerateDevices()).filter(m => m.kind === "audioinput");
      which.replaceChildren(...all.map(m => el("option", { value: m.deviceId }, m.label || "Microphone")));
      which.value = mic.id;
      message.textContent = "Ready. Press Record.";
    } catch (e) {
      message.textContent = micProblem(e);
    }
    busy = false;
    buttons();
    if (!closed) start.focus();
  }
  async function record() {
    const quiet = voice.paused && !speechSynthesis.speaking;
    voice.pause();
    speechSynthesis.cancel();
    if (!mic?.works()) await getReady();
    if (!mic || closed) return;
    mic.start(quiet ? 0.2 : 0);
    recording = true;
    limit = setTimeout(stop, LONGEST * 1000);
    message.textContent = "Recording. Say it once, then press Stop.";
    buttons();
  }
  async function stop() {
    clearTimeout(limit);
    recording = false;
    busy = true;
    message.textContent = "One moment…";
    buttons();
    await pause(300); // in case Stop was pressed before the sound had finished
    if (closed) return;
    const lost = mic.works() ? "" : "The microphone stopped by itself. Check that it's plugged in. ";
    try {
      const sound = mic.stop();
      if (!sound.samples.length) throw new Error(lost || "Nothing was recorded. Try again.");
      waiting.set(at, await api("voice", JSON.stringify({ text: items[at].text, audio: inBase64(await asWav(sound)) })));
      message.textContent = lost + LISTEN;
      if (!closed) play();
    } catch (e) {
      message.textContent = e.message;
    }
    busy = false;
    buttons();
  }
  async function use() {
    busy = true;
    buttons();
    try {
      await keepTake(items[at].text, waiting.get(at).id);
      waiting.delete(at);
      done.add(at);
      busy = false;
      const next = items.findIndex((_, i) => i > at && !done.has(i)),
        left = next < 0 ? items.findIndex((_, i) => !done.has(i)) : next;
      if (left < 0) show(at, items.length > 1 ? "All done! Students will hear them once you publish." : "Saved. Students will hear it once you publish.");
      else show(left, "Saved. Here's the next one.");
      start.focus();
    } catch (e) {
      busy = false;
      message.textContent = e.message;
      buttons();
    }
  }
  const d = el(
    "dialog",
    { class: "takes recording", "aria-label": "Record my voice" },
    el("h2", {}, "Record my voice"),
    items.length > 1 ? list : null,
    big,
    note,
    el("p", { class: "now-heard" }, "What students hear now: ", old),
    el("div", { class: "record-buttons" }, start, hear, keep),
    el("div", { class: "mic" }, which, el("div", { class: "level", "aria-hidden": "true" }, level)),
    message,
    el("p", { class: "hint" }, "Anyone can hear your recordings on the website, and they're kept on GitHub, which is public."),
    el("div", { class: "end" }, el("button", { class: "btn", onclick: finish }, "Done")),
  );
  async function finish() {
    const unused = [...waiting.keys()].map(i => items[i].text).join(", ");
    if (!unused || (await ask(`You haven't pressed “Use this one” for ${unused}. Close without using it?`, "Close anyway", "Go back"))) d.close();
  }
  d.addEventListener("cancel", e => (e.preventDefault(), finish()));
  d.addEventListener("close", () => {
    closed = true;
    clearTimeout(limit);
    mic?.close();
    voice.pause();
    d.remove();
  });
  document.body.append(d);
  show(0);
  d.showModal();
  getReady();
}
