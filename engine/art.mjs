// Drawing library. Virtual frame 1920x1080. Every function draws around (0,0) unless noted.
export const INK='#1f1b2e', W=1920, H=1080
const {sin,cos,PI,abs,min,max}=Math
export const clamp=(x,a=0,b=1)=>max(a,min(b,x))
export const ease=u=>{u=clamp(u);return u*u*(3-2*u)}
export const pop=u=>{u=clamp(u);return 1+(u-1)**3*2.7+(u-1)**2*1.7}
export const FONT='Cartoon, "Segoe UI", Arial, "Noto Sans", sans-serif'
export function P(g){ // pen helpers bound to a context
  const fs=(c,w=0,s=INK)=>{if(c){g.fillStyle=c;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=s;g.stroke()}}
  const o={g,
    oval(x,y,a,b,c,w=0){g.beginPath();g.ellipse(x,y,abs(a),abs(b),0,0,7);fs(c,w)},
    box(x,y,a,b,r,c,w=0){g.beginPath();g.roundRect(x,y,a,b,r);fs(c,w)},
    poly(p,c,w=0){g.beginPath();p.forEach(a=>g.lineTo(a[0],a[1]));g.closePath();fs(c,w)},
    path(d,c,w=0,s=INK){g.beginPath();for(const a of d)a.length==2?g.lineTo(...a):a.length==4?g.quadraticCurveTo(...a):g.bezierCurveTo(...a);fs(c,w,s)},
    line(p,c=INK,w=8){g.beginPath();p.forEach(a=>a.length==2?g.lineTo(...a):g.quadraticCurveTo(...a));g.lineWidth=w;g.strokeStyle=c;g.stroke()},
    at(x,y,s,f,r=0,sy=s){if(!s||!sy)return;g.save();g.translate(x,y);g.rotate(r);g.scale(s,sy);f();g.restore()},
    alpha(a,f){g.save();g.globalAlpha*=clamp(a);f();g.restore()},
    grad(y0,y1,...c){const q=g.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1||1),k));return q},
    text(s,x,y,n,c='#fff',w=0,al='center'){g.font=`${n}px ${FONT}`;g.textAlign=al;g.textBaseline='middle';if(w){g.lineWidth=w;g.strokeStyle=INK;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)},
    wrap(s,maxW,n){g.font=`${n}px ${FONT}`;const out=[];let l='';for(const k of String(s).split(/\s+/)){const q=l?l+' '+k:k;if(l&&g.measureText(q).width>maxW){out.push(l);l=k}else l=q}if(l)out.push(l);return out},
    para(s,x,y,maxW,n,c,w=0,maxLines=3){let L=o.wrap(s,maxW,n);while((L.length>maxLines||L.some(l=>g.measureText(l).width>maxW))&&n>26){n-=4;L=o.wrap(s,maxW,n)}L.forEach((l,i)=>o.text(l,x,y+(i-(L.length-1)/2)*n*1.22,n,c,w));return n}
  };return o}

// ---------- characters: feet at (0,0), about 640 tall ----------
const HANDS={
  stand:t=>[[-128,-150],[128,-150]], walk:t=>[[-110+50*sin(t*9),-165],[110+50*sin(t*9),-165]],
  point:t=>[[-120,-160],[232,-352+6*sin(t*5)]], think:t=>[[10,-205],[62,-352]],
  cheer:t=>[[-190,-560+18*sin(t*10)],[190,-560-18*sin(t*10)]], shock:t=>[[-142,-392],[142,-392]],
  hold:t=>[[-62,-232],[62,-232]], shrug:t=>[[-205,-300],[205,-300]],
  wave:t=>[[-125,-150],[205+26*sin(t*9),-540]], arms:t=>[[52,-222],[-52,-222]], facepalm:t=>[[-120,-150],[40,-430]]}
const MOOD={ // brow angle, brow lift, eye openness, mouth
  neutral:[0,0,1,'flat'],happy:[-.05,8,1,'smile'],laugh:[-.1,16,0,'grin'],sad:[-.35,4,.8,'frown'],shock:[0,34,1.35,'o'],
  scared:[-.35,26,1.3,'wavy'],angry:[.42,-10,.8,'frown'],smug:[.18,6,.55,'smirk'],sleepy:[0,-4,.28,'flat'],think:[.12,14,.95,'side'],love:[-.1,16,1,'grin']}
