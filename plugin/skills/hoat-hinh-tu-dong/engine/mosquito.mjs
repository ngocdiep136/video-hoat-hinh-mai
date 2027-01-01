// Thanh Hải Learn AI · Hoạt hình tự động
// A cartoon mosquito that stands, talks and acts like a person. Feet at (0,0), about 640 tall, same call as stick().
// Design: {kind:'mosquito', build, belly (0 to 1 blood), skin (head), color (body), stripe, limb, wing, accent, extras, lashes}
import {POSE,MOOD,EXTRA,parts,elbow,face,lips} from './stick.mjs'
const {sin,cos,abs,max,min,atan2,hypot}=Math
export const BUGS={ // tw,th chest half size; aw,al abdomen half size; arm,leg thickness (0 = one ink line); m muscle
  slim:{tw:40,th:58,aw:36,al:100,arm:0,leg:0,m:0},
  normal:{tw:50,th:62,aw:48,al:100,arm:0,leg:0,m:0},
  strong:{tw:96,th:72,aw:50,al:92,arm:30,leg:26,m:1},
  round:{tw:58,th:60,aw:92,al:106,arm:12,leg:14,m:0}}
const OWN={
  hover:t=>({h:[[-92,-262+8*sin(t*6)],[92,-262-8*sin(t*6)]],f:[[-60,-34+8*sin(t*7)],[40,-28-8*sin(t*7)]],bob:70+18*sin(t*4),air:1}),
  bite:t=>({h:[[-70,-250],[84,-250]],f:[[-70,0],[30,0]],lean:.42,nose:1.05+.05*sin(t*9)}),
  full:t=>({h:[[-60,-220],[62,-220]],f:[[-70,0],[70,0]],lean:-.12,tilt:-.1}),
  splat:t=>({h:[[-190,-420],[190,-420]],f:[[-150,0],[150,0]],flat:1})}
