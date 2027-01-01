// Thanh Hải Learn AI · Hoạt hình tự động
// node thumb.mjs <project> [a,b]    draws every entry of `thumbs` in <project>/thumb.mjs -> <project>/out/thumbnail_<name>.jpg (1280x720)
import fs from 'fs';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url'
import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import {P} from './art.mjs';import {parts} from './stick.mjs';import {draw} from './people.mjs';import * as L from './look.mjs'
GlobalFonts.registerFromPath(path.join(path.dirname(fileURLToPath(import.meta.url)),'fonts/Mali-Bold.ttf'),'Cartoon')
const [pr,only]=process.argv.slice(2),PR=path.resolve(pr),out=path.join(PR,'out'),work=path.join(PR,'work'),src=path.join(PR,'thumb.mjs'),stop=m=>{console.log('ERROR '+m);process.exit(1)}
if(!fs.existsSync(path.join(PR,'cast.json')))stop('no cast.json: design the character first')
if(!fs.existsSync(src))stop('no thumb.mjs in the project: write it first, see references/thumbnail.md')
for(const d of [out,work])fs.mkdirSync(d,{recursive:true})
const cast=JSON.parse(fs.readFileSync(path.join(PR,'cast.json'),'utf8').replace(/^\uFEFF/,''))
if(fs.existsSync(path.join(PR,'custom.mjs'))){const m=await import(pathToFileURL(path.join(PR,'custom.mjs')));for(const k in m.parts||{})Object.assign(parts[k],m.parts[k])}
const {thumbs={}}=await import(pathToFileURL(src)),names=Object.keys(thumbs).filter(n=>!only||only.split(',').includes(n));if(!names.length)stop('no thumbnail with that name in thumb.mjs')
const done=[]
for(const n of names){const c=createCanvas(1920,1080),g=c.getContext('2d');g.lineJoin=g.lineCap='round'
  const ctx={g,t:.6,T:.6,u:.6,s:{},cast,talk:()=>0};ctx.person=(id,a={},t=.6,m=0)=>{if(!cast[id])throw Error(`no "${id}" in cast.json`);draw(P(L.g),cast[id],{id,...a},t,m)}
  try{thumbs[n](ctx)}catch(e){console.log(`ERROR ${n}: ${e.message}`);process.exitCode=1;continue}
  const o=createCanvas(1280,720),q=o.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,0,0,1280,720)
  const im=q.getImageData(0,0,1280,720),d=im.data;let lo=255,hi=0;for(let i=0;i<d.length;i+=4){const l=d[i]*.299+d[i+1]*.587+d[i+2]*.114;if(l<lo)lo=l;if(l>hi)hi=l;for(let k=0;k<3;k++){let v=l+(d[i+k]-l)*1.2;d[i+k]=(v-128)*1.07+130}}
  if(hi-lo<20){console.log(`ERROR ${n}: the picture is empty`);process.exitCode=1;continue}
  q.putImageData(im,0,0);const f=path.join(out,`thumbnail_${n}.jpg`);fs.writeFileSync(f,o.toBuffer('image/jpeg',93));console.log(f);done.push(o)}
if(done.length){const c=createCanvas(1300,done.length*400),q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,1300,c.height);done.forEach((o,i)=>{q.drawImage(o,10,i*400+10,676,380);q.drawImage(o,720,i*400+10,336,189);q.drawImage(o,720,i*400+220,168,94);q.fillStyle='#111';q.fillRect(1018,i*400+178,34,17)});const f=path.join(work,'thumbnail_check.jpg');fs.writeFileSync(f,c.toBuffer('image/jpeg',90));console.log('LOOK '+f)}