export const HAIR=['spiky','short','bob','long','curly','bun','ponytail','bald','buzz','cap']
export const POSES=Object.keys(HANDS), MOODS=Object.keys(MOOD)
export function person(g,c,a,t,mouth=0){
  const p=P(g),{oval,box,path,line,at}=p,skin=c.skin||'#f3c7a1',top=c.color||'#ff7a3d',hc=c.hairColor||'#33273f',hair=c.hair||'short'
  const seed=[...(a.id||'x')].reduce((s,k)=>s+k.charCodeAt(0),0),tt=t+seed*.37
  const m=MOOD[a.mood]||MOOD.neutral,dir=a.face==='left'?-1:a.face==='front'?0:1,walking=a.pose==='walk'
  const breathe=sin(tt*2.4)*3,bob=walking?-abs(sin(t*9))*12:0
  oval(0,2,125,20,'#1f1b2e30')
  // legs
  const pants=c.pants||'#3b4a73'
  for(const d of [-1,1]){const k=walking?sin(t*9)*d*52:0,lift=walking?max(0,cos(t*9)*d)*26:0
    line([[d*38,-150+bob],[d*40+k*.4,-80,d*42+k,-24-lift]],INK,60);line([[d*38,-150+bob],[d*40+k*.4,-80,d*42+k,-26-lift]],pants,44)
    box(d*42+k-36+(dir||d)*13,-36-lift,74,38,[20,20,8,8],c.shoes||'#fff4e2',7)}
  g.save();g.translate(0,bob)
  const hands=(HANDS[a.pose]||HANDS.stand)(tt),flip=dir<0?-1:1
  const arm=(i)=>{let [hx,hy]=hands[i];hx*=flip;const s=(i?1:-1)*flip,sx=s*78,sy=-292+breathe
    const ex=(sx+hx)/2+s*46,ey=(sy+hy)/2+26;line([[sx,sy],[ex,ey,hx,hy]],INK,54);line([[sx,sy],[ex,ey,hx,hy]],top,38)
    oval(hx,hy,27,26,skin,7)}
  const front=['think','hold','arms','facepalm','shock'].includes(a.pose)
  if(!front){arm(0);arm(1)}
  // torso
  path([[-82,-318+breathe],[0,-346+breathe,82,-318+breathe],[104,-230,96,-128],[0,-112,-96,-128],[-104,-230,-82,-318+breathe]],top,8)
  path([[34,-334+breathe],[60,-330+breathe,79,-315+breathe],[100,-230,92,-131],[70,-125,46,-123],[54,-230,34,-334+breathe]],'#0000001c')
  const o=c.outfit||'tee'
  if(o==='hoodie'){path([[-58,-326],[0,-262,58,-326]],null,8);box(-50,-190,100,48,16,'#00000022');for(const d of [-1,1])line([[d*20,-296],[d*22,-250]],'#fff',6)}
  if(o==='suit'){path([[-34,-332],[0,-230],[34,-332]],'#fff',6);path([[-10,-318],[10,-318],[15,-248],[0,-226],[-15,-248]],c.accent||'#d8443c',5)}
  if(o==='coat'){path([[-26,-334],[0,-130],[26,-334]],c.accent||'#7fc4d8',6);for(const y of [-230,-190])oval(-46,y,6,6,INK)}
  if(o==='dress'){path([[-92,-190],[-140,-84],[0,-60,140,-84],[92,-190]],top,8)}
  if(o==='tee'){box(-60,-236,120,26,8,c.accent||'#ffffff55')}
  // head
  const hx=dir*8,hy=-438+breathe*1.4;g.translate(hx,hy);g.rotate((a.tilt||0)+sin(tt*1.3)*.02+(m[3]==='frown'&&a.mood==='sad'?.05*flip:0))
  const back={long:()=>path([[-128,-40],[-150,90,-120,150],[0,170,120,150],[150,90,128,-40]],hc,8),
    ponytail:()=>path([[-90*flip,-70],[-230*flip,-80,-205*flip,90],[-150*flip,60,-100*flip,10]],hc,8),
    bob:()=>path([[-130,-50],[-152,60,-118,98],[0,118,118,98],[152,60,130,-50]],hc,8),
    bun:()=>oval(0,-140,50,44,hc,8)}[hair];back&&back()
  for(const d of [-1,1])oval(d*118,14,22,28,skin,7)
  g.beginPath();g.roundRect(-118,-112,236,222,[104,104,92,92]);g.fillStyle=skin;g.fill();g.lineWidth=8;g.strokeStyle=INK;g.stroke()
  g.save();g.clip();g.fillStyle='#00000012';g.beginPath();g.ellipse(-flip*150,20,90,170,0,0,7);g.fill();g.restore()
  // hair front
  if(hair==='spiky')path([[-126,-20],[-140,-86],[-104,-80],[-96,-142],[-52,-112],[-26,-166],[14,-118],[58,-158],[74,-108],[122,-122],[114,-66],[128,-16],[92,-52],[56,-34],[20,-60],[-22,-36],[-62,-60],[-94,-30]],hc,8)
  if(hair==='short')path([[-124,-6],[-136,-128,-6,-136],[132,-134,124,-6],[108,-40,84,-58],[10,-30,-60,-66],[-104,-46,-124,-6]],hc,8)
  if(hair==='bob'||hair==='long')path([[-128,30],[-146,-134,0,-136],[146,-134,128,30],[116,-30,84,-62],[0,-34,-84,-62],[-116,-30,-128,30]],hc,8)
  if(hair==='bun'||hair==='ponytail')path([[-122,-6],[-126,-130,0,-130],[126,-130,122,-6],[70,-74,20,-82],[-70,-74,-122,-6]],hc,8)
  if(hair==='curly')for(const [x,y,r] of [[-112,-34,38],[-98,-88,44],[-46,-122,48],[14,-130,48],[70,-108,46],[110,-60,40]])oval(x,y,r,r*.92,hc,8)
  if(hair==='curly')path([[-104,-40],[-90,-118],[0,-140],[90,-110],[108,-44],[40,-76,-10,-70],[-60,-70,-104,-40]],hc)
  if(hair==='buzz')path([[-118,-24],[-120,-116,0,-116],[120,-116,118,-24],[90,-66,0,-68],[-90,-66,-118,-24]],hc,7)
  if(hair==='cap'){path([[-124,-32],[-122,-136,0,-136],[122,-136,124,-32]],c.accent||'#3f7de0',8);path([[flip*20,-40],[flip*150,-52,flip*196,-14],[flip*120,-18,flip*20,-20]],c.accent||'#3f7de0',8)}
  if(c.extra==='bow'){path([[60,-118],[20,-150],[24,-92]],'#ff5a86',7);path([[60,-118],[104,-146],[100,-88]],'#ff5a86',7);oval(61,-118,13,13,'#ff5a86',6)}
  // face
  const fx=dir*24,blink=(tt%3.9)<.12&&m[2]>.3,eye=blink?0:m[2]
  for(const d of [-1,1]){const ex=fx+d*48
    oval(ex+d*20,50,20,11,'#ff6b5a40')
    if(eye<.05)path([[ex-20,4],[ex,a.mood==='laugh'?-18:18,ex+20,4]],null,8)
    else{oval(ex,0,25,29*eye,'#fff',6);oval(ex+dir*8,2,11,min(14,24*eye),INK);oval(ex+dir*8+4,-4,4,4,'#fff')
      if(a.mood==='love')path([[ex,22],[ex-34,-4,ex-14,-18],[ex,-20,ex,-8],[ex,-20,ex+14,-18],[ex+34,-4,ex,22]],'#ff3d6e',4)}
    g.save();g.translate(ex,-44-m[1]);g.rotate(-d*m[0]);line([[-22,3],[0,-7,22,3]],c.browColor||(hc==='#ffffff'?'#8b8794':hc),10);g.restore()}
  path([[fx+dir*10-4,18],[fx+dir*28,34,fx+dir*4,36]],null,6)
  const mx=fx+dir*4,my=68,op=mouth
  if(op>.08){const h=8+op*30;g.beginPath();g.ellipse(mx,my,24+op*8,h,0,0,7);g.fillStyle='#5a1730';g.fill();g.save();g.clip();oval(mx,my+h,20,h*.7,'#ff7088');box(mx-30,my-h-6,60,12,2,'#fff');g.restore();g.beginPath();g.ellipse(mx,my,24+op*8,h,0,0,7);g.lineWidth=7;g.strokeStyle=INK;g.stroke()}
  else({flat:()=>line([[mx-20,my],[mx+20,my]]),smile:()=>line([[mx-32,my-6],[mx,my+24,mx+32,my-6]]),frown:()=>line([[mx-28,my+12],[mx,my-16,mx+28,my+12]]),
    grin:()=>path([[mx-38,my-12],[mx+38,my-12],[mx+30,my+34,mx,my+34],[mx-30,my+34,mx-38,my-12]],'#fff',7),o:()=>oval(mx,my+6,18,24,'#5a1730',7),
    wavy:()=>line([[mx-32,my],[mx-20,my-14,mx-10,my],[mx,my+14,mx+10,my],[mx+20,my-14,mx+32,my]]),smirk:()=>line([[mx-22,my+4],[mx+6,my+14,mx+32,my-12]]),side:()=>line([[mx-6,my+2],[mx+12,my-6,mx+26,my+2]])}[m[3]])()
  if(c.extra==='glasses'){for(const d of [-1,1]){g.beginPath();g.roundRect(fx+d*48-34,-30,68,60,20);g.lineWidth=8;g.strokeStyle=INK;g.stroke();g.fillStyle='#cfeaff40';g.fill()}line([[fx-14,-2],[fx+14,-2]],INK,8)}
  if(c.extra==='beard')path([[-114,30],[-104,130,0,142],[104,130,114,30],[60,56,mx+36,my-18],[mx,my-34,mx-36,my-18],[-60,56,-114,30]],hc,7),op>.08?oval(mx,my,20,6+op*18,'#5a1730',5):line([[mx-18,my],[mx,my+10,mx+18,my]],'#fff',6)
  if(a.mood==='scared'||a.sweat)path([[flip*96,-66],[flip*76,-30,flip*96,-24],[flip*116,-30,flip*96,-66]],'#7fd3ff',5)
  g.restore()
  g.save();g.translate(0,bob);if(front){arm(0);arm(1)}g.restore()
}

