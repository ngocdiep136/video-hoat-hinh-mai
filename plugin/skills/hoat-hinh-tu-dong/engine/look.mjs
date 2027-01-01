// Thanh Hải Learn AI · Hoạt hình tự động
// The house look: bold ink outline, bright gradients, moving skies, lively characters. Use from custom.mjs:
//   import {scene,t,T,u,sky,type,back} from '../engine/look.mjs'
//   export const draws={ opening:scene(()=>{ sky(T,0,240); type('Hello',960,540,200) }) }
// Stage is 1920 x 1080. t = seconds in the shot, u = 0 to 1 through it, T = seconds in the video, talk(id) = mouth 0 to 1.
import {Path2D,GlobalFonts} from '@napi-rs/canvas'
import fs from 'fs'
const font=(name,files)=>files.some(f=>fs.existsSync(f)&&GlobalFonts.registerFromPath(f,name))
font('Sua',['C:/Windows/Fonts/segoeuiz.ttf','/System/Library/Fonts/Supplemental/Arial Bold Italic.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-BoldOblique.ttf'])
font('Sau',['C:/Windows/Fonts/segoeuib.ttf','/System/Library/Fonts/Supplemental/Arial Bold.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'])
export const I='#122842',DK='#163956',W='#fffbed',RED='#ff5845',SUN='#ffce36',MINT='#14c9b1',AQUA='#66ebe2',C='#ff973d',BL='#0e86bc'
const {PI,sin,cos,abs,min,max}=Math,TAU=2*PI
export let g,t,T,u,s,talk=()=>0,who=()=>{}   // who('mai',{mood,pose,face}) draws a cast member, feet at (0,0), 640 tall
export const scene=f=>ctx=>{({g,t,T,u,s,talk,person:who}=ctx);g.lineJoin='round';g.lineCap='round';f(ctx)}
export const c=x=>max(0,min(1,x)),e=x=>(x=c(x),x*x*(3-2*x)),out=x=>1-(1-c(x))**3,back=x=>1+2.5*(c(x)-1)**3+1.5*(c(x)-1)**2,mod=(n,m)=>((n%m)+m)%m
export function at(x,y,z,fn,r=0,sy=z){if(abs(z*sy)<.000001)return;g.save();g.translate(x,y);g.rotate(r);g.scale(z,sy);fn();g.restore()}
export function alpha(a,f){if(a<=0)return;g.save();g.globalAlpha*=c(a);f();g.restore()}
export function grad(x1,y1,x2,y2,...cs){let h=g.createLinearGradient(x1,y1,x2,y2);cs.forEach((q,j)=>h.addColorStop(j/(cs.length-1),q));return h}
export function fill(q,w=0,ink=I){if(q){g.fillStyle=q;g.fill()}if(w){g.strokeStyle=ink;g.lineWidth=w;g.stroke()}}
export function box(x,y,w,h,r,col,l=0,a=I){g.beginPath();g.roundRect(x,y,w,h,r);fill(col,l,a)}
export function ov(x,y,rx,ry,col,l=0,a=I){g.beginPath();g.ellipse(x,y,abs(rx),abs(ry),0,0,TAU);fill(col,l,a)}
export function dot(x,y,r,col,l=0,a=I){ov(x,y,r,r,col,l,a)}
const paths=new Map()
export function path(d,col,l=0,q=I){let h=paths.get(d);if(!h){h=new Path2D(d);if(paths.size<900)paths.set(d,h)}if(col){g.fillStyle=col;g.fill(h)}if(l){g.lineWidth=l;g.strokeStyle=q;g.stroke(h)}}
export function line(x,y,X,Y,w,a=I){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);fill(null,w,a)}
export function curve(x,y,x1,y1,x2,y2,X,Y,w,a=I){g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x1,y1,x2,y2,X,Y);fill(null,w,a)}
export function clip(x,y,w,h,r,f){g.save();g.beginPath();g.roundRect(x,y,w,h,r);g.clip();f();g.restore()}
export function text(v,x,y,n,col=W,w=0,ink=I,font='Sua',limit=1900){
 g.save();g.font=n+'px "'+font+'", Cartoon, Arial';g.textAlign='center';g.textBaseline='alphabetic';const m=g.measureText(v);g.translate(x,y);g.scale(min(1,limit/m.width),1);let Y=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5;
 if(w){g.lineWidth=w;g.strokeStyle=ink;g.strokeText(v,0,Y)}g.fillStyle=col;g.fillText(v,0,Y);g.restore()
}
export function type(v,x,y,n,col,w=18,lim=1500,shade='#0b6788'){
 text(v,x+2,y+n*.066,n,col,w+6,I,'Sua',lim);text(v,x,y+n*.043,n,shade,w,I,'Sua',lim);text(v,x,y,n,col,w,I,'Sua',lim)
}
export function spark(x,y,r,col=W,rot=0,l=0){at(x,y,r/40,()=>path('M0 -51 Q5 -4 39 0 Q4 4 0 51 Q-6 6 -39 0 Q-5 -4 0 -51Z',col,l),rot)}
export function star(x,y,r,col=W,rot=0,l=0){at(x,y,r/50,()=>path('M0 -51 L15 -17 L51 -15 L23 9 L31 44 L0 25 L-31 44 L-23 9 L-51 -15 L-15 -17Z',col,l),rot)}
export function bolt(x,y,z,col=SUN){at(x,y,z,()=>path('M7 -62 L-42 10 L-7 9 L-24 62 L43 -14 L9 -12 L35 -62Z',col,6))}
export function dots(x,y,cols,rows,col,sp=22,r=3){for(let j=0;j<rows;j++)for(let k=0;k<cols;k++)dot(x+sp*(k+(j%2)*.5),y+sp*j,r,col)}
export function cloud(x,y,z,a=1,shade='#d3f6ef',top='#fffdf3'){
 at(x,y,z,()=>alpha(a,()=>{
 path('M-222 52 C-260 41 -241 -9 -180 -4 C-175 -45 -141 -71 -94 -57 C-60 -170 83 -148 98 -58 C154 -85 197 -40 199 -4 C282 -10 288 55 222 55Z',shade)
 path('M-239 28 Q-237 -10 -180 -4 C-175 -45 -141 -71 -94 -57 C-60 -170 83 -148 98 -58 C154 -85 197 -40 199 -4 C252 -11 279 22 249 29 Q196 35 117 27 Q83 26 60 19 Q-36 49 -122 26 Q-193 41 -239 28Z',top)
 box(-141,67,204,10,5,shade);box(87,67,38,10,5,shade)
 }))
}
export function sun(x,y,r){dot(x,y,r*1.36,'#fff6b332');dot(x,y,r*1.15,'#fff6b359');dot(x,y,r,'#fff4aa');dot(x,y,r*.89,'#fff8ca')}
export function sky(time,kind=0,speed=100){
 const a=[['#2cb4df','#72dfe9','#fdf3c4'],['#f58960','#ffbb6e','#fce8a7'],['#2672bb','#25bfdf','#abf3e9']][kind]
 box(-550,-490,3060,2060,0,grad(0,-50,0,1100,...a))
 sun(kind===1?390:1510,kind===1?390:233,kind===1?206:124)
 for(let i=0;i<12;i++){
  let x=mod(i*379-time*speed*(.28+(i%4)*.17)+500,2950)-500,y=65+mod(i*179+73,850)
  cloud(x,y,.46+(i%3)*.33,.49+(i%4)*.08,kind===1?'#ffe1af':'#c8f6f4',kind===1?'#fff3d2':W)
 }
 for(let j=0;j<17;j++){let x=mod(j*517-time*speed*.73,2530)-340,y=66+mod(j*147,862);box(x,y,50+j%5*29,5+j%3,4,'#ffffff61')}
}
export function speedLines(time,density=20,k=1){
 for(let j=0;j<density;j++){
  let x=mod(j*881-time*(1150+(j%4)*350)*k,2860)-550,y=mod(137*j+64,1080),w=96+(j%7)*54
  line(x,y,x+w,y-(j%5)*3,3+(j%3)*2,'#ffffff96')
 }
}
export function burst(x,y,col,rot,N=16){
 at(x,y,1,()=>{for(let j=0;j<N;j++)at(0,0,1,()=>path('M0 0L-215 -2400L208 -2400Z',col),TAU*j/N)},rot)
}
export function city(time){
 for(let j=0;j<22;j++){let x=mod(j*159-time*78,3480)-380,y=776-(j*53%160)
 box(x,y,151,560,6,'#68bebf');box(x+91,y+9,60,560,0,'#58afb9');box(x+25,y-16,72,16,2,'#68bebf');for(let k=0;k<3;k++)box(x+13+25*k,y+25,15,92,1,'#a6dfd8')}
 for(let j=0;j<10;j++){
  let x=mod(j*316-time*184,3160)-525, y=846+(j*97%128)
  at(x,y,1,()=>{
   box(0,0,318,315,0,['#ffd98c','#f9a480','#fff1c0'][j%3],5,DK);box(0,0,316,31,0,'#d0634d66')
   for(let k=0;k<3;k++){box(30+k*96,46,54,117,5,'#3b8896',6,DK);line(55+k*96,48,55+k*96,154,5,DK);line(32+k*96,85,83+k*96,85,5,DK)}
   if(j%2){line(206,-55,206,-166,7,DK);line(167,-149,245,-167,6,DK);line(169,-133,243,-151,6,DK)}
   path('M-26 5 L14 -66 H286 L337 5 Z','#e95f43',7,DK);for(let k=0;k<11;k++)line(15+k*26,-54,-11+k*33,0,6,'#ff9e62')
   box(-24,0,358,18,9,'#ff9161',6,DK)
  })
 }
}
export function palm(x,y,z,r=0){
 at(x,y,z,()=>{path('M-22 398 Q38 154 -6 0 L14 -5 Q85 154 27 399Z','#28586b')
 for(let i=0;i<7;i++)at(0,0,.88+(i%3)*.13,()=>path('M-4 3 C50 -95 183 -77 235 29 Q190 1 138 4 L131 -14 L126 3 L73 0 L53 -14 L58 1Z',i%2?'#12616b':'#147879'),-2.95+i*.76+.04*sin(T*4+i))},r)
}
export function karst(x,y,z,far=false){
 at(x,y,z,()=>{
 path('M-172 10 L-145 -46 L-121 -51 L-98 -164 L-76 -180 L-67 -270 Q-32 -328 -10 -281 L8 -293 L44 -251 L64 -154 L94 -134 L112 -48 L142 -43 L172 12Z',far?'#57b6bb':'#166880')
 path('M-172 10 L-145 -46 L-121 -51 L-98 -164 L-76 -180 L-67 -270 Q-32 -328 -10 -281 L-30 -230 L-19 -203 L-55 -103 L-62 -37 L-51 11 Z',far?'#72ccc2':'#29a393')
 path('M-158 -18L-131 -63L-117 -57L-97 -160L-74 -192L-61 -268L-36 -306L-10 -294L10 -299L41 -260L15 -271L-6 -254L-31 -260L-61 -175L-79 -149L-99 -41Z',far?'#97dfc5':'#7fc978')
 box(-173,12,338,10,5,'#d4f9de');box(-109,31,148,5,3,'#cdfcf0')
 })
}
export function junk(x,y,z){at(x,y,z,()=>{
 path('M-106 -18 Q-58 -1 104 -20 L74 9 L-74 9Z',DK,4)
 for(let j=0;j<2;j++)at(j?44:-37,-15,j?.7:1,()=>{
 line(0,1,0,-168,6,DK);path('M-3 -163 Q-92 -104 -62 -14 Q-13 -14 37 -43 L9 -163Z','#e55334',4,DK)
 for(let k=0;k<4;k++)line(-21-(3-k)*13,-47-k*29,27-k*6,-61-k*29,4,'#ffb44f')
 })
 box(-120,9,231,7,4,W)
},.022*sin(4*T))}
export function sea(time,speed=1){
 box(-140,748,2280,580,0,grad(0,740,0,1070,'#5fe3cf','#0497ae'))
 for(let i=0;i<10;i++)karst(mod(344*i-time*77*speed,3440)-480,754,.57+mod(i*1.7,1.1),true)
 for(let i=0;i<5;i++)karst(mod(630*i-time*202*speed+234,3150)-520,811+i%2*70,.69+(i%3)*.28)
 for(let i=0;i<34;i++){let x=mod(457*i-time*350*speed,2560)-300,y=790+(i*77%334);box(x,y,40+i%7*23,5,3,'#c7fff0ad')}
 junk(mod(1470-time*303*speed,2600)-240,966,.99)
}

