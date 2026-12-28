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
const leaves=Array.from({length:14},()=>({x:R(0,2576),y:R(0,900),p:R(0,9),col:pick(['#4f8f1f','#8bb52b','#d9a521'])}));
function move(b,dt,T){const k=b.type;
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
function paint(b,T){const k=b.type;x.save();if(k=='spider')path('#eee',2,2115,250,b.x,b.y);x.translate(b.x,b.y);
if(k=='butterfly'){const f=b.wait>0?.6+.4*Math.sin(T*2.4):.12+Math.abs(Math.sin(T*13))*.88;x.rotate(b.wait>0?0:Math.cos(b.a)*.3);
for(const m of[-1,1]){x.save();x.scale(m*f,1);x.fillStyle=b.col;x.strokeStyle='#33200f';x.lineWidth=4;x.beginPath();x.moveTo(0,-4);x.bezierCurveTo(14,-48,60,-46,47,-16);x.bezierCurveTo(40,0,14,0,0,0);x.bezierCurveTo(34,2,46,26,27,34);x.bezierCurveTo(12,40,2,18,0,5);x.fill();x.stroke();oval(36,-24,5,5,'#fffc');oval(23,20,4,4,'#fffc');x.restore()}
oval(0,0,4,21,'#2b1b0e');path('#2b1b0e',2,-9,-34,0,-18,9,-34)}
else if(k=='bee'){x.scale(Math.cos(b.a)<0?-1:1,1);const f=Math.sin(T*75)*.5;oval(-3,-18,10,19,'#ffffffcc',-.5+f);oval(8,-16,8,16,'#ffffff99',.3+f);oval(0,0,23,16,'#ffc21a');for(const a of[-11,1])oval(a,0,4,15,'#231a10');oval(22,-2,10,11,'#231a10');oval(26,-5,3,3,'#fff')}
else if(k=='dragonfly'){x.rotate(b.a);for(const m of[-1,1])for(const a of[0,15])oval(a-8,m*31,7,33,'#e8fbffbb',m*(a-9)/30+Math.sin(T*60)*.07);path(b.col,7,12,0,-62,0);oval(14,0,14,9,b.col);oval(31,0,9,11,'#173a33');oval(35,-6,4,4,'#bff')}
else if(k=='ant'){for(let l=-1;l<2;l++)for(const m of[-1,1])path('#24120a',2.5,l*5,0,l*11,m*7,l*15+Math.sin(T*14+l*2+m)*5,m*14);oval(12,0,10,7,'#3a1c0e');oval(0,0,6,5,'#24120a');oval(-11,-2,8,7,'#3a1c0e');path('#24120a',1.5,-15,-7,-23,-17)}
else if(k=='ladybird'){x.scale(b.a||1,1);for(let l=-1;l<2;l++)path('#111',3,l*11,6,l*18+Math.sin(T*10+l*2)*5,21);oval(21,3,10,10,'#111');oval(0,0,23,18,'#e5301f');path('#111',2,-22,0,20,-3);for(const[a,e]of[[-10,-9],[5,-10],[-4,7],[12,6]])oval(a,e,4,4,'#111');oval(-6,-12,7,3,'#fff8')}
else if(k=='hopper'){x.scale(b.a||1,1);for(const a of[-5,14])path('#3f6b12',4,a,6,a+8,24);oval(0,0,34,11,'#6fae1f');oval(-6,-4,30,6,'#9fd13a',-.08);oval(33,-6,13,13,'#6fae1f');oval(37,-9,4,4,'#1b1b1b');path('#3f6b12',6,6,4,-25,b.j<1?0:-24,-40,b.j<1?18:22);path('#3f6b12',2,40,-16,62,-42+Math.sin(T*3)*5)}
else if(k=='caterpillar'){for(let n=0;n<8;n++){const u=n*17-60,v=-Math.max(0,Math.sin(T*3-n*.8))*12;path('#33500f',3,u,v+8,u,14);oval(u,v,13,13,n%2?'#8ccf2e':'#6fb320')}oval(76,-5,14,14,'#b5572a');oval(81,-9,3,3,'#111');path('#111',2,78,-18,86,-32)}
else{for(let l=0;l<4;l++)for(const m of[-1,1])path('#1d1410',3,0,0,m*18,l*9-20+Math.sin(T*4+l)*3,m*29,l*13-14);oval(0,9,13,16,'#2a1d17');oval(0,-9,9,9,'#1d1410');oval(0,11,4,6,'#d9452f')}
x.restore()}
function frame(t){if(!still)requestAnimationFrame(frame);const dt=still?0:Math.min(.05,(t-last)/1000);last=t;if(!seen||!bg.complete)return;
s=Math.max(w/2576,h/1088);ox=(w-2576*s)*(.5+(still?0:Math.sin(t/11000)*.5));oy=h-1088*s;x.save();x.translate(ox,oy);x.scale(s,s);x.drawImage(bg,0,0,2576,1088);
for(let i=0;i<3;i++){const q=(t/3200+i/3)%1;x.strokeStyle=`rgba(255,255,255,${.8*(1-q)})`;x.lineWidth=3;x.beginPath();x.ellipse(1850+i*95,740+i%2*22,8+q*55,3+q*14,0,0,TAU);x.stroke()}
for(const l of leaves){l.y+=38*dt;l.x+=Math.sin(t/700+l.p)*45*dt;if(l.y>980){l.y=R(60,220);l.x=R(0,2576)}oval(l.x,l.y,13,6,l.col,Math.sin(t/500+l.p))}
for(const b of bugs){const T=t/1000+b.p;move(b,dt,T);paint(b,T)}
if(tag&&t<tag.until){const f=15/s;x.font=`700 ${f}px sans-serif`;const tw=x.measureText(tag.b.name).width+f,a=Math.max(-ox/s,Math.min(tag.b.x-tw/2,(w-ox)/s-tw)),e=tag.b.y-f*3;x.fillStyle='#081c24ee';x.fillRect(a,e,tw,f*1.8);x.fillStyle='#fff';x.fillText(tag.b.name,a+f/2,e+f*1.2)}
x.restore()}
c.addEventListener('pointerdown',e=>{const q=c.getBoundingClientRect(),a=(e.clientX-q.left-ox)/s,b=(e.clientY-q.top-oy)/s,d=n=>Math.hypot(n.x-a,n.y-b);
const near=bugs.reduce((m,n)=>d(n)<d(m)?n:m);tag=d(near)<Math.max(60,28/s)?{b:near,until:performance.now()+3500}:null;if(still)frame(last)});
function size(){const r=Math.min(2,devicePixelRatio);w=c.offsetWidth;h=c.offsetHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);if(still)frame(last)}
addEventListener('resize',size);new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(c);
bg.onload=()=>{size();requestAnimationFrame(frame)};bg.src='assets/images/home/forest.png'})();
