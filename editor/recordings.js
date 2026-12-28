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
// What the microphone heard, as a WAV that Python can read.
async function asWav(blob) {
  const reader = new AudioContext(),
    heard = await reader.decodeAudioData(await blob.arrayBuffer());
  reader.close();
  const rate = 24000,
    mixer = new OfflineAudioContext(1, Math.ceil(heard.duration * rate), rate),
    source = mixer.createBufferSource();
  source.buffer = heard;
  source.connect(mixer.destination);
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
// Opens the microphone. For its first moments it gives silence, then often a thump as it turns on, so this waits until both are over.
async function openMic() {
  if (!navigator.mediaDevices) throw new Error("Quit Word Studio and open it again to use the microphone.");
  // As it sounds, without the changes made for phone calls, which can take out soft sounds such as ㅎ.
  const mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }),
    listener = new AudioContext(),
    meter = listener.createAnalyser(),
    silent = listener.createGain(),
    samples = new Float32Array(meter.fftSize),
    wait = ms => new Promise(done => setTimeout(done, ms));
  silent.gain.value = 0;
  listener.createMediaStreamSource(mic).connect(meter).connect(silent).connect(listener.destination);
  for (let waited = 0; waited < 3000 && !samples.some(s => s); waited += 50) {
    await wait(50);
    meter.getFloatTimeDomainData(samples);
  }
  await wait(600);
  listener.close();
  return mic;
}
// Each of items is { text, letter }: what to say, and the letter students tap to hear it, if there is one. Keeping one moves on to the next.
function recordVoice(items) {
  const done = new Set(),
    waiting = new Map(), // the take of each one that hasn't been used yet
    big = el("p", { class: "to-say", lang: "ko" }),
    note = el("p", { class: "hint" }),
    message = el("p", { class: "hint", role: "status" }),
    start = el("button", { class: "btn record", onclick: () => (recorder ? stop() : record()) }),
    hear = el("button", { class: "btn", onclick: play }, "Play mine"),
    keep = el("button", { class: "btn main", onclick: use }, "Use this one"),
    old = el("button", { class: "quiet", onclick: e => (voice.pause(), speak(items[at].text, e.currentTarget)) }, "Play"),
    list = el(
      "div",
      { class: "to-record", role: "group", "aria-label": "What to record" },
      ...items.map(({ text }, i) => el("button", { lang: "ko", onclick: () => show(i) }, text)),
    );
  let at = 0,
    mic = null,
    recorder = null,
    limit = 0,
    busy = false,
    closed = false;
  function buttons() {
    const take = waiting.get(at);
    start.textContent = recorder ? "Stop" : take ? "Record again" : "Record";
    start.classList.toggle("on", !!recorder);
    start.disabled = busy;
    hear.hidden = keep.hidden = !take || !!recorder;
    keep.disabled = busy;
    old.disabled = busy || !!recorder;
    [...list.children].forEach((b, i) => {
      b.disabled = busy || !!recorder;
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
  // Done when the window opens, so that the first take is like the rest, and again if the microphone was off or has been unplugged.
  async function getReady() {
    busy = true;
    message.textContent = "Getting the microphone ready…";
    buttons();
    try {
      mic = await openMic();
      if (closed) mic.getTracks().forEach(t => t.stop());
      message.textContent = "Ready. Press Record.";
    } catch (e) {
      mic = null;
      message.textContent = micProblem(e);
    }
    busy = false;
    buttons();
    if (!closed) start.focus();
  }
  async function record() {
    voice.pause();
    speechSynthesis.cancel();
    if (!mic?.active) await getReady();
    if (!mic || closed) return;
    try {
      const parts = [],
        r = new MediaRecorder(mic);
      r.ondataavailable = e => parts.push(e.data);
      // It also stops by itself, such as when the microphone is unplugged.
      r.onstop = () => heard(new Blob(parts, { type: r.mimeType }));
      r.onerror = stop;
      mic.getTracks().forEach(t => (t.onended = () => recorder === r && stop()));
      r.start();
      recorder = r;
      limit = setTimeout(stop, LONGEST * 1000);
      message.textContent = "Recording. Say it once, then press Stop.";
    } catch (e) {
      message.textContent = micProblem(e);
    }
    buttons();
  }
  function stop() {
    if (recorder?.state === "recording") recorder.stop();
  }
  async function heard(blob) {
    clearTimeout(limit);
    recorder = null;
    if (closed) return;
    const lost = mic.active ? "" : "The microphone stopped by itself. Check that it's plugged in. ";
    busy = true;
    message.textContent = "One moment…";
    buttons();
    try {
      if (!blob.size) throw new Error(lost || "Nothing was recorded. Try again.");
      const take = await api("voice", JSON.stringify({ text: items[at].text, audio: inBase64(await asWav(blob)) }));
      waiting.set(at, take);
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
    if (recorder) recorder.stop();
    mic?.getTracks().forEach(t => t.stop());
    voice.pause();
    d.remove();
  });
  document.body.append(d);
  show(0);
  d.showModal();
  getReady();
}
