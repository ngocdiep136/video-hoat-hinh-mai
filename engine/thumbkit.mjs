// Thanh Hải Learn AI · Hoạt hình tự động
// Thumbnail kit: glossy light, neon colours, big faces. Use from <project>/thumb.mjs together with look.mjs:
//   import {thumb,hero,big,street,split} from '../engine/thumbkit.mjs'
//   export const thumbs={ a:thumb(()=>{ street(); hero('muoi',{x:960,y:1000,size:1.4,mood:'shock'}); big('CẤM ĐỐT!',960,150,190) }) }
import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import fs from 'fs'
import {scene,g,at,alpha,grad,box,ov,dot,path,line,clip,cloud,burst,I} from './look.mjs'
const {PI,sin,cos,abs,min,max,hypot,atan2}=Math,TAU=PI*2
for(const f of ['C:/Windows/Fonts/seguibl.ttf','/System/Library/Fonts/Supplemental/Arial Black.ttf'])if(fs.existsSync(f)&&GlobalFonts.registerFromPath(f,'Day'))break
let CTX=null
export const thumb=f=>ctx=>{CTX=ctx;scene(f)(ctx)}
const bare=scene(()=>{}),rnd=n=>{const v=sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)},mix=(a,b,k)=>a+(b-a)*k
const layer=()=>{const c=createCanvas(1920,1080),q=c.getContext('2d');q.lineJoin=q.lineCap='round';return[c,q]}
const tint=(src,col)=>{const[c,q]=layer();q.drawImage(src,0,0);q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,1920,1080);return c}
// draws anything with volume: soft light from the top left, dark side, coloured rim, sticker edge and glow
export function lit(fn,{glow='#ffffff',edge=7,blur=34,rim='#7fe9ff',shade=.42,light=.5}={}){
  const main=CTX,m=g.getTransform(),[c,q]=layer();q.setTransform(m);CTX={...main,g:q};bare(CTX);try{fn()}finally{CTX=main;bare(main)}
  const flat=tint(c,'#000'),[body,bq]=layer(),im=q.getImageData(0,0,1920,1080),d=im.data;let x0=1920,x1=0,y0=1080,y1=0;for(let i=3;i<d.length;i+=4)if(d[i]<80)d[i]=0;bq.putImageData(im,0,0)   // body = without the soft shadow on the floor
  for(let y=0;y<1080;y+=6)for(let x=0;x<1920;x+=6)if(d[(y*1920+x)*4+3]>90){x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}
  if(x1<x0)return
  q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop'
  let h=q.createLinearGradient(x0,y0,mix(x0,x1,.85),y1);h.addColorStop(0,`rgba(255,255,255,${light*.55})`);h.addColorStop(.38,'rgba(255,255,255,0)');h.addColorStop(.58,'rgba(40,10,90,0)');h.addColorStop(1,`rgba(40,10,90,${shade})`);q.fillStyle=h;q.fillRect(0,0,1920,1080)
  // volume: everything stays inside the figure, and dark ink stays dark
  const strip=(col,dx,dy,a,op,soft)=>{const[e,w]=layer(),[k,v]=layer();v.drawImage(tint(c,col),0,0);v.globalCompositeOperation='destination-out';v.drawImage(flat,dx,dy);w.filter=`blur(${soft}px)`;w.drawImage(k,0,0);w.filter='none';w.globalCompositeOperation='destination-in';w.drawImage(flat,0,0);q.globalCompositeOperation=op;q.globalAlpha=a;q.drawImage(e,0,0);q.globalAlpha=1}
  strip('#5a2bb0',-46,-34,shade*1.25,'multiply',16);strip('#ffffff',30,34,light*.9,'overlay',9);strip(rim,-24,8,.95,'overlay',3)
  g.save();g.setTransform(1,0,0,1,0,0)
  if(glow&&blur){g.save();g.shadowColor=glow;g.shadowBlur=blur;const s=tint(body,glow);g.drawImage(s,0,0);g.drawImage(s,0,0);g.restore()}
  if(glow&&edge){const s=tint(body,glow);for(let i=0;i<20;i++)g.drawImage(s,edge*cos(i*TAU/20),edge*sin(i*TAU/20))}
  g.drawImage(c,0,0);g.restore()
}
// a cast member: feet at (x,y), 640 tall at size 1. A close-up is only a big size with y far below the frame
export function hero(id,{x=960,y=1000,size=1.3,rot=0,t=.6,item,talk=0,glow,edge,blur,rim,shade,light,...a}={}){
  const o={glow,edge,blur,rim,shade,light};for(const k in o)if(o[k]===undefined)delete o[k]
  lit(()=>at(x,y,size,()=>CTX.person(id,{mood:'happy',pose:'stand',item,...a},t,talk),rot),o)}
