// Thanh Hải Learn AI · Hoạt hình tự động
// node render.mjs check|sheet <project> [--shots 3,8]     (the full render is render.py)
import fs from 'fs';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url'
import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import * as A from './art.mjs'
import {parts} from './stick.mjs'
import {draw,POSES as SP,MOODS as SM,BUGPOSES} from './people.mjs'
const HERE=path.dirname(fileURLToPath(import.meta.url)),{W,H,INK,P,ease,pop,clamp,icons,sets}=A
const POSES=[...new Set([...A.POSES,...SP])],MOODS=[...new Set([...A.MOODS,...SM])]
const person=(g,c,a,T,m)=>c.kind==='classic'?A.person(g,c,a,T,m):draw(p,c,a,T,m)   // people are stick figures unless the design says classic
GlobalFonts.registerFromPath(path.join(HERE,'fonts/Mali-Bold.ttf'),'Cartoon')
const [cmd,projArg]=process.argv.slice(2),arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:process.argv[i+1]}
if(!cmd||!projArg){console.log('usage: node render.mjs check|sheet <project>');process.exit(1)}
const PR=path.resolve(projArg),rd=f=>JSON.parse(fs.readFileSync(path.join(PR,f),'utf8').replace(/^\uFEFF/,''))
const ep=rd('episode.json'),lines=rd('timing.json'),FPS=24,RES=+arg('res',1080),K=RES/1080
let draws={}
if(fs.existsSync(path.join(PR,'custom.mjs'))){const m=await import(pathToFileURL(path.join(PR,'custom.mjs')));Object.assign(icons,m.icons||{});Object.assign(sets,m.sets||{});draws=m.draws||{};for(const k in m.parts||{})Object.assign(parts[k],m.parts[k])}
const norm=s=>String(s).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu,'')
const TYPES=['scene','icon','text','count','compare','list','chart','chapter','custom'],warn=[],err=[]
// ---- timeline ----
const byId=new Map(lines.map(l=>[l.id,l]))
export const shots=ep.shots.map((s,i)=>{const l=byId.get(s.line);if(!l){err.push(`shot ${i+1}: no line ${s.line}`);return{...s,i,start:0}}
  let start=l.start;if(s.at){const w=l.words.find(w=>norm(w.w)===norm(s.at));if(w)start=w.s;else warn.push(`shot ${i+1}: word "${s.at}" is not in line ${s.line}`)}
  start+=s.offset||0
  return{...s,i,start,type:s.type||'scene'}})
