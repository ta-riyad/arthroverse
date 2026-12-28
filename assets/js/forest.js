// Living meadow: all positions are pixels of forest.png (2576 x 1088)
(()=>{const c=document.querySelector('#forest');if(!c)return;const x=c.getContext('2d'),bg=new Image();
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2,pick=a=>a[Math.random()*a.length|0];
let w,h,s=1,ox=0,oy=0,tag=null,seen=true,last=0;
const flowers=[[330,555],[95,640],[190,715],[600,545],[1040,530],[1320,535],[1710,595],[1930,285],[380,790],[900,700]];
const pond=()=>[R(1780,2250),R(540,720)];
const oval=(a,b,rx,ry,col,rot=0)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,rx,ry,rot,0,TAU);x.fill()};
const path=(col,lw,...p)=>{x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()};
const bugs=[],add=(type,name,n,f)=>{for(let i=0;i<n;i++)bugs.push({type,name,i,p:R(0,99),wait:R(0,2),a:0,...f(i)})};
const flyer=i=>{const[a,b]=flowers[i%flowers.length];return{x:a,y:b,tx:a,ty:b}};
add('butterfly','Butterfly · order Lepidoptera',6,i=>({...flyer(i),col:['#ff8c1a','#3db8f5','#ffd23f','#f0508c','#9b6bff','#fff5e6'][i]}));
add('bee','Honey bee · order Hymenoptera',5,i=>flyer(i+2));
add('dragonfly','Dragonfly · order Odonata',3,()=>{const[a,b]=pond();return{x:a,y:b,tx:a,ty:b,col:pick(['#11a697','#d9452f','#3763d6'])}});
add('ant','Ant · order Hymenoptera, family Formicidae',12,i=>({x:1660+i*58,y:845}));
add('ladybird','Ladybird beetle · order Coleoptera',3,i=>({x:[1850,330,1100][i],y:[915,722,985][i],home:[1850,330,1100][i]}));
add('hopper','Grasshopper · order Orthoptera',3,i=>({x:700+i*330,y:820+i*55,j:1}));
add('caterpillar','Caterpillar · larva of Lepidoptera',1,()=>({x:620,y:970}));
add('spider','Spider · order Araneae (an arachnid, not an insect)',1,()=>({x:2115,y:330}));
const roam=(x,y,rx,ry,sp)=>()=>({x,y,cx:x,cy:y,rx,ry,sp});
[['wasp','Paper wasp · order Hymenoptera',1,520,330,300,110,.7],
 ['fly','Housefly · order Diptera',2,1480,760,170,90,1.7],
 ['mosquito','Mosquito · order Diptera',2,1760,600,120,80,.9],
 ['moth','Moth · order Lepidoptera',1,1180,330,330,130,.45],
 ['mantis','Praying mantis · order Mantodea',1,1360,790,30,0,.3],
 ['rhino','Rhinoceros beetle · order Coleoptera',1,1150,930,210,0,.12],
 ['stinkbug','Stink bug · order Hemiptera',1,390,610,90,30,.2],
 ['cicada','Cicada · order Hemiptera',1,2290,520,4,6,.5],
 ['stick','Stick insect · order Phasmatodea',1,800,975,60,3,.15],
 ['firefly','Firefly · order Coleoptera, family Lampyridae',4,1620,410,420,140,.35],
 ['bumble','Bumblebee · order Hymenoptera',2,460,630,260,110,.6],
 ['damselfly','Damselfly · order Odonata',2,2010,610,190,65,.75],
 ['strider','Water strider · order Hemiptera, family Gerridae',2,2020,700,160,22,.85],
 ['lacewing','Green lacewing · order Neuroptera',2,860,390,280,120,.5],
 ['stag','Stag beetle · order Coleoptera, family Lucanidae',1,1540,955,180,0,.1],
 ['cricket','Field cricket · order Orthoptera',2,920,940,120,8,.25],
 ['earwig','Earwig · order Dermaptera',1,1820,970,150,4,.32],
 ['weevil','Acorn weevil · order Coleoptera, family Curculionidae',1,280,835,110,12,.16],
 ['jewel','Jewel beetle · order Coleoptera, family Buprestidae',1,2210,460,65,35,.28]]
