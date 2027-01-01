// Thanh Hải Learn AI · Hoạt hình tự động
// Stick-figure people with a design the user can change. Feet at (0,0), about 640 tall, same call as the old person().
// Design: {kind:'stick', build, hair, hairColor, skin, outfit, color, accent, bottom, pants, shoes, extras:[], lashes, line}
export const parts={hair:{},outfit:{},extra:{}}   // the user's own parts: custom.mjs may export  parts={hair:{name:{back(k),front(k)}},outfit:{name(k)},extra:{name(k)}}
const {sin,cos,PI,abs,min,max,sqrt,atan2,hypot}=Math
// sw shoulder half width, ww waist, hw hip, arm/leg thickness (0 = one ink line), m muscle, h leg length, belly, head size
export const BUILD={
  slim:{sw:36,ww:20,hw:28,arm:0,leg:0,m:0,h:1,head:1},
  normal:{sw:50,ww:34,hw:40,arm:16,leg:20,m:0,h:1,head:1},
  strong:{sw:94,ww:50,hw:52,arm:34,leg:42,m:1,h:1,head:.9},
  giant:{sw:124,ww:70,hw:64,arm:48,leg:56,m:1.35,h:1.02,head:.82},
  round:{sw:66,ww:92,hw:78,arm:26,leg:32,m:0,h:.86,head:1},
  tall:{sw:46,ww:30,hw:36,arm:12,leg:16,m:0,h:1.2,head:.9},
  kid:{sw:40,ww:32,hw:34,arm:12,leg:16,m:0,h:.62,head:1.12}}
export const HAIRS=['long','longcurly','ponytail','highpony','twintails','braid','bun','bob','short','spiky','curly','buzz','bald']
export const OUTFITS=['tank','tee','hoodie','sport','jacket','suit','coat','dress','hero','line']
export const BOTTOMS=['pants','shorts','skirt']
export const EXTRAS=['glasses','headband','bow','cap','crown','earrings','cape','scarf','belt','gloves','freckles','scar','beard']
// hands and feet for right-facing people; hands [left,right], relative to the floor, for a leg length of 1
const S=(t,k,a)=>a*sin(t*k)
export const POSE={
  stand:t=>({h:[[-104,-206],[104,-206]]}),
  walk:t=>({h:[[-66+S(t,8,62),-222],[66-S(t,8,62),-222]],f:[[S(t,8,-74),-max(0,cos(t*8))*34],[S(t,8,74),-max(0,-cos(t*8))*34]],bob:abs(sin(t*8))*9,lean:.03}),
  run:t=>({h:[[-20+S(t,14,96),-300-S(t,14,30)],[20-S(t,14,96),-300+S(t,14,30)]],f:[[S(t,14,-120),-max(0,cos(t*14))*96],[S(t,14,120),-max(0,-cos(t*14))*96]],bob:abs(sin(t*14))*22,lean:.16}),
  point:t=>({h:[[-92,-226],[262,-392+S(t,5,6)]]}),
  think:t=>({h:[[44,-262],[58,-398]],tilt:.08}),
  cheer:t=>({h:[[-176,-566+S(t,10,16)],[176,-566-S(t,10,16)]],bob:abs(sin(t*7))*20}),
  shock:t=>({h:[[-100,-470],[100,-470]],lean:-.05}),
  hold:t=>({h:[[-54,-290],[54,-290]]}),
  carry:t=>({h:[[-104,-206],[150,-352+S(t,3,4)]]}),
  lift_one:t=>({h:[[-58,-246],[104,-636+S(t,4,6)]],f:[[-72,0],[72,0]]}),
  shrug:t=>({h:[[-200,-322],[200,-322]],tilt:.1}),
  wave:t=>({h:[[-104,-206],[186+S(t,9,30),-548]]}),
  arms:t=>({h:[[52,-296],[-52,-282]],front:1}),
  facepalm:t=>({h:[[-104,-206],[30,-468]],tilt:.12,front:1}),
  flex:t=>({h:[[-128,-506+S(t,6,7)],[128,-506+S(t,6,7)]],f:[[-86,0],[86,0]],elbow:-1}),
  hips:t=>({h:[[-58,-246],[58,-246]],f:[[-62,0],[62,0]],elbow:1.5}),
  lift:t=>({h:[[-112,-606+S(t,5,5)],[112,-606-S(t,5,5)]],f:[[-92,0],[92,0]]}),
  push:t=>({h:[[196,-372],[204,-318]],f:[[-150,0],[30,0]],lean:.2}),
  fly:t=>({h:[[-90,-250],[210,-560]],f:[[-120,-70+S(t,3,10)],[-60,-40+S(t,3,10)]],bob:60+S(t,3,16),lean:.22}),
  fall:t=>({h:[[-190,-500+S(t,16,28)],[190,-500-S(t,16,28)]],f:[[-120,-90+S(t,13,24)],[120,-70-S(t,13,24)]],bob:40,lean:-.14}),
  sit:t=>({h:[[-40,-150],[60,-150]],f:[[110,0],[150,0]],drop:112}),
  run_away:t=>({...POSE.run(t),h:[[-150,-540+S(t,18,20)],[150,-540-S(t,18,20)]]}),
  tired:t=>({h:[[-44,-150+S(t,4,6)],[84,-150+S(t,4,6)]],lean:.24,tilt:.16}),
}
export const MOOD={ // brow angle, brow lift, eye open, mouth
  neutral:[0,0,1,'flat'],happy:[-.08,8,1,'smile'],laugh:[-.1,16,0,'grin'],sad:[-.36,4,.8,'frown'],shock:[0,30,1.3,'o'],scared:[-.36,22,1.25,'wavy'],angry:[.44,-10,.8,'frown'],
  smug:[.18,6,.55,'smirk'],sleepy:[0,-4,.28,'flat'],think:[.12,14,.95,'side'],love:[-.1,16,1,'grin'],brave:[.3,-4,.9,'smile'],cry:[-.42,8,.7,'frown']}