export const BUGPOSES=Object.keys(OWN)
export function mosquito(p,c,a,t,mouth=0,INK='#1f1b2e'){
  const g=p.g,{oval,box,path,line,at}=p,B={...BUGS.normal,...(typeof c.build==='object'?{...BUGS[c.build.base],...c.build}:BUGS[c.build])}
  const ink=c.line||INK,skin=c.skin||'#9fb4d8',body=c.color||'#5d6fa8',stripe=c.stripe||'#e9eef9',limbCol=c.limb||body,wing=c.wing||'#dff5ffb8',acc=c.accent||'#ffce36'
  const seed=[...(a.id||'x')].reduce((s,k)=>s+k.charCodeAt(0),0),tt=t+seed*.37,m=MOOD[a.mood]||MOOD.neutral
  const flip=a.face==='left'?-1:1,front=a.face==='front',ps=(OWN[a.pose]||POSE[a.pose]||POSE.stand)(tt),air=ps.air||['fly','fall','run_away'].includes(a.pose)
  const belly=a.pose==='full'?1:max(0,min(1,a.belly??c.belly??0)),aw=B.aw+belly*46,al=B.al+belly*14,br=sin(tt*2.4)*3,sy=-372+br,hipY=-262
  const ex=new Set([...(c.extras||[]),...(c.extra?[c.extra]:[])])
  oval(0,2,B.tw+62-(air?20:0),15,'#1f1b2e2c')
  g.save();g.scale(flip,1);if(ps.flat)g.scale(1.25,.3);g.translate(0,-(ps.bob||0)+(ps.drop||0)*.8)
  if(ps.lean){g.translate(0,hipY);g.rotate(ps.lean);g.translate(0,-hipY)}
  const K={p,g,c,a,t:tt,B,ink,skin,top:body,acc,hc:c.hairColor||ink,pants:body,sy,hy:hipY,ps,flip,line,path,oval,box,at,R:96,hx:front?0:10,headY:-482,sway:sin(tt*2.1)*9}
  // wings: two blurred positions while flying, a slow fold on the ground
  const flap=air?1:.0,beat=sin(t*57)*.32
  const oneWing=(r,z,al1)=>g.globalAlpha>0&&(g.save(),g.globalAlpha*=al1,at(-6,-392,1,()=>{path([[0,0],[-60,-120,-190,-150],[-318,-160,-306,-84],[-280,-8,-120,14],[-40,20,0,0]].map(q=>q.map((v,i)=>v*(i%2?z:1))),wing,8,ink);line([[-24,-8],[-140,-70*z,-262,-92*z]],ink+'55',5);line([[-40,2],[-150,-24*z,-250,-44*z]],ink+'55',5)},r),g.restore())
  for(const side of [1,-1]){g.save();if(side<0)g.scale(-1,1)
    if(flap){oneWing(.28+beat,1,.5);oneWing(.28-beat,1,.95)}else oneWing(.16+.05*sin(tt*3),1,1);g.restore()}
  // abdomen: striped, filled with blood from the tip
  at(-12,hipY-26,1,()=>{
    const shape=()=>{g.beginPath();g.moveTo(-aw*.5,0);g.bezierCurveTo(-aw*1.25,al*.55,-aw*.95,al*1.5,0,al*1.86);g.bezierCurveTo(aw*.95,al*1.5,aw*1.25,al*.55,aw*.5,0);g.closePath()}
    shape();g.fillStyle=body;g.fill();g.save();g.clip()
    for(let i=0;i<5;i++)path([[-aw*1.3,al*(.2+i*.36)],[0,al*(.34+i*.36),aw*1.3,al*(.2+i*.36)],[aw*1.3,al*(.36+i*.36)],[0,al*(.5+i*.36),-aw*1.3,al*(.36+i*.36)]],stripe)
    if(belly){const y=al*1.9*(1-belly*.86)+sin(tt*3)*4;box(-aw*1.4,y,aw*2.8,al*2.2,0,'#e23b3bd8');line([[-aw*1.4,y],[0,y+8*sin(tt*4),aw*1.4,y]],'#ff8a80',7)}
    oval(-aw*.42,al*.8,aw*.13,al*.34,'#ffffff50');g.restore();shape();g.lineWidth=9;g.strokeStyle=ink;g.stroke()
  },(air?.5:.24)+.05*sin(tt*2.2)-(ps.lean||0)*.4)
  const cap=(q,w,col)=>line(q,col,w)
  const limb=(A,E,H,w,bulge)=>{if(!w){cap([A,E,H],15,ink);return}
    const an=atan2(E[1]-A[1],E[0]-A[0]),len=hypot(E[0]-A[0],E[1]-A[1]),mx=A[0]*.45+E[0]*.55,my=A[1]*.45+E[1]*.55,mus=(d,cc)=>bulge&&at(mx,my,1,()=>oval(0,0,len*.44+d,w*(.5+.36*bulge)+d,cc),an)
    cap([A,E,H],w+17,ink);mus(8,ink);cap([A,E,H],w,limbCol);mus(0,limbCol);if(bulge)at(mx,my,1,()=>path([[-len*.18,w*.16],[0,w*.44,len*.2,w*.14]],null,6,ink),an)}
  // hind legs, then the small middle pair
  ;(ps.f||[[-58,0],[58,0]]).forEach(([fx,fy],i)=>{const s=i?1:-1,A=[s*B.tw*.45,-296],H=[fx,fy-9],E=[(A[0]+H[0])/2+s*(ps.drop?20:46),(A[1]+H[1])/2-34]
    limb(A,E,H,B.leg,B.m*.5);path([[fx-14,fy+2],[fx-16,fy-24,fx+6,fy-22],[fx+36,fy-18,fx+36,fy+2],[fx-14,fy+2]],c.shoes||ink,c.shoes?7:3,ink)})
  for(const s of [-1,1])line([[s*(B.tw-8),-318],[s*(B.tw+44),-318+6*sin(tt*3+s)],[s*(B.tw+52),-262+10*sin(tt*3+s)]],ink,12)
  // chest
  const hands=ps.h.map(([x,y])=>[x+(abs(x)>70?(x<0?-1:1)*(B.tw-50)*.7:0),y])
  const arm=i=>{const s=i?1:-1,A=[s*(B.tw-8),sy+18],H=hands[i];let E
    if(a.pose==='flex')E=[A[0]+s*92,A[1]-2];else if(['point','push','run','think','facepalm','hold','carry','bite'].includes(a.pose))E=elbow(A[0],A[1],H[0],H[1],80,(x,y)=>y);else E=elbow(A[0],A[1],H[0],H[1],80,(x,y)=>s*x)
    limb(A,E,H,B.arm,B.m);const r=15+B.arm*.2,hc=ex.has('gloves')?acc:B.arm?limbCol:ink;oval(H[0],H[1],r,r,hc,8)
    if(i&&a.item)at(H[0],H[1],1,()=>{a.item(K);oval(0,6,r*.8,r*.62,hc,7)})}
  const inFront=ps.front||['think','hold','shock','facepalm','arms','push','sit','tired','flex','hips','bite','full'].includes(a.pose)
  if(ex.has('cape'))path([[-B.tw,sy],[-B.tw-90,sy+120,-B.tw-70-K.sway*2,-110],[0,-80,B.tw+40-K.sway*2,-116],[B.tw+30,sy+110,B.tw,sy]],acc,9,ink)
  if(!inFront){arm(0);arm(1)}
  line([[0,sy+10],[K.hx*.6,-410]],ink,38);line([[0,sy+10],[K.hx*.6,-410]],body,21)
  oval(0,sy+44,B.tw+4,B.th,body,9);if(B.m)path([[-B.tw*.62,sy+44],[-B.tw*.28,sy+66,0,sy+46],[B.tw*.28,sy+66,B.tw*.62,sy+44]],null,7,'#00000048')
  for(let i=-2;i<3;i++)line([[i*B.tw*.24,sy-8+abs(i)*5],[i*B.tw*.28,sy-24+abs(i)*7]],stripe,8)
  if(ex.has('belt')){box(-B.tw*.8,sy+88,B.tw*1.6,20,6,acc,7)}
  if(ex.has('scarf')){path([[-46,sy-14],[0,sy+18,46,sy-14],[44,sy+16],[0,sy+42,-44,sy+16]],acc,8,ink);path([[-34,sy+16],[-60+K.sway,sy+60,-52+K.sway*2,sy+104],[-18+K.sway*2,sy+100],[-22,sy+50,-10,sy+26]],acc,8,ink)}
  // head
  at(K.hx,K.headY,1,()=>{
    for(const s of [-1,1]){const q=sin(tt*3+s)*8;line([[s*30,-78],[s*46,-150,s*96+q,-172]],ink,9);for(let i=0;i<4;i++){const u=.45+i*.17,x=s*(30+66*u)+q*u,y=-78-104*u+22*u*u;line([[x,y],[x-s*4,y-24]],ink,5);line([[x,y],[x+s*18,y+10]],ink,5)}}
    oval(0,0,96,90,skin,9);g.save();g.beginPath();g.ellipse(0,0,92,86,0,0,7);g.clip();oval(-140,34,92,130,'#00000012');g.restore()
    face(K,m,ex,front);at(front?-14:-44,24,.86,()=>lips(K,m,mouth,front,false))
    at(front?14:34,52,1,()=>{const L=ps.nose?190:150;path([[-15,-13],[L*.5,-11],[L,-1],[L,3],[L*.5,11],[-15,15],[-30,1,-15,-13]],c.nose||'#3b4675',8,ink);line([[4,-3],[L*.45,-3]],'#ffffff50',5);if(belly>.05||a.pose==='bite')path([[L-2,4],[L-13,24,L-2,28],[L+9,24,L-2,4]],'#e23b3b',5,ink)},ps.nose||(front?.3:.1)+.04*sin(tt*5))
    for(const n of ex)if(n!=='beard'&&(parts.extra[n]||EXTRA[n]))(parts.extra[n]||EXTRA[n])(K)
  },(ps.tilt||0)+(a.tilt||0)+sin(tt*1.3)*.03)
  if(inFront){arm(0);arm(1)}
  g.restore()
}
