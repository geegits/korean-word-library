/* ---------- sound ---------- */
let muted = prefs.get("muted") === "1", ac;
function tone(f, t = 0, d = .14, type = "sine", v = .14) {
  if (muted) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), at = ac.currentTime + t;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(.001, at + d);
    o.connect(g).connect(ac.destination); o.start(at); o.stop(at + d);
  } catch {}
}
const snd = {
  drop: () => tone(260, 0, .1, "triangle"),
  ok: () => { tone(660); tone(990, .09, .2); },
  no: () => { tone(220, 0, .2, "triangle"); tone(165, .14, .28, "triangle"); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .32))
};
function speak(word) {
  if (muted || !window.speechSynthesis) return;
  if (speechSynthesis.speaking) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(word); u.lang = "ko-KR"; u.rate = .8;
  const ko = speechSynthesis.getVoices().filter(v => v.lang.startsWith("ko")), v = ko.find(v => /yuna|유나|google|sunhi/i.test(v.name)) || ko[0]; if (v) u.voice = v;
  speechSynthesis.speak(u);
}
window.speechSynthesis?.getVoices();
// iPads only allow speech after something is spoken during a tap, so say nothing, silently, on Start.
const unlockSpeech = () => { if (!muted && window.speechSynthesis) { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } };
