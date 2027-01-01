import {scene,g,t,T,u,s,talk,who,I,W,RED,SUN,MINT,sky,city,burst,type,text,at,box,dot,ov,path,line,curve,back,out,e,c,mod,alpha,grad,speedLines,spark,star,clip} from '../engine/look.mjs'
const {sin,cos,min,max,abs}=Math
// ---------- do vat ----------
const steam=(x,y,z=1)=>{for(let i=0;i<3;i++){const q=mod(T*.7+i/3,1);alpha(.75*(1-q),()=>curve(x+(i-1)*34*z,y-q*90*z,x+(i-1)*34*z+22*z,y-30*z-q*90*z,x+(i-1)*34*z-22*z,y-60*z-q*90*z,x+(i-1)*34*z,y-90*z-q*90*z,9*z,'#ffffff'))}}
const bowl=(x,y,z=1,hot=true,r=0)=>at(x,y,z,()=>{
 ov(0,-62,104,26,'#f6d48a',8);for(let i=0;i<5;i++)curve(-78+i*34,-62,-60+i*34,-84,-40+i*34,-44,-22+i*34,-64,6,'#fff6dc')
 ov(-30,-68,30,11,'#b5533c',4);ov(34,-60,28,10,'#c9664a',4);dot(4,-74,8,'#3fae5a');dot(58,-70,7,'#3fae5a');dot(-62,-62,7,'#3fae5a')
 path('M-106 -62 Q-98 14 -44 20 H44 Q98 14 106 -62 Q0 -22 -106 -62Z','#fffdf3',8);path('M-92 -24 Q0 14 92 -24 L88 -12 Q0 26 -88 -12Z','#2f7fd0')
 box(-36,18,72,14,5,'#dfe9f2',7);if(hot)steam(0,-84)},r)
const pot=(x,y,z,lab,r=0)=>at(x,y,z,()=>{box(-130,-170,260,170,[10,10,40,40],grad(-130,0,130,0,'#e3ebf3','#a9b7c6'),10);box(-146,-190,292,30,14,'#cdd8e3',9);box(-178,-132,50,26,12,'#8796a6',8);box(128,-132,50,26,12,'#8796a6',8);box(-96,-150,22,110,11,'#ffffffaa');if(lab)text(lab,10,-78,64,W,16,I,'Sua',220)},r)
const truck=(x,y,z,spin=0,jolt=0,r=0)=>at(x,y,z,()=>{
 box(232,-452,700,366,18,'#f4f7fb',11);box(232,-170,700,44,0,'#2f7fd0');text('RAU SẠCH',582,-300,104,'#2f9e58',0,I,'Sua',600)
 path('M0 -92 V-214 Q6 -236 30 -244 L74 -372 Q82 -392 106 -392 H226 V-92Z','#2f7fd0',11);path('M52 -246 L92 -356 H196 V-246Z','#bfeeff',8);line(118,-340,84,-262,8,'#ffffffcc')
 box(-16,-122,262,40,10,'#56657a',9);dot(20,-168,23,'#fff3a8',8);line(212,-196,186,-196,8)
 for(const X of [122,690,826])at(X,-52,1,()=>{dot(0,0,64,'#2b3444',10);dot(0,0,30,'#cfd9e4',7);line(-22,0,22,0,7);line(0,-22,0,22,7)},spin)
},r)
const truckFront=(x,y,z)=>at(x,y,z,()=>{
 box(-250,-560,500,520,26,'#f4f7fb',12);box(-220,-400,440,350,34,'#2f7fd0',12);box(-184,-372,368,150,22,'#bfeeff',10);line(-120,-350,-160,-250,12,'#ffffffcc')
 for(const X of [-96,96]){dot(X,-292,34,W,7);dot(X+4*sin(T*40),-288,13,I)} // tai xe hoang hot
 ov(0,-244,24,16,'#5b1c2e',6);box(-110,-186,220,60,10,'#274f78',8);for(const X of [-164,164]){dot(X,-158,42,'#fff3a8',10);dot(X,-158,20,W)}
 box(-250,-112,500,58,14,'#56657a',10);text('CỨU!',0,-470,92,RED,0,I,'Sua',440);box(-216,-54,80,74,14,'#2b3444',9);box(136,-54,80,74,14,'#2b3444',9)})
