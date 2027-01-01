// Thanh Hải Learn AI · Hoạt hình tự động
// node design.mjs menu <project>          pictures of every choice, numbered -> <project>/work/menu_1.jpg, menu_2.jpg
// node design.mjs sheet <project> [id]    the cast in <project>/cast.json -> <project>/work/nhan-vat_<id>.jpg
import fs from 'fs';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url'
import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import {P,W,H,INK} from './art.mjs'
import {parts,BUILD,HAIRS,OUTFITS,BOTTOMS,EXTRAS,POSES,MOODS} from './stick.mjs'
import {draw} from './people.mjs'
import {BUGS} from './mosquito.mjs'
GlobalFonts.registerFromPath(path.join(path.dirname(fileURLToPath(import.meta.url)),'fonts/Mali-Bold.ttf'),'Cartoon')
const [cmd,pr,only]=process.argv.slice(2),PR=path.resolve(pr),work=path.join(PR,'work');fs.mkdirSync(work,{recursive:true})
if(fs.existsSync(path.join(PR,'custom.mjs'))){const m=await import(pathToFileURL(path.join(PR,'custom.mjs')));for(const k in m.parts||{})Object.assign(parts[k],m.parts[k])}
const cv=createCanvas(W,H),g=cv.getContext('2d'),p=P(g);g.lineJoin=g.lineCap='round'
const ten=()=>{g.save();g.font='700 34px Cartoon';g.textAlign='right';g.textBaseline='middle';g.fillStyle='#12a88f';g.fillText('Thanh Hải Learn AI',W-44,38);g.restore()}   // on the choice boards only
const save=n=>{const f=path.join(work,n);fs.writeFileSync(f,cv.toBuffer('image/jpeg',90));console.log(f)}
const who=(c,x,y,k,a={})=>p.at(x,y,k,()=>draw(p,c,{id:'x',mood:'happy',pose:'stand',...a},1.3,a.talk||0))
const head=(s,x,y,n=46)=>p.text(s,x,y,n,INK,0,'left'),cap=(s,x,y,n=30)=>p.text(s,x,y,n,INK)
const VI={full:'no máu',slim:'mảnh',normal:'vừa',strong:'đô con',giant:'siêu đô',round:'tròn',tall:'cao',kid:'trẻ em',tank:'ba lỗ',tee:'áo thun',hoodie:'hoodie',sport:'thể thao',jacket:'áo khoác',suit:'vest',coat:'măng tô',dress:'váy liền',hero:'siêu nhân',line:'que đen',long:'dài',longcurly:'dài xoăn',ponytail:'đuôi ngựa',highpony:'buộc cao',twintails:'hai bên',braid:'thắt bím',bun:'búi',bob:'ngang vai',short:'ngắn',spiky:'dựng',curly:'xoăn',buzz:'húi cua',bald:'trọc',pants:'quần dài',shorts:'quần ngắn',skirt:'chân váy',glasses:'kính',headband:'băng đô',bow:'nơ',cap:'mũ',crown:'vương miện',earrings:'bông tai',cape:'áo choàng',scarf:'khăn',belt:'thắt lưng',gloves:'găng tay',freckles:'tàn nhang',scar:'sẹo',beard:'râu'}
const base={build:'normal',hair:'long',outfit:'tank',color:'#14c9b1'}
if(cmd==='menu'){
  const row=(title,key,list,y,h,k,mk)=>{head(`${title}`,40,y+26);const w=(W-60)/list.length;list.forEach((v,i)=>{const x=30+w*(i+.5);p.box(x-w/2+6,y+54,w-12,h-66,18,i%2?'#e2f5ef':'#fff3d6');g.save();g.beginPath();g.rect(x-w/2+6,y+54,w-12,h-104);g.clip();mk(v,x,y+h-58,k);g.restore();cap(`${key}${i+1} ${VI[v]||v}`,x,y+h-32,w<150?20:27)})}
  p.box(0,0,W,H,0,'#fffdf6');const B=Object.keys(BUILD)
  row('A. Dáng người / Build','A',B,10,520,.62,(v,x,y,k)=>who({...base,build:v},x,y,k*(v==='giant'?.86:1),{pose:v==='strong'||v==='giant'?'hips':'stand'}))
  row('C. Áo / Outfit','C',OUTFITS,540,530,.6,(v,x,y,k)=>who({...base,outfit:v,extras:v==='hero'?['cape']:[]},x+(v==='hero'?8:0),y,k*(v==='hero'?.8:1)));ten();save('menu_1.jpg')
  p.box(0,0,W,H,0,'#fffdf6')
  row('B. Tóc / Hair','B',HAIRS,10,430,.46,(v,x,y,k)=>who({...base,hair:v},x+({ponytail:18,highpony:22,braid:12}[v]||0),y+4,k*({highpony:.84,twintails:.8,ponytail:.92}[v]||1),{face:'front'}))
  row('D. Quần váy / Bottom','D',BOTTOMS,450,300,.62,(v,x,y,k)=>who({...base,bottom:v},x,y,k))
  row('E. Phụ kiện / Extras','E',EXTRAS,760,310,.52,(v,x,y,k)=>who({...base,hair:v==='beard'?'short':'ponytail',extras:[v]},x,y+(['cape','belt','gloves'].includes(v)?70:140),k,{mood:'neutral'}));ten();save('menu_2.jpg')
  p.box(0,0,W,H,0,'#fffdf6');const M={kind:'mosquito'}
  row('F. Con muỗi / Mosquito','F',['slim','normal','strong','round','full'],10,560,.68,(v,x,y,k)=>who({...M,build:v==='full'?'normal':v,belly:v==='full'?1:0},x,y,k,{pose:v==='strong'?'hips':'stand',face:'front'}))
  const col=[{},{skin:'#ffb3a7',color:'#d8443c',nose:'#7a1f1f'},{skin:'#b7e4a8',color:'#3f8f4f',nose:'#235a30'},{skin:'#d3b9f2',color:'#7a4fc0',nose:'#46297a'},{skin:'#ffe08a',color:'#e08a1e',nose:'#80480a'},{skin:'#c9ccd6',color:'#3a3d4c',nose:'#1f1b2e'}]
  row('G. Màu muỗi / Colour','G',['xanh dương','đỏ','xanh lá','tím','cam','đen'],590,480,.56,(v,x,y,k)=>who({...M,...col[['xanh dương','đỏ','xanh lá','tím','cam','đen'].indexOf(v)]},x,y,k,{pose:'hover'}));ten();save('menu_3.jpg')
}
if(cmd==='sheet'){
  const cast=JSON.parse(fs.readFileSync(path.join(PR,'cast.json'),'utf8').replace(/^\uFEFF/,''))
  for(const [id,c] of Object.entries(cast)){if(only&&only!==id)continue
    const bug=c.kind==='mosquito',bad=bug?[[typeof c.build==='string'?c.build:null,Object.keys(BUGS),'build'],...(c.extras||[]).map(e=>[e,EXTRAS,'extra'])].filter(([v,l,k])=>v&&!l.includes(v)&&!parts[k]?.[v]):[[c.hair,HAIRS,'hair'],[c.outfit,OUTFITS,'outfit'],[c.bottom,BOTTOMS,'bottom'],[typeof c.build==='string'?c.build:null,Object.keys(BUILD),'build'],...(c.extras||[]).map(e=>[e,EXTRAS,'extra'])].filter(([v,l,k])=>v&&!l.includes(v)&&!parts[k]?.[v])
    if(bad.length){console.log('ERROR '+id+': unknown '+bad.map(b=>b[2]+' '+b[0]).join(', '));process.exitCode=1;continue}
    p.box(0,0,W,H,0,'#fffdf6');p.box(30,30,600,1020,36,'#d9f4ee',8);who(c,330,1000,(bug?1:1.36)*Math.min(1,1/(BUILD[c.build]?.h||1)),{face:'front',pose:['strong','giant'].includes(c.build)?'hips':'stand'});p.para(c.name||id,330,96,540,72,INK,0,1)
    ;(bug?['hover','point','flex','shock','bite','full']:['walk','point','flex','shock','cheer','run']).forEach((q,i)=>{const x=760+i%3*420,y=30+Math.floor(i/3)*360;p.box(x-110,y,400,344,26,i%2?'#fff3d6':'#ffe3dc');who(c,x+90,y+326,.46,{pose:q,mood:{shock:'shock',cheer:'laugh',flex:'brave',run:'scared',bite:'smug',full:'sleepy'}[q]||'happy'})})
    ;['neutral','happy','laugh','sad','shock','angry'].forEach((q,i)=>{const x=650+i*210;p.box(x,754,200,296,22,'#e2f5ef');g.save();g.beginPath();g.rect(x,754,200,250);g.clip();who(c,x+96,bug?754+138+482*.86:754+128+(214*(BUILD[c.build]?.h||1)+290)*.9*(1)-60,.86,{mood:q});g.restore();cap(q,x+100,1026)})
    save(`nhan-vat_${id}.jpg`)}
}