export const POSES=Object.keys(POSE), MOODS=Object.keys(MOOD)
export function elbow(ax,ay,bx,by,l,score){ // two equal bones; of the two bends take the one with the better score
  const d=hypot(bx-ax,by-ay),L=max(l,d/2+.5),q=sqrt(max(0,L*L-d*d/4)),nx=-(by-ay)/(d||1),ny=(bx-ax)/(d||1)
  const two=[1,-1].map(k=>[(ax+bx)/2+nx*q*k,(ay+by)/2+ny*q*k]);return score(...two[0])>=score(...two[1])?two[0]:two[1]}
export function stick(p,c,a,t,mouth=0,INK='#1f1b2e'){
  const g=p.g,{oval,box,path,line,at}=p
  const custom=typeof c.build==='object',B={...BUILD.normal,...(custom?BUILD[c.build.base]||{}:BUILD[c.build]||BUILD.normal),...(custom?c.build:{})}
  const ink=c.line||INK,skin=c.skin||'#fffaf0',top=c.color||'#14c9b1',acc=c.accent||'#ffce36',hc=c.hairColor||'#3a2436',pants=c.pants||'#29395e',shoe=c.shoes||'#ff5845'
  const seed=[...(a.id||'x')].reduce((s,k)=>s+k.charCodeAt(0),0),tt=t+seed*.37
  const m=MOOD[a.mood]||MOOD.neutral,flip=a.face==='left'?-1:1,front=a.face==='front',ps=(POSE[a.pose]||POSE.stand)(tt)
  const br=sin(tt*2.4)*3,LEG=214*B.h,k0=LEG-214
  const hy=-LEG-18+(ps.drop||0)*min(1,B.h),sy=hy-148+br,lean=(ps.lean||0)
  const ex=new Set([...(c.extras||[]),...(c.extra?[c.extra]:[])])
  const outfit=c.outfit||'tee',bottom=c.bottom||'pants',isLine=outfit==='line'
  oval(0,2,(B.hw+66),17,'#1f1b2e30')
  g.save();g.scale(flip,1);g.translate(0,-(ps.bob||0));if(lean){g.translate(0,hy);g.rotate(lean);g.translate(0,-hy)}
  const K={p,g,c,a,t:tt,B,ink,skin,top,acc,hc,pants,sy,hy,ps,flip,line,path,oval,box,at,R:96*B.head,hx:front?0:8,headY:sy-34-92*B.head}
  const R=K.R,tilt=(ps.tilt||0)+(a.tilt||0)+sin(tt*1.3)*.025+(a.mood==='sad'||a.mood==='tired'?.07:0),head=f=>at(K.hx,K.headY,B.head,f,tilt)
  const sway=sin(tt*2.1)*9+(ps.f?sin(tt*8)*10-18:0)
  Object.assign(K,{sway,tilt})
  // ---- behind the body ----
  if(ex.has('cape')){const w=B.sw+70;path([[-B.sw+6,sy-8],[-w-20,sy+120,-w-34-sway*2,hy+110],[-30-sway,hy+140,w+6-sway*2,hy+104],[w-10,sy+110,B.sw-6,sy-8]],acc,9,ink)}
  head(()=>hairBack(K))
  // ---- limbs: all ink first, then colour, so that joints melt together ----
  const capsule=(q,w,col,cap='round')=>{g.lineCap=cap;line(q,col,w);g.lineCap='round'}
  const limb=(A,E,H,w,col,bulge,sleeve,sleeveLen)=>{ // A shoulder/hip, E elbow/knee, H hand/foot
    const seg=[[A[0],A[1]],E,H]
    if(!w||isLine){capsule(seg,17,ink);if(sleeve){const q=[E[0]*sleeveLen+A[0]*(1-sleeveLen),E[1]*sleeveLen+A[1]*(1-sleeveLen)];capsule([A,q],38,ink);capsule([A,q],24,sleeve)}return}
    const an=atan2(E[1]-A[1],E[0]-A[0]),mx=(A[0]*.45+E[0]*.55),my=(A[1]*.45+E[1]*.55),len=hypot(E[0]-A[0],E[1]-A[1]),an2=atan2(H[1]-E[1],H[0]-E[0]),fx=E[0]*.62+H[0]*.38,fy=E[1]*.62+H[1]*.38
    const mus=(d,cc)=>{if(!bulge)return;at(mx,my,1,()=>oval(0,0,len*.46+d,w*(.5+.34*bulge)+d,cc),an);at(fx,fy,1,()=>oval(0,0,len*.4+d,w*(.42+.2*bulge)+d,cc),an2)}
    capsule(seg,w+17,ink);mus(8,ink);capsule(seg,w,col);mus(0,col)
    if(sleeve){const q=[E[0]*sleeveLen+A[0]*(1-sleeveLen),E[1]*sleeveLen+A[1]*(1-sleeveLen)],sw=w+(bulge?w*.55:6);capsule([A,q],sw+17,ink,sleeveLen<1?'butt':'round');capsule([A,q],sw,sleeve,sleeveLen<1?'butt':'round');if(sleeveLen>=1){capsule([E,[H[0]*.86+E[0]*.14,H[1]*.86+E[1]*.14]],sw*.86+17,ink);capsule([A,E,[H[0]*.86+E[0]*.14,H[1]*.86+E[1]*.14]],sw*.86,sleeve)}}
    else if(bulge)at(mx,my,1,()=>path([[-len*.18,w*.16],[0,w*.44,len*.2,w*.14]],null,6,ink),an)
  }
  // legs
  const feet=(ps.f||[[-B.hw*.8-6,0],[B.hw*.8+6,0]]).map(([x,y])=>[x,y*B.h])
  const covered=outfit==='dress'||bottom!=='pants',legCol=covered?skin:pants
  const straight=!ps.f||['flex','hips','lift'].includes(a.pose)
  feet.forEach(([fx,fy],i)=>{const s=i?1:-1,A=[s*B.hw*.52,hy],H=[fx,fy-20],E=straight?[(A[0]+H[0])/2+s*3,(A[1]+H[1])/2]:elbow(A[0],A[1],H[0],H[1],LEG*.5,(x,y)=>x)
    limb(A,E,H,B.leg,isLine?ink:legCol,B.m*.7)
    if(!isLine)path([[fx-20,fy+2],[fx-26,fy-32,fx+2,fy-32],[fx+44+B.leg*.2,fy-26,fx+44+B.leg*.2,fy+2],[fx-20,fy+2]],shoe,8,ink);else line([[fx-4,fy-6],[fx+28,fy-6]],ink,16)})
  // arms
  const hands=ps.h.map(([x,y])=>{const wide=a.pose==='stand'||a.pose==='flex'||a.pose==='hips'||a.pose==='cheer'||a.pose==='lift'||a.pose==='shock'||a.pose==='shrug'||a.pose==='wave'?(B.sw-50)*(x<0?-1:1)*(abs(x)<70?.5:.8):0;return[x+wide,y-k0]})
  const sleeves={tee:[top,.62],hoodie:[top,1],jacket:[top,1],suit:[top,1],coat:[top,1],dress:[top,.4],hero:[top,1]}[outfit]||[null,0]
  const arm=i=>{const s=i?1:-1,A=[s*(B.sw-6),sy+16],H=hands[i],l=max(82,72+B.arm*.5)
    let E
    if(a.pose==='flex')E=[A[0]+s*(92+B.arm*.6),A[1]-4]
    else if(a.pose==='hips')E=[A[0]+s*66,(A[1]+H[1])/2+6]
    else if(['point','push','run','think','facepalm','hold','carry'].includes(a.pose))E=elbow(A[0],A[1],H[0],H[1],l,(x,y)=>y)
    else E=elbow(A[0],A[1],H[0],H[1],l,(x,y)=>s*x)
    limb(A,E,H,B.arm,isLine?ink:skin,B.m,isLine?null:sleeves[0],sleeves[1])
    const r=15+B.arm*.2;oval(H[0],H[1],r,r,ex.has('gloves')?acc:isLine&&!B.arm?ink:skin,8)
    if(i&&a.item)at(H[0],H[1],1,()=>{a.item(K);oval(0,6,r*.8,r*.62,ex.has('gloves')?acc:isLine&&!B.arm?ink:skin,7)})}   // a thing in the right hand, fingers over it
  const inFront=ps.front||['think','hold','shock','facepalm','arms','push','sit','tired','flex','hips'].includes(a.pose)
  if(!inFront){arm(0);arm(1)}
  // neck and torso
  line([[0,sy+6],[K.hx*.6,K.headY+R*.7]],ink,(B.arm*.7||0)+22);if(!isLine)line([[0,sy+4],[K.hx*.6,K.headY+R*.7]],skin,(B.arm*.7||0)+8)
  if(isLine){line([[0,sy+4],[0,hy]],ink,17+B.arm*.4);line([[-B.sw+6,sy+16],[0,sy+8],[B.sw-6,sy+16]],ink,17)}
  else{
    // bottom
    if(outfit!=='dress'){
      if(bottom==='skirt')path([[-B.ww,hy-26],[-B.hw-34-sway*.4,hy+62],[0,hy+80,B.hw+34-sway*.4,hy+62],[B.ww,hy-26]],pants,8,ink)
      else if(bottom==='shorts')path([[-B.ww,hy-24],[-B.hw-10-B.leg*.4,hy+54],[-4,hy+60],[0,hy+26],[4,hy+60],[B.hw+10+B.leg*.4,hy+54],[B.ww,hy-24]],pants,8,ink)
      else path([[-B.ww,hy-24],[-B.hw-B.leg*.2,hy+14],[0,hy+34,B.hw+B.leg*.2,hy+14],[B.ww,hy-24]],pants,8,ink)}
    const torso=()=>[[-B.sw*.55,sy-10],[0,sy-20,B.sw*.55,sy-10],[B.sw+6,sy-4,B.sw+2,sy+30],[B.sw*.9,sy+88,B.ww+4,hy-14],[0,hy+2,-B.ww-4,hy-14],[-B.sw*.9,sy+88,-B.sw-2,sy+30],[-B.sw-6,sy-4,-B.sw*.55,sy-10]]
    if(outfit==='dress')path([...torso().slice(0,4),[B.ww+4,hy-20],[B.hw+52-sway*.5,hy+92],[0,hy+114,-B.hw-52-sway*.5,hy+92],[-B.ww-4,hy-20],...torso().slice(5)],top,8,ink)
    else path(torso(),top,8,ink)
    ;(parts.outfit[outfit]||WEAR[outfit]||(()=>{}))(K)
    if(ex.has('belt')||outfit==='hero'){box(-B.ww-6,hy-30,B.ww*2+12,20,6,acc,7);oval(0,hy-20,15,14,'#fff',6)}
  }
  if(ex.has('scarf')){path([[-46,sy-14],[0,sy+18,46,sy-14],[44,sy+16],[0,sy+42,-44,sy+16]],acc,8,ink);path([[-34,sy+16],[-60+sway,sy+60,-52+sway*2,sy+104],[-18+sway*2,sy+100],[-22,sy+50,-10,sy+26]],acc,8,ink)}
  // ---- head ----
  head(()=>{
    oval(0,0,96,92,skin,9)
    g.save();g.beginPath();g.ellipse(0,0,92,88,0,0,7);g.clip();oval(-140,34,92,130,'#0000000d');g.restore()
    K.mouth=()=>lips(K,m,mouth,front,ex.has('beard'));face(K,m,ex,front);if(!ex.has('beard'))K.mouth();hairFront(K);for(const n of ex)if(parts.extra[n]||EXTRA[n])(parts.extra[n]||EXTRA[n])(K)
  })
  if(inFront){arm(0);arm(1)}
  g.restore()
}
const WEAR={
  tank(k){const{path,B,sy,skin,ink,acc,box,hy}=k;path([[-B.sw*.5,sy-14],[-4,sy+44,B.sw*.5,sy-14]],skin,8,ink);if(B.m)path([[-B.sw*.5,sy+58],[-B.sw*.2,sy+76,0,sy+58],[B.sw*.2,sy+76,B.sw*.5,sy+58]],null,6,'#00000040')},
  sport(k){WEAR.tank(k);const{path,B,sy,hy,acc,ink}=k;for(const d of [-1,1])path([[d*(B.sw-2),sy+34],[d*(B.sw*.72),sy+88,d*(B.ww-6),hy-16],[d*(B.ww+4),hy-14],[d*(B.sw*.9),sy+88,d*(B.sw+2),sy+30]],acc,5,ink)},
  tee(k){const{path,B,sy,skin,ink,acc,box}=k;path([[-24,sy-16],[0,sy+14,24,sy-16]],skin,7,ink);box(-B.sw*.5,sy+46,B.sw,20,8,acc)},
  hoodie(k){const{path,line,box,sy,hy,B,ink}=k;path([[-B.sw*.5,sy-12],[0,sy+42,B.sw*.5,sy-12]],null,8,ink);for(const d of [-1,1])line([[d*14,sy+18],[d*16,sy+58]],'#fff',6);box(-B.ww*.7,hy-62,B.ww*1.4,38,12,'#00000024')},
  jacket(k){const{path,line,sy,hy,B,ink,acc}=k;path([[-20,sy-16],[-16,hy-8],[16,hy-8],[20,sy-16]],acc,7,ink);for(const d of [-1,1])path([[d*20,sy-16],[d*46,sy+18],[d*18,sy+40]],null,7,ink)},
  suit(k){const{path,sy,hy,ink,acc}=k;path([[-26,sy-15],[0,sy+76],[26,sy-15]],'#fff',6,ink);path([[-9,sy-10],[9,sy-10],[13,sy+48],[0,sy+66],[-13,sy+48]],acc,5,ink)},
  coat(k){const{path,oval,sy,hy,B,ink,acc,top}=k;path([[-B.ww-6,hy-30],[-B.hw-20,hy+74],[-8,hy+78],[0,hy-10],[8,hy+78],[B.hw+20,hy+74],[B.ww+6,hy-30]],top,8,ink);path([[-20,sy-16],[0,hy-20],[20,sy-16]],acc,6,ink);for(const y of [40,72])oval(-B.ww*.7,sy+y,5,5,ink)},
  hero(k){const{path,sy,ink,acc}=k;path([[0,sy+22],[30,sy+30],[26,sy+58],[0,sy+82],[-26,sy+58],[-30,sy+30]],acc,7,ink)},
  dress(k){const{path,B,sy,hy,skin,ink,acc,box}=k;path([[-22,sy-16],[0,sy+18,22,sy-16]],skin,7,ink);box(-B.ww-5,hy-34,B.ww*2+10,16,6,acc,6)}}