// fat slanted words with a black and a white edge
export function big(v,x,y,n,col='#ffe600',{rot=-.04,max:lim=1700,edge='#0b0b16',halo='#ffffff',slant=-.16}={}){
  g.save();g.translate(x,y);g.rotate(rot);g.transform(1,0,slant,1,0,0);g.font=`${n}px Day, Sua, Cartoon, Arial`;g.textAlign='center';const m=g.measureText(v),k=min(1,lim/(m.width+n*.3));g.scale(k,k)
  const Y=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,st=(w,c,dx=0,dy=0)=>{g.lineWidth=w;g.strokeStyle=c;g.strokeText(v,dx,Y+dy)}
  if(halo)st(n*.40,halo);if(edge){st(n*.29,edge);st(n*.27,edge,n*.03,n*.075)}st(n*.035,col)
  const h=g.createLinearGradient(0,Y-m.actualBoundingBoxAscent,0,Y+m.actualBoundingBoxDescent);h.addColorStop(0,edge?'#ffffff':col);h.addColorStop(.42,col);h.addColorStop(1,col);g.fillStyle=h;g.fillText(v,0,Y);g.restore()}
export function arrow(x,y,X,Y,bend=.25,col='#ffe600',w=34){
  const dx=X-x,dy=Y-y,L=hypot(dx,dy),cx=(x+X)/2+dy*bend,cy=(y+Y)/2-dx*bend,a=atan2(Y-cy,X-cx),bx=X-cos(a)*w*1.7,by=Y-sin(a)*w*1.7
  const go=(z,c)=>{g.strokeStyle=c;g.fillStyle=c;g.lineWidth=w+z;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(cx,cy,bx,by);g.stroke();at(X,Y,1,()=>{g.beginPath();g.moveTo(6,0);g.lineTo(-w*2.2,-w*1.45);g.lineTo(-w*1.75,0);g.lineTo(-w*2.2,w*1.45);g.closePath();g.lineWidth=z;if(z)g.stroke();g.fill()},a)}
  go(34,'#ffffff');go(22,'#0b0b16');go(0,col)}
// a round "not allowed" sign, fn draws the forbidden thing around (0,0) about 300 wide; post = length of the pole
export function ban(x,y,r,fn,post=900){at(x,y,r/200,()=>{if(post){box(-17,150,34,post*200/r,8,grad(-17,0,17,0,'#f2f5fa','#7c88a0'),8)}
  lit(()=>{dot(0,0,206,'#fff',10);dot(0,0,176,'#fff');fn();g.beginPath();g.arc(0,0,176,0,TAU);g.lineWidth=46;g.strokeStyle='#ee1c25';g.stroke();line(-122,-122,122,122,42,'#ee1c25');g.beginPath();g.arc(0,0,152,0,TAU);g.lineWidth=7;g.strokeStyle=I;g.stroke()},{edge:5,blur:20,rim:'#ffb3b3',shade:.25})})}
export function bubble(x,y,w,h,words,{tail=[-60,150],size=104,col='#e8141c'}={}){
  g.beginPath();g.ellipse(x,y,w/2,h/2,0,0,TAU);g.fillStyle='#fff';g.strokeStyle=I;g.lineWidth=22;g.stroke();const [a,b]=tail,q=atan2(b,a),px=x+cos(q)*w*.36,py=y+sin(q)*h*.36,nx=-sin(q)*46,ny=cos(q)*46
  path(`M${px+nx} ${py+ny} L${x+a} ${y+b+h/2} L${px-nx} ${py-ny}Z`,'#fff',11);g.beginPath();g.ellipse(x,y,w/2,h/2,0,0,TAU);g.fill()
  const L=String(words).split('\n');L.forEach((s,i)=>big(s,x,y+(i-(L.length-1)/2)*size*1.12,size,col,{rot:0,halo:null,edge:null,slant:-.08,max:w*.84}))}
// things
export function weight(x,y,z,label='1000 KG',rot=0){at(x,y,z,()=>lit(()=>{for(const s of [-1,1]){box(s*250-46,-150,92,300,26,grad(0,-150,0,150,'#8f9bb3','#3a4258','#1b2033'),12);box(s*345-34,-105,68,210,22,grad(0,-105,0,105,'#7c88a0','#2a3145'),12)}
  box(-214,-24,428,48,16,grad(0,-24,0,24,'#f4f8ff','#8490a8'),11);box(-190,-74,380,148,26,'#12121c',12);big(label,0,0,86,'#ffe600',{rot:0,halo:null,max:350,slant:-.08})},{edge:6,blur:24}),rot)}