const sack=(x,y,z,r=0)=>at(x,y,z,()=>{path('M-150 -110 Q-176 0 -142 104 Q0 130 142 104 Q176 0 150 -110 Q0 -84 -150 -110Z','#f0dcae',10);path('M-150 -110 L-176 -142 M150 -110 L176 -142',null,10);text('GẠO',0,-16,92,'#c0392b',0,I,'Sua',260);text('50 KG',0,62,66,I,0,I,'Sua',240)},r)
const table=(x,y,z=1,n)=>at(x,y,z,()=>{box(-190,-170,380,34,10,'#e2483d',9);line(-150,-136,-170,0,16);line(150,-136,170,0,16);if(n){box(-46,-262,92,90,12,W,8);text(n,0,-214,74,RED,0,I,'Sua',80)}})
const stool=(x,y,z=1)=>at(x,y,z,()=>{box(-64,-96,128,26,8,'#2f7fd0',8);line(-48,-70,-60,0,12);line(48,-70,60,0,12)})
const phone=(x,y,r=0,z=1)=>at(x,y,z,()=>{box(-40,-72,80,144,14,'#2b3444',8);box(-28,-56,56,104,6,'#8fe6ff');dot(0,-8,14,RED);alpha(mod(T*2+x,1)<.12?1:0,()=>spark(0,-90,70,W))},r)
const shadow=(x,y,rx)=>ov(x,y,rx,20,'#12284233')
// ---------- boi canh ----------
const street=(sp=10)=>{ sky(T,0,30);at(0,-90,1,()=>city(T*sp/100+6))
 box(-60,700,2040,120,0,'#efe0bd',9);box(-60,800,2040,340,0,'#74808f',9);for(let i=0;i<9;i++)box(i*260-60,936,140,18,6,'#fff6c8')}
const shop=(x=0)=>at(x,0,1,()=>{ // quan pho nhin tu ngoai
 box(40,250,760,540,10,'#ffe7b0',11);box(80,400,680,390,0,grad(0,400,0,790,'#b9683c','#e49a5b'),9)
 for(let i=0;i<4;i++)box(110+i*160,430,120,20,6,'#ffd28a');table(300,786,.8);table(600,786,.8)
 for(let i=0;i<8;i++)path(`M${30+i*98} 330 h98 v62 q-49 44 -98 0Z`,i%2?W:RED,8)
 box(120,176,600,124,22,'#c0392b',11);text('PHỞ MẸ MAI',420,240,92,SUN,14,I,'Sua',540)})
const inside=(night=false)=>{
 box(-40,-40,2000,860,0,night?grad(0,0,0,820,'#3b3f78','#6a5b92'):grad(0,0,0,820,'#fff1c9','#ffd596'));for(let i=0;i<14;i++)for(let j=0;j<4;j++)if((i+j)%2)box(i*150-20,420+j*96,150,96,0,night?'#ffffff12':'#ffffff55')
 box(-40,800,2000,340,0,night?'#4d3f63':'#d98c56',10);for(let i=0;i<8;i++)line(i*290-60,806,i*340-250,1090,5,'#00000018')
 box(1330,120,440,210,18,night?'#1d2350':'#9fe3ff',11);line(1550,124,1550,326,9);if(night){dot(1660,196,34,'#fff4aa');for(const [X,Y] of [[1390,170],[1450,250],[1500,160]])star(X,Y,10,W)}
 box(130,110,360,210,14,'#c0392b',10);text('PHỞ BÒ',310,178,80,SUN,10,I,'Sua',320);text('ngon như nhà',310,262,48,W,0,I,'Sua',320)}
