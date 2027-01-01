# Character design

`<project>/cast.json`: `{"mai":{...}}`, one entry for each person. The id is short, plain letters. `episode.json` uses the same entries as `cast`.

**Sample (choice 1), long hair and strong:**

```json
{"mai":{"name":"Mai","build":"strong","hair":"long","hairColor":"#4a2338","skin":"#ffe2c8","outfit":"sport","color":"#14c9b1","accent":"#ffce36","bottom":"pants","pants":"#29395e","shoes":"#ff5845","extras":[]}}
```

**Mosquito sample (choice 2):**

```json
{"muoi":{"name":"Muỗi","kind":"mosquito","build":"normal","belly":0,"skin":"#9fb4d8","color":"#5d6fa8","stripe":"#e9eef9","nose":"#3b4675","accent":"#ffce36","extras":[]}}
```

- `build` slim normal strong round; `belly` 0 to 1 = how full of blood; `skin` head, `color` body, `stripe`, `limb`, `wing`, `nose`, `shoes` colours; the extras of the list below except beard. It has all the poses and moods of people and also `hover` `bite` `full` `splat`.
- Board codes: F1 slim, F2 normal, F3 strong, F4 round, F5 normal with `belly` 1. G colours (skin / color / nose): G1 the sample, G2 `#ffb3a7 #d8443c #7a1f1f`, G3 `#b7e4a8 #3f8f4f #235a30`, G4 `#d3b9f2 #7a4fc0 #46297a`, G5 `#ffe08a #e08a1e #80480a`, G6 `#c9ccd6 #3a3d4c #1f1b2e`.
- Another animal: draw it in `custom.mjs` as a function with mood and mouth, in the same thick outline and big eyes.

`go menu <project>` draws `menu_1.jpg` (A build, C top), `menu_2.jpg` (B hair, D bottom, E extras) and `menu_3.jpg` (F mosquito, G its colours). The numbers follow the lists:

- **A build:** slim normal strong giant round tall kid. Own body: `{"base":"strong","sw":110,"ww":46,"hw":50,"arm":40,"leg":48,"m":1.2,"h":1.1,"head":0.9}` (shoulder, waist and hip half width, arm and leg thickness with 0 = one line, muscle, leg length, head size).
- **B hair:** long longcurly ponytail highpony twintails braid bun bob short spiky curly buzz bald
- **C outfit:** tank tee hoodie sport jacket suit coat dress hero line (`line` = a classic black stick body)
- **D bottom:** pants shorts skirt
- **E extras**, as many as wanted: glasses headband bow cap crown earrings cape scarf belt gloves freckles scar beard
- **Colours:** hairColor, skin (white `#fffaf0` = classic stick figure), color (top), accent (details, hair ties, cape), pants, shoes, line (outline). `"lashes":false` for a face without lashes.

`go sheet <project> [id]` draws the whole body, 6 poses and 6 faces into `<project>/work/nhan-vat_<id>.jpg`.

**Turning words into a design.** "Đô con" → strong, "siêu cơ bắp" → giant, "mũm mĩm" → round, "que thôi" → slim with outfit line. Choose what the user did not say so that top, hair and background colours are far apart. Keep clothes ordinary and suitable for all viewers.

**A sketch or a picture from the user:** read build, hair, colours, clothes and special marks from it. A real person becomes a simple cartoon with their hair and clothes only when the picture is the user's own or they have permission.

**New parts** when the lists have nothing close, in `<project>/custom.mjs` (export them beside `draws`):

```js
export const parts={
 hair:{mohawk:{ back(k){}, front(k){k.path([[-30,-84],[-20,-190,20,-196],[52,-150,40,-84],[4,-96,-30,-84]],k.hc,9,k.ink)} }},
 outfit:{armor(k){k.box(-k.B.ww,k.sy+20,k.B.ww*2,70,14,k.acc,8)}},
 extra:{antenna(k){k.line([[0,-90],[20,-160]],k.ink,8);k.oval(20,-170,14,14,k.acc,7)}} }
```

Then use the name in `hair`, `outfit` or `extras`. Hair and extras are drawn around the middle of the head (radius about 94, eyes near y=10, x from -14 to 57). Outfits are drawn on the finished body: `k.sy` shoulder height, `k.hy` hip height, `k.B` body measures, middle x=0. Colours: `k.hc` hair, `k.top`, `k.acc`, `k.skin`, `k.pants`, `k.ink`. Pen: `k.path(points,fill,line,colour)`, `k.line(points,colour,width)`, `k.oval(x,y,rx,ry,fill,line)`, `k.box(x,y,w,h,radius,fill,line)`; `k.sway` moves with the hair.