const total=lines.at(-1).end+(ep.tail??1.2)
shots.forEach((s,i)=>{if(i===0)s.start=0;s.end=i+1<shots.length?shots[i+1].start:total;s.dur=s.end-s.start})
function check(){
  shots.forEach((s,i)=>{const n=`shot ${i+1} (line ${s.line})`
    if(s.dur<=0)err.push(`${n}: out of order or zero length`);else if(s.dur<.7)warn.push(`${n}: only ${s.dur.toFixed(1)}s`);if(s.dur>9)warn.push(`${n}: ${s.dur.toFixed(1)}s is long, split it with "at"`)
    if(!TYPES.includes(s.type))err.push(`${n}: unknown type ${s.type}`)
    if(s.type==='custom'&&!draws[s.draw])err.push(`${n}: custom.mjs has no draw "${s.draw}"`)
    if(s.type==='scene'&&!sets[s.set])err.push(`${n}: unknown set ${s.set}`)
    for(const a of s.actors||[]){if(!ep.cast[a.id])err.push(`${n}: ${a.id} is not in cast`);if(a.pose&&!POSES.includes(a.pose))err.push(`${n}: unknown pose ${a.pose}`);if(BUGPOSES.includes(a.pose)&&ep.cast[a.id]?.kind!=='mosquito')err.push(`${n}: pose ${a.pose} is only for a mosquito`);if(a.mood&&!MOODS.includes(a.mood))err.push(`${n}: unknown mood ${a.mood}`);if(a.hold&&!icons[a.hold])err.push(`${n}: unknown icon ${a.hold}`)}
    for(const k of [s.icon,s.left?.icon,s.right?.icon,...(s.props||[]).map(q=>q.icon),...(s.items||[]).map(q=>q.icon)])if(k&&!icons[k])err.push(`${n}: unknown icon ${k}`)
    const q=shots[i-1];if(q&&q.type===s.type&&!['scene','custom'].includes(s.type))warn.push(`${n}: same type as the shot before`)
    if(q&&q.type==='scene'&&s.type==='scene'&&q.set===s.set&&(q.cam||'wide')===(s.cam||'wide'))warn.push(`${n}: same set and camera as the shot before`)})
  for(const l of lines)if(!shots.some(s=>s.start<l.end-.05&&s.end>l.start+.05))err.push(`line ${l.id} has no picture`)
  for(const l of lines)if(l.speaker&&ep.cast[l.speaker]&&!l.thought){const on=shots.some(s=>s.start<l.end-.1&&s.end>l.start+.1&&(s.actors||[]).some(a=>a.id===l.speaker));if(!on&&!shots.some(s=>s.type==='custom'&&s.start<l.end&&s.end>l.start))warn.push(`line ${l.id}: ${l.speaker} speaks but is not on screen`)}
  if(!err.length)for(const s of shots)if(s.type==='custom'){const n=`shot ${s.i+1} (line ${s.line})`   // an empty draw would give a black picture
    try{const blank=[.35,.7].some(k=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);frame(s,s.dur*k);const d=g.getImageData(0,0,cv.width,cv.height).data;let same=true;for(let q=0;q<d.length&&same;q+=4*997)same=d[q]===d[0]&&d[q+1]===d[1]&&d[q+2]===d[2]&&d[q+3]===d[3];return same});if(blank)err.push(`${n}: draw "${s.draw}" is empty, finish it in custom.mjs`)}catch(e){err.push(`${n}: draw "${s.draw}" fails: ${e.message}`)}}
  console.log(`${shots.length} shots, ${lines.length} lines, ${(total/60).toFixed(2)} min, average ${(total/shots.length).toFixed(1)}s per shot`)
  warn.forEach(w=>console.log('WARN  '+w));err.forEach(w=>console.log('ERROR '+w));if(!err.length)console.log(warn.length?'OK with warnings':'OK');return !err.length}
// ---- mouth from the real voice ----
let env=null
function loadEnv(){const f=path.join(PR,'voice.wav');if(!fs.existsSync(f))return;const wav=fs.readFileSync(f),b=wav.subarray(wav.indexOf('data')+8),n=Math.floor(wav.readUInt32LE(24)/FPS),c=Math.floor(b.length/2/n);env=new Float32Array(c);let v=[];for(let i=0;i<c;i++){let q=0;for(let j=0;j<n;j+=4){const x=b.readInt16LE((i*n+j)*2)/32768;q+=x*x}env[i]=Math.sqrt(q/(n/4));if(env[i]>.004)v.push(env[i])}v.sort((a,b)=>a-b);const ref=v[Math.floor(v.length*.85)]||.1;env=env.map(x=>clamp(x/ref))}
const talk=(id,T)=>{const l=lines.find(l=>T>=l.start&&T<l.end);if(!l||l.speaker!==id||l.thought||!env)return 0;const f=Math.floor(T*FPS),v=env[f]||0;return v<.12?0:clamp(v*(.72+.28*Math.sin(T*31)))}
const thinking=(id,T)=>lines.some(l=>l.thought&&l.speaker===id&&T>=l.start&&T<l.end)
// ---- drawing ----
const cv=createCanvas(Math.round(W*K),Math.round(H*K)),g=cv.getContext('2d'),p=P(g);g.lineJoin=g.lineCap='round'
const layer=new Map()
function backdrop(s){const key=JSON.stringify([s.set,s.time,s.color,s.sign]);if(!layer.has(key)){if(layer.size>8)layer.delete(layer.keys().next().value);const m=1.25*K,c=createCanvas(Math.round(W*m),Math.round(H*m)),q=c.getContext('2d');q.lineJoin=q.lineCap='round';q.scale(m,m);sets[s.set](P(q),s.time||'day',s.color,s);layer.set(key,c)}return layer.get(key)}
const PAL=['#ffd15c','#7fd8c8','#ff9c8a','#a9b8ff','#ffc2dd','#b9e38a']
function burst(c,t){p.box(0,0,W,H,0,c);p.at(W/2,H/2,1,()=>{for(let i=0;i<16;i++)p.at(0,0,1,()=>p.poly([[0,0],[-120,-1300],[120,-1300]],'#ffffff38'),i*Math.PI/8)},t*.12)}
function label(s,t){if(!s.label)return;const u=pop((t-(s.labelAt??.25))/.35);if(t<(s.labelAt??.25))return;const n=74;g.font=`${n}px ${A.FONT}`;const w=Math.min(1640,g.measureText(s.label).width+90),x=(s.labelX??.5)*W,y=(s.labelY??.12)*H
  p.at(clamp(x,w/2+30,W-w/2-30),y,u,()=>{p.box(-w/2+8,-56+10,w,112,28,'#1f1b2e55');p.box(-w/2,-56,w,112,28,'#fff',8);p.para(s.label,0,4,w-60,n,INK,0,1)},-.015)}
