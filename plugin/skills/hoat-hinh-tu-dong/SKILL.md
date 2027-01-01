---
name: hoat-hinh-tu-dong
description: Thanh Hải Learn AI cartoon studio. Write and edit a finished 2D cartoon video (16:9 MP4) of any length the user wants, with characters the user designs (stick-figure people or a mosquito), edited to the voice file the user provides (no voice is made), in Vietnamese, English or another language. Good for "What if" stories, explainers and funny shorts. Also draws thumbnails with the same character. Can also pitch ideas and write the script for the user to record. Use for "làm video hoạt hình", "viết kịch bản video", "edit video từ voice", "dựng video tự động", "video người que", "thiết kế nhân vật", "video what if", "điều gì xảy ra nếu", "làm thumbnail hoạt hình", "ảnh bìa video", "make a cartoon video", "animate my voiceover", or when the user says Start / Bắt đầu.
---

# Thanh Hải Learn AI · Hoạt hình tự động

Made by Thanh Hải Learn AI. Keep this name as written, in every language.

Talk to the user in the language they write in (Vietnamese by default). The video's script, labels and voice follow the language chosen in Step 1. Ask one step at a time and wait for the answer. Skip a question the user has already answered.

## Step 1. Language and market

Always first, also when a file is already attached. The first message opens with the source line, once per chat:

> **Thanh Hải Learn AI · Hoạt hình tự động**
>
> **Bước 1. Bạn muốn làm video tiếng gì, cho người xem ở đâu?**
> 1. Tiếng Việt, người xem Việt Nam
> 2. Tiếng Anh, người xem Mỹ và quốc tế
> 3. Ngôn ngữ hoặc thị trường khác (ghi rõ)

The market decides names, school and work life, food, money, places, humour and examples, not only the words. Read `references/market.md`.

## Step 2. The voice

This skill edits to the user's own voice file. It never makes a voice, and never offers one.

> **Bước 2. Bạn có file giọng đọc chưa?**
> 1. **Có rồi**: gửi file (mp3, wav, m4a, mp4), có kịch bản thì gửi kèm
> 2. **Chưa có**: mình viết kịch bản để bạn thu giọng, có file giọng rồi mới dựng video

- **1 → Step 4, then Edit.** Do not ask the length, pitch ideas or rewrite the words. The video is as long as the voice.
- **2 → Step 3.**

## Step 3. The script (only without a voice)

Ask in one message: how long (any length in seconds or minutes; 60 seconds if the user leaves it to you), and whether they have an idea, a script, or want 5 ideas.

- **Ideas:** 5 new ones for the chosen market that fit the length. When the user wants "What if" or has no topic, make them "What if" ideas (see `references/script.md`). Each: title, first sentence, the twist or payoff, why this market would click. Create them fresh every time. Ask for a number or the user's own idea.
- **Script:** read `references/script.md`. Write the whole script, not a summary or a sample. Check facts in non-fiction and say which ones you could not check. For a script from the user, keep their words; suggest changes, do not make them unasked.
- Show the full script and the estimated length and ask: **"Kịch bản này ổn chưa, có sửa gì không?"** Fix and show the whole script again until the user says yes.
- Save it as `<project>/kich-ban.txt`, only the words to read, and say: **"Bạn thu giọng theo kịch bản này rồi gửi file cho mình, mình dựng video luôn."** While they record, offer Step 4.
- **Stop here until the voice file is there.** No shots, no drawings, no silent or test video.

## Step 4. Character design

Check the computer first (next section), because the pictures below need the engine. Then:

> **Bước 4. Nhân vật chính của bạn trông như thế nào?**
> 1. **Cô gái người que**: tóc dài, đô con, áo thể thao (đổi tên, đổi màu được)
> 2. **Con muỗi**: cánh, vòi dài, bụng sọc, có bản đô con và bản no máu
> 3. **Tự chọn từ bảng**: mình gửi bảng hình, bạn trả lời kiểu "A3 B1 C4 D1 E2, tóc đỏ" hoặc "muỗi F3 G2"
> 4. **Tự tả**: viết bằng lời hoặc gửi hình phác thảo, mình vẽ theo
> 5. **Dùng lại nhân vật cũ** (chỉ hiện khi có `nhan-vat.json` trong thư mục làm việc)

Two of them can be in one video, for example the girl against the mosquito. Read `references/character.md`. Show the picture itself each time: send or open the file, or give its full path as a link.

- 1 or 2 → write that sample from `character.md` into `<project>/cast.json`. 3 → run `menu`, show the pictures, wait. 4 → turn the words or the sketch into a design; draw a new part when the lists have nothing close.
- Run `sheet`, look at it yourself, fix what is wrong, show it and ask: **"Nhân vật này được chưa? Muốn đổi gì: tên, dáng, tóc, màu, đồ, phụ kiện?"** Change and show again until the user says yes. Do not go on without a yes.
- Then save the character in `<work folder>/nhan-vat.json` (add to it, keep the others) so the next video can use it.
- Other people in the story: design them yourself from the script or the voice, each with another build, hair and colour, and show one sheet picture of each.

## The computer (once for each work folder)

The user may have a brand-new computer with nothing installed. Never assume a tool is there, and never use a path from another computer.