// ---------- hair, around the head centre, head radius about 96 ----------
const lock=(k,x,y,X,Y,w,s)=>k.path([[x-w,y],[x-w*1.5+s*.4,(y+Y)/2,X-w*.4+s,Y],[X+s,Y+w*.7,X+w*.6+s,Y-w*.2],[x+w*1.6+s*.4,(y+Y)/2,x+w,y]],k.hc,8,k.ink)
const HB={
  long(k){const s=k.sway;k.path([[-92,-40],[-150,70,-126+s,232],[-96+s,262,-66+s,236],[-20+s*.8,268,18+s*.8,240],[66+s,262,104+s,222],[140,70,92,-40]],k.hc,9,k.ink);k.line([[-92,60],[-104,140,-92+s,214]],'#ffffff30',8);k.line([[-58,90],[-60,160,-44+s,226]],'#00000026',7)},
  longcurly(k){const s=k.sway;for(const [x,y,r] of [[-100,20,44],[-116,84,48],[-112+s*.5,152,50],[-86+s,214,46],[-30+s,222,48],[34+s,220,46],[84+s,206,46],[110+s*.5,148,48],[114,82,46],[100,20,42]])k.oval(x,y,r,r,k.hc,9);k.path([[-96,-30],[-120,120,-80+s*.6,206],[0,230,80+s*.6,200],[118,110,96,-30]],k.hc)},
  ponytail(k){lock(k,-86,-26,-150,176,30,k.sway*1.4)},
  highpony(k){const s=k.sway*1.5;k.path([[-30,-88],[-140,-170,-196+s*.4,-60],[-226+s,60,-168+s*1.4,190],[-150+s,90,-128+s*.5,20],[-112,-30,-60,-50]],k.hc,9,k.ink);k.oval(-58,-88,20,18,k.acc,7)},
  twintails(k){for(const d of [-1,1]){k.at(d*96,-34,d,()=>{const s=k.sway*d;k.path([[-8,-14],[70,-20,66+s,90],[62+s,170,30+s*1.4,216],[20+s,130,-4,20]],k.hc,9,k.ink);k.oval(0,0,17,17,k.acc,7)},0,1)}
  },
  braid(k){const s=k.sway;for(let i=0;i<6;i++)k.oval(-96-10*sin(i*.7)+s*i*.24,30+i*36,30-i*2,25,k.hc,8);k.oval(-100+s*1.4,238,15,11,k.acc,6);k.path([[-94+s*1.4,246],[-116+s*1.5,280,-98+s*1.6,290],[-78+s*1.5,280,-94+s*1.4,246]],k.hc,7,k.ink)},
  bun(k){k.oval(-22,-122,48,42,k.hc,9);k.line([[-50,-126],[-24,-146,4,-128]],'#ffffff40',7)},
  bob(k){k.path([[-94,-30],[-138,60,-106,112],[-40,128,0,116],[50,128,104,108],[136,60,94,-30]],k.hc,9,k.ink)},
  curly(k){for(const [x,y,r] of [[-104,6,42],[-108,-46,44],[-70,-96,48],[100,4,38],[106,-46,42],[70,-94,46]])k.oval(x,y,r,r,k.hc,9)}}