function actor(a,s,t,T){const u=ease(t/Math.max(.1,s.dur)),x=(a.toX!=null?a.x+(a.toX-a.x)*u:a.x)*W,y=(a.y??.93)*H,k=(a.size??1)*1.05
  p.at(x,y,k,()=>{person(g,ep.cast[a.id],a,T,talk(a.id,T));
    if(a.hold)p.at((a.face==='left'?-1:1)*4,-270,.42,()=>icons[a.hold](p,T))
    if(a.desk){p.box(-250,-215,500,44,10,'#e6a65f',8);p.box(-220,-171,440,171,8,'#c98548',8)}
    if(thinking(a.id,T)){const q=pop(t/.3);for(let i=0;i<3;i++)p.oval(0,-610,150+((T*70+i*50)%150),50+((T*24+i*17)%50),null,0);p.at((a.x>.5?-1:1)*230,-690,q,()=>{const z=6*Math.sin(T*3);for(const [bx,by,r] of [[-80,0,62],[0,-34,74],[84,-4,64],[10,34,70]])p.oval(bx,by+z,r+8,r*.8+8,INK);for(const [bx,by,r] of [[-80,0,62],[0,-34,74],[84,-4,64],[10,34,70]])p.oval(bx,by+z,r,r*.8,'#fff');for(let i=0;i<3;i++)p.oval(-46+i*48,z+8*Math.sin(T*6-i),13,13,'#8a5be8')});const d=a.x>.5?-1:1;p.oval(d*140,-600,18,15,'#fff',7);p.oval(d*108,-566,10,9,'#fff',6)}})}
