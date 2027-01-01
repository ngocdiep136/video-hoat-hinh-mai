# The look

Every video uses this look unless the user asks for another: bright, bold, always moving.

- Ink outline `I` (dark navy) 8 to 12 px on characters and main objects, thinner on small parts. Never pure black.
- Gradient skies in teal, sunset orange or deep blue; coral red, sun yellow, mint and cream for the things that matter. Change the sky colour when the scene changes.
- Three depths in every scene: far (sky, sun, clouds, skyline), middle (the hero), near (clouds, leaves or waves along the bottom edge).
- One big idea in each picture. The hero fills 40 to 60% of the height. Heads are large, eyes are big and shiny.
- Titles are slanted, cream or yellow, with a thick navy outline and a colour shadow, 1 to 4 words, on the empty side, never over a face or a hand.
- Things arrive with a small overshoot (`back`), then keep breathing with `sin(T*4)`. Nothing is still. The background always drifts.
- Every scene shows the words being said: a rising price is a price tag that grows, "every week" is a calendar that loses pages.

## Drawing kit `engine/look.mjs`

`custom.mjs` starts from the kit, so do not rewrite it or read the whole file:

```js
import {scene,t,T,u,talk,who,I,W,RED,SUN,MINT,sky,sea,city,burst,cloud,type,cat,bobot,tag,at,box,path,back,out,e} from '../engine/look.mjs'
const {sin,cos}=Math
export const draws={
 lift:scene(()=>{ sky(T,1,80); city(T*.2); const a=back(t/.35)
  at(960,1000,1.35,()=>who('mai',{mood:t<.7?'think':'brave',pose:t<.7?'hold':'lift'}))
  if(t>.7)at(960,120+10*sin(T*5),a,()=>{box(-330,-90,660,150,30,RED,11);dot(-200,70,48,I);dot(200,70,48,I);box(-210,-170,420,100,30,'#a7dce1',11)})
  type('NÂNG CẢ Ô TÔ?',960,930,120,SUN,22,1500) }),
 price:scene(()=>{ sky(T,2,120); burst(960,520,'#ffffff1c',T*.1); cloud(150,1010,1.5)
  const a=back(t/.3),b=back((t-.86)/.34)
  at(520,470+18*sin(T*4),a,()=>{bobot(0,-60,1.75,RED,2);tag(0,245,.92,'ĐẮT',RED,-.06)})
  if(b>0)at(1400,470+18*cos(T*4),b,()=>{bobot(0,-60,1.75,MINT,1);tag(0,245,1,'RẺ HƠN','#12a88f',.06)})
  type(t<.8?'Trước':'Bây giờ',t<.8?520:1400,945,112,t<.8?W:SUN,20,760) }),
 hello:scene(()=>{ sky(T,0,60); sea(T,.4)
  at(700,640+10*sin(T*3),1.5,()=>cat('happy',.6,0,false,{},talk('meo')))
  type('Xin chào!',1380,300,150,SUN,26,820) }),
}
```

- **Time:** `t` seconds in the shot, `u` 0 to 1, `T` seconds in the video, `talk(id)` mouth opening. Easing: `e(x)` smooth, `out(x)` fast then slow, `back(x)` overshoot, `c(x)` clamp, `mod(n,m)`.
- **Backgrounds:** `sky(T,kind,speed)` kind 0 teal, 1 sunset, 2 deep blue; `burst(x,y,colour,rot)` rays; `city(T)` rooftops; `sea(T,speed)` islands and water; `cloud(x,y,size)`; `sun(x,y,r)`; `speedLines(T,count)`; `palm(x,y,size)`; `karst(x,y,size,far)`; `junk(x,y,size)` a sailing boat.
- **The people of the story:** `who('mai',{mood,pose,face,tilt})`, feet at (0,0), 640 tall, mouth moves by itself. Example: `at(700,960,1.3,()=>who('mai',{mood:'shock',pose:'lift'}))`. A mosquito works the same way: `who('muoi',{pose:'hover',mood:'smug',belly:.5})`, `belly` 0 to 1 fills it with blood and can grow with `u`. Its wings reach 310 to each side of the middle and its nose 190 to the front, so leave room. Close-up: `at(960,1700,2.6,()=>who('mai',{mood:'scared'}))`. Change the pose inside a shot with `t<.8?'stand':'flex'`.
- **Things in the hand:** `who('mai',{pose:'carry',item:()=>{box(-14,-90,28,150,12,MINT,8)}})` draws the thing in the right hand, (0,0) = the palm, and it moves with the arm. Works with every pose; best with carry, point, lift_one, wave. `item` only works through `who`, not in `episode.json`.
- **Where the hands are** (feet at (0,0), facing right, normal build; strong and giant are a little wider): hold both (0,-290) in front of the body; carry right (150,-352); point (262,-392); lift both (±112,-606), so the underside of a lifted thing is at about y=-630; lift_one (104,-636); push (200,-345). Head from y=-585 to -385, face middle y=-475. Multiply by the size in `at`. Keep things off the face.
- **Animals and machines**, all drawn around (0,0), so wrap them in `at`: `cat(mood,look,blink,goggles,fur,mouth)` only a head, about 400 px wide: give it a body, a vehicle or a window to look out of, mood happy, wow, race, laugh or star, `fur` `{top,mid,low,stripe,mark,muzzle}`; `pilot(mood,label,fast,blink)` the cat on a flying scooter; `bobot(x,y,size,colour,pose,rot)` small flying robot, pose 0 look, 1 happy, 2 cross; `whale(T)`; `rocket(x,y,size,colour,dark,label,rot,flame)`. Parts for new characters: `eye(x,y,size,look,blink,mood)`, `paw(x,y,size,rot)`, `scarf(T)`, `goggles()`.
- **Words and marks:** `type(words,x,y,size,colour,outline,maxWidth)` title, middle at (x,y); `text(words,x,y,size,colour,outline,ink,font,maxWidth)` plain; `tag(x,y,size,words,colour,rot)`; always give `maxWidth`, inside a speech bubble about 80% of its width; `spark`, `star` `(x,y,r,colour,rot,line)`; `bolt(x,y,size,colour)`.
- **Pen:** `box(x,y,w,h,r,colour,line)`, `dot(x,y,r,colour,line)`, `ov(x,y,rx,ry,colour,line)`, `path(svgPath,colour,line)`, `line(x,y,X,Y,width)`, `curve(...4 points,width)`, `clip(x,y,w,h,r,fn)`, `at(x,y,size,fn,rot)`, `alpha(a,fn)`, `grad(x1,y1,x2,y2,...colours)`.

The main character carries the video: in at least two thirds of the shots, at a new size, place and pose each time, touching or reacting to the thing in the line. Draw the places, props and dangers around them with the pen. Draw an animal or a monster once as a function with mood and mouth, then reuse it.

## How much to draw

| Length | Drawn scenes (`custom`) | Library shots |
|---|---|---|
| up to 2 min | every shot | none |
| 2 to 10 min | opening, ending, every key moment, at least half of the shots | the rest |
| over 10 min | opening, ending, 3 to 5 in each chapter, reused with other colours, words and moods | the rest |
