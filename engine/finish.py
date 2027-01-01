"""python finish.py <project>   sound effects + optional music + voice + picture -> <project>/out/<title>.mp4
Music: put instrumental files in <project>/music. They rotate, very quiet. None there = no music."""
import json, re, subprocess, sys, wave
from pathlib import Path
import numpy as np
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
R = 48000; rng = np.random.default_rng(7); T = lambda d: np.arange(int(R * d)) / R
def smooth(x, n): return np.convolve(x, np.ones(n) / n, "same")
def sound(kind):
    if kind == "pop": t = T(.14); return .5 * np.sin(2*np.pi*(420*t + 1900*t*t)) * np.exp(-t*30)
    if kind == "whoosh": t = T(.42); return 1.5 * smooth(rng.normal(size=t.size), 14) * np.sin(np.pi*t/.42)**2
    if kind == "ding": t = T(1.1); return .3 * sum(np.sin(2*np.pi*f*t)*a for f, a in ((1318, 1), (2637, .4), (3951, .15))) * np.exp(-t*5)
    if kind == "thud": t = T(.4); return .9 * np.sin(2*np.pi*(48*t + 9*(1-np.exp(-t*22)))) * np.exp(-t*11)
    if kind == "sparkle":
        t = T(.8); return .16 * sum(np.sin(2*np.pi*f*t)*np.exp(-np.maximum(0, t-i*.07)*12)*(t >= i*.07) for i, f in enumerate((1568, 1976, 2349, 3136)))
    if kind == "tick": t = T(.05); return .4 * np.sin(2*np.pi*2100*t) * np.exp(-t*110)
    if kind == "buzz": t = T(.9); f = 430 + 40*np.sin(2*np.pi*5*t); ph = 2*np.pi*np.cumsum(f)/R; return .2 * (np.sin(ph) + .5*np.sin(2*ph) + .3*np.sin(3*ph)) * np.sin(np.pi*t/.9)**.6
    if kind == "sad": t = T(.9); return .22 * np.sin(2*np.pi*(330*t - 75*t*t)) * np.exp(-t*2.2)
    raise SystemExit(f"unknown sfx {kind}")
def main(p):
    global sound; made = sound
    def sound(kind):
        f = p/"sounds"/kind
        if "." in kind and f.exists(): return np.frombuffer(subprocess.check_output(["ffmpeg", "-nostdin", "-v", "error", "-i", str(f), "-ac", "1", "-ar", str(R), "-f", "s16le", "-"]), "<i2") / 32768
        return made(kind)
    ep = json.loads((p/"episode.json").read_text(encoding="utf-8-sig")); lines = {l["id"]: l for l in json.loads((p/"timing.json").read_text(encoding="utf-8-sig"))}
    norm = lambda s: re.sub(r"[\W_]+", "", str(s).lower())
    with wave.open(str(p/"voice.wav")) as w: voice = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
    n = voice.size + int(R * ep.get("tail", 1.2)); fx = np.zeros(n + R * 3)
    def put(kind, at, vol=1):
        x = sound(kind); i = max(0, int(at * R)); x = x[:max(0, fx.size - i)]; fx[i:i+x.size] += x * vol
    prev = None
    for k, s in enumerate(ep["shots"]):
        l = lines[s["line"]]; at = next((w["s"] for w in l["words"] if norm(w["w"]) == norm(s.get("at"))), l["start"]) if s.get("at") else l["start"]
        at = at + s.get("offset", 0) if k else 0; kind = s.get("type", "scene")
        if s.get("sfx") != "none":
            if s.get("sfx"): put(s["sfx"], at + s.get("sfxAt", .05))
            elif kind in ("icon", "compare"): put("pop", at + .05)
            elif kind in ("text", "chapter"): put("thud", at)
            elif kind == "count": [put("tick", at + i * .11, .6) for i in range(10)]; put("ding", at + 1.4, .7)
            elif kind == "chart": put("whoosh", at + .1, .6)
            elif k and prev == "scene" and s.get("set") != ep["shots"][k-1].get("set"): put("whoosh", at - .12, .5)
        if s.get("label"): put("pop", at + s.get("labelAt", .25), .7)
        for q in s.get("props", []):
            if q.get("delay") or q.get("drop"): put("thud" if q.get("drop") else "pop", at + q.get("delay", 0) + (.3 if q.get("drop") else 0), .8)
        prev = kind
    out = p/"out"; work = p/"work"; out.mkdir(exist_ok=True)
    with wave.open(str(work/"fx.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(fx[:n] * .32, -1, 1) * 32767).astype("<i2").tobytes())
    music = sorted(f for f in (p/"music").glob("*") if f.suffix.lower() in (".mp3", ".wav", ".m4a", ".flac", ".ogg")) if (p/"music").exists() else []
    cmd = ["ffmpeg", "-y", "-nostdin", "-v", "error", "-i", str(work/"picture.mp4"), "-i", str(p/"voice.wav"), "-i", str(work/"fx.wav")]
    graph = "[1:a]apad,loudnorm=I=-15:TP=-2:LRA=9,aresample=48000[v];[2:a]anull[f];"; mix = "[v][f]"; count = 2
    if music:
        for f in music: cmd += ["-i", str(f)]
        # loop the whole playlist, so songs rotate instead of one track repeating
        graph += "".join(f"[{i+3}:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-35:TP=-9,aresample=48000[m{i}];" for i in range(len(music)))
        graph += "".join(f"[m{i}]" for i in range(len(music))) + f"concat=n={len(music)}:v=0:a=1,aloop=loop=-1:size=2147483647[m];"; mix += "[m]"; count = 3
    graph += f"{mix}amix=inputs={count}:duration=first:normalize=0,alimiter=limit=0.89:level=0[a]"
    name = re.sub(r'[\\/:*?"<>|]+', "", ep.get("title", "video")).strip()[:90] or "video"; dst = out/f"{name}.mp4"; i = 2
    while dst.exists(): dst = out/f"{name} v{i}.mp4"; i += 1
    subprocess.check_call(cmd + ["-filter_complex", graph, "-map", "0:v", "-map", "[a]", "-t", f"{n/R:.3f}", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(dst)])
    stamp = lambda t: "{:02}:{:02}:{:02},{:03}".format(int(t//3600), int(t//60%60), int(t%60), int(t%1*1000)); cues = []
    for l in lines.values():
        for i in range(0, len(l["words"]), 8):
            w = l["words"][i:i+8]; cues.append(f"{len(cues)+1}\n{stamp(w[0]['s'])} --> {stamp(w[-1]['e'])}\n{re.sub(r'(?<=[0-9]) (?=[.,][0-9])', '', ' '.join(x['w'] for x in w))}\n")
    dst.with_suffix(".srt").write_text("\n".join(cues), encoding="utf-8")
    info = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(dst)], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    print(dst); print("\n".join(l.strip() for l in info.splitlines() if "Duration" in l or "Stream #" in l)); look = work/"final_check.jpg"
    subprocess.check_call(["ffmpeg", "-y", "-nostdin", "-v", "error", "-i", str(dst), "-vf", f"fps=6/{n/R:.3f},scale=640:-2,tile=3x2", "-frames:v", "1", str(look)]); print(look)
main(Path(sys.argv[1]).resolve())