export function drops(x,y,z=1,n=3,side=1){for(let i=0;i<n;i++)at(x+side*i*46*z,y+i*i*16*z,z*(1-i*.12),()=>path('M0 -44 Q34 4 24 26 Q0 52 -24 26 Q-34 4 0 -44Z','#8fe6ff',8),side*(.5+i*.16))}
export function marks(x,y,r,n=3,rot=-PI/2,col='#ffe600'){for(let i=0;i<n;i++){const a=rot+(i-(n-1)/2)*.42,p=(k,w,c)=>line(x+cos(a)*r,y+sin(a)*r,x+cos(a)*r*k,y+sin(a)*r*k,w,c);p(1.62,34,I);p(1.6,17,col)}}
export function crack(x,y,z=1){at(x,y,z,()=>{for(let i=0;i<9;i++){const a=i*TAU/9+rnd(i)*.4,r=150+rnd(i+4)*130;g.beginPath();g.moveTo(0,0);g.lineTo(cos(a+.16)*r*.5,sin(a+.16)*r*.2);g.lineTo(cos(a)*r,sin(a)*r*.4);g.lineWidth=11-i%3*2;g.strokeStyle='#1a1430';g.stroke()}for(let i=0;i<8;i++)box((rnd(i)-.5)*430,-24-rnd(i+9)*90,30+rnd(i)*26,24,6,'#cdb9a4',7)},0,z)}
export function shine(x,y,r,col='#fff6a8',a=1){const h=g.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,col);h.addColorStop(1,col.slice(0,7)+'00');alpha(a,()=>{g.fillStyle=h;g.fillRect(x-r,y-r,r*2,r*2)})}
export function rays(x,y,c1,c2){box(-20,-20,1960,1120,0,c1);burst(x,y,c2,.1,16);shine(x,y,900,'#ffffff',.55)}
export function leaves(x,y,w,h,seed=1,flower='#ff4fa0'){const N=Math.round(w*h/1500);for(let k=0;k<3;k++)for(let i=0;i<N;i++){const q=seed*31+i*7+k*101,a=rnd(q)*TAU,r=Math.sqrt(rnd(q+1))*(1-k*.14),X=x+cos(a)*r*w/2-k*5,Y=y+sin(a)*r*h/2-k*9;at(X,Y,1,()=>path('M-34 0 Q-6 -25 34 0 Q-6 25 -34 0Z',['#0d5a35','#1f9a3e','#7ddc3a'][k],k?0:7,'#062f22'),rnd(q+2)*PI)}
  if(flower)for(let i=0;i<max(3,N/7);i++){const q=seed*17+i*13,a=rnd(q)*TAU,r=Math.sqrt(rnd(q+1))*.9;at(x+cos(a)*r*w/2,y+sin(a)*r*h/2,.8+rnd(q+3)*.5,()=>{for(let j=0;j<5;j++)dot(cos(j*TAU/5)*13,sin(j*TAU/5)*13,12,flower,4,'#7d1450');dot(0,0,9,'#ffe34d')})}}