export function eye(x,y,z,look,blink,mood){
 at(x,y,z,()=>{
 if(blink>.9||mood==='laugh'){path('M-40 8 Q0 -40 40 8',null,13);return}
 at(0,0,1,()=>{
 ov(0,0,47,57,W,7)
 let px=look*13,py=mood==='wow'?-4:4
 ov(px,py,28,42,I);ov(px-8,py-17,10,14,'#fff');dot(px+12,py+7,5,'#fff')
 if(mood==='star')star(px,py,24,SUN,.3)
 },0,1-.85*blink)
 })
}
export function goggles(){
 path('M-189 -72 Q-185 -171 -63 -185 Q121 -204 174 -98 L183 -57 L-178 -43Z','#7a4031',9)
 path('M-174 -77 Q-162 -145 -34 -162 Q125 -180 162 -91',null,10,'#bc6d39')
 box(-53,-148,106,35,16,'#a45a2f',9)
 for(let side of [-1,1])at(82*side,-134,1,()=>{
 ov(0,0,74,62,'#cc732d',10);ov(1,-6,69,57,'#ffc140',6)
 ov(1,-6,55,44,grad(0,-45,0,46,'#154265','#1899bc','#59eee0'),7)
 path('M-44 -19 Q-27 -49 16 -42 L-28 18 Q-43 5 -44 -19Z','#b2fcf5a8')
 path('M24 -38 L36 -29 L-8 25 L-19 25Z','#affff7b5')
 path('M-41 -24 Q-23 -46 -2 -44',null,6,'#efffff')
 },side*.11)
}
const FUR={top:'#ffb440',mid:'#ff933c',low:'#f47b32',stripe:'#cb522b',mark:'#d7572e',muzzle:'#ffeac0'}
export function cat(mood='happy',look=1,bl=0,glasses=true,fur={},open=0){
 const F={...FUR,...fur}
  path('M-184 -28 Q-208 -110 -193 -199 Q-189 -229 -158 -212 L-67 -151 Q-11 -167 66 -151 L146 -210 Q178 -239 188 -205 Q205 -128 182 -47 Q232 53 151 111 Q103 151 4 155 Q-112 163 -171 104 Q-219 58 -184 -28Z',grad(0,-194,0,152,F.top,F.mid,F.low),11)
 for(let side of [-1,1])at(0,0,side,()=>{
 path('M120 -143 L159 -177 Q172 -186 169 -170 L165 -103Z','#f36352',6,'#bc4a32')
 path('M145 2L193 -8L196 18L160 22Z',F.mark)
 path('M153 39L194 32L186 58L146 56Z',F.mark)
 },0,1)
 path('M-62 -141 Q-47 -88 -26 -85 Q-20 -88 -25 -124 Q-2 -52 13 -94 L17 -139 L36 -100 Q51 -89 62 -145Z',F.stripe)
 path('M-185 54 Q-99 70 -56 44 Q19 0 86 44 Q119 64 187 43 Q166 133 17 147 Q-140 155 -185 54Z',F.muzzle)
 if(glasses)goggles()
 for(let side of [-1,1]){
  eye(look*15+72*side,-3,side===1?.94:1,look,bl,mood)
  ov(look*11+129*side,48,23,11,'#ff7461')
  at(look*15+side*76,-64,side,()=>path(mood==='race'?'M-34 13 Q-6 7 27 -13':'M-20 0 Q0 -15 23 -9',null,10),0,1)
  at(side*158,63,side,()=>{line(3,-1,64,-17,6);line(4,14,55,22,6)},0,1)
 }
 at(look*19,47,1,()=>{
 if(open>.12&&mood!=='wow'){ov(3,32,30,8+30*open,'#602337',7);ov(3,38+16*open,17,5+10*open,'#ff7979')}
 else if(mood==='wow'){ov(0,37,21,24,I);ov(-3,47,12,8,'#f67b65')}
 else if(mood==='race'){path('M-16 27 Q21 42 49 15',null,8)}
 else{
 path('M-40 15 Q-20 60 5 63 Q31 62 46 15 Q27 24 0 12 Q-23 24 -40 15Z','#602337',7)
 path('M-21 44 Q-5 29 22 45 Q3 72 -21 44Z','#ff7979')
 }
 path('M-42 10 Q-26 27 0 9 Q23 27 43 10',null,7)
 path('M-15 0 Q-25 -15 0 -14 Q27 -14 15 0 L5 9 Q0 14 -6 9Z','#8a3c32',6)
 })
}
export function scarf(b){
 const y=19*sin(b*7)
 for(let k=0;k<2;k++){
  let h=k?54:-6
  g.beginPath();g.moveTo(-68,53);g.bezierCurveTo(-165,h-35,-245,h+8-y,-338,h-51+y);g.lineTo(-315,h-12+y);g.lineTo(-351,h+8+y);g.bezierCurveTo(-256,h+62-y,-147,56+h*.8,-69,92);g.closePath();fill(k?'#008d91':MINT,9)
 }
 path('M-113 5 Q-26 44 114 -1 L112 49 Q-9 97 -120 43Z','#11b3a8',9)
 path('M-90 23 Q2 59 87 24',null,9,'#7bf1c5');ov(-105,29,33,29,MINT,8)
}
export function paw(x,y,z=1,r=0){at(x,y,z,()=>{
 path('M-43 14 Q-51 -16 -31 -31 Q-5 -51 31 -34 Q53 -22 43 9 Q37 35 7 36 L-18 35 Q-44 33 -43 14Z','#ffda92',8)
 path('M-17 32 L-17 14 M8 32 L9 16',null,5,'#a25234')
},r)}
export function plume(x,y,z,fast){
 at(x,y,z,()=>{
 let k=1+sin(T*48)*.07
 at(0,0,k*(fast?1.55:1),()=>{
 path('M15 -53Q-60 -75 -120 -41L-88 -35L-296 3L-118 24L-157 41Q-58 73 21 47Z','#ff7138',6,'#cf4533')
 path('M8 -35 Q-44 -46 -92 -23L-73 -17L-214 3L-70 17L-79 25Q-25 44 12 31Z',SUN)
 path('M13 -17L-124 2L12 20Z',W)
 },0,1)
 for(let i=0;i<6;i++){let v=mod(T*3+i*.173,1);ov(-154-v*307,sin(i*76)*56*(v+.45),30*(1-v),7*(1-v),i%2?SUN:W)}
 })
}
export function pilot(mood,label='',fast=false,blink=0){
 const bounce=sin(T*7)*5
 plume(-275,104,.95,fast)
 // Tail fin, turbine and the leather saddle
 path('M-263 87L-327 -71 Q-330 -93 -307 -93 L-235 -87 L-105 57Z',RED,11)
 path('M-298 -41L-250 -37 L-193 17L-281 2Z',W)
 box(-319,47,104,111,20,'#578297',10);box(-317,53,29,96,11,'#a7dce1',6)
 box(-233,-33,327,96,42,'#693f39',11);box(-205,-26,287,32,15,'#a75a3d')
 at(-29,-12+bounce,1,()=>{
 path('M-112 48 Q-118 -103 -75 -128 Q2 -166 78 -111 Q123 -88 135 50Z','#238489',10)
 path('M-32 -83 Q53 -80 74 38 L-20 54Z','#ffe19c',8)
 at(0,-135,1,()=>scarf(T),.09*sin(T*5))
 at(-4,-249+bounce,1,()=>cat(mood,fast?1:.74,blink),.065*sin(T*3.2)+.055)
 })
 path('M130 19 L193 -87L257 -68',null,24);path('M130 19 L193 -87L257 -68',null,12,'#92c8cc')
 // Winged red sky scooter
 path('M-265 48 Q-196 -13 -40 4 L150 9 Q194 -57 251 -47 Q339 -30 340 77 Q343 158 242 183 Q121 224 -111 196 Q-258 183 -265 48Z',grad(0,-40,0,200,'#ff8964','#ff4b3e','#d7283d'),12)
 path('M-239 117Q-122 195 74 163Q238 166 322 115Q283 198 58 201Q-221 203 -239 117Z','#c82d3b')
 path('M-252 73 Q-56 112 220 36L209 83Q-40 154 -240 112Z',W)
 path('M-205 33Q-113 4 -23 23',null,10,'#ffae7a')
 ov(265,46,69,84,'#ce4141',9);ov(278,38,61,75,'#b0d8df',9)
 ov(289,35,46,59,'#ffcd35',8);ov(300,25,27,39,'#fff4aa');ov(307,11,11,18,W)
 path('M-157 142 L19 146 Q74 152 16 178 L-176 233 Q-211 237 -223 212Z','#0d9d9c',10)
 path('M-158 161 L4 160L-199 218Z','#5ce5c8')
 if(label){
  at(3,99,1,()=>{box(-186,-47,366,94,35,W,8);text(label,-3,0,57,I,0,I,'Sua',327)},-.079)
 }else{dot(73,97,67,'#ffca43',9);dot(73,97,56,W,5);star(73,97,43,RED,.12,6)}
 path('M-98 -75 Q-113 -16 -40 -10 L117 -27Q160 -22 158 -62 Q154 -99 116 -89 L-5 -81',C,10)
 path('M-61 -65L-50 -37 M-34 -65L-24 -40',null,11,'#dc572c')
 line(111,-99,190,-80,30);paw(132,-78,1.04,-.1)
}
export function bobot(x,y,z,col=SUN,pose=0,r=0){
 at(x,y,z,()=>{
  at(0,0,1,()=>{
   for(let side of [-1,1])at(side*84,8,side,()=>{
     path('M-10 -12 L110 -54 Q131 -58 120 -39 L98 -14 Q113 -10 99 4 L80 18 Q87 30 69 35 L3 41Z',W,8)
     path('M38 -4L98 -14 M37 17L80 18',null,5,'#73b1cd')
   },side*.19*sin(T*24+pose),1)
   line(-8,-69,-8,-118,10);dot(-8,-115,12,RED,6)
   ov(-8,-126,85*abs(cos(T*31))+.5,7,I);dot(-8,-126,11,MINT,5)
   box(-112,-78,224,166,64,col,10);path('M-78 -55Q-49 -71 20 -63',null,9,'#ffffffaa')
   box(-92,-46,183,101,44,'#14526b',8);box(-81,-36,161,78,36,I)
   for(let i of [-1,1]){
    if(pose===1)at(i*39,-5,1,()=>path('M-13 7 Q-1 -16 13 7',null,9,AQUA))
    else if(pose===2)line(i*24,-3,i*49,-13,12,AQUA)
    else ov(40*i,-5,10,19,AQUA)
   }
   path('M-12 18 Q0 29 12 18',null,5,AQUA)
   for(let side of [-1,1])ov(65*side,17,10,5,'#ff927c')
   box(-37,73,74,29,8,'#608ba2',7);ov(0,102,43,13,'#16324a',6)
   if(!pose){dot(0,102,30,'#347592',7);dot(0,102,19,I,4);dot(6,97,7,W)}
   else{for(let a=-1;a<2;a++)line(a*19,112,a*20,121+7*cos(T*22+a),6,SUN)}
  },.027*sin(T*9))
 },r)
}

