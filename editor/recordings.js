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
      await save();
      const state = await api("take", JSON.stringify({ text, id }));
      used = id;
      mark();
      noteEdited(current ? [current] : []);
      took(state);
      say(changed ? "Saved. Not published yet" : "Saved");
      message.textContent = changed ? "Saved. Students will hear it once you publish." : "Saved.";
    } catch (e) {
      message.textContent = e.message;
    }
  }
  if (now) make();
  return el("section", {}, el("h2", { lang: "ko" }, text), list, message, more);
}