// places, 1920 x 1080. All take (x) = where the street or hall ends, so the hero can stand beside it
const VY=520,persp=(side,vx)=>{const ex=side<0?-60:1980;return(d,h)=>{const k=1-1/(1+d*2.6);return[mix(ex,vx,k),VY+(h>0?h*620:h*760)*(1-k)]}}
const quad=(F,d0,d1,h0,h1,col,l=0,a=I)=>{g.beginPath();[[d0,h0],[d1,h0],[d1,h1],[d0,h1]].forEach(([d,h],i)=>g[i?'lineTo':'moveTo'](...F(d,h)));g.closePath();if(col){g.fillStyle=col;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=a;g.stroke()}}
const SKY={day:['#0a86ee','#4cc6ff','#d8f8ff'],sunset:['#ff4f7b','#ff9d4a','#ffe98a'],night:['#0c0b45','#2b2590','#6d4bd0']}
const above=(time,vx)=>{box(-20,-20,1960,1120,0,grad(0,0,0,760,...SKY[time]));if(time==='night'){for(let i=0;i<70;i++)dot(rnd(i)*1920,rnd(i+50)*600,2+rnd(i+9)*4,'#fff');dot(1500,170,82,'#fff6c9');dot(1466,150,72,SKY.night[0])}else{shine(vx,430,620,'#fff7b8',.95);cloud(vx-330,200,1.1,1,'#bfe9ff','#ffffff');cloud(vx+380,130,.9,1,'#bfe9ff','#ffffff')}}
const ground=(vx,a,b,l,rowsN=9)=>{box(-20,VY,1960,600,0,grad(0,VY,0,1080,a,b));for(let i=1;i<=rowsN;i++){const y=VY+560*(i/rowsN)**2;line(-20,y,1940,y,2+i*.7,l)}for(let i=-9;i<=9;i++)line(vx+i*10,VY,vx+i*330,1090,4,l)}
export function street(vx=960,time='day'){above(time,vx);ground(vx,'#f7d9a8','#d99a63','#a8643f',11)
  const col=[['#ffb52e','#ff7a59','#ffd84d','#ff9d7a'],['#ff8d6b','#ffd04a','#ff6f91','#ffc24a']]
  for(const s of [-1,1]){const F=persp(s,vx);for(let i=4;i>=0;i--){const a=i*.62,b=a+.62,c=col[s<0?0:1][i%4],T=-.92-(i%2)*.16;quad(F,a,b,T,1,c,9);quad(F,a,b,.74,1,'#8a4b52',7);quad(F,a-.02,b+.02,T-.07,T+.03,'#c93a3a',8)
    for(const w of [.1,.36]){quad(F,a+w-.035,a+w+.195,-.68,-.16,'#ffffff',7);quad(F,a+w,a+w+.16,-.64,-.2,'#2f8fd0',5);quad(F,a+w-.06,a+w-.005,-.67,-.17,'#17a36b',6);quad(F,a+w+.165,a+w+.22,-.67,-.17,'#17a36b',6)}
    quad(F,a+.2,a+.42,.14,1,'#7a3b1e',8);quad(F,a+.23,a+.39,.2,.5,'#ffd98a',5);const [fx,fy]=F(a+.2,-.12),z=1/(1+a*2.6);at(fx,fy,z,()=>leaves(0,0,250,80,i+3,i%2?'#ffffff':'#ff3f7f'))}}
  shine(vx,VY,420,'#fff3b0',.7)}
export function school(vx=960,c='#e3202c'){box(-20,-20,1960,1120,0,'#fff0cf');ground(vx,'#fdf3dc','#c9b28f','#a08a6c',9)
  g.beginPath();g.moveTo(vx,VY);g.lineTo(-900,-400);g.lineTo(2820,-400);g.closePath();g.fillStyle='#fff9e8';g.fill();for(let i=1;i<5;i++){const k=(i/5)**1.6,y=mix(VY,-120,k),w=60+500*k;box(vx-w/2,y,w,12+44*k,6,'#ffffff',5,'#d6c08c')}
  box(vx-90,VY-120,180,210,4,'#9fe3ff',8);line(vx,VY-120,vx,VY+90,7)
  for(const s of [-1,1]){const F=persp(s,vx);quad(F,0,6,-1.05,1,'#ffd98f');for(let i=15;i>=0;i--){const a=i*.2,b=a+.2;quad(F,a,b,-.8,.9,i%2?c:'#ff4a4a',7);quad(F,a+.03,b-.1,-.76,.86,'#ffffff2e');for(let j=0;j<3;j++)quad(F,a+.06,b-.05,-.64+j*.08,-.61+j*.08,'#6d0d16');quad(F,b-.06,b-.03,-.02,.12,'#ffe9a8',4)}}
  shine(vx,VY-20,430,'#ffffff',.8)}
export function park(vx=960,time='day'){above(time,vx);for(let i=0;i<9;i++)leaves(i*250-40,470+rnd(i)*50,330,260,i+2,null);box(-20,560,1960,560,0,grad(0,560,0,1080,'#a6ee4a','#2fae3c'))
  for(let i=0;i<20;i++){path(`M${i*100-20} 650 V540 L${i*100+18} 505 L${i*100+56} 540 V650Z`,'#ffffff',7)}box(-20,575,1960,22,4,'#ffffff',6)
  path(`M${vx-70} 650 L${vx+70} 650 Q${vx+190} 860 ${vx+620} 1100 L${vx-620} 1100 Q${vx-190} 860 ${vx-70} 650Z`,grad(0,650,0,1080,'#ffe3b0','#e6b071'),8)
  for(let i=0;i<60;i++){const x=rnd(i)*1920,y=690+rnd(i+70)*380;if(abs(x-vx)<(y-600)*1.2)continue;path(`M${x} ${y} l8 -26 l8 26 l10 -20 l4 24Z`,'#1c8a36')}leaves(70,960,420,300,4,'#ff4fa0');leaves(1880,950,380,320,8,'#ffb01f')}
