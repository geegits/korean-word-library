"""Makes the audio clips students hear, with Google Cloud Text-to-Speech.

Usage: python3 speech.py makes any clips that are missing. The word editor does this by itself.

Clips are saved in sets/audio/, so the website never contacts Google. A clip's name comes from its text, voice and speed,
so after changing VOICE or RATE, run this again to make new ones. A word with no clip uses the device's own voice.

The key is kept in this Mac's Keychain, never in the project. To save or replace it:
security add-generic-password -U -a "$USER" -s korean-word-library-google-tts -w
"""
import array
import base64
import datetime
import getpass
import hashlib
import io
import json
import os
import pathlib
import subprocess
import sys
import tempfile
import unicodedata
import urllib.error
import urllib.request
import wave
from concurrent.futures import ThreadPoolExecutor

VOICE = "ko-KR-Chirp3-HD-Achernar"
RATE = 0.85  # 1 is normal speed, which is also offered in the word editor's takes
MONTHLY_LIMIT = 100_000  # characters; Google's free allowance for this voice is 1,000,000
KEYCHAIN_NAME = "korean-word-library-google-tts"
ADDRESS = "https://texttospeech.googleapis.com/v1/text:synthesize"


class SpeechError(Exception):
    """Why clips couldn't be made, in words for the person editing."""


def clean(text):
    return unicodedata.normalize("NFC", text or "").strip()


def clip_name(text):
    return hashlib.sha256(f"{VOICE}|{RATE}|{clean(text)}".encode()).hexdigest()[:32] + ".m4a"


def spoken(sets):
    """Everything the games can say, without repeats."""
    texts = []
    for word_set in sets:
        for pair in word_set["pairs"]:
            texts += [pair.get("word"), pair.get("sentence")]
        texts += [word.get("word") for word in word_set.get("distractors", [])]
        texts += word_set.get("sentences", [])  # only the lessons have these
        texts += [point.get("word") for point in (word_set.get("diagram") or {}).get("points", [])]
    return list(dict.fromkeys(filter(None, map(clean, texts))))


def find_key():
    if os.environ.get("SPEECH") == "off":  # for tests
        return ""
    command = ["security", "find-generic-password", "-a", getpass.getuser(), "-s", KEYCHAIN_NAME, "-w"]
    try:
        return subprocess.run(command, capture_output=True, text=True, timeout=60).stdout.strip()
    except (OSError, subprocess.TimeoutExpired):
        return ""


def count(root, characters):
    """Adds to this month's total, and stops before the limit."""
    file, month = root / ".speech-usage.json", datetime.date.today().strftime("%Y-%m")
    used = json.loads(file.read_text()) if file.exists() else {}
    total = (used.get("characters", 0) if used.get("month") == month else 0) + characters
    if total > MONTHLY_LIMIT:
        raise SpeechError("This month's safety limit for making audio has been reached.")
    file.write_text(json.dumps({"month": month, "characters": total}))