export function whale(time){
 at(-115+130*time,19+sin(time*4)*28,1,()=>{
  at(-141,9,1,()=>path('M39 -20Q-69 3 -98 -57Q-160 -73 -172 -136Q-113 -140 -81 -101Q-71 -165 -9 -179Q-5 -106 -66 -66Q-28 -41 26 -62Z','#2769a4',8),sin(time*6)*.23)
  path('M-183 -27Q-45 -49 4 -133C65 -212 221 -171 245 -58C287 68 143 131 -8 88Q-128 53 -183 -27Z','#297eb3',10)
  path('M-168 -28Q-49 -40 6 -131Q80 -192 183 -141Q64 -152 30 -111Q-54 -22 -168 -28Z','#5eb4cf')
  path('M-88 26Q82 63 243 -18Q248 128 32 96Q-59 69 -88 26Z','#ffecc7',6)
  for(let k=0;k<4;k++)curve(60+k*42,39-12*k,82+42*k,79-k*10,118+31*k,79-k*10,140+k*24,84-k*11,4,'#d99d72')
  dot(151,-58,16,I);dot(156,-64,5,W);ov(132,-26,18,8,'#ff9277')
  at(-5,21,1,()=>path('M10 -13Q-2 67 -134 81Q-128 35 -53 -21','#1b5688',8),.23*sin(6*time))
  for(let k=0;k<4;k++)ov(-53+k*28,-67-15*k,9,6,'#81e7eb')
  for(let i=0;i<7;i++){let h=mod(time*2+i*.13,1);dot(86+(i%2?1:-1)*h*(60+8*i),-173-273*h*(1-h),9*(1-h),W)}
 },-.07+.11*sin(3*time))
}
export function tag(x,y,z,v,col,r=0){at(x,y,z,()=>{path('M-250 -120 H170 L270 0 L170 120 H-250 Q-275 120 -275 95 V-95 Q-275 -120 -250 -120Z',col,11);dot(196,0,24,W,8);text(v,-50,2,112,W,20,I,'Sua',380)},r)}
export function rocket(x,y,z,col,shade,lab,r=0,flame=1){at(x,y,z,()=>{
 at(0,176,1,()=>at(0,0,1,()=>{path('M-62 0 Q-78 92 0 236 Q78 92 62 0Z','#ff7138',7);path('M-34 0 Q-42 60 0 142 Q42 60 34 0Z',SUN)},0,flame*(1+.12*sin(T*44+x))))
 path('M-92 52 L-184 158 Q-190 184 -164 184 L-78 168Z',shade,11);path('M92 52 L184 158 Q190 184 164 184 L78 168Z',shade,11)
 path('M0 -292 Q122 -172 108 34 L84 182 H-84 L-108 34 Q-122 -172 0 -292Z',col,12);path('M0 -292 Q62 -232 87 -152 H-87 Q-62 -232 0 -292Z',shade,10);path('M-78 -110 Q-88 10 -64 140',null,13,'#ffffff80')
 dot(0,-66,57,'#14526b',11);for(const i of [-1,1])ov(i*20,-72,8,15,AQUA);path('M-15 -44 Q0 -30 15 -44',null,6,AQUA)
 if(lab)at(0,84,1,()=>{box(-122,-42,244,84,24,W,8);text(lab,0,1,58,I,0,I,'Sua',218)})
},r)}
