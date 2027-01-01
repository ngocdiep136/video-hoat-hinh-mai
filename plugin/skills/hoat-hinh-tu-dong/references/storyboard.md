# episode.json

```json
{"title":"Tên video","lang":"vi","captions":false,
 "cast":{"mai":{"name":"Mai","build":"strong","hair":"long","hairColor":"#4a2338","skin":"#ffe2c8","outfit":"sport","color":"#14c9b1","accent":"#ffce36","pants":"#29395e"}},
 "shots":[
  {"line":1,"type":"scene","set":"classroom","cam":"wide","actors":[{"id":"mai","x":0.3,"mood":"shock","pose":"shock"}]},
  {"line":1,"at":"đồng","type":"icon","icon":"clock","label":"mất 1 giờ!"}]}
```

A shot starts at its `line` id from `timing.json`, or at the word in `at` inside that line, and lasts until the next shot. Keep shots in order. Every line needs a picture.

**Shot types**
- `scene`: `set`, `time` (day, sunset, night), `cam` (wide, medium, `close:<id>`, pan, pull), `shake`, `actors`, `props`
- `icon`: `icon`, `label`
- `text`: `text`, up to 6 words
- `count`: `from`, `to`, `prefix`, `suffix`, `decimals`
- `compare`: `left` and `right`, each `{"icon","label"}`
- `list`: `title`, `items` `[{"icon","text"}]`, up to 5
- `chart`: `title`, `bars` `[{"label","value"}]`, `prefix`, `suffix`
- `chapter`: `text`, a dark title card
- `custom`: `draw`, the name of a full-frame drawing in `custom.mjs`

Any shot: `offset` (seconds after its line or word), `label`, `labelAt` (seconds), `labelX`, `labelY` (0 to 1), `color`, `sfx` (pop, whoosh, ding, thud, sparkle, tick, sad, buzz, none, or a file name in `<project>/sounds/`). Basic sounds are automatic, except on `custom` shots: give those an `sfx` (with `sfxAt` in seconds) wherever something lands, appears, moves or surprises, about one every 5 seconds. Top level: `captions`, `watermark` (a short text, only if the user asks).

**Actor**: `id`, `x` (0.12 to 0.88), `toX` to move, `y` (0.93 = floor), `size`, `face` (left, right, front), `hold` (an icon, with pose hold), `desk`.
- mood: neutral happy laugh sad shock scared angry smug sleepy think love brave cry
- pose: stand walk run run_away point think cheer shock hold carry shrug wave arms facepalm flex hips lift lift_one push fly fall sit tired; only for a mosquito: hover bite full splat

The mouth moves by itself when the line's `speaker` is that cast id. A line with `thought` shows a thought cloud and a closed mouth. The narrator is not in the cast.

**Cast**: copied from `cast.json`, see `character.md`. A person and a mosquito can share a scene: give the mosquito `size` 0.25 to 0.5 and a smaller `y` when it flies. Give each person a different build, hair and colour, and keep them the same all through.

**Prop**: `{"icon","x","y","size","front","delay","drop","float","rot"}`

**Sets**: classroom bedroom livingroom kitchen office shop (`sign`) lab street park schoolyard space stage plain (`color`)

**Icons**: book pencil phone laptop money coin clock brain heart star bulb key lock door gift burger noodles coffee apple trophy calendar letter map globe rocket car house sun moon fire search warning check cross question crown robot cat ghost camera vending remote potion

**Custom drawings** in `<project>/custom.mjs`, used like the built-in ones. Icons are about 400 px around (0,0); sets fill 1920x1080 with the floor from y=760. Same thick outline, flat colours.

```js
const INK='#1f1b2e'
export const icons={ sword:(p,t)=>{ p.poly([[-20,60],[-20,-140],[0,-180],[20,-140],[20,60]],'#dfe6f2',9); p.box(-60,60,120,24,8,'#ffc531',9); p.box(-14,84,28,80,8,'#8a5534',9) } }
export const sets={ cave:(p,time)=>{ p.box(0,0,1920,1080,0,p.grad(0,1080,'#3a3154','#6b5a86')); p.box(0,760,1920,320,0,'#4a3f63'); p.line([[0,760],[1920,760]],INK,7) } }
```
Full-frame shots go in `export const draws={name:scene(()=>{...})}` with the kit in `style.md`. A library person can stand in one: `scene(({actor})=>actor({id:'mai',x:.5,mood:'shock',pose:'shock'}))`.

The pen `p` below is only for icons and sets.
Give everything some motion. `talk(id)` is the mouth opening, 0 to 1. Split big drawings into small functions and reuse them.

Pen: `box(x,y,w,h,radius,fill,line)`, `oval(x,y,rx,ry,fill,line)`, `poly(points,fill,line)`, `path(points,fill,line)` (4 numbers = curve), `line(points,colour,width)`, `text(s,x,y,size,colour,outline)`, `at(x,y,scale,fn,rotation)`, `grad(y0,y1,...colours)`.

**Rhythm**
- Speaker on screen for their own lines. Reaction shot after a surprise.
- Wide to show the place, medium to talk, close for feelings, icon or text for the key word, count or chart for numbers.
- Never the same type and framing twice in a row. A new place at least every 45 seconds. A `chapter` card between chapters.
- Labels 1 to 4 words, in the video's language, never over a face.
