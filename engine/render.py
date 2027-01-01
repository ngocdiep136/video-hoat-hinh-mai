"""python render.py <project> [--res 720] [--workers N]   episode.json + timing.json -> <project>/work/picture.mp4"""
import os, shutil, subprocess as sp, sys, time
from pathlib import Path
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
arg = lambda k, d: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
project = Path(sys.argv[1]).resolve(); work = project / "work"; work.mkdir(exist_ok=True); js = Path(__file__).with_name("render.mjs"); node = shutil.which("node"); res = arg("--res", "1080")
info = sp.run([node, str(js), "_info", str(project), "--res", res], capture_output=True, text=True, encoding="utf-8"); print(info.stdout.strip(), info.stderr.strip())
if info.returncode: sys.exit(1)
total, w, h, fps = map(int, info.stdout.split("FRAMES")[-1].split()); n = max(1, min(int(arg("--workers", min(8, max(1, (os.cpu_count() or 2) // 2)))), -(-total // 48))); t0 = time.time(); jobs = []
for i in range(n):
    a, b = total * i // n, total * (i + 1) // n
    draw = sp.Popen([node, str(js), "_raw", str(project), "--res", res, "--a", str(a), "--b", str(b)], stdout=sp.PIPE)
    enc = sp.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-threads", "2", "-pix_fmt", "yuv420p", str(work / f"part_{i}.mp4")], stdin=draw.stdout)
    draw.stdout.close(); jobs.append((draw, enc))
print(f"rendering {total} frames with {n} workers", flush=True)
if any([e.wait() or d.wait() for d, e in jobs]): sys.exit("ERROR: a render worker failed")
(work / "parts.txt").write_text("\n".join(f"file 'part_{i}.mp4'" for i in range(n)))
sp.check_call(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-i", "parts.txt", "-c", "copy", "picture.mp4"], cwd=work)
print(f"picture done in {time.time()-t0:.0f}s")