def trim(sound):
    """Cuts the silence around the speech in a WAV, so a word is heard as soon as it's tapped, and evens out the volume."""
    with wave.open(io.BytesIO(sound)) as source:
        rate, samples = source.getframerate(), array.array("h", source.readframes(source.getnframes()))
    if sys.byteorder == "big":
        samples.byteswap()
    peak = max(map(abs, samples), default=0)
    if not peak:
        raise SpeechError("Google sent an empty recording.")
    loud = [i for i, s in enumerate(samples) if abs(s) > peak * 0.05]
    # Leave a little on each side, so soft first and last sounds aren't clipped.
    part = samples[max(0, loud[0] - rate // 8) : loud[-1] + rate // 8]
    part = array.array("h", (round(s * 28000 / peak) for s in part))
    if sys.byteorder == "big":
        part.byteswap()
    result = io.BytesIO()
    with wave.open(result, "wb") as target:
        target.setparams((1, 2, rate, 0, "NONE", ""))
        target.writeframes(part.tobytes())
    return result.getvalue()


def read_wav(sound):
    with wave.open(io.BytesIO(sound)) as source:
        if source.getsampwidth() != 2 or source.getnchannels() != 1:
            raise SpeechError("That recording can't be used.")
        rate, samples = source.getframerate(), array.array("h", source.readframes(source.getnframes()))
    if sys.byteorder == "big":
        samples.byteswap()
    return rate, samples


def own_voice(sound):
    """A clip from someone's own recording, a WAV. This keeps everything from the first sound to the last, with any pauses between words.
    It leaves out the quiet before and after, and the clicks of the button: very short sounds, on their own, right at the start or end."""
    try:
        rate, samples = read_wav(sound)
    except (wave.Error, EOFError):
        raise SpeechError("That recording can't be used.")
    step = rate // 100
    levels = [(sum(s * s for s in samples[i : i + step]) / step) ** 0.5 for i in range(0, len(samples) - step + 1, step)]
    steady = [sorted(levels[i : i + 5])[2] for i in range(len(levels) - 4)]  # the usual level over a twentieth of a second, which a click is too short to change
    top = max(steady, default=0)
    noise = sorted(levels)[len(levels) // 10] if levels else 0
    if top < max(noise * 3, 12):  # how loud it is depends on the microphone, so compare it with the room
        raise SpeechError("Nothing was heard over the noise of the room. Move closer to the microphone, then try again.")
    sounds = []  # [first, last] of each sound with a tenth of a second of quiet around it, in hundredths of a second
    for i, level in enumerate(levels):
        if level > max(top * 0.06, min(noise * 2.5, top * 0.2)):
            if sounds and i - sounds[-1][1] <= 10:
                sounds[-1][1] = i
            else:
                sounds.append([i, i])
    start, end = 0, len(levels)  # where the clicks are, so that nothing past them is kept
    speech = steady.index(top) + 2
    short = lambda sound: sound[1] - sound[0] < 8 and not sound[0] <= speech <= sound[1]  # the loudest steady sound is never a click
    while len(sounds) > 1 and short(sounds[0]) and sounds[0][0] < 50:
        start = sounds.pop(0)[1] + 2
    while len(sounds) > 1 and short(sounds[-1]) and sounds[-1][1] >= len(levels) - 60:
        end = sounds.pop()[0] - 1
    first, last = sounds[0][0], sounds[-1][1]
    # A soft start or end, such as ㅎ, can be hardly louder than the room, so follow it for up to a third of a second.
    soft = lambda i: start <= i < end and i < len(steady) + 2 and steady[max(0, i - 2)] > max(noise * 1.6, top * 0.015)
    for _ in range(33):
        first -= soft(first - 1)
        last += soft(last + 1)
    part = samples[max(start * step, first * step - rate // 8) : min(end * step, (last + 1) * step + rate // 7)]
    # The volume goes by the speech, not by a click that's too close to it to leave out.
    peak = max(max(map(abs, samples[a * step : (b + 1) * step])) for a, b in [x for x in sounds if not short(x)] or sounds)
    part = array.array("h", (max(-32767, min(32767, round(s * 28000 / peak))) for s in part))
    fade = rate // 50
    for i in range(min(fade, len(part) // 2)):  # so that the room's noise doesn't start and stop suddenly
        part[i] = part[i] * i // fade
        part[-1 - i] = part[-1 - i] * i // fade
    if sys.byteorder == "big":
        part.byteswap()
    result = io.BytesIO()
    with wave.open(result, "wb") as target:
        target.setparams((1, 2, rate, 0, "NONE", ""))
        target.writeframes(part.tobytes())
    return compress(result.getvalue())


def compress(sound):
    """A WAV as a small M4A, made by the Mac's own converter."""
    with tempfile.TemporaryDirectory() as folder:
        before, after = pathlib.Path(folder) / "clip.wav", pathlib.Path(folder) / "clip.m4a"
        before.write_bytes(sound)
        try:
            subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "48000", before, after], check=True, capture_output=True, timeout=30)
        except (OSError, subprocess.SubprocessError):
            raise SpeechError("This computer couldn't save the audio.")
        return after.read_bytes()


def synthesize(text, key, rate):
    body = {
        "input": {"text": text},
        "voice": {"languageCode": "ko-KR", "name": VOICE},
        "audioConfig": {"audioEncoding": "LINEAR16", "speakingRate": rate},
    }
    headers = {"X-Goog-Api-Key": key, "Content-Type": "application/json"}
    request = urllib.request.Request(ADDRESS, data=json.dumps(body).encode(), headers=headers)
    try:
        with urllib.request.urlopen(request, timeout=20) as reply:
            sound = base64.b64decode(json.load(reply)["audioContent"])
    except urllib.error.HTTPError as e:
        raise SpeechError(f"Google wouldn't make the audio (error {e.code}).")
    except (OSError, ValueError, KeyError):
        raise SpeechError("Google couldn't be reached to make the audio.")
    return compress(trim(sound))


def start(root, texts):
    """Counts the characters about to be sent, and returns the key to send them with."""
    key = find_key()
    if not key:
        raise SpeechError("There's no Google key on this computer.")
    count(root, sum(map(len, texts)))
    return key


def save_clip(root, text, data):
    file = root / "sets" / "audio" / clip_name(text)
    file.parent.mkdir(parents=True, exist_ok=True)
    temp = file.with_suffix(".tmp")
    temp.write_bytes(data)
    os.replace(temp, file)


def make_takes(root, text):
    """Four new recordings to choose from, as (is it slow?, data). The voice says a word differently each time, and a full
    stop often changes the ending."""
    text = clean(text)
    stopped = text if text[-1] in ".!?…" else text + "."
    wanted = [(text, RATE), (stopped, RATE), (text, 1), (stopped, 1)]
    key = start(root, [t for t, _ in wanted])
    with ThreadPoolExecutor(4) as pool:
        return list(pool.map(lambda take: (take[1] != 1, synthesize(take[0], key, take[1])), wanted))


def make_clips(root, texts):
    """Makes the clips that don't exist yet and returns how many. Clips made before a problem are kept."""
    folder = root / "sets" / "audio"
    missing = [t for t in texts if not (folder / clip_name(t)).exists()]
    if not missing:
        return 0
    key = start(root, missing)
    with ThreadPoolExecutor(4) as pool:
        for job in [pool.submit(lambda t: save_clip(root, t, synthesize(t, key, RATE)), text) for text in missing]:
            job.result()
    return len(missing)


if __name__ == "__main__":
    import build

    project = pathlib.Path(__file__).resolve().parent
    try:
        saved = json.loads((project / "sets" / "sets.json").read_text(encoding="utf-8"))
        print("made", make_clips(project, spoken([*build.finished(saved), build.read_lessons(project)])), "clips")
    except SpeechError as e:
        raise SystemExit(str(e))