// ---------- icons: about 400 px, centred ----------
export const icons={}
const I=(n,f)=>n.split(' ').forEach(k=>icons[k]=f)
I('book',(p)=>{p.path([[0,-110],[-90,-150,-190,-120],[-190,110],[-90,80,0,120]],'#fff8e8',9);p.path([[0,-110],[90,-150,190,-120],[190,110],[90,80,0,120]],'#fff8e8',9);for(let i=0;i<4;i++)for(const d of [-1,1])p.line([[d*40,-70+i*42],[d*150,-88+i*42]],'#b9b2c9',7)})
I('pencil',(p)=>p.at(0,0,1,()=>{p.box(-30,-170,60,48,12,'#ff7b93',9);p.box(-30,-130,60,210,2,'#ffc53a',9);p.poly([[-30,80],[30,80],[0,160]],'#ffe3bd',9);p.poly([[-11,130],[11,130],[0,160]],INK)},.6))
I('phone',(p)=>{p.box(-95,-180,190,360,32,'#2c2940',9);p.box(-76,-148,152,284,10,'#6bd3ff');p.box(-52,-110,104,60,14,'#fff');p.box(-52,-30,104,60,14,'#ffffffaa')})
I('laptop computer',(p)=>{p.box(-160,-140,320,210,18,'#2c2940',9);p.box(-138,-118,276,166,6,'#63c8f5');p.line([[-90,20],[-30,-40],[20,-10],[90,-80]],'#fff',12);p.path([[-200,74],[200,74],[222,116],[-222,116]],'#d5d2e2',9)})
I('money cash',(p)=>{for(const i of [2,1,0]){p.box(-180+i*10,-90-i*22+30,350,170,14,['#58c777','#49b368','#3a9c58'][i],9)}p.oval(-5,25,52,52,'#dff7d9',8);p.text('$',-5,28,74,INK)})
I('coin',(p,t)=>{const s=abs(cos(t*2.4))*.8+.2;p.at(0,0,s,()=>{p.oval(0,0,140,140,'#ffc531',10);p.oval(0,0,104,104,'#ffdc6a',7);p.text('$',0,6,130,'#b9790a')},0,1)})
I('clock time',(p,t)=>{p.oval(0,0,160,160,'#ff6a4d',10);p.oval(0,0,126,126,'#fff',8);for(let i=0;i<12;i++)p.at(0,0,1,()=>p.line([[0,-110],[0,-94]],INK,8),i*PI/6);p.at(0,0,1,()=>p.line([[0,0],[0,-62]],INK,14),t*.4);p.at(0,0,1,()=>p.line([[0,0],[0,-90]],INK,9),t*4);p.oval(0,0,12,12,INK)})
I('brain',(p)=>{for(const d of [-1,1]){p.path([[0,-120],[d*60,-170,d*110,-120],[d*190,-100,d*165,-20],[d*200,50,d*130,90],[d*70,150,0,115]],'#ff9db5',9);p.line([[d*40,-80],[d*90,-60,d*70,-10]],INK,8);p.line([[d*130,-30],[d*80,30,d*110,60]],INK,8);p.line([[d*30,30],[d*60,60,d*30,90]],INK,8)}p.line([[0,-120],[0,115]],INK,8)})
I('heart love',(p,t)=>p.at(0,0,1+.06*sin(t*7),()=>p.path([[0,150],[-220,10,-150,-100],[-70,-180,0,-70],[70,-180,150,-100],[220,10,0,150]],'#ff476f',10)))
I('star',(p)=>p.poly(Array.from({length:10},(_,i)=>[sin(i*PI/5)*(i%2?78:175),-cos(i*PI/5)*(i%2?78:175)]),'#ffc93c',10))
I('bulb idea',(p,t)=>{for(let i=0;i<8;i++)p.at(0,-30,1,()=>p.line([[0,-165],[0,-195-8*sin(t*8)]],'#ffb300',12),i*PI/4+PI/8);p.path([[-46,80],[-50,40,-90,10],[-140,-60,-100,-110],[0,-200,100,-110],[140,-60,90,10],[50,40,46,80]],'#ffe066',10);p.box(-46,80,92,60,12,'#a9a6ba',9);p.line([[-44,110],[44,110]],INK,7)})
I('key',(p)=>p.at(0,0,1,()=>{p.oval(-95,0,75,75,'#ffc531',10);p.oval(-95,0,32,32,'#fff4e2',8);p.box(-25,-20,205,40,8,'#ffc531',9);p.box(100,16,26,46,4,'#ffc531',8);p.box(146,16,26,36,4,'#ffc531',8)},-.5))
I('lock',(p)=>{p.path([[-70,-20],[-80,-160,0,-160],[80,-160,70,-20]],null,34);p.path([[-70,-20],[-80,-160,0,-160],[80,-160,70,-20]],null,18,'#c7c4d6');p.box(-115,-30,230,180,26,'#ffb52e',10);p.oval(0,45,22,22,INK);p.box(-9,50,18,50,6,INK)})
I('door',(p)=>{p.box(-115,-180,230,360,8,'#8a5534',10);p.box(-88,-152,176,130,8,'#a66b45',7);p.box(-88,12,176,140,8,'#a66b45',7);p.oval(74,-2,14,14,'#ffc531',6)})
I('gift',(p)=>{p.box(-140,-40,280,190,12,'#ff5a6e',10);p.box(-160,-90,320,66,12,'#ff7f8d',10);p.box(-26,-90,52,240,0,'#ffd34d',8);for(const d of [-1,1])p.path([[0,-92],[d*130,-200,d*110,-110],[d*70,-84,0,-92]],'#ffd34d',9)})
I('food burger',(p)=>{p.path([[-160,-20],[-150,-150,0,-150],[150,-150,160,-20]],'#f5a742',10);for(const [x,y] of [[-70,-90],[0,-115],[70,-88],[-30,-65],[36,-62]])p.oval(x,y,9,6,'#fff3d6');p.path([[-170,-20],[-120,24,-80,-8],[-30,30,10,-8],[70,30,100,-8],[140,20,170,-20]],'#66c04b',8);p.box(-162,8,324,56,24,'#74402b',9);p.box(-156,66,312,60,26,'#f5a742',10)})
I('noodles pho',(p,t)=>{for(const x of [-60,0,60])p.line([[x,-100],[x+22*sin(t*3+x),-140,x,-180]],'#ffffffcc',12);p.oval(0,-40,180,48,'#f8dfa8',9);for(let i=0;i<5;i++)p.line([[-120+i*50,-40],[-95+i*50,-70,-70+i*50,-38]],'#fff',10);p.oval(50,-50,30,13,'#6cc24a',5);p.path([[-180,-40],[-150,130,0,135],[150,130,180,-40],[0,40,-180,-40]],'#e6483d',10)})
I('coffee cup',(p,t)=>{for(const x of [-40,30])p.line([[x,-90],[x+20*sin(t*3+x),-130,x,-170]],'#ffffffcc',12);p.path([[90,-30],[190,-40,170,50],[140,90,80,80]],null,24);p.box(-120,-70,220,210,40,'#fff4e2',10);p.oval(-10,-62,104,22,'#6b3d24',8)})
I('apple',(p)=>{p.path([[0,-80],[-160,-140,-150,20],[-110,170,0,130],[110,170,150,20],[160,-140,0,-80]],'#f0463c',10);p.line([[0,-80],[4,-130,34,-160]],INK,12);p.path([[10,-110],[60,-180,120,-140],[80,-90,10,-110]],'#6cc24a',8)})
I('trophy win',(p)=>{for(const d of [-1,1])p.path([[d*90,-120],[d*200,-130,d*160,-20],[d*130,20,d*70,20]],null,20);p.path([[-110,-160],[110,-160],[120,20,0,60],[-120,20,-110,-160]],'#ffc531',10);p.box(-20,55,40,60,0,'#e09d12',9);p.box(-85,110,170,46,10,'#8a5534',10)})
I('calendar',(p)=>{p.box(-150,-120,300,280,20,'#fff',10);p.box(-150,-120,300,76,20,'#ff5a4d',10);for(const x of [-80,80])p.box(x-12,-155,24,66,10,'#a9a6ba',8);for(let r=0;r<3;r++)for(let c=0;c<4;c++)p.box(-118+c*62,-18+r*56,44,38,8,r==1&&c==2?'#ffc531':'#dcd8ea')})
I('letter mail',(p)=>{p.box(-180,-115,360,240,14,'#fff4e2',10);p.path([[-180,-110],[0,40],[180,-110]],null,9);p.oval(0,20,30,30,'#f0463c',7)})
I('map',(p)=>{p.poly([[-190,-110],[-65,-150],[65,-110],[190,-150],[190,110],[65,150],[-65,110],[-190,150]],'#cdebb0',10);p.line([[-65,-150],[-65,110]],'#7aa95f',6);p.line([[65,-110],[65,150]],'#7aa95f',6);p.line([[-150,90],[-60,0,20,40],[70,70,120,-40]],'#f0463c',10);p.path([[120,-40],[70,-110,120,-120],[170,-110,120,-40]],'#f0463c',7)})
I('globe earth',(p)=>{p.oval(0,0,165,165,'#4db4ee',10);p.path([[-120,-90],[-40,-150,10,-110],[0,-40,-60,-20],[-70,60,-110,20],[-150,-30,-120,-90]],'#6cc24a',7);p.path([[40,-20],[130,-50,140,30],[90,130,50,90],[60,30,40,-20]],'#6cc24a',7)})
I('rocket',(p,t)=>{p.path([[-36,110],[0,210+20*sin(t*30),36,110]],'#ffb52e',8);for(const d of [-1,1])p.path([[d*60,30],[d*130,70,d*110,140],[d*60,110]],'#f0463c',9);p.path([[0,-200],[90,-100,64,110],[-64,110],[-90,-100,0,-200]],'#fff',10);p.oval(0,-50,34,34,'#63c8f5',9)})
I('car',(p,t)=>{p.path([[-200,40],[-200,-20,-130,-30],[-90,-120,0,-120],[80,-120,120,-30],[210,-20,205,50],[-200,50]],'#ff5a4d',10);p.path([[-95,-34],[-70,-92,-8,-94],[-8,-34]],'#bfe9ff',7);p.path([[16,-34],[16,-94],[60,-92,88,-34]],'#bfe9ff',7);for(const x of [-110,115]){p.oval(x,56,46,46,INK);p.at(x,56,1,()=>{p.oval(0,0,20,20,'#d5d2e2');p.line([[-18,0],[18,0]],INK,5)},t*9)}})
I('house home',(p)=>{p.box(-130,-40,260,190,6,'#ffe9c9',10);p.poly([[-170,-30],[0,-170],[170,-30]],'#e4543f',10);p.box(-30,40,70,110,6,'#8a5534',8);p.box(-104,-8,54,54,6,'#8fd8ff',7);p.box(62,-8,54,54,6,'#8fd8ff',7)})
I('sun',(p,t)=>{for(let i=0;i<10;i++)p.at(0,0,1,()=>p.poly([[-20,-125],[20,-125],[0,-190]],'#ffb52e',7),i*PI/5+t*.4);p.oval(0,0,105,105,'#ffd34d',10)})
I('moon',(p)=>p.path([[40,-160],[-160,-130,-130,30],[-90,180,90,130],[-40,100,-40,-20],[-40,-110,40,-160]],'#ffe27a',10))
I('fire',(p,t)=>{const k=10*sin(t*12);p.path([[0,-190],[130,-60+k,115,60],[90,170,0,165],[-100,165,-115,50],[-110,-30,-50,-70],[-40,-20,-10,-30],[10,-110,0,-190]],'#ff6a2b',10);p.path([[4,-40],[70,30+k,50,90],[30,150,-6,148],[-60,140,-52,70],[-20,50,4,-40]],'#ffd34d',7)})
I('search magnifier',(p)=>{p.line([[60,60],[160,160]],INK,56);p.line([[64,64],[156,156]],'#8a5534',36);p.oval(-30,-30,115,115,'#bfe9ff',22);p.line([[-90,-50],[-70,-96,-24,-100]],'#fff',14)})
I('warning danger',(p)=>{p.path([[0,-160],[185,140],[-185,140]],'#ffc531',14);p.box(-15,-70,30,120,12,INK);p.oval(0,92,18,18,INK)})
I('check yes',(p)=>{p.oval(0,0,160,160,'#49b368',10);p.line([[-74,6],[-20,62],[80,-58]],'#fff',36)})
I('cross no',(p)=>{p.oval(0,0,160,160,'#f0463c',10);p.line([[-58,-58],[58,58]],'#fff',36);p.line([[58,-58],[-58,58]],'#fff',36)})
I('question',(p)=>{p.oval(0,0,160,160,'#8a5be8',10);p.text('?',0,10,230,'#fff')})
I('crown',(p)=>{p.poly([[-160,100],[-180,-90],[-80,0],[0,-150],[80,0],[180,-90],[160,100]],'#ffc531',10);for(const x of [-90,0,90])p.oval(x,60,18,18,'#f0463c',6)})
I('robot',(p,t)=>{p.line([[0,-110],[0,-160]],INK,10);p.oval(0,-170,18,18,sin(t*6)>0?'#f0463c':'#ffb0a8',7);p.box(-130,-110,260,190,36,'#b8c6dc',10);p.box(-96,-70,192,96,30,'#2c2940',7);for(const d of [-1,1])p.oval(d*44,-22,18,(t%3)<.12?3:22,'#6bf0ff');p.box(-70,90,140,70,18,'#94a5c0',10);p.line([[-40,52],[40,52]],INK,8)})
I('cat',(p)=>{for(const d of [-1,1])p.poly([[d*130,-20],[d*120,-160],[d*30,-100]],'#f5a742',10);p.oval(0,10,145,125,'#f5a742',10);for(const d of [-1,1]){p.oval(d*52,-6,16,24,INK);p.line([[d*70,44],[d*150,36]],INK,6);p.line([[d*70,58],[d*146,70]],INK,6);p.line([[0,46],[d*14,74,d*36,58]],INK,8)}p.poly([[-14,30],[14,30],[0,46]],'#ff7b93',5)})
I('ghost',(p,t)=>{const k=8*sin(t*5);p.path([[-120,140],[-130,-170,0,-170],[130,-170,120,140],[90,100+k,60,140],[30,100-k,0,140],[-30,100+k,-60,140],[-90,100-k,-120,140]],'#fff',10);for(const d of [-1,1])p.oval(d*44,-40,18,28,INK);p.oval(0,34,20,26,INK)})
I('camera',(p)=>{p.box(-70,-130,110,60,14,'#2c2940',9);p.box(-180,-90,360,230,30,'#44405e',10);p.oval(0,26,84,84,'#d5d2e2',9);p.oval(0,26,56,56,'#63c8f5',8);p.oval(-18,6,14,14,'#fff');p.oval(134,-50,16,16,'#f0463c',5)})
I('vending machine',(p,t)=>{p.box(-130,-200,260,400,20,'#e4483f',10);p.box(-104,-172,150,260,10,'#d9f3ff',8);for(let r=0;r<4;r++)for(let c=0;c<3;c++)p.box(-92+c*46,-158+r*62,32,42,8,['#ffc531','#58c777','#8a5be8','#ff7b93'][(r+c)%4],5);for(let i=0;i<3;i++)p.oval(88,-130+i*44,14,14,sin(t*5+i)>0?'#ffe066':'#fff',5);p.box(-90,118,130,50,8,INK)})
I('remote',(p,t)=>p.at(0,0,1,()=>{p.box(-62,-180,124,360,34,'#3a3654',10);p.oval(0,-124,24,24,sin(t*8)>0?'#ff6a5a':'#c4362c',7);for(let r=0;r<4;r++)for(let c=0;c<2;c++)p.box(-42+c*46,-70+r*54,38,36,10,'#d5d2e2',5)},.35))
I('potion medicine',(p,t)=>{p.box(-34,-170,68,90,8,'#d9f3ff',9);p.box(-44,-190,88,34,10,'#8a5534',9);p.path([[-34,-84],[-150,40,-130,110],[-110,150,0,150],[110,150,130,110],[150,40,34,-84]],'#d9f3ff',10);p.path([[-120,50],[0,30+8*sin(t*4),120,50],[136,142,0,142],[-136,142,-120,50]],'#a35bf0');for(let i=0;i<4;i++)p.oval(-50+i*34,110-((t*40+i*30)%70),8,8,'#ffffffaa')})

