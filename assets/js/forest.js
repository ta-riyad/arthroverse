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
[['wasp','Paper wasp · order Hymenoptera',520,330,300,110,.7],['fly','Housefly · order Diptera',1480,760,170,90,1.7],['mosquito','Mosquito · order Diptera',1760,600,120,80,.9],['moth','Moth · order Lepidoptera',1180,330,330,130,.45],['mantis','Praying mantis · order Mantodea',1360,790,30,0,.3],['rhino','Rhinoceros beetle · order Coleoptera',1150,930,210,0,.12],['stinkbug','Stink bug · order Hemiptera',390,610,90,30,.2],['cicada','Cicada · order Hemiptera',2290,520,4,6,.5],['stick','Stick insect · order Phasmatodea',800,975,60,3,.15]]
.forEach(([t,n,...a])=>add(t,n,t=='fly'||t=='mosquito'?2:1,roam(...a)));
const wing=(a,b,rx,ry,rot)=>{oval(a,b,rx,ry,'#eefaffaa',rot);x.strokeStyle='#4a5a6688';x.lineWidth=1;x.stroke()};
const legs=(col,T,span,len)=>{for(let l=-1;l<2;l++)path(col,3,l*span,0,l*span*1.8+Math.sin(T*7+l*2)*4,len*.55,l*span*2.2,len)};
const extra={
wasp(T){const f=Math.sin(T*70)*.4;wing(-8,-20,8,24,-.7+f);legs('#2b1a05',T,7,22);oval(-22,4,19,11,'#ffcf1a',-.3);for(const a of[-30,-20])path('#1b1205',4,a,-2,a+4,13);oval(2,0,12,10,'#1b1205');oval(18,-3,10,10,'#ffb300');oval(22,-5,3,4,'#111');path('#111',2,22,-12,36,-24)},
fly(T){const f=Math.sin(T*90)*.5;wing(-8,-13,7,19,-1+f);legs('#111',T,6,15);oval(-9,1,14,10,'#3d434a');oval(6,0,10,9,'#22262b');oval(17,-2,8,8,'#a3261c')},
mosquito(T){const f=Math.sin(T*90)*.4;wing(-12,-12,5,22,-1.1+f);for(let l=-1;l<2;l++)path('#222',1.5,l*5,0,l*16-8,8,l*24-14,28+Math.sin(T*5+l)*3);path('#4a3b30',5,-28,9,-4,0);oval(2,-2,8,7,'#33281f');oval(12,-3,6,6,'#111');path('#111',1.5,16,0,31,13)},
moth(T){const f=.3+Math.abs(Math.sin(T*9))*.7;for(const m of[-1,1]){x.save();x.scale(m*f,1);oval(22,-9,27,15,'#b9a284',-.5);oval(15,12,17,13,'#d8c6a5',.5);oval(28,-12,6,6,'#5b4330');x.restore()}oval(0,2,6,19,'#5b4330');path('#5b4330',2,-14,-30,0,-15,14,-30)},
mantis(T){const r=Math.sin(T*1.3)*4;legs('#3f7d20',0,16,34);oval(-24,-2,34,10,'#5ea52b',.12);path('#6fb832',11,0,-4,24+r,-48);path('#4c8c22',6,20+r,-38,48+r,-24,40+r,-54);oval(30+r,-60,14,9,'#7cc63c',.25);oval(38+r,-64,5,5,'#dce775');path('#3f7d20',1.5,30+r,-68,18+r,-98)},
rhino(T){legs('#1d0f08',T,13,24);oval(-6,-8,32,20,'#4a2313');oval(-12,-18,15,5,'#ffffff55',-.15);path('#2a140a',2,-4,-28,0,8);oval(27,-7,13,13,'#2a140a');path('#2a140a',7,34,-12,52,-28,50,-44)},
stinkbug(T){legs('#33401a',T,10,19);x.fillStyle='#6d8f2a';x.beginPath();x.moveTo(-28,-4);x.lineTo(-10,-22);x.lineTo(18,-20);x.lineTo(26,-6);x.lineTo(12,8);x.lineTo(-12,8);x.fill();path('#405816',2,-24,-5,4,-12,16,-20);oval(27,-7,8,7,'#4f6b1e');path('#222',2,30,-10,48,-24)},
cicada(T){x.rotate(-1.4);legs('#20160e',0,10,20);oval(-20,-9,38,9,'#dff4ff99',.12);oval(-3,0,28,13,'#4c3b22');for(const a of[-18,-8,2])path('#1f170c',3,a,-10,a,10);oval(24,-1,13,13,'#2e3a1c');for(const a of[-9,8])oval(29,a,5,5,'#c2452b')},
stick(T){const r=Math.sin(T*1.8)*3;for(const a of[-36,0,38])path('#6b4f2a',3,a,r,a-15,14,a-24,30);path('#8a6a3a',8,-70,3,64,-4+r);path('#6b4f2a',2,62,-5+r,96,-28)}};
const leaves=Array.from({length:14},()=>({x:R(0,2576),y:R(0,900),p:R(0,9),col:pick(['#4f8f1f','#8bb52b','#d9a521'])}));
function move(b,dt,T){const k=b.type;
if(extra[k]){const u=T*b.sp,nx=b.cx+Math.sin(u)*b.rx+Math.sin(u*2.7)*b.rx*.25,ny=b.cy+Math.cos(u*1.6)*b.ry;if(Math.abs(nx-b.x)>.05)b.a=nx>b.x?1:-1;b.x=nx;b.y=ny;return}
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
else if(extra[k]){x.scale(k=='cicada'?1:b.a||1,1);x.scale(1.15,1.15);extra[k](T)}
else{for(let l=0;l<4;l++)for(const m of[-1,1])path('#1d1410',3,0,0,m*18,l*9-20+Math.sin(T*4+l)*3,m*29,l*13-14);oval(0,9,13,16,'#2a1d17');oval(0,-9,9,9,'#1d1410');oval(0,11,4,6,'#d9452f')}
x.restore()}
const gust=T=>.65+.35*Math.sin(T*.45)+.2*Math.sin(T*1.3);
// Wind: a small shader bends only the plants in the painting
let gl,gc,uT,uG,dead=false;
function sway(T){if(dead||still)return bg;try{if(!gl){gc=document.createElement('canvas');gc.width=2576;gc.height=1088;gl=gc.getContext('webgl');
const pr=gl.createProgram(),sh=(type,src)=>{const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);gl.attachShader(pr,o)};
sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0,1);}');
sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 v;uniform sampler2D s;uniform float T,G;
float area(vec2 p,vec2 c,vec2 r){return 1.-smoothstep(.45,1.,length((p-c)/r));}
void main(){vec2 p=v*vec2(2576.,1088.);
float a=14.*area(p,vec2(2180.,560.),vec2(210.,210.))*clamp((705.-p.y)/180.,0.,1.)
+13.*area(p,vec2(120.,450.),vec2(330.,230.))+7.*area(p,vec2(370.,620.),vec2(230.,190.))
+9.*(1.-smoothstep(170.,330.,p.y))+13.*smoothstep(965.,1000.,p.y)*clamp((1088.-p.y)/90.,0.,1.);
float d=a*G*(sin(T*1.9-p.x*.011+p.y*.009)+.35*sin(T*4.3+p.x*.031));
gl_FragColor=texture2D(s,v-vec2(d/2576.,d*.12*sin(T*2.6+p.x*.02)/1088.));}`);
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