export function kitchen(){box(-20,-20,1960,800,0,grad(0,0,0,780,'#fff0b8','#ffc56b'));for(let i=0;i<20;i++)for(let j=0;j<8;j++)if((i+j)%2)box(i*100-10,j*98,100,98,0,'#ffffff40')
  box(700,70,520,390,14,'#ffffff',12);clip(722,92,476,346,6,()=>{box(700,80,520,380,0,grad(0,80,0,440,'#2fa8ff','#c8f4ff'));leaves(780,420,330,200,3,'#ff4fa0');leaves(1130,430,300,220,5,'#ffd23f')});line(960,92,960,438,11);line(722,250,1198,250,11)
  for(const x of [60,1330]){box(x,60,560,300,14,grad(0,60,0,360,'#ff9b3d','#d9601c'),12);for(const k of [22,290]){box(x+k,84,248,252,10,'#ffb868',8);dot(x+(k<100?245:315),210,13,'#fff2c2',6)}}
  box(-20,560,1960,240,0,grad(0,560,0,800,'#ff9b3d','#b5481a'),12);box(-20,530,1960,46,8,'#fff8ea',11);for(let i=0;i<8;i++){box(i*250+20,600,206,170,10,'#ffb868',8);box(i*250+90,628,66,15,7,'#fff2c2',5)}
  box(-20,790,1960,310,0,'#fff');for(let r=0;r<4;r++)for(let i=-12;i<13;i++)if((i+r)%2){const a=790+310*(r/4)**1.3,b=790+310*((r+1)/4)**1.3,f=y=>1+(y-790)/210;path(`M${960+i*110*f(a)} ${a} H${960+(i+1)*110*f(a)} L${960+(i+1)*110*f(b)} ${b} H${960+i*110*f(b)}Z`,'#39c6c0')}line(-20,790,1940,790,11)}
export function bedroom(time='night'){const n=time==='night';box(-20,-20,1960,1120,0,n?grad(0,0,0,900,'#2a2380','#5a3bb8'):grad(0,0,0,900,'#ffd0e4','#ff9dbd'));for(let i=0;i<16;i++)box(i*124-20,-20,62,840,0,n?'#ffffff0d':'#ffffff45')
  box(1220,70,520,430,18,'#fff4dc',13);clip(1244,94,472,382,8,()=>{box(1220,70,520,430,0,grad(0,70,0,480,...SKY[time]));if(n){for(let i=0;i<26;i++)dot(1244+rnd(i)*472,94+rnd(i+30)*340,3+rnd(i)*4,'#fff');dot(1580,210,66,'#fff6c9')}else shine(1500,240,260)});line(1480,94,1480,476,12,'#fff4dc');line(1244,285,1716,285,12,'#fff4dc')
  for(const s of [0,1])at(s?1790:1170,50,1,()=>path('M-70 0 H70 Q90 240 60 500 Q0 530 -56 500 Q-84 240 -70 0Z','#ff4f86',11),0,1)
  box(-20,820,1960,280,0,n?grad(0,820,0,1080,'#8a4fd0','#3e1f86'):grad(0,820,0,1080,'#ffcf8a','#d98b4a'),11);box(90,560,110,280,12,'#a5552a',11);box(60,540,170,40,12,'#d47a3c',11);path('M85 420 L185 420 L225 530 L45 530Z','#ffe14d',11);shine(135,480,430,'#ffe98a',.85)}
// left and right pictures with a slanted white cut
export function split(left,right,{at:m=960,slant=130}={}){const half=(a,f)=>{g.save();g.beginPath();a.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.closePath();g.clip();f();g.restore()}
  half([[-9,-9],[m+slant,-9],[m-slant,1089],[-9,1089]],left);half([[m+slant,-9],[1929,-9],[1929,1089],[m-slant,1089]],right);line(m+slant,-20,m-slant,1100,34,I);line(m+slant,-20,m-slant,1100,20,'#ffffff')}
export function vignette(a=.4){const h=g.createRadialGradient(960,520,560,960,540,1250);h.addColorStop(0,'#10003000');h.addColorStop(1,'#100030');alpha(a,()=>{g.fillStyle=h;g.fillRect(0,0,1920,1080)})}