// ---------- sets: drawn once per shot onto a cached layer ----------
const sky={day:['#7fd0ff','#e6f7ff'],sunset:['#ff9e6b','#ffe0a3'],night:['#1c2452','#4a4d8f']}
export const sets={}
const S=(n,f)=>sets[n]=f
function room(p,wall,wall2,floor){p.box(0,0,W,760,0,p.grad(0,760,wall,wall2));p.box(0,760,W,320,0,p.grad(760,1080,floor,floor));p.box(0,744,W,26,0,'#ffffff66',0);p.line([[0,772],[W,772]],INK,7)}
function win(p,x,y,w,h,tm){p.box(x-16,y-16,w+32,h+32,10,'#fff8ea',8);const g=p.g;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=p.grad(y,y+h,...sky[tm]);g.fillRect(x,y,w,h);if(tm==='night'){p.oval(x+w*.7,y+h*.28,28,28,'#ffe9a8');for(let i=0;i<14;i++)p.oval(x+(i*97)%w,y+(i*53)%(h*.7),3,3,'#fff')}else for(let i=0;i<3;i++)p.oval(x+w*(.2+i*.3),y+h*(.3+(i%2)*.14),50,20,'#ffffffcc');for(let i=0;i<5;i++)p.oval(x+i*w/4,y+h+10,w*.17,60,tm==='night'?'#26395a':'#7cc46a');g.restore();p.g.lineWidth=7;p.g.strokeStyle=INK;p.g.strokeRect(x,y,w,h);p.line([[x+w/2,y],[x+w/2,y+h]],'#fff8ea',12)}
function shelf(p,x,y,n=3){p.box(x,y,300,n*130+20,6,'#a9683f',8);for(let r=0;r<n;r++){p.box(x+16,y+16+r*130,268,112,0,'#7a4729');for(let i=0;i<8;i++){const h=62+((i*37+r*23)%36);p.box(x+24+i*32,y+128+r*130-h,28,h,3,['#ff6a4d','#ffc531','#4fb7a5','#6e8df0','#f59ab5'][(i+r)%5],4)}}}
const plant=(p,x,y,s=1)=>p.at(x,y,s,()=>{for(const a of [-.7,-.3,.1,.5,.8])p.at(0,-70,1,()=>p.path([[0,0],[-36,-80,0,-170],[36,-80,0,0]],'#4fae5a',7),a);p.path([[-56,-80],[56,-80],[42,0],[-42,0]],'#e07b4a',8)})
S('classroom',(p,tm)=>{room(p,'#ffe9b8','#ffd894','#c98d5b');p.box(560,110,800,390,10,'#8a5534',9);p.box(584,134,752,342,4,'#2f6b57');p.text('A B C   1+2=3',960,240,64,'#ffffffcc');p.line([[700,390],[800,310],[900,390],[700,390]],'#ffffffaa',7);p.line([[1010,350],[1220,350]],'#ffffffaa',7);p.box(1040,474,90,14,5,'#fff');win(p,110,150,320,360,tm);shelf(p,1530,330)
 for(const x of [330,1590])p.at(x,860,1,()=>{p.box(-170,-90,340,40,10,'#e6a65f',8);p.line([[-130,-50],[-140,60]],INK,18);p.line([[130,-50],[140,60]],INK,18)})})