1. **Find Python 3.9 or newer.** Try `python --version`, `py -3 --version`, `python3 --version`. On Windows a `python` that prints nothing or opens the Microsoft Store is not Python. Below, `PY` is the one that works.
2. **No Python:** say what it is for in one sentence, offer to install it and wait for a yes.
   - Windows: `winget install -e --id Python.Python.3.12 --scope user`, then use `%LOCALAPPDATA%\Programs\Python\Python312\python.exe` directly, no restart needed. No winget: the installer from python.org/downloads, tick "Add python.exe to PATH".
   - Mac: `brew install python@3.12` when brew exists, otherwise the installer from python.org/downloads.
   - Linux: the system package manager, with `python3-venv`.
3. **Check the rest:** `PY "${CLAUDE_SKILL_DIR}/engine/go.py" doctor "<work folder>/<video-slug>"`, with `--voice` once there is a voice file. It installs nothing. No idea yet: use a slug like `video-1`.
4. **Something is missing:** show the user a short list in their language (name, what it does, size), say it all goes inside the work folder and can be deleted with it, and ask **"Mình cài giúp bạn luôn nhé?"** After a yes, run the same command with `setup` in place of `doctor`. Nothing missing: run `setup` without asking. It takes 1 to 5 minutes, so run it in the background.
5. **Something stops working later,** at any step: read the message, tell the user in one plain sentence what is missing or broken, propose the fix and, after a yes, do it and go on from the same step. Finished files stay. Never tell the user to start over.

All later commands: `PY "<work folder>/engine/go.py" <command> "<project>"`, written `go <command>` below. Quote every path. In PowerShell a command that begins with a quoted path needs `&` in front. Run `render`, `setup` and `align` in the background: they can take longer than one command may run.

Without internet, or in a cloud chat that blocks downloads: still finish the script and the character as far as the tools allow, and tell the user to open the folder in the Code tab of the Claude desktop app for the video. Never claim a video was made when there is no MP4.

## Edit

Starts only with a voice file from the user. No file: ask for it and wait.

1. `go align <project> <voice file> --lang <code>`. The recording is never cut or sped up. The first time it downloads a speech model (0.5 GB for English, 1.6 GB for other languages): tell the user before.
2. Read `timing.json`. Correct misheard words in `text` and `words[].w` from the script or the context. Never change `start`, `end`, `s`, `e` or `id` by hand. If two people speak inside one line, run `go split <project> <line> "<first word of the second person>"` before writing shots. Everyone starts as `narrator`: set `speaker` on a line to a cast id when that character says it, so its mouth moves; use `"thought": true` for inner thoughts. Ask only about names you cannot work out.
3. Read `references/style.md` (the look and the drawing kit) and `references/storyboard.md`. Write `<project>/episode.json`: the approved people from `cast.json` as `cast`, unchanged, and a shot for every line. The main character is on screen in most shots and does what the line says. Change the picture every 2 to 5 seconds. Write long videos in parts of about 40 shots. Draw the `custom` scenes in `<project>/custom.mjs` with the kit, as many as the table in `style.md` says.
4. `go check <project>`. Fix every ERROR and each WARN that matters.
5. `go shots <project>`. **Open and look at every sheet.** For a bigger look at some shots: `go shots <project> --shots 3,8` (writes `sheet_pick.jpg`). Fix covered faces, cut-off text, wrong props, characters out of frame and pictures that do not match the line. If the story needs a thing or place the library lacks, draw it; do not use an unrelated icon. Finish each drawing before starting the next and never leave an empty one, so that work can go on from the files if it is interrupted.
6. `go render <project>` in the background, with short progress updates. On a weak computer add `--res 720`.
7. Music is optional. Only instrumental files the user may use, two or more, in `<project>/music/`. They rotate and stay very quiet under the voice.
8. `go finish <project>` adds sound effects, voice and music, sets a normal online loudness and writes the MP4 and an SRT to `<project>/out/`. The words and timing of the voice stay as they are.
9. Check the printed size and length, then open `<project>/work/final_check.jpg` (6 frames from the MP4) and look at it.

## Thumbnail

Every finished video gets 3 thumbnails, without being asked. The star is the approved main character: the mosquito, the girl or the user's own design. Ask which one only when the video has several main characters.

Read `references/thumbnail.md`, write `<project>/thumb.mjs`, run `go thumb <project>`, open `work/thumbnail_check.jpg`, fix and run again until it is right. Show the 3 pictures and let the user pick; do not pick for them.

**Only a thumbnail wanted, no video:** this needs no voice file. Ask for the language, the title or topic and the character (Step 4), then the same steps. A thumbnail is the only picture made without a voice.

## Deliver

Give the MP4 path, its real length, the 3 thumbnails (`out/thumbnail_*.jpg`), 3 title options and a description that starts with the title, all in the market language. `finish` never overwrites: a second run writes `v2`, so give the newest one. Ask the user to watch it once with sound. End the message with: *Plugin Hoạt hình tự động của Thanh Hải Learn AI*. This line is only for the chat: never put the name in the user's video, title, description or thumbnail unless they ask. For changes, edit `episode.json` and repeat from check; the voice and its times stay.

## Rules

- The voice always comes from the user. Never make, clone, replace or offer a voice, also when a voice tool is available here. Without a voice file there is no video editing; a thumbnail alone is fine.
- Create original stories for each video. Characters are the user's own designs.
- Install only what `doctor` lists or what an error names, only after a yes, and only from winget, brew, python.org, pip and npm.
- Never say a step worked without checking its output.
- Never overwrite the user's own files.
- Do not edit files in `engine/` and do not call other sound, music, image or video tools, even when they are available here: they cost the user time and usage. New drawings go in `custom.mjs`; use only the built-in `sfx` names or files the user gave. The finished video must have sound effects unless the user says no.