const crowd=(list,y=1010)=>list.forEach(([id,x,mood,pose,face,z=1],i)=>at(x,y,z,()=>who(id,{mood,pose,face})))
// ---------- canh ----------
export const draws={
 bung:scene(()=>{ street(0);shop(20);shadow(1060,956,120);at(900+t*90,956,1.06,()=>who('mai',{mood:'happy',pose:'carry',item:()=>bowl(20,-22,.9)}));type('BƯNG PHỞ',1440,210,130,SUN,24,800) }),
 lao:scene(()=>{ sky(T,1,300);burst(960,470,'#ffffff30',T*.3);box(-60,760,2040,400,0,'#74808f',9);path('M860 760 L1060 760 L1500 1120 H420Z','#5f6a78');speedLines(T,26,1.4);const z=.5+1.25*e(u);truckFront(960+14*sin(T*45),800+300*e(u),z) }),
 gio:scene(()=>{ street(0);shop(-380);const a=c(t/.45),hit=t>.45,k=hit?max(0,1-(t-.45)*2.2):0;g.save();g.translate(22*k*sin(t*90),16*k*cos(t*80))
  shadow(620,956,130);at(600,956,1.25,()=>who('mai',{mood:hit?'neutral':'smug',pose:'point'}));truck(hit?842+6*k*sin(t*70):2000-1158*a,966,1.3,hit?0:-t*20,0,hit?.05*back((t-.45)/.2)*(1-c((t-1)/.35)):0)
  if(hit){at(930,466,back((t-.45)/.25)*(1-c((t-1.3)/.4)),()=>{spark(0,0,190,SUN,.2,12);spark(0,0,95,W,-.2)});type('KÍTTT!',1400,210,210,RED,30,900)}g.restore() }),
 im:scene(()=>{ inside();crowd([['co',330,'shock','shock','right',1.15],['chu',760,'shock','shock','right',1.3],['bac',1200,'scared','shock','left',1.15],['be',1590,'shock','shock','left',1.2]],1020);type('. . .',960,110,170,W,26,700) }),
 lo:scene(()=>{ sky(T,0,40);burst(1350,620,'#ffffff24',T*.1);at(620,1560,2.1,()=>who('mai',{mood:'scared',pose:'hold'}));bowl(1380,760+8*sin(T*5),2.5*back(t/.3),t<1.1);type('ĐỪNG NGUỘI NHA!',1440,990,100,SUN,22,800) }),
 nam:scene(()=>{ sky(T,1,40);const n=Math.round(10*e(t/.8));at(960,560,back(t/.3),()=>{box(-330,-270,660,560,30,W,12);box(-330,-270,660,130,[30,30,0,0],RED,12);for(const X of [-180,180])box(X-14,-310,28,86,14,I);text(n?`${n}`:'0',0,20,250,I,0,I,'Sua',600);text('năm trước'.toUpperCase(),0,210,92,RED,0,I,'Sua',600)},.03*sin(T*3));for(let i=0;i<4;i++)at(270+i*460,mod(T*210+i*260,1300)-100,1,()=>box(-60,-44,120,88,8,'#fffbed',7),T+i) }),
 run:scene(()=>{ inside();at(430,1000,1.1,()=>who('me',{mood:'happy',pose:'hips'}));shadow(1150,1002,90);at(1150+5*sin(T*38),1000,1.3,()=>who('mainho',{mood:'scared',pose:'hold'}));bowl(1150+12*sin(T*42),660+5*cos(T*50),1.1,true,.12*sin(T*30));for(let i=0;i<4;i++)dot(1040+i*72,760+mod(T*300+i*70,230),9,'#f6c65a',5);type('NGÀY 1',1540,430,150,SUN,26,620) }),
 noi:scene(()=>{ inside(true);at(360,1010,1.25,()=>who('me',{mood:'smug',pose:t<.9?'point':'hold',face:'right'}));const k=[['5 KG',.9],['20 KG',1.1],['60 KG',1.45]];k.forEach(([v,z],i)=>{const d=.15+i*.65,a=back((t-d)/.3);if(t>d)pot(760+i*400+i*i*18,980-(1-min(1,a))*260,z*a,v)});type('MỖI THÁNG NẶNG HƠN',1110,440,110,W,24,980) }),
 gao:scene(()=>{ inside();at(820,1010,1.35,()=>who('mai',{mood:'sleepy',pose:'hold',tilt:.12}));at(825,640+6*sin(T*3),1,()=>sack(0,0,1.15,.1+.03*sin(T*3)));for(let i=0;i<3;i++){const q=mod(T*.5+i/3,1);alpha(1-q,()=>text('Z',1110+q*150,420-q*220,70+50*q,W,14,I,'Sua',200))}type('3 NĂM SAU',1500,560,140,SUN,28,660) }),
 tu:scene(()=>{ inside();const open=s.draw==='tu2';shadow(1410,1010,210)
  at(1410,1010,1,()=>{box(-190,-680,380,680,22,'#d9f4f2',11);box(-160,-650,320,290,10,'#9fd6dd',7);box(-160,-330,320,300,10,'#9fd6dd',7);for(const X of [-100,-20,60])box(X,-440,54,78,8,['#58b368',RED,SUN][(X+100)/80],6);dot(-80,-82,42,'#58b368',7);dot(40,-82,42,'#ff9e62',7);if(!open){box(-190,-680,380,680,22,'#7fd8d0',11);line(-140,-430,-140,-250,18,W)}})
  at(680,1010,1.3,()=>who('mai',{mood:open?'shock':'happy',pose:open?'lift_one':'point'}));if(open)at(975,275+6*sin(T*9),1,()=>{box(-150,-250,300,470,22,'#7fd8d0',11);line(-104,-60,-104,90,18,W)},.16+.03*sin(T*8));type(open?'ỦA?':'7 NĂM SAU',open?1755:1010,open?600:190,open?130:130,SUN,24,open?280:400) }),
 tuong:scene(()=>{ inside();shadow(760,1010,140);at(760,1010,1.3,()=>who('mai',{mood:'happy',pose:'lift_one'}));at(895,172+8*sin(T*4),1,()=>table(0,150,1.15));bowl(820,142+8*sin(T*4),.7);bowl(980,142+8*sin(T*4),.7)
  at(1480,1010,1.15,()=>who('chu',{mood:'shock',pose:'shock',face:'left'}));type('AI CŨNG VẬY MÀ?',1500,210,100,W,22,680) }),
 homnay:scene(()=>{ sky(T,1,160);burst(960,540,'#ffffff3a',T*.25);at(960,540,back(t/.28)*(1+.05*u),()=>type('HÔM NAY',0,0,260,SUN,36,1700)) }),
 votay:scene(()=>{ street(0);shop(-420);truck(1290,800,.62);at(960,1000,1.2,()=>who('mai',{mood:'shock',pose:'carry',item:()=>bowl(20,-22,.85)}));[['co',250,'laugh','cheer','right'],['bac',520,'happy','cheer','right'],['chu',1400,'laugh','cheer','left'],['be',1690,'laugh','cheer','left']].forEach(([id,x,m,p,f],i)=>at(x,1120,1.1,()=>who(id,{mood:m,pose:p,face:f})));phone(350,560+10*sin(T*6),.2,1.2);phone(1560,540+10*cos(T*6),-.2,1.2);for(let i=0;i<18;i++)at(mod(i*223,1920),mod(T*260+i*97,1150)-40,1,()=>box(-12,-8,24,16,3,[RED,SUN,MINT,W][i%4]),T*3+i) }),
 manhnhat:scene(()=>{ sky(T,2,60);burst(960,620,'#ffe60040',T*.15);at(960,1290,1.65,()=>who('mai',{mood:'think',pose:'shrug'}));type('MẠNH NHẤT THẾ GIỚI',960,120,150,SUN,28,1700);for(const [X,r] of [[190,.15],[1730,-.15]])at(X,620,1.5*back(t/.35),()=>{path('M-70 -90 H70 L56 20 Q0 70 -56 20Z',SUN,9);box(-16,44,32,44,0,'#e5a91b',8);box(-54,84,108,30,8,'#8a5534',8);star(0,-26,30,W)},r) }),
 hoi:scene(()=>{ inside();at(640,1010,1.35,()=>who('mai',{mood:'think',pose:t<.9?'stand':'shrug',face:'right'}));at(1390,1010,1.2,()=>who('me',{mood:'neutral',pose:'hold',face:'left'}));pot(1390,1016,1.15) }),
 hoime:scene(()=>{ sky(T,0,40);at(800,1660,2.3,()=>who('mai',{mood:'shock',pose:'flex'}));type('SAO CON KHỎE VẬY?',960,120,120,SUN,24,1500) }),
 imlang:scene(()=>{ inside();at(960,1560+6*sin(T*2),2.15,()=>who('me',{mood:'smug',pose:'hips'}));const q=c((t-.5)/.25)*(1-c((t-.9)/.25));at(1110,505,1.6*q,()=>spark(0,0,70,W)) }),
 ngontay:scene(()=>{ street(0);shop(-380);const d=.95,a=c((t-d)/.9),go=a*a;shadow(600,956,120);at(600,956,1.25,()=>who('me',{mood:t<d?'neutral':'smug',pose:'point'}));truck(952+1500*go,962,1.02,go*22,0,-.03*sin(a*9)*(1-a));if(t>d&&t<d+.55)spark(944,478,130*back((t-d)/.2),SUN,.3,10);if(t>d)type('BOONG!',1180,250,210,SUN,32,900);if(t>d+.3)speedLines(-T,14,.8)
  at(230,1010,.95,()=>who('mai',{mood:t>d?'shock':'think',pose:t>d?'shock':'stand'})) }),
 dattay:scene(()=>{ inside();const a=e((t-.2)/.7);at(520,1010,1.2,()=>who('me',{mood:'happy',pose:'push'}));at(1390,1010,1.35,()=>who('mai',{mood:'shock',pose:'hold',face:'left'}));bowl(800+470*a,610-80*sin(a*3.14),1.15) }),
 ban3:scene(()=>{ inside();at(470,1030,1.35,()=>who('me',{mood:'happy',pose:'point'}));stool(1500,1016,1.2);at(1500,1010,1.12,()=>who('chu',{mood:'angry',pose:'sit',face:'left'}));table(1210,1020,1.15,'3');type('BÀN SỐ 3!',1290,300,170,SUN,28,900) }),
 hieu:scene(()=>{ sky(T,2,40);at(520,1540,2.0,()=>who('mai',{mood:'sad',pose:'stand'}));const a=back((t-.3)/.4);if(t>.3)at(1360,500,a,()=>{for(const [X,Y,r] of [[-330,360,34],[-420,470,20]])dot(X,Y,r,W,8);ov(0,0,450,370,W,12);clip(-300,-330,600,660,40,()=>at(0,330,.95,()=>who('sieu',{mood:'brave',pose:'hips'})))});if(u>.55){const k=c((u-.55)/.12);line(1080,760,1080+560*k,760-520*k,46,I);line(1080,760,1080+560*k,760-520*k,28,RED)} }),
 yeu:scene(()=>{ sky(T,1,30);box(-60,830,2040,320,0,'#a9603f',10);at(960,1020,1.45,()=>who('me',{mood:'sad',pose:'tired'}));pot(1420,1010,1.5,'60 KG');alpha(.6+.4*sin(T*6),()=>{for(const r of [0,1,2])curve(1030+r*26,800-r*12,1060+r*26,770-r*12,1060+r*26,730-r*12,1030+r*26,700-r*12,9,RED)});at(-260+690*e((u-.45)/.3),1020,1.2,()=>who('mai',{mood:'sad',pose:u<.75?'walk':'stand'})) }),
 rua:scene(()=>{ inside(true);stool(1500,1016,1.3);at(1500,1010,1.15,()=>who('me',{mood:'love',pose:'sit',face:'left'}));at(560,1010,1.3,()=>who('mai',{mood:'brave',pose:'hold'}));box(330,760,520,250,30,'#9fb2c6',11);for(let i=0;i<11;i++)dot(360+i*46,758+8*sin(T*4+i),30+i%3*9,'#ffffff',5,'#9fd6ee');for(let i=0;i<9;i++)at(1060+5*sin(T*3+i*.5)*i/3,1000-i*72,.95,()=>{path('M-106 -62 Q-98 14 -44 20 H44 Q98 14 106 -62Z','#fffdf3',8);path('M-94 -28 H94 L90 -14 H-90Z','#2f7fd0')});for(let i=0;i<6;i++){const q=mod(T*.4+i/6,1);alpha(1-q,()=>dot(400+i*70,720-q*330,14+i%3*8,'#ffffff44',5,W))} }),
 hoiban:scene(()=>{ sky(T,0,60);burst(960,560,'#ffffff26',T*.1);at(600,1480,1.85,()=>who('mai',{mood:'happy',pose:'flex'}));at(1330,1440,1.7,()=>who('me',{mood:'laugh',pose:'hips',face:'left'}));type('CÒN BẠN?',960,135,190,SUN,32,1300);if(u>.45)at(960,880,back((u-.45)/.12),()=>type('HÔM NAY ĐỠ MẸ VIỆC GÌ?',0,0,112,W,24,1700)); }),
}