function frame(s,t){const T=s.start+t,u=clamp(t/s.dur);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.scale(K,K);const c=s.color||PAL[s.i%PAL.length]
  if(s.type==='scene'){const cam=s.cam||'wide';let z=1.03+.05*u,cx=W/2,cy=H/2
    if(cam==='medium'){z=1.36+.07*u;const m=(s.actors||[]).map(a=>a.x);cx=(m.length?m.reduce((a,b)=>a+b)/m.length:.5)*W;cy=H*.52}
    if(cam.startsWith('close')){const a=(s.actors||[]).find(a=>a.id===cam.split(':')[1])||s.actors?.[0]||{x:.5};z=2+.12*u;cx=a.x*W;cy=(a.y??.93)*H-460*(a.size??1)}
    if(cam==='pan'){z=1.2;cx=W*(.45+.1*ease(u))}
    if(cam==='pull'){z=1.4-.34*ease(t/1.1)}
    if(s.shake&&t<.5){cx+=Math.sin(t*90)*26*(1-t*2);cy+=Math.cos(t*77)*18*(1-t*2)}
    cx=clamp(cx,W/2/z,W-W/2/z);cy=clamp(cy,H/2/z,H-H/2/z)
    g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(backdrop(s),0,0,W,H)
    if(s.time==='night'&&!['space','stage'].includes(s.set))p.box(0,0,W,H,0,'#1c245266')
    if(s.time==='sunset')p.box(0,0,W,H,0,'#ff8a4d26')
    for(const q of (s.props||[]).filter(q=>!q.front))prop(q,t,T);for(const a of s.actors||[])actor(a,s,t,T);for(const q of (s.props||[]).filter(q=>q.front))prop(q,t,T);g.restore()}
  else if(s.type==='custom'){g.save();draws[s.draw]({p,g,s,t,T,u,ep,icons,sets,ease,pop,talk:id=>talk(id,T),actor:a=>actor(a,s,t,T),person:(id,a)=>person(g,ep.cast[id],{id,...a},T,talk(id,T))});g.restore();g.globalAlpha=1}
  else if(s.type==='icon'){burst(c,T);const k=pop((t-.05)/.4)*(1.75+.12*u);p.oval(W/2,880,330*Math.min(1,k),40,'#1f1b2e2e');p.at(W/2,H*.5+10*Math.sin(T*2.4),k,()=>icons[s.icon](p,T),.03*Math.sin(T*2))}
  else if(s.type==='text'){burst(c,T);p.at(W/2,H/2,pop(t/.35)*(1+.04*u),()=>p.para(s.text,0,0,1560,190,'#fff',34,3),-.02)}
  else if(s.type==='chapter'){p.box(0,0,W,H,0,'#1f1b2e');p.alpha(t/.4,()=>{p.para(s.text,W/2,H/2,1500,150,'#fff',0,2);const w=ease((t-.2)/.7)*420;p.box(W/2-w/2,H*.68,w,14,7,c)})}
  else if(s.type==='count'){burst(c,T);const e=ease(t/Math.min(1.6,s.dur*.7)),v=(s.from||0)+(s.to-(s.from||0))*e,n=v.toLocaleString(ep.lang==='vi'?'vi-VN':ep.lang||'en-US',{maximumFractionDigits:s.decimals||0,minimumFractionDigits:s.decimals||0});p.at(W/2,H*.5,1+.04*Math.sin(Math.min(1,e)*3.14),()=>p.para((s.prefix||'')+n+(s.suffix||''),0,0,1700,280,'#fff',40,1))}
  else if(s.type==='compare'){[s.left,s.right].forEach((q,i)=>{p.box(i*W/2,0,W/2,H,0,i?'#7fd8c8':'#ff9c8a');const d=i?s.rightAt??.45:.05;p.at(W*(.25+i*.5),H*.46,pop((t-d)/.4)*1.3*(t>d),()=>icons[q.icon](p,T));if(t>d)p.para(q.label,W*(.25+i*.5),H*.82,820,84,'#fff',20,2)});p.box(W/2-6,0,12,H,0,INK);p.oval(W/2,H*.46,80,80,'#fff',10);p.text('VS',W/2,H*.465,72,INK)}
  else if(s.type==='list'){p.box(0,0,W,H,0,c);p.box(260,90,1400,900,40,'#fff',10);if(s.title)p.para(s.title,W/2,190,1240,84,INK,0,1);const n=s.items.length,step=Math.min(190,700/n);s.items.forEach((q,i)=>{const d=.2+i*Math.min(1.1,(s.dur-.8)/n);if(t<d)return;const y=(s.title?330:250)+i*step,k=pop((t-d)/.3);p.at(400,y,k*step/470,()=>q.icon?icons[q.icon](p,T):(p.oval(0,0,130,130,'#ffc531',12),p.text(String(i+1),0,8,160,INK)));p.alpha((t-d)/.2,()=>{g.font=`72px ${A.FONT}`;let n=72;while(g.measureText(q.text).width>1080&&n>34){n-=4;g.font=`${n}px ${A.FONT}`}p.text(q.text,510,y+4,n,INK,0,'left')})})}
  else if(s.type==='chart'){p.box(0,0,W,H,0,c);p.box(180,90,1560,900,40,'#fff',10);if(s.title)p.para(s.title,W/2,180,1400,76,INK,0,1);const m=Math.max(...s.bars.map(b=>b.value)),n=s.bars.length,w=Math.min(220,1300/n*.62);s.bars.forEach((b,i)=>{const h=500*b.value/m*ease((t-.15-i*.18)/.7),x=W/2+(i-(n-1)/2)*1300/n;p.box(x-w/2,840-h,w,h+.1,[18,18,0,0],PAL[(i+s.i+1)%PAL.length],8);p.text((s.prefix||'')+b.value.toLocaleString(ep.lang==='vi'?'vi-VN':ep.lang)+(s.suffix||''),x,796-h,72,INK);p.para(b.label,x,900,1300/n-20,64,INK,0,2)});p.line([[260,840],[1660,840]],INK,10)}
  label(s,t)
  if(ep.captions){const l=lines.find(l=>T>=l.start&&T<l.end);if(l){const ws=l.words,i=ws.findIndex(w=>T<w.e),j=Math.floor(Math.max(0,i<0?ws.length-1:i)/6)*6;const q=ws.slice(j,j+6).map(w=>w.w).join(' ');g.font=`52px ${A.FONT}`;const w=g.measureText(q).width+70;p.box(W/2-w/2,H*.925-42,w,84,20,'#1f1b2ee6');p.text(q,W/2,H*.925+3,52,'#fff')}}
  if(ep.watermark)p.alpha(.6,()=>p.text(ep.watermark,W-40,50,36,'#fff',8,'right'))
}
function prop(q,t,T){const d=q.delay||0;if(t<d)return;const k=pop((t-d)/.35)*(q.size??1)*.6,fall=q.drop?(1-ease((t-d)/.35))*-700:0,fl=q.float?14*Math.sin(T*2.6+q.x*9):0;p.at(q.x*W,q.y*H+fall+fl,k,()=>icons[q.icon](p,T),q.rot||0)}
// ---- commands ----
const work=path.join(PR,'work');fs.mkdirSync(work,{recursive:true})
if(cmd==='check')process.exit(check()?0:1)
if(cmd==='sheet'){if(!check())process.exit(1);loadEnv();const pick=arg('shots')?.split(',').map(Number),list=pick?shots.filter(s=>pick.includes(s.i+1)):shots,cols=pick?3:5,rows=pick?3:5,cw=pick?640:384,ch=cw*9/16
  for(let n=0;n*cols*rows<list.length;n++){const part=list.slice(n*cols*rows,(n+1)*cols*rows),c=createCanvas(cols*cw,Math.ceil(part.length/cols)*ch),q=c.getContext('2d');part.forEach((s,i)=>{frame(s,s.dur*.7);const x=i%cols*cw,y=Math.floor(i/cols)*ch;q.drawImage(cv,x,y,cw,ch);q.fillStyle='#000';q.fillRect(x,y,48,26);q.fillStyle='#fff';q.font='20px sans-serif';q.fillText(s.i+1,x+6,y+20)});const f=path.join(work,`sheet_${pick?'pick':n+1}.jpg`);fs.writeFileSync(f,c.toBuffer('image/jpeg',88));console.log(f)}}
if(cmd==='_info'){if(!check())process.exit(1);console.log('FRAMES',Math.round(total*FPS),cv.width,cv.height,FPS)}
if(cmd==='_raw'){loadEnv();let k=0;for(let f=+arg('a');f<+arg('b');f++){const T=f/FPS;while(k<shots.length-1&&T>=shots[k].end)k++;frame(shots[k],T-shots[k].start);if(!process.stdout.write(Buffer.from(cv.data())))await new Promise(r=>process.stdout.once('drain',r))}}