const fringe=k=>{k.path([[-98,18],[-116,-104,0,-108],[116,-104,98,18],[92,-20,64,-46],[34,-58,14,-76],[-6,-34,-56,-26],[-88,-14,-98,18]],k.hc,9,k.ink);k.line([[-62,-72],[-34,-92,2,-94]],'#ffffff48',9)}
const HF={long:fringe,longcurly:k=>{for(const [x,y,r] of [[-86,-28,30],[-66,-66,36],[-22,-88,38],[28,-88,38],[70,-62,34],[90,-24,26]])k.oval(x,y,r,r*.9,k.hc,8);k.path([[-84,-24],[-70,-100,0,-108],[70,-100,86,-24],[40,-54,0,-56],[-50,-54,-84,-24]],k.hc)},
  ponytail:fringe,braid:fringe,bob:k=>{k.path([[-98,24],[-116,-104,0,-108],[116,-104,98,24],[94,-26],[-94,-26]],k.hc,9,k.ink);k.line([[-62,-70],[-34,-90,2,-92]],'#ffffff48',9)},
  highpony:k=>k.path([[-96,2],[-108,-104,0,-106],[108,-104,96,2],[76,-50,0,-56],[-76,-50,-96,2]],k.hc,9,k.ink),
  twintails:k=>{k.path([[-98,4],[-112,-104,0,-108],[112,-104,98,4],[80,-34,40,-46],[4,-50,0,-104],[-4,-50,-40,-46],[-80,-34,-98,4]],k.hc,9,k.ink)},
  short:k=>k.path([[-98,6],[-116,-104,-10,-110],[112,-110,98,6],[88,-30,70,-44],[10,-24,-46,-54],[-84,-38,-98,6]],k.hc,9,k.ink),
  spiky:k=>k.path([[-98,2],[-122,-58],[-92,-62],[-92,-120],[-48,-96],[-22,-146],[14,-104],[56,-140],[66,-94],[112,-100],[98,-52],[106,-4],[76,-40],[40,-26],[10,-50],[-26,-28],[-58,-50],[-84,-24]],k.hc,9,k.ink),
  curly:k=>HF.longcurly(k),buzz:k=>k.path([[-94,-14],[-98,-98,0,-100],[98,-98,94,-14],[70,-54,0,-56],[-70,-54,-94,-14]],k.hc,8,k.ink)}
