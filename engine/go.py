"""One command for everything:  python go.py <command> <project folder> [options]
  doctor <project> [--voice]           what this computer has and what is missing; installs nothing
  setup  <project> [--voice]           copy the engine beside the project and install what is missing, inside that folder only
  menu   <project>                     pictures of every body, hair and outfit, numbered
  sheet  <project> [id]                character sheet from <project>/cast.json
  thumb  <project> [a,b]               thumbnails from <project>/thumb.mjs -> <project>/out/thumbnail_a.jpg (1280x720)
  align <project> <voice file> --lang vi      split <project> <line> "<word>" [n]      the user's own voice file is required, no voice is made here
  check | shots <project> [--shots 3,8]   test episode.json, then small pictures of every shot
  render <project> [--res 720]         finish <project>            sound, voice, MP4, subtitles, 6 frames to look at"""
import shutil, subprocess, sys
from pathlib import Path
if sys.version_info < (3, 9): sys.exit("MISSING: Python 3.9 or newer is needed, 3.12 is best. This one is " + sys.version.split()[0])
import tools
here = Path(__file__).resolve().parent
if len(sys.argv) < 3: sys.exit(__doc__)
cmd, project, rest = sys.argv[1], Path(sys.argv[2]).resolve(), sys.argv[3:]
work = project.parent; engine = work / "engine"; tools.use(work)
if cmd in ("doctor", "setup"):
    voice = "--voice" in rest; free = shutil.disk_usage(next(p for p in [work, *work.parents] if p.exists())).free / 1e9
    if cmd == "doctor":
        rows = tools.look(work, voice); print(f"Python {sys.version.split()[0]}: OK\nfree disk: {free:.0f} GB")
        for name, ok, why, size in rows: print(f"{'OK      ' if ok else 'MISSING '}{name}" + ("" if ok else f" | {why} | {size}"))
        print("READY" if all(r[1] for r in rows) else "Everything missing can be installed inside the work folder with: setup"); sys.exit()
    if free < 1.5: sys.exit(f"MISSING: only {free:.1f} GB free on this disk, 2 GB is needed")
    if engine != here: shutil.copytree(here, engine, dirs_exist_ok=True, ignore=shutil.ignore_patterns("node_modules", "__pycache__", "package-lock.json"))
    project.mkdir(parents=True, exist_ok=True)
    tools.install(work, voice)
    print(f"READY\npython:  {sys.executable}\ngo:      {engine / 'go.py'}\nproject: {project}"); sys.exit()
if not tools.venv(work).exists(): sys.exit(f"not set up yet, run first: setup {project}")
py, node = str(tools.venv(work)), shutil.which("node") or "node"
if cmd in ("menu", "sheet"): line = [node, "design.mjs", cmd, str(project), *rest]
elif cmd == "thumb": line = [node, "thumb.mjs", str(project), *rest]
elif cmd in ("check", "shots"): line = [node, "render.mjs", "sheet" if cmd == "shots" else cmd, str(project), *rest]
elif cmd in ("align", "split"):
    if cmd == "align":
        if not tools.has(work, "faster_whisper"): sys.exit(f"MISSING faster-whisper: run setup {project} --voice")
        if not rest: sys.exit("align needs the user's voice file")
        rest[0] = str(Path(rest[0]).resolve())
    line = [py, "voice.py", cmd, str(project), *rest]
elif cmd in ("render", "finish"):
    if not (project / "voice.wav").exists() or not (project / "timing.json").exists(): sys.exit("NO VOICE: ask the user for their voice file, then run align. Nothing is edited without it.")
    line = [py, cmd + ".py", str(project), *rest]
else: sys.exit(__doc__)
sys.exit(subprocess.call(line, cwd=engine))