// ---------- canh cho kich ban 2 ----------
const bulb=(x,y,z)=>at(x,y,z,()=>{for(let i=0;i<8;i++)at(0,0,1,()=>line(0,-98,0,-132,12,SUN),i*.785);dot(0,0,74,'#fff3a8',10);box(-30,66,60,46,10,'#8796a6',9);curve(-24,20,-10,-30,10,-30,24,20,8,'#e5a91b')})
const cup=(x,y,z,r=0)=>at(x,y,z,()=>{path('M-70 -90 H70 L56 20 Q0 70 -56 20Z',SUN,9);box(-16,44,32,44,0,'#e5a91b',8);box(-54,84,108,30,8,'#8a5534',8);star(0,-26,30,W)},r)
Object.assign(draws,{
 visao:scene(()=>{sky(T,0,40);burst(960,560,'#ffffff30',T*.15);at(700,1660,2.25,()=>who('mai',{mood:'smug',pose:'flex'}));type('VÌ SAO?',1440,330,190,SUN,32,860);at(1440,720,back((t-.3)/.3),()=>text('?',0,0,420,RED,34,I,'Sua',400),.08*sin(T*4))}),
 phu:scene(()=>{street(0);shop(20);shadow(960,980,80);shadow(1510,980,100);at(1510,980,1.15,()=>who('me',{mood:'happy',pose:'carry',item:()=>bowl(20,-22,.85),face:'left'}));at(960,980,1.1,()=>who('mainho',{mood:'happy',pose:'wave'}));type('NGÀY ẤY...',1300,150,125,SUN,26,800)}),
 nghi:scene(()=>{inside();at(480,1010,1.1,()=>who('mainho',{mood:'sad',pose:'tired'}));const on=u>.5;at(1230,1010,1.35,()=>who('me',{mood:on?'smug':'think',pose:on?'point':'think',face:'left'}));if(on)bulb(1620,360,1.25*back((u-.5)/.1));else for(let i=0;i<3;i++)dot(1490+i*90,370+12*sin(T*5-i),24,W,9)}),
 khongbiet:scene(()=>{inside();at(1490,1010,1.05,()=>who('me',{mood:'smug',pose:'hips',face:'left'}));at(700,1010,1.35,()=>who('mai',{mood:'happy',pose:'hold'}));pot(700,770+5*sin(T*4),1.25,'60 KG');type('NHẸ HỀU!',1150,230,130,SUN,26,760)}),
 lao2:scene(()=>{sky(T,1,300);burst(960,470,'#ffffff30',T*.3);box(-60,760,2040,400,0,'#74808f',9);path('M860 760 L1060 760 L1500 1120 H420Z','#5f6a78');speedLines(T,26,1.4);truckFront(1100+14*sin(T*45),800+300*e(u),.5+1.25*e(u));type('NĂM THỨ 10',330,190,110,SUN,24,560)}),
 chan2:scene(()=>{const a=c(t/.35),hit=t>.35,k=hit?max(0,1-(t-.35)*2):0;sky(T,0,hit?40:400);box(-60,860,2040,300,0,'#74808f',9);burst(1010,600,'#ffffff2c',.3);g.save();g.translate(26*k*sin(t*90),18*k*cos(t*80));at(560,1400,1.95,()=>who('mai',{mood:hit?'smug':'neutral',pose:'point'}));truck(hit?950:2100-1150*a,1180,2);if(hit)spark(1080,640,150*(1-c((t-1)/.5)),SUN,.3,12);g.restore();if(hit)type('ĐỨNG YÊN!',1400,170,150,SUN,28,900)}),
 mecuoi:scene(()=>{inside();at(560,1500,1.95,()=>who('me',{mood:'happy',pose:'hips'}));[['5 KG',.8],['20 KG',1],['60 KG',1.3]].forEach(([v,z],i)=>{const d=.5+i*.7;if(t>d)pot(1060+i*300+i*i*14,980,z*back((t-d)/.3),v)});if(t>1.9)arrow2(1000,720,1760,470)}),
 memanh:scene(()=>{sky(T,2,60);burst(960,620,'#ffe60055',T*.2);at(960,1330,1.75,()=>who('me',{mood:'smug',pose:'flex'}));cup(250,620,1.6*back(t/.35),.15);cup(1670,620,1.6*back(t/.35),-.15);type('MẸ MỚI LÀ SỐ 1!',960,130,160,SUN,30,1700)}),
 hoi2:scene(()=>{inside();at(620,1010,1.35,()=>who('mai',{mood:'think',pose:'shrug'}));at(1370,1010,1.25,()=>who('me',{mood:'neutral',pose:'stand',face:'left'}));type('SAO MẸ TẬP CHO CON?',910,180,110,W,24,790)}),
 gia:scene(()=>{sky(T,1,30);box(-60,830,2040,320,0,'#a9603f',10);at(800,1020,1.5,()=>who('me',{mood:'sad',pose:'tired'}));pot(1380,1010,1.5,'60 KG');alpha(.6+.4*sin(T*6),()=>{for(const q of [0,1,2])curve(1010+q*26,780-q*12,1040+q*26,750-q*12,1040+q*26,710-q*12,1010+q*26,680-q*12,9,RED)})}),
 giuquan:scene(()=>{street(0);const y=6*sin(T*4);at(960,0,1,()=>at(-260,8+y,.62,()=>shop(0)));shadow(960,1010,170);at(960,1010,.85,()=>who('mai',{mood:'brave',pose:'lift'}));at(1500,1010,.95,()=>who('me',{mood:'love',pose:'cheer',face:'left'}))}),
})
function arrow2(x,y,X,Y){const k=e((t-1.9)/.5),a=x+(X-x)*k,b=y+(Y-y)*k;line(x,y,a,b,44,I);line(x,y,a,b,26,RED);at(a,b,1,()=>path('M-40 -52 L56 0 L-40 52Z',RED,10),Math.atan2(Y-y,X-x))}
draws.tu2=draws.tu