HF.bun=HF.highpony
const hairBack=k=>(parts.hair[k.c.hair]?.back||HB[k.c.hair||'long']||(()=>{}))(k)
const hairFront=k=>(parts.hair[k.c.hair]?.front||HF[k.c.hair||'long']||(()=>{}))(k)
export const EXTRA={
  glasses(k){const q=k.hx?0:-21;for(const x of [-16+q,58+q]){k.g.beginPath();k.g.roundRect(x-35,-26,70,72,26);k.g.fillStyle='#cfeaff30';k.g.fill();k.g.lineWidth=8;k.g.strokeStyle=k.ink;k.g.stroke()}},
  headband(k){k.path([[-97,-22],[0,-66,97,-22],[95,-46],[0,-92,-95,-46]],k.acc,8,k.ink)},
  bow(k){k.at(-58,-88,1,()=>{for(const d of [-1,1])k.path([[0,0],[d*46,-34],[d*46,28]],k.acc,8,k.ink);k.oval(0,0,13,13,k.acc,7)},-.3)},
  cap(k){k.path([[-98,-22],[-104,-118,0,-118],[104,-118,98,-22]],k.acc,9,k.ink);k.path([[40,-34],[130,-44,164,-10],[100,-16,40,-14]],k.acc,8,k.ink)},
  crown(k){k.path([[-56,-86],[-66,-150],[-28,-118],[0,-164],[28,-118],[66,-150],[56,-86],[0,-104,-56,-86]],'#ffce36',8,k.ink)},
  earrings(k){for(const x of [-94,92])k.oval(x,44,11,13,k.acc,6)},
  freckles(k){for(const [x,y] of [[-26,42],[-10,48],[-36,52],[62,42],[76,48],[54,52]])k.oval(x,y,4,4,'#c9764a')},
  scar(k){k.line([[62,-34],[76,34]],'#c4524a',6);k.line([[58,-6],[82,-12]],'#c4524a',5)},
  beard(k){k.path([[-88,24],[-70,112,14,118],[90,110,92,20],[60,46,46,44],[20,32,-6,44],[-50,50,-88,24]],k.hc,8,k.ink);k.mouth()}}