S('bedroom',(p,tm)=>{room(p,'#b9cdf5','#d7e3ff','#b98a68');win(p,760,130,380,340,tm);p.box(70,560,560,250,30,'#8a5534',9);p.box(90,540,150,90,30,'#fff',8);p.box(90,610,560,190,36,'#ff8a6b',9);p.box(90,610,560,60,30,'#ffd3b8',7);shelf(p,1540,360);p.box(1240,150,200,150,8,'#fff',8);p.at(1340,225,.32,()=>icons.rocket(p,0))})
S('livingroom',(p,tm)=>{room(p,'#ffd9c2','#ffe9da','#a9714d');win(p,180,140,420,350,tm);p.box(720,480,680,150,50,'#4fa3a0',9);p.box(690,590,740,190,40,'#5fbab5',9);for(const x of [780,1060])p.box(x,590,270,90,24,'#7bd0ca',7);p.box(900,150,320,210,8,'#fff',9);p.at(1060,258,.45,()=>icons.sun(p,0));plant(p,1620,800,1.5)})
S('kitchen',(p,tm)=>{room(p,'#fff1c9','#ffe7ad','#d6c7b0');win(p,800,140,360,260,tm);p.box(0,520,1300,260,6,'#6fb9a8',9);p.box(-10,490,1330,46,6,'#fff',9);for(let i=0;i<4;i++){p.box(40+i*320,570,270,180,8,'#86cdbc',7);p.box(150+i*320,590,50,12,6,INK)}for(const x of [80,430])p.box(x,120,280,220,8,'#6fb9a8',8);p.box(1440,220,330,570,22,'#e8f1f5',9);p.line([[1440,430],[1770,430]],INK,7);p.box(1470,300,16,90,8,INK);p.box(1470,470,16,140,8,INK);p.at(620,455,.35,()=>icons.apple(p,0))})
S('office',(p,tm)=>{room(p,'#cfe0ea','#e6f0f5','#7d8799');win(p,140,130,700,390,tm);p.box(1000,150,500,280,8,'#fff',9);p.line([[1050,380],[1160,300],[1260,330],[1430,200]],'#f0463c',12);plant(p,1720,800,1.5);p.box(980,600,560,34,8,'#b97a4a',8);p.line([[1020,634],[1020,800]],INK,18);p.line([[1500,634],[1500,800]],INK,18);p.at(1260,540,.5,()=>icons.laptop(p,0))})
S('shop',(p,tm,_c,sh)=>{room(p,'#ffe0ea','#fff0f4','#c7b6d8');for(let r=0;r<3;r++){p.box(120,150+r*190,1100,20,4,'#a9683f',7);for(let i=0;i<9;i++)p.box(150+i*118,62+r*190,80,88,12,['#ff6a4d','#ffc531','#4fb7a5','#6e8df0','#f59ab5'][(i*2+r)%5],7)}p.box(1320,520,520,280,10,'#e6a65f',9);p.box(1300,490,560,44,8,'#fff4e2',9);p.box(1500,400,170,96,10,'#44405e',8);p.box(1360,120,420,120,16,'#ff5a86',9);p.text((sh&&sh.sign)||'SHOP',1570,184,84,'#fff')})
S('lab',(p,tm)=>{room(p,'#c9efe8','#e4faf5','#8fa7b5');p.box(80,560,900,220,8,'#fff',9);p.box(60,530,940,42,6,'#7d9bb0',9);p.at(280,450,.42,()=>icons.potion(p,.4));p.at(520,450,.42,()=>icons.potion(p,1));p.at(780,460,.36,()=>icons.robot(p,1));p.box(1140,130,620,360,14,'#2c2940',10);p.line([[1180,330],[1300,330],[1350,220],[1420,410],[1480,300],[1720,300]],'#6bf0a0',12);p.box(200,120,520,240,10,'#fff',8);for(let i=0;i<3;i++)p.line([[240,170+i*60],[660,170+i*60]],'#b8c6dc',12)})
function outside(p,tm,ground){p.box(0,0,W,H,0,p.grad(0,800,...sky[tm]));if(tm==='night'){for(let i=0;i<70;i++)p.oval((i*271)%W,(i*131)%520,2+i%3,2+i%3,'#fff');p.at(1560,200,.55,()=>icons.moon(p,0))}else{p.oval(1580,190,86,86,tm==='sunset'?'#ff7a4d':'#ffe27a');for(const [x,y,s] of [[260,170,1],[820,120,.7],[1240,250,.8]])p.at(x,y,s,()=>{p.oval(0,0,120,40,'#ffffffdd');p.oval(-40,-34,60,46,'#ffffffdd');p.oval(40,-26,54,40,'#ffffffdd')})}p.box(0,760,W,320,0,ground);p.line([[0,760],[W,760]],INK,7)}
const tree=(p,x,y,s=1)=>p.at(x,y,s,()=>{p.box(-24,-160,48,170,8,'#8a5534',8);for(const [a,b,r] of [[-80,-210,90],[80,-210,90],[0,-290,110]])p.oval(a,b,r,r*.86,'#5cb85c',9);p.oval(0,-220,120,80,'#5cb85c')})
S('street',(p,tm)=>{outside(p,tm,'#8b8fa3');const lit=tm==='night';[[0,330,300,'#ffb38a'],[290,430,260,'#8fc7c0'],[540,270,330,'#ffd98a'],[860,390,300,'#b9a7e8'],[1150,300,320,'#ff9c9c'],[1460,410,460,'#9ccbea']].forEach(([x,y,w,c],k)=>{p.box(x,y,w,760-y,0,c,8);for(let r=0;r<3;r++)for(let i=0;i<3;i++)p.box(x+34+i*(w-90)/2.4,y+36+r*Math.min(110,(700-y)/3),46,58,4,lit&&(k+i+r)%3?'#ffe27a':'#dff3ff',6)});p.box(0,752,W,46,0,'#c9ccd9',7);for(let i=0;i<8;i++)p.box(40+i*260,930,150,18,4,'#fff')})
S('park',(p,tm)=>{outside(p,tm,'#86cf70');p.path([[700,1080],[860,860,820,764],[1000,764],[1080,880,1260,1080]],'#f0d9a8',7);tree(p,230,800,1.35);tree(p,1700,810,1.5);tree(p,1330,770,.8);p.box(420,690,300,26,8,'#b97a4a',7);p.box(420,630,300,26,8,'#b97a4a',7);p.line([[450,650],[450,790]],INK,14);p.line([[690,650],[690,790]],INK,14)})
S('schoolyard',(p,tm)=>{outside(p,tm,'#e0b888');p.box(360,300,1200,466,0,'#ffe0a0',9);p.poly([[320,304],[960,130],[1600,304]],'#e4543f',9);p.box(850,520,220,244,8,'#8a5534',9);for(const x of [430,620,1130,1320])p.box(x,390,130,130,6,tm==='night'?'#ffe27a':'#bfe9ff',8);p.at(960,240,.24,()=>icons.clock(p,2));tree(p,170,800,1.2);tree(p,1760,800,1.2)})
S('space',(p)=>{p.box(0,0,W,H,0,p.grad(0,H,'#120f33','#3b2570'));for(let i=0;i<150;i++)p.oval((i*271)%W,(i*389)%H,1+i%4,1+i%4,['#fff','#ffe9a8','#bfe9ff'][i%3]);p.oval(1540,260,150,150,'#ff9d6b',8);p.g.save();p.g.translate(1540,260);p.g.rotate(-.3);p.g.scale(1,.25);p.g.beginPath();p.g.arc(0,0,240,-.2,PI+.2);p.g.lineWidth=36;p.g.strokeStyle='#ffe0a3';p.g.stroke();p.g.restore();p.oval(960,1500,1500,640,'#a7a3c4',9);for(const [x,y,r] of [[400,980,70],[980,940,90],[1500,1000,60]])p.oval(x,y,r,r*.3,'#8a86ab',6)})
S('stage',(p)=>{p.box(0,0,W,H,0,p.grad(0,H,'#5b2a86','#2a1650'));for(const [x,c] of [[380,'#ffffff18'],[960,'#ffffff24'],[1540,'#ffffff18']])p.poly([[x-50,0],[x+50,0],[x+320,900],[x-320,900]],c);p.box(0,800,W,280,0,'#8a5534');p.line([[0,800],[W,800]],INK,8);for(const d of [0,1])for(let i=0;i<4;i++)p.box(d?W-60-i*56:i*56,-20,64,840-i*30,20,i%2?'#d0394a':'#b02a3c',7)})
S('plain',(p,tm,c)=>{c=c||'#ffd15c';p.box(0,0,W,H,0,c);p.oval(W/2,H*.95,W*.75,260,'#ffffff30')})
