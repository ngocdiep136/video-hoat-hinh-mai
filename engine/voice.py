"""Voice tools.
  python voice.py align <project> <audio> [--lang vi]   recording the user already has -> voice.wav + timing.json
  python voice.py split <project> <line> "<word>" [n]   one line, two speakers: start a new line at that word (n = which occurrence)
"""
import json, os, re, subprocess, sys, wave
from pathlib import Path
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
RATE = 48000
load = lambda f: json.loads(Path(f).read_text(encoding="utf-8-sig"))
save = lambda f, d: Path(f).write_text(json.dumps(d, indent=1, ensure_ascii=False), encoding="utf-8")

def pcm(path):
    return subprocess.check_output(["ffmpeg", "-nostdin", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(RATE), "-f", "s16le", "-"])

def align(project, audio, lang):
    if not Path(audio).exists(): sys.exit(f"no such file: {audio}")
    import numpy as np
    from faster_whisper import WhisperModel
    project.mkdir(parents=True, exist_ok=True)
    with wave.open(str(project / "voice.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); data = pcm(audio); w.writeframes(data)
    raw = subprocess.check_output(["ffmpeg", "-nostdin", "-v", "error", "-i", str(audio), "-ac", "1", "-ar", "16000", "-f", "s16le", "-"])
    sound = np.frombuffer(raw, "<i2").astype(np.float32) / 32768
    size, opts = "small" if lang == "en" else "large-v3-turbo", dict(device="cpu", compute_type="int8", cpu_threads=min(8, os.cpu_count() or 4))
    try: model = WhisperModel(size, local_files_only=True, **opts)
    except Exception:
        print("downloading the speech model once (0.5 to 1.6 GB)...", flush=True); model = WhisperModel(size, download_root=str(project.parent / "models"), **opts)
    segs, info = model.transcribe(sound, language=lang, word_timestamps=True, vad_filter=True)
    words = [x for s in segs for x in (s.words or [])]
    if not words: sys.exit("no speech found")
    lines, cur = [], []
    for i, x in enumerate(words):
        cur.append(x); nxt = words[i + 1] if i + 1 < len(words) else None
        stop = re.search(r"[.!?…]$", x.word.strip()); soft = re.search(r"[,;:]$", x.word.strip())
        if not nxt or stop or nxt.start - x.end > .7 or (soft and len(cur) >= 9) or len(cur) >= 24:
            lines.append(cur); cur = []
    timing = [{"id": i, "speaker": "narrator", "text": "".join(x.word for x in l).strip(), "thought": False, "start": round(l[0].start, 3), "end": round(l[-1].end, 3), "words": [{"w": x.word.strip(), "s": round(x.start, 3), "e": round(x.end, 3)} for x in l]} for i, l in enumerate(lines, 1)]
    save(project / "timing.json", timing); print(f"{len(timing)} lines, language {info.language}"); print(f"voice length: {len(data)/2/RATE/60:.2f} min")

def split(project, line, word, nth=1):
    norm = lambda s: re.sub(r"[\W_]+", "", s.lower()); T = load(project / "timing.json"); i = next(k for k, l in enumerate(T) if l["id"] == line); W = T[i]["words"]
    hits = [k for k, w in enumerate(W) if k and norm(w["w"]) == norm(word)]
    if len(hits) < nth: sys.exit(f'line {line} has no "{word}" after its first word')
    k = hits[nth - 1]; a, b = dict(T[i], words=W[:k]), dict(T[i], words=W[k:])
    for l in (a, b): l["start"], l["end"], l["text"] = l["words"][0]["s"], l["words"][-1]["e"], " ".join(w["w"] for w in l["words"])
    T[i:i+1] = [a, b]
    for n, l in enumerate(T, 1): l["id"] = n
    save(project / "timing.json", T); print(f"line {line}: {a['text']}\nline {line+1}: {b['text']}\nlater lines moved up by one")

if __name__ == "__main__":
    if len(sys.argv) < 3: sys.exit(__doc__)
    cmd, project = sys.argv[1], Path(sys.argv[2]).resolve()
    if cmd == "align": align(project, sys.argv[3], sys.argv[sys.argv.index("--lang") + 1] if "--lang" in sys.argv else None)
    elif cmd == "split": split(project, int(sys.argv[3]), sys.argv[4], int(sys.argv[5]) if len(sys.argv) > 5 else 1)
    else: sys.exit(__doc__)