export function face(k,m,ex,front){
  const{path,oval,line,at,g,c,ink,a,t}=k,fx=front?0:21,blink=(t%3.9)<.12&&m[2]>.3,e=blink?0:m[2],brow=c.browColor||(['#ffffff','#fff'].includes(c.hairColor)?'#8b8794':k.hc),lash=c.lashes!==false
  for(const d of [-1,1]){const x=fx+d*36
    oval(x+d*18,46,17,9,'#ff6b5a55')
    if(e<.05)path([[x-19,12],[x,a.mood==='laugh'?-14:26,x+19,12]],null,8,ink)
    else{
      if(a.mood==='love')path([[x,34],[x-34,6,x-14,-10],[x,-12,x,2],[x,-12,x+14,-10],[x+34,6,x,34]],'#ff3d6e',6,ink)
      else{oval(x,10,20,27*e,'#fff',7);oval(x+(front?0:5),12,11,min(17,25*e),ink);oval(x+(front?4:9),5,4.5,5,'#fff')}
      if(lash&&d>0)path([[x+14,-8*e+4],[x+26,-14*e+2]],null,6,ink),path([[x+18,4*e+4],[x+30,0]],null,5,ink)
      if(lash&&d<0)path([[x-14,-8*e+4],[x-26,-14*e+2]],null,6,ink),path([[x-18,4*e+4],[x-30,0]],null,5,ink)}
    at(x,-32-m[1]*.7,1,()=>line([[-17,3],[0,-6,17,3]],brow==='#fffaf0'?ink:brow,9),d*-m[0])}
  if(a.mood==='scared'||a.sweat)path([[-74,-46],[-90,-16,-74,-10],[-58,-16,-74,-46]],'#7fd3ff',6,ink)
  if(a.mood==='cry')for(const d of [-1,1]){const q=(t*1.4+(d>0?.5:0))%1;oval(fx+d*40,40+q*60,7,11*(1-q*.4),'#7fd3ff',4)}
}
export function lips(k,m,open,front,beard){
  const{path,oval,line,g}=k,fx=front?0:21,ink=beard?'#fffaf0':k.ink
  const x=fx+3,y=58
  if(open>.08){const h=6+open*22;const shape=()=>{g.beginPath();g.ellipse(x,y,17+open*7,h,0,0,7)};shape();g.fillStyle='#5a1730';g.fill();g.save();g.clip();oval(x,y+h,16,h*.7,'#ff7088');g.restore();shape();g.lineWidth=7;g.strokeStyle=ink;g.stroke()}
  else({flat:()=>line([[x-15,y],[x+15,y]],ink,8),smile:()=>line([[x-25,y-7],[x,y+20,x+25,y-7]],ink,8),frown:()=>line([[x-21,y+9],[x,y-13,x+21,y+9]],ink,8),
    grin:()=>path([[x-28,y-11],[x+28,y-11],[x+24,y+24,x,y+24],[x-24,y+24,x-28,y-11]],'#fff',7,ink),o:()=>oval(x,y+3,13,17,'#5a1730',7),
    wavy:()=>line([[x-26,y],[x-16,y-11,x-8,y],[x,y+11,x+8,y],[x+16,y-11,x+26,y]],ink,8),smirk:()=>line([[x-17,y+3],[x+5,y+11,x+25,y-10]],ink,8),side:()=>line([[x-4,y+2],[x+10,y-5,x+21,y+2]],ink,8)}[m[3]])()
}
