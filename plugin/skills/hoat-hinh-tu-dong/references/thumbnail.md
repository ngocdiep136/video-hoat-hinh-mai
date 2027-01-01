# Thumbnail

The main character of the video is the star, with the approved design from `cast.json`, unchanged. Make 3 different ideas, not one idea in 3 colours. Drawn with the engine: no picture service, no cost, nothing new to install.

## What makes people click

- One question the picture asks and the video answers. A stranger gets it in one second, at the size of a stamp.
- The face fills 35 to 60% of the height, with one strong feeling: shock, fear, evil laugh, pride. Neutral never.
- One object that is far too big, too heavy, forbidden or out of place.
- 0 to 4 words, never the title again. Numbers work best: "NGÀY 1", "1000 KG", "100 LÍT". No words when the faces already tell it.
- Two or three things in total. Bright full colours, the hero in another colour than the background, a glow around the hero.
- Honest: only what happens in the video.

Choose 3 of these layouts:

| Layout | Picture | Good for |
|---|---|---|
| Before and after | `split`: weak on the left, strong on the right, two short labels | training, years, growing |
| The forbidden thing | a big `ban` sign, the hero in shock beside it | strange rules, "in this town" |
| Everyone against one | the hero close in the middle with a neon glow, two laughing faces cut by the edges | hidden power, revenge |
| Too much | the hero with a huge `weight` or a full belly, an `arrow` to the crazy part | records, 100 times |
| The secret | someone hides a thing the hero cannot see, `arrow` to it | twists, lies |
| The plea | animals or things talk to the hero in a `bubble` | talking to animals |

## Write `<project>/thumb.mjs`

Stage 1920 x 1080, saved as 1280 x 720. Everything from `look.mjs` works too (`box dot path line at star bolt cat`). A lying floor shadow and the light on a figure are automatic.

```js
import {thumb,hero,big,street,school,park,kitchen,split,ban,weight,arrow,drops,crack} from '../engine/thumbkit.mjs'
import {at} from '../engine/look.mjs'
export const thumbs={
 a:thumb(()=>{ split(()=>{kitchen();hero('muoi',{x:380,y:1090,size:1.45,mood:'scared',pose:'push'});weight(640,950,.6,'1 KG')},
   ()=>{park(1350);crack(1370,1040,1.5);hero('to',{x:1370,y:1150,size:1.4,mood:'brave',pose:'lift_one'});weight(1510,165,1,'1000 KG',-.06)},{at:930})
   big('NGÀY 1',400,115,165,'#ffffff');big('1 NĂM SAU',1230,960,150,'#ffe600',{max:760}) }),
 b:thumb(()=>{ school(960);hero('muoi',{x:960,y:1770,size:2.45,mood:'angry',face:'front',glow:'#c04dff',blur:90})
   hero('linh',{x:180,y:1790,size:2.5,mood:'laugh',pose:'hips',rot:.1});hero('nam',{x:1750,y:1790,size:2.5,mood:'laugh',pose:'hips',face:'left',rot:-.1}) }),
 c:thumb(()=>{ street(1000);hero('muoi',{x:600,y:1480,size:2.2,mood:'shock',pose:'shock'});drops(230,330,1.6,3,-1)
   ban(1450,350,310,()=>at(-30,130,.44,()=>hero('muoi',{x:0,y:0,size:1,pose:'bite',edge:0,blur:0})));big('CẤM ĐỐT!',1270,860,190,'#ffffff') }),
}
```

- **`hero(id,{x,y,size,mood,pose,face,rot,belly,item,glow,blur,rim})`** feet at (x,y), 640 tall at size 1; the face middle is 475 x size above y. Close-up: size 2 to 2.6 and y between 1450 and 1850. `glow` is the edge and halo colour (white; yellow at night; purple for hidden power), `blur` its width. Another body for the same person, such as a strong version, is one more entry in `cast.json` with the same colours. A mosquito needs 310 x size free on both sides for the wings and 190 x size for the nose.
- **Places:** `street(x,time)`, `school(x,lockerColour)`, `park(x,time)`, `kitchen()`, `bedroom(time)`, `rays(x,y,c1,c2)`. x is where the street ends, best behind the hero; time is day, sunset or night (bedroom: day or night). For another place use `sky`, `city`, `sea` of `look.mjs` or draw it.
- **Words:** `big(words,x,y,size,colour,{rot,max})`, size 150 to 230, white or yellow. `max` is the widest it may get.
- **Things:** `weight(x,y,size,label,rot)`, `ban(x,y,r,fn)` with the forbidden thing drawn about 300 wide around (0,0), `bubble(x,y,w,h,words,{tail:[dx,dy]})`, `arrow(x,y,X,Y,bend,colour)`, `drops(x,y,size,count,side)` sweat, `marks(x,y,r,count,angle)`, `crack(x,y,size)` broken ground, `shine(x,y,r,colour)`, `leaves(x,y,w,h,seed,flower)`.
- **`lit(fn,{glow,edge,blur})`** gives anything you draw the same light, glow and edge. Draw every important prop inside it.

Then `go thumb <project>` (only some: `go thumb <project> a,c`). It writes `<project>/out/thumbnail_a.jpg` and so on, and `<project>/work/thumbnail_check.jpg`: each one large, small and phone size, with a black box where the video length covers the picture.

**Open the check picture and look.** Fix until: words readable at phone size; nothing important under the black box or cut by the edge; no words, arm or prop over an eye or a mouth; no big empty area; the hero is the first thing seen; spelling and accents right.

## A painted version (only if the user asks for a richer picture)

The engine draws clean cartoons. For a more painted look the user can use an image AI of their own: give them the text below to copy, filled in, in English, with only the words on the picture in the market language. They attach `work/nhan-vat_<id>.jpg` and the thumbnail they like. Say that you have not seen the result. Do not call an image tool yourself.

> Redraw the attached thumbnail as a polished, glossy cartoon illustration, 16:9. Keep the layout, poses and the text exactly: "<WORDS>". The main character is the one in the attached character sheet: keep its body, colours and face. Thick dark outlines, saturated colours, smooth cel shading with bright highlights, rim light, detailed background of <PLACE>, very expressive faces. No logo, no extra text. Leave the bottom right corner free of important things.