.forEach(([t,n,k,...a])=>add(t,n,k,roam(...a)));
const G=(a,b,rx,ry,col,rot=0)=>{x.save();x.translate(a,b);x.rotate(rot);x.scale(rx,ry);x.beginPath();x.arc(0,0,1,0,TAU);x.fillStyle=col;x.fill();
const g=x.createRadialGradient(-.3,-.5,0,0,0,1);g.addColorStop(0,'#ffffff77');g.addColorStop(.45,'#ffffff00');g.addColorStop(1,'#00000099');x.fillStyle=g;x.fill();x.restore()};
const curve=(col,lw,a,b,c,d,e,f)=>{x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(c,d,e,f);x.stroke()};
const eye=(a,b,r,col='#2a0f0a')=>{G(a,b,r,r*1.1,col);oval(a-r*.3,b-r*.4,r*.25,r*.25,'#fff')};
const vein=(a,b,len,wd,ang,fill='#e8f6ff66',ink='#46525c99')=>{x.save();x.translate(a,b);x.rotate(ang);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(len*.35,-wd,len,-wd*.8,len,0);x.bezierCurveTo(len,wd*.7,len*.4,wd*.6,0,0);x.fillStyle=fill;x.fill();x.strokeStyle=ink;x.lineWidth=1;x.stroke();
for(const k of[-.55,-.2,.15,.4])curve(ink,.7,2,0,len*.45,k*wd*.4,len*.92,k*wd);x.restore()};
// side-view jointed legs: femur, tibia, tarsus
const legs=(col,T,sp=8,h=16,lw=3.5)=>{for(const far of[1,0])for(let l=-1;l<2;l++){const q=Math.sin(T*9+l*2+far*3)*3,a=l*sp,kx=a+l*sp*.9+q,ky=h*.25-far*3,fx=kx+l*4+q,fy=h-far*3,c=far?'#00000077':col;
path(c,lw,a,0,kx,ky);path(c,lw*.65,kx,ky,fx,fy);path(c,lw*.4,fx,fy,fx+6,fy+1)}};
const shadow=(y,r)=>oval(0,y,r,r*.12,'#00000030');
const extra={
bee(T){const f=Math.sin(T*75)*.35;vein(0,-12,34,11,-2.3+f);legs('#1c1206',T*.2,6,20);G(-17,3,18,13,'#e69b0c',-.25);for(const a of[-27,-18,-9])curve('#1c1206',4,a,-6+(a+18)*.2,a-5,3,a+1,14);G(3,-2,12,12,'#8a5a14');for(let a=0;a<TAU;a+=.45)path('#d9a441',1,3+Math.cos(a)*10,-2+Math.sin(a)*10,3+Math.cos(a)*15,-2+Math.sin(a)*15);G(18,0,9,10,'#2a1a08');eye(21,-2,5);curve('#1c1206',2,21,-9,28,-22,38,-18);vein(4,-12,38,12,-2+f)},
wasp(T){const f=Math.sin(T*70)*.35;vein(0,-9,42,9,-2.5+f,'#c98a3055');legs('#c78a06',T*.2,7,24,3);G(-27,7,20,10,'#ffcc12',-.45);for(const a of[-37,-28,-19])curve('#17100a',3.5,a,4-(a+27)*.4,a-2,10,a+4,16-(a+27)*.3);path('#17100a',3,-10,0,-4,-1);G(3,-3,12,10,'#1d150c');G(19,-4,9,10,'#f5ad00');eye(22,-6,4.5);curve('#17100a',2,22,-13,34,-30,44,-20);vein(3,-10,46,10,-2.15+f,'#c98a3055')},
fly(T){const f=Math.sin(T*90)*.4;vein(-2,-8,32,9,-2.5+f);legs('#17191c',T*.2,6,16,2.5);G(-13,2,15,11,'#3b4248',-.15);G(3,-2,11,10,'#565b60');for(const a of[-5,0,5])path('#1a1c1f',1.5,a+3,-11,a-2,3);G(15,-2,8,9,'#33302e');eye(18,-4,6,'#8e1f16');vein(1,-9,35,10,-2.85+f)},
mosquito(T){const f=Math.sin(T*90)*.3;vein(-2,-5,38,6,-2.5+f);for(let l=-1;l<2;l++){const k=l*18-6;path('#23201d',1.6,l*4,0,k,-12,k+l*12-6,30+Math.sin(T*5+l)*3)}G(-18,5,19,4.5,'#5a4636',-.28);G(2,-3,9,8,'#3b2f26');G(13,-2,5.5,5.5,'#1d1915');eye(15,-3,3);path('#1d1915',1.5,16,1,34,17);curve('#1d1915',1,14,-6,22,-18,32,-16)},
moth(T){const f=.35+Math.abs(Math.sin(T*9))*.65;for(const m of[-1,1]){x.save();x.scale(m*f,1);vein(2,4,32,20,.55,'#cdb391','#6d533899');vein(2,-6,46,19,-.45,'#a8896a','#4a362699');oval(29,-19,5,4,'#3d2b1c');curve('#e8d9bd',2,8,-4,22,-18,42,-22);x.restore()}G(0,6,6,18,'#8b7258');G(0,-10,7,8,'#a58c6f');eye(-4,-16,2.5);eye(4,-16,2.5);for(const m of[-1,1]){curve('#6d5338',1.5,m*3,-17,m*8,-32,m*18,-36);for(let k=1;k<6;k++)path('#6d5338',.8,m*(2+k*2.8),-19-k*3,m*(6+k*2.8),-19-k*3)}},
ant(T){x.scale(-1,1);shadow(14,26);legs('#3a1a0c',T*1.5,6,14,2.6);G(-16,-1,13,9,'#3b1a0d');G(-2,2,4,4,'#5a2812');G(6,-1,9,6,'#6a2c12');G(19,-4,9,8,'#4a1f0e');eye(22,-6,3,'#0c0605');curve('#2a120a',1.6,23,-10,27,-24,38,-15);path('#2a120a',2,27,-1,32,3)},
hopper(T){shadow(26,40);const up=b_air?20:0;legs('#4d7a18',0,11,24,3);vein(8,-9,58,9,Math.PI-.02,'#8a9a44cc','#4c5a1c');G(-6,0,30,10,'#79b226');for(let a=-28;a<8;a+=7)curve('#4f7a14',1,a,-6,a+4,2,a,9);G(24,-4,14,12,'#5f9419');G(36,-4,10,13,'#86bd2c',-.3);eye(39,-10,4.5,'#4a3010');path('#4d7a18',8,4,3,-22,-24-up*.3);path('#6fa520',3,-22,-24-up*.3,-38-up,22-up*.4);curve('#4d7a18',1.5,40,-15,52,-50+Math.sin(T*3)*5,16,-52)},
mantis(T){const r=Math.sin(T*1.3)*3;shadow(34,55);legs('#4f8f22',0,15,34,3.5);G(-30,-5,36,9,'#62a62c',.14);vein(8,-11,70,7,Math.PI-.14,'#9ccc55bb','#3f6b1c');path('#78b634',9,0,-6,24+r,-50);path('#5c9c28',7,19+r,-38,46+r,-22);path('#86c43c',5,46+r,-22,40+r,-55);for(let k=0;k<4;k++)path('#2f5512',1.5,25+k*5+r,-34+k*3,28+k*5+r,-28+k*3);x.save();x.translate(31+r,-60);G(0,0,11,8,'#8ccb45',.25);eye(7,-4,5,'#7d8b2a');curve('#3f6b1c',1.2,2,-7,-2,-34,-22,-40);x.restore()},
rhino(T){shadow(27,44);legs('#24100a',T*.4,13,27,5);G(-12,-6,33,23,'#5a2412');curve('#1c0a04',1.5,-42,-4,-14,-30,16,-18);G(18,-9,16,17,'#3c180c');G(33,0,10,9,'#2a1008');eye(37,-2,2.5,'#000');curve('#2a1008',7,36,-5,60,-14,52,-42);curve('#2a1008',4,18,-24,28,-36,38,-34)},
stinkbug(T){legs('#4a5420',T*.4,10,20,3);x.beginPath();x.moveTo(-32,-2);x.bezierCurveTo(-20,-26,4,-22,14,-27);x.lineTo(28,-10);x.quadraticCurveTo(0,14,-32,-2);x.fillStyle='#6f8a2c';x.fill();x.strokeStyle='#c9a54a';x.lineWidth=1.5;x.stroke();path('#3c4c14',1.5,12,-24,-8,-6,14,-6);vein(-6,-7,27,5,Math.PI-.05,'#5a3d2acc','#2b1d12');for(let k=-24;k<20;k+=5)oval(k,-10-(k%3)*3,1,1,'#2f3a10');G(30,-9,8,7,'#5d7524');eye(33,-11,2.8,'#5a150c');curve('#2b2410',1.6,34,-15,46,-32,54,-18)},
cicada(T){legs('#3a2a16',0,11,19,3);G(-6,0,27,13,'#4a3a22');for(let a=-24;a<4;a+=7)curve('#1c140a',2,a,-10,a-3,0,a,11);G(19,-2,14,13,'#35431f');curve('#b59a45',1.5,11,-13,19,-5,30,-7);G(33,0,8,11,'#2b2a18');eye(36,-7,5,'#a83a22');eye(36,8,5,'#a83a22');for(const m of[-1,1])vein(16,m*7,72,15,Math.PI-m*.14,'#dff1ff55','#3d4a30cc')},
stick(T){const r=Math.sin(T*1.8)*3;for(const a of[-34,2,36])for(const m of[1,.6]){const k=a+(m<1?9:-9);path(m<1?'#4a361c':'#7a5c30',2.4,a,r*.5,k,13*m);path('#6a4f2a',1.6,k,13*m,k-12,31*m)}curve('#8c6c3c',7,-72,4,-4,r*2-4,62,-4+r);for(let a=-52;a<50;a+=17)oval(a,r-1,2,4,'#5c4424');G(66,-5+r,8,4,'#8c6c3c');curve('#5c4424',1,70,-7+r,92,-24,112,-26)},
firefly(T){const g=.25+.75*Math.pow(.5+.5*Math.sin(T*2.6),3),gr=x.createRadialGradient(-22,6,2,-22,6,34);gr.addColorStop(0,`rgba(230,255,90,${.85*g})`);gr.addColorStop(1,'rgba(230,255,90,0)');oval(-22,6,34,34,gr);const f=Math.sin(T*65)*.3;vein(-2,-6,30,8,-2.4+f);legs('#221b14',T*.3,6,15,2.2);G(-12,3,15,7,'#2c241b',-.15);G(-21,5,7,6,`rgba(215,255,80,${.4+.6*g})`);G(-6,-4,17,6,'#3a2e22',-.45);G(9,-2,8,7,'#d95b1e');G(16,0,5,5,'#1d1712');eye(18,-1,2.5);curve('#1d1712',1.3,18,-4,26,-16,35,-12)},
bumble(T){const f=Math.sin(T*80)*.35;vein(-2,-13,30,10,-2.3+f);legs('#1a120a',T*.2,6,20,3.2);G(-16,3,19,16,'#1a140e',-.15);curve('#f7c61e',7,-23,-8,-26,3,-21,14);curve('#f7c61e',6,-8,-10,-11,2,-7,14);G(4,-2,14,14,'#f2b918');for(let a=0;a<TAU;a+=.4)path('#1a140e',1.2,4+Math.cos(a)*11,-2+Math.sin(a)*11,4+Math.cos(a)*16,-2+Math.sin(a)*16);G(19,0,8,9,'#1a140e');eye(22,-2,4.5);curve('#1a140e',1.8,22,-8,28,-20,36,-16);vein(3,-13,34,11,-2+f)},
damselfly(T){const f=Math.sin(T*50)*.18;vein(6,-6,46,7,-2.65+f,'#dff4ff55','#35586c88');vein(2,-5,42,6,-2.85+f,'#dff4ff55','#35586c88');for(let n=0;n<7;n++)G(-6-n*9,1+n*.5,5.5,2.6,n%2?'#1496e8':'#0c2a3e');G(6,-2,9,6,'#1282cc',-.2);G(18,-4,5.5,6,'#0e5c94');eye(20,-7,4,'#19d4ff')},
strider(T){const r=Math.sin(T*6)*2;for(const[fx,fy]of[[-44,12],[42,10],[-18,18],[24,17]]){x.strokeStyle='#ffffff66';x.lineWidth=1.2;x.beginPath();x.ellipse(fx,fy,8+r,2.5,0,0,TAU);x.stroke()}path('#2a231c',1.8,-4,0,-22,-8,-44,12);path('#2a231c',1.8,4,0,22,-9,42,10);path('#2a231c',1.6,-2,2,-10,8,-18,18);path('#2a231c',1.6,8,2,16,8,24,17);G(-6,0,22,4,'#382e24');G(16,-1,6,3.5,'#261e17');eye(19,-2,2,'#111');curve('#261e17',1,20,-3,28,-10,36,-6)},
lacewing(T){const f=Math.sin(T*26)*.35;vein(2,-5,48,14,-2.35+f,'#d8ffbe44','#78b85699');vein(6,-6,52,15,-2.05+f,'#e4ffd044','#6aa84899');legs('#6aa848',T*.3,6,14,1.6);G(-14,2,20,4,'#8ad45a',-.1);G(6,-1,8,5,'#78c448');G(16,-2,5,5,'#8ad45a');eye(18,-3,3.5,'#e0a810');curve('#5e9c38',1,19,-5,30,-20,44,-14)},
stag(T){shadow(25,42);legs('#1c0c08',T*.35,12,24,4);G(-12,-4,28,18,'#42160c');curve('#1a0804',1.4,-38,-2,-12,-22,14,-12);G(16,-5,13,14,'#2d0f08');G(28,-2,9,9,'#220b06');eye(31,-4,2.5,'#000');const p=Math.sin(T*2)*2;curve('#4f1a0d',4.5,34,-4,50,-16+p,60,-10+p);path('#4f1a0d',2.5,48,-12+p,52,-20+p);curve('#3a1208',4,34,2,50,8-p,58,-2-p);path('#1c0c08',1.6,32,-8,40,-18,46,-16)},
cricket(T){shadow(22,36);legs('#281c14',T*.4,9,20,2.8);G(-8,0,24,9,'#3a291c');G(16,-3,11,10,'#2b1e14');G(27,-2,8,9,'#231810');eye(30,-5,3.2,'#0c0806');vein(10,-8,38,7,Math.PI-.04,'#4f3a28cc','#1f150e');path('#2b1e14',1.8,-30,1,-44,-6);path('#2b1e14',1.8,-30,3,-42,8);path('#2b1e14',6.5,2,2,-18,-18);path('#3f2d1e',2.8,-18,-18,-30,20);curve('#231810',1.2,30,-9,44,-44+Math.sin(T*4)*4,6,-50)},
earwig(T){shadow(16,38);legs('#5c3416',T*1.2,9,15,2.2);for(let n=0;n<4;n++)G(-22+n*10,0,8,6.5,n%2?'#6b3818':'#542a10');G(12,-2,9,6,'#7a421e');G(23,-1,7,6,'#4d240d');eye(26,-3,2.2,'#0a0503');curve('#4a210c',3,-28,-2,-42,-12,-46,-2);curve('#4a210c',3,-28,3,-42,11,-46,2);curve('#4a210c',1.4,27,-5,36,-16,46,-10)},
weevil(T){shadow(19,28);legs('#4a321e',T*.6,8,18,2.5);G(-6,-2,18,13,'#8a643c');for(const[a,c]of[[-14,-6],[-4,-9],[4,-2],[-8,4],[2,-7]])oval(a,c,2.2,1.6,'#52381e');G(12,-3,9,9,'#6e4d2c');G(20,-2,6,6,'#5c3e20');eye(22,-4,2.5,'#110b06');curve('#4a3016',2.8,24,-1,38,2,46,16);path('#3b2510',1.3,35,3,42,-8,49,-4)},
jewel(T){shadow(20,36);legs('#0f5c4a',T*.5,10,19,2.8);G(-8,-2,28,11,'#14a87e',-.05);G(-10,-5,22,5,'#38e8c688',-.05);curve('#084a3c',1.2,-34,-2,-8,-12,18,-6);G(20,-2,10,9,'#0f8c74');G(30,-1,6,7,'#0a6e5c');eye(32,-3,2.8,'#111');curve('#0a4a3e',1.5,33,-6,40,-18,48,-14)}};
let b_air=false;
const leaves=Array.from({length:14},()=>({x:R(0,2576),y:R(0,900),p:R(0,9),col:pick(['#4f8f1f','#8bb52b','#d9a521'])}));
function move(b,dt,T){const k=b.type;
if(b.sp){const u=T*b.sp,nx=b.cx+Math.sin(u)*b.rx+Math.sin(u*2.7)*b.rx*.25,ny=b.cy+Math.cos(u*1.6)*b.ry;if(Math.abs(nx-b.x)>.05)b.a=nx>b.x?1:-1;b.x=nx;b.y=ny;return}
if(k=='ant'){b.x-=34*dt;if(b.x<1660)b.x+=700;return}
if(k=='caterpillar'){b.x+=9*dt;if(b.x>1450)b.x=500;return}
if(k=='ladybird'){if(Math.sin(T*.5)>-.3)b.x=b.home+Math.sin(T*.22)*150;b.a=Math.cos(T*.22)>0?1:-1;return}
if(k=='spider'){b.y=350+Math.sin(T*.35)*85;return}
if(k=='hopper'){if(b.j<1){b.j=Math.min(1,b.j+dt*1.5);b.x=b.x0+(b.x1-b.x0)*b.j;b.y=b.y0+(b.y1-b.y0)*b.j-Math.sin(b.j*Math.PI)*150}
else if((b.wait-=dt)<0){b.wait=R(2,6);b.j=0;b.x0=b.x;b.y0=b.y;b.x1=Math.max(560,Math.min(1500,b.x+pick([-1,1])*R(120,280)));b.y1=R(780,990);b.a=b.x1>b.x0?1:-1}return}
if(b.wait>0){b.wait-=dt;if(k=='bee'){b.x=b.tx+Math.sin(T*5)*16;b.y=b.ty+Math.cos(T*7)*9}if(k=='dragonfly')b.y=b.ty+Math.sin(T*6)*4;return}
const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy),v={butterfly:110,bee:190,dragonfly:520}[k]*dt;
if(d<v+4){b.x=b.tx;b.y=b.ty;b.wait=R(1,k=='butterfly'?5:2.5);[b.tx,b.ty]=k=='dragonfly'?pond():pick(flowers);return}
b.a=Math.atan2(dy,dx);const q=k=='butterfly'?Math.sin(T*7)*2.6:k=='bee'?Math.sin(T*11):0;
b.x+=dx/d*v-dy/d*q;b.y+=dy/d*v+dx/d*q}
function paint(b,T){const k=b.type;x.save();if(k=='spider')path('#eee',1.5,2115,250,b.x,b.y);x.translate(b.x,b.y);
if(k=='butterfly'){const f=b.wait>0?.55+.45*Math.sin(T*2.4):.12+Math.abs(Math.sin(T*13))*.88;x.rotate(b.wait>0?0:Math.cos(b.a)*.3);
for(const m of[-1,1]){x.save();x.scale(m*f,1);vein(2,3,42,26,.7,b.col,'#1d120a');vein(2,-5,58,30,-.6,b.col,'#1d120a');curve('#1d120a',5,30,-42,54,-40,49,-33);for(const[a,c]of[[45,-31],[49,-24],[40,-39],[29,30],[22,34]])oval(a,c,1.8,1.8,'#fff');x.restore()}
G(0,8,3.5,17,'#3a2414');G(0,-8,5,9,'#2b1b0e');G(0,-20,5,5,'#2b1b0e');for(const m of[-1,1]){curve('#2b1b0e',1.3,m*2,-23,m*5,-40,m*14,-44);oval(m*14,-44,2.5,2.5,'#2b1b0e')}}
else if(k=='dragonfly'){x.rotate(b.a);for(const m of[-1,1])for(const[a,n]of[[6,1.75],[-6,1.95]])vein(a,m*3,62,9,m*(n+Math.sin(T*60)*.06));for(let n=0;n<8;n++)G(-10-n*8,0,6,4.2-n*.2,n%2?b.col:'#16323a');G(4,0,14,9,b.col);G(20,0,8,9,'#1d3a34');eye(24,-6,6,'#1d7a70');eye(24,6,6,'#1d7a70')}
else if(k=='ladybird'){x.scale(b.a||1,1);shadow(22,26);legs('#111',T,10,21,3);G(19,0,9,9,'#161210');oval(21,-4,3,2,'#eee');x.beginPath();x.ellipse(-2,4,23,24,0,Math.PI,TAU);x.fillStyle='#d8231a';x.fill();G(-2,-7,22,13,'#d8231a');curve('#3a0b07',1,-23,1,-2,-4,20,1);for(const[a,c,r]of[[-13,-8,4],[3,-13,4.5],[-3,-1,3],[11,-4,3.5]])oval(a,c,r,r*.85,'#120c0a');oval(-7,-15,6,2.5,'#ffffffaa');curve('#111',1.5,26,-4,32,-14,36,-9)}
else if(k=='caterpillar'){shadow(16,80);for(let n=0;n<9;n++){const u=n*15-62,v=-Math.max(0,Math.sin(T*3-n*.8))*11;path('#33500f',4,u,v+8,u,14);for(const d of[-6,0,6])path('#d8e89a',1,u+d,v-9,u+d*1.5,v-19);G(u,v,11,13,n%2?'#86c22c':'#679f1c');oval(u,v+2,2,2,'#f1c232')}G(76,-4,12,12,'#8a4a24');eye(81,-8,2.5,'#000')}
else if(extra[k]){if(k=='bee')x.scale(Math.cos(b.a)<0?-1:1,1);else if(k=='cicada')x.rotate(-1.35);else if(k!='ant')x.scale(b.a||1,1);b_air=b.j<1;x.scale(1.1,1.1);extra[k](T)}
else{for(let l=0;l<4;l++)for(const m of[-1,1]){const q=Math.sin(T*4+l+m)*2,kx=m*(20+l%3*2),ky=l*13-27+q;path('#241812',3.5,m*5,l*4-11,kx,ky);path('#4a3020',2.2,kx,ky,m*31,l*17-22+q)}G(0,12,14,18,'#332218');G(0,-8,9,10,'#211610');G(0,11,3.5,8,'#c8472f');for(const a of[-4,-1.5,1.5,4])eye(a,-15,1.4,'#000')}
x.restore()}
const gust=T=>.65+.35*Math.sin(T*.45)+.2*Math.sin(T*1.3);
// Wind: a small shader bends only the plants in the painting
let gl,gc,uT,uG,dead=false;
function sway(T){if(dead||still)return bg;try{if(!gl){gc=document.createElement('canvas');gc.width=2576;gc.height=1088;gl=gc.getContext('webgl');
const pr=gl.createProgram(),sh=(type,src)=>{const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);gl.attachShader(pr,o)};
sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0,1);}');
sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 v;uniform sampler2D s;uniform float T,G;
float area(vec2 p,vec2 c,vec2 r){return 1.-smoothstep(.45,1.,length((p-c)/r));}
bool wood(vec3 c){return c.r>c.g*1.02&&c.r>c.b*1.05;}
void main(){vec2 p=v*vec2(2576.,1088.);
float a=8.*area(p,vec2(2180.,560.),vec2(210.,210.))*clamp((705.-p.y)/180.,0.,1.)
+6.*area(p,vec2(120.,450.),vec2(330.,230.))+4.*area(p,vec2(370.,620.),vec2(230.,190.))
+5.*(1.-smoothstep(250.,340.,p.y))+7.*smoothstep(965.,1000.,p.y)*clamp((1088.-p.y)/90.,0.,1.);
float d=a*G*(sin(T*3.1-p.x*.045+p.y*.06)+.4*sin(T*5.3+p.x*.08-p.y*.05));
vec4 c=texture2D(s,v),m=texture2D(s,v-vec2(d,d*.5*sin(T*2.6+p.x*.05))/vec2(2576.,1088.));
gl_FragColor=wood(c.rgb)||wood(m.rgb)?c:m;}`);
gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const at=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,q]of[['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE'],['MIN_FILTER','LINEAR']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[q]);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bg);uT=gl.getUniformLocation(pr,'T');uG=gl.getUniformLocation(pr,'G');
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 0}
gl.uniform1f(uT,T);gl.uniform1f(uG,gust(T));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return gc}catch(e){dead=true;return bg}}
function frame(t){if(!still)requestAnimationFrame(frame);const dt=still?0:Math.min(.05,(t-last)/1000);last=t;if(!seen||!bg.complete)return;
s=Math.max(w/2576,h/1088);ox=(w-2576*s)*(.5+(still?0:Math.sin(t/11000)*.5));oy=h-1088*s;x.save();x.translate(ox,oy);x.scale(s,s);x.drawImage(sway(t/1000),0,0,2576,1088);
for(let i=0;i<3;i++){const q=(t/3200+i/3)%1;x.strokeStyle=`rgba(255,255,255,${.8*(1-q)})`;x.lineWidth=3;x.beginPath();x.ellipse(1850+i*95,740+i%2*22,8+q*55,3+q*14,0,0,TAU);x.stroke()}
for(const l of leaves){l.y+=38*dt;l.x+=(Math.sin(t/700+l.p)*45+gust(t/1000)*40)*dt;if(l.y>980){l.y=R(60,220);l.x=R(0,2576)}oval(l.x,l.y,13,6,l.col,Math.sin(t/500+l.p))}
for(const b of bugs){const T=t/1000+b.p;move(b,dt,T);paint(b,T)}
if(tag&&t<tag.until){const f=15/s;x.font=`700 ${f}px sans-serif`;const tw=x.measureText(tag.b.name).width+f,a=Math.max(-ox/s,Math.min(tag.b.x-tw/2,(w-ox)/s-tw)),e=tag.b.y-f*3;x.fillStyle='#081c24ee';x.fillRect(a,e,tw,f*1.8);x.fillStyle='#fff';x.fillText(tag.b.name,a+f/2,e+f*1.2)}
x.restore()}
c.addEventListener('pointerdown',e=>{const q=c.getBoundingClientRect(),a=(e.clientX-q.left-ox)/s,b=(e.clientY-q.top-oy)/s,d=n=>Math.hypot(n.x-a,n.y-b);
const near=bugs.reduce((m,n)=>d(n)<d(m)?n:m);tag=d(near)<Math.max(60,28/s)?{b:near,until:performance.now()+3500}:null;if(still)frame(last)});
function size(){const r=Math.min(2,devicePixelRatio);w=c.offsetWidth;h=c.offsetHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);if(still)frame(last)}
addEventListener('resize',size);new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(c);
bg.onload=()=>{size();requestAnimationFrame(frame)};bg.src='assets/images/home/forest.png'})();
