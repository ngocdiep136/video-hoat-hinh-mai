"""Finds or installs what the engine needs. Only Python is needed on the computer: everything else can go inside the work folder."""
import os, platform, re, shutil, subprocess, sys
from pathlib import Path
try: sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception: pass
WIN = os.name == "nt"
os.environ["HF_HUB_DISABLE_SYMLINKS_WARNING"] = "1"; os.environ["PYTHONUTF8"] = "1"   # folder names with accents must survive the trip between programs
def venv(work): return work / ".venv" / ("Scripts/python.exe" if WIN else "bin/python")
def run(cmd):
    try: r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=60); return r.returncode, r.stdout + r.stderr
    except Exception as e: return 1, str(e)
def npm():
    """npm as a command; the private Node.js has it as a script only"""
    n = shutil.which("node"); d = Path(n).resolve().parent if n else Path("."); own = [d / "lib/node_modules/npm/bin/npm-cli.js", d.parent / "lib/node_modules/npm/bin/npm-cli.js"]
    return next(([n, str(p)] for p in own if p.exists()), None) or ([shutil.which("npm")] if shutil.which("npm") else None)
def node_ok():
    n = shutil.which("node"); m = re.match(r"v(\d+)", run([n, "-v"])[1]) if n else None
    return bool(m and int(m[1]) >= 18 and npm())
def ffmpeg_ok():
    f = shutil.which("ffmpeg"); return bool(f and run([f, "-version"])[0] == 0 and "libx264" in run([f, "-hide_banner", "-encoders"])[1])
def use(work):
    """put the private tools and the usual install places on PATH, also when the app was opened before they were installed"""
    home = Path.home(); own = [work / "bin", work / "bin" / "node", work / "bin" / "node" / "bin"]
    usual = [Path(os.environ.get("ProgramFiles", "C:/Program Files")) / "nodejs", Path(os.environ.get("LOCALAPPDATA", home)) / "Microsoft/WinGet/Links"] if WIN else [Path("/opt/homebrew/bin"), Path("/usr/local/bin"), home / ".local/bin"]
    here = os.environ.get("PATH", "").split(os.pathsep)
    os.environ["PATH"] = os.pathsep.join([str(p) for p in own if p.exists()] + here + [str(p) for p in usual if p.exists() and str(p) not in here])
def has(work, module): return venv(work).exists() and run([venv(work), "-c", f"import {module}"])[0] == 0
def look(work, voice=False):
    """list of (name, ok, what for, size)"""
    use(work)
    return [("Node.js 18+", node_ok(), "draws the pictures", "about 90 MB"), ("FFmpeg", ffmpeg_ok(), "joins pictures and sound into the MP4", "about 90 MB"),
            ("numpy", has(work, "numpy"), "sound effects", "about 20 MB"),
            ("canvas", (work / "engine/node_modules/@napi-rs/canvas").exists(), "drawing library", "about 40 MB")] + \
           ([("faster-whisper", has(work, "faster_whisper"), "finds the time of every word in the user's voice file; also downloads a speech model once, 0.5 to 1.6 GB", "about 250 MB")] if voice else [])
def pip(work, *names):
    code = subprocess.call([str(venv(work)), "-m", "pip", "install", "-q", "--disable-pip-version-check", *names])
    if code: sys.exit(f"MISSING: pip could not install {', '.join(names)}. Check the internet connection. Python here is {platform.python_version()}; if it is newer than 3.13, install Python 3.12 or 3.13, delete {work/'.venv'} and run setup again.")
def install(work, voice=False):
    work.mkdir(parents=True, exist_ok=True); use(work)
    if run([venv(work), "-c", "import pip"])[0]:
        print("making a private Python folder...", flush=True); shutil.rmtree(work / ".venv", ignore_errors=True)
        if subprocess.call([sys.executable, "-m", "venv", str(work / ".venv")]): sys.exit("MISSING: Python cannot make a venv. On Ubuntu/Debian: sudo apt install python3-venv. Elsewhere install Python 3.12 from python.org.")
    no_ffmpeg, no_node = not ffmpeg_ok(), not node_ok()
    need = [p for m, p in (("numpy", "numpy"),) if not has(work, m)] + (["faster-whisper"] if voice and not has(work, "faster_whisper") else [])
    need += ["imageio-ffmpeg"] * no_ffmpeg + ["nodejs-wheel"] * no_node   # one download round is faster than three
    if need: print("installing " + ", ".join(need) + "...", flush=True); pip(work, *need)
    if no_ffmpeg:
        exe = run([venv(work), "-c", "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())"])[1].strip().splitlines()[-1]
        (work / "bin").mkdir(exist_ok=True); shutil.move(exe, work / "bin" / ("ffmpeg.exe" if WIN else "ffmpeg")); [p.chmod(0o755) for p in (work / "bin").glob("ffmpeg*")]; use(work)
    if no_node:
        root = run([venv(work), "-c", "import nodejs_wheel,os;print(os.path.dirname(nodejs_wheel.__file__))"])[1].strip().splitlines()[-1]
        (work / "bin").mkdir(exist_ok=True); shutil.rmtree(work / "bin" / "node", ignore_errors=True); shutil.move(root, work / "bin" / "node"); [p.chmod(0o755) for p in (work / "bin/node/bin").glob("*")]; use(work)
    if not (work / "engine/node_modules/@napi-rs/canvas").exists():
        print("installing the drawing library...", flush=True)
        if subprocess.call([*(npm() or ["npm"]), "install", "--no-audit", "--no-fund", "--loglevel=error", "--cache", str(work / ".npm-cache")], cwd=work / "engine"): sys.exit("MISSING: npm could not install @napi-rs/canvas. Check the internet connection and run setup again.")
        shutil.rmtree(work / ".npm-cache", ignore_errors=True)
    bad = [n for n, ok, *_ in look(work, voice) if not ok]
    code, out = run([shutil.which("node") or "node", "--input-type=module", "-e", f"import {{createRequire}} from 'module';const r=createRequire({str((work/'engine/x.js').as_posix())!r});r('@napi-rs/canvas').createCanvas(9,9);console.log('canvas ok')"])
    if bad or code: sys.exit(f"MISSING after setup: {', '.join(bad) or 'canvas'}\n{out[-600:]}")
