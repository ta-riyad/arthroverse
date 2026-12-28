// Layered 3D forest with living insects
(()=>{const c=document.querySelector('#forest');if(!c)return;const x=c.getContext('2d');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
let w,h,layers=[],bugs=[],grass=[],px=0,py=0,mx=-999,my=-999,cx=x,seen=true;
const oval=(a,b,rx,ry,col,rot=0)=>{cx.fillStyle=col;cx.beginPath();cx.ellipse(a,b,rx,ry,rot,0,TAU);cx.fill()};
const line=(pts,col,lw)=>{cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();cx.moveTo(pts[0],pts[1]);cx.quadraticCurveTo(...pts.slice(2));cx.stroke()};
function forest(d){const o=document.createElement('canvas');o.width=w+120;o.height=h;cx=o.getContext('2d');
const L=14+d*13,trunk=`hsl(${150-d*35} 25% ${38-d*9}%)`,n=Math.ceil(w/(150-d*22));
for(let i=0;i<=n;i++){const tx=i*(w+120)/n+R(-50,50),tw=6+d*d*3.5,base=h*(.72+d*.07);
line([tx,base,tx+R(-20,20),h*.45,tx+R(-30,30),0],trunk,tw);
for(let b=0;b<3;b++){const y=h*R(.12,.5);line([tx,y+40,tx+R(-40,40),y+10,tx+R(-90,90),y-20],trunk,tw*.3)}
for(let k=0;k<90;k++)oval(tx+R(-90,90),R(-20,h*(.34-d*.04)),R(5,13),R(3,6),`hsl(${R(100,150)} 40% ${L+R(-6,12)-(d>2?8:0)}%)`,R(0,3))}
cx.fillStyle=`hsl(${135-d*10} 35% ${30-d*7}%)`;cx.beginPath();cx.moveTo(0,h);for(let a=0;a<=w+120;a+=60)cx.lineTo(a,h*(.72+d*.07)+Math.sin(a/130+d*2)*14);cx.lineTo(w+120,h);cx.fill();
cx=x;return o}
function size(){const r=devicePixelRatio>1?1.5:1;w=c.offsetWidth;h=c.offsetHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);
layers=[0,1,2,3].map(forest);
grass=Array.from({length:w/5|0},()=>({x:R(0,w),l:R(25,95),p:R(0,7),hue:R(90,140)}));
const kinds=['fly','fly','fly','fly','fly','bee','bee','bee','dragon','dragon','lady','lady','beetle','ant','ant','ant','ant','ant','ant','glow','glow','glow','glow','glow','glow','glow','glow','glow'];
let ant=0;bugs=kinds.map((k,i)=>({k,d:k=='ant'||k=='lady'||k=='beetle'?3:i%4,x:k=='ant'?(ant++)*34:R(0,w),y:k=='ant'?h*.95:k=='lady'||k=='beetle'?h*R(.89,.93):R(h*.15,h*.75),a:R(0,TAU),p:R(0,99),col:['#ff9f1c','#4cc9f0','#f72585','#ffe66d','#b388ff'][i%5]}))}
function move(b,t){const T=t/1000+b.p;
if(b.k=='ant'){b.x=(b.x+.7)%(w+40);return}
if(b.k=='lady'||b.k=='beetle'){b.x=(b.x+(b.k=='lady'?.35:-.25)+w+40)%(w+40);return}
b.a+=Math.sin(T*1.3)*.025+Math.sin(T*3.1)*.02;
let v={fly:1,bee:1.7,dragon:Math.sin(T*1.4)>.3?4.5:.15,glow:.35}[b.k];
const dx=b.x-mx,dy=b.y-my;if(dx*dx+dy*dy<14000){b.a=Math.atan2(dy,dx);v+=2.5}
b.x+=Math.cos(b.a)*v;b.y+=Math.sin(b.a)*v*.6+(b.k=='fly'?Math.sin(T*9)*.9:0);
if(b.x<-40)b.x=w+40;if(b.x>w+40)b.x=-40;if(b.y<40||b.y>h*.85){b.a=-b.a;b.y=Math.max(40,Math.min(h*.85,b.y))}}
function paint(b,t){const s=.45+b.d*.28;x.save();x.translate(b.x,b.y+(b.k=='ant'?Math.sin(b.x/40)*3:0));x.scale(s,s);
if(b.k=='glow'){const g=.5+.5*Math.sin(t/300+b.p);x.shadowBlur=18;x.shadowColor='#eaff7b';oval(0,0,3,3,`rgba(234,255,123,${g})`)}
else if(b.k=='fly'){x.rotate(Math.cos(b.a)*.35);const f=.15+Math.abs(Math.sin(t/110+b.p))*.85;
for(const m of[-1,1]){x.save();x.scale(m*f,1);oval(13,-7,15,11,b.col,-.5);oval(9,9,9,8,b.col,.5);oval(17,-10,4,3,'#fff9');x.restore()}
oval(0,0,2.5,13,'#241a12');line([0,-11,-3,-20,-8,-22],'#241a12',1);line([0,-11,3,-20,8,-22],'#241a12',1)}
else if(b.k=='bee'){x.scale(Math.cos(b.a)<0?-1:1,1);const f=Math.sin(t/18)*.6;oval(-2,-11,7,12,'#fff8',-.5+f);oval(5,-10,6,10,'#fff6',.3+f);
oval(0,0,13,9,'#ffbe0b');for(const a of[-6,1])oval(a,0,2,8.5,'#1b1b1b');oval(13,-1,6,6,'#1b1b1b')}
else if(b.k=='dragon'){x.rotate(b.a);for(const m of[-1,1])for(const a of[2,10]){oval(a-3,m*16,4,17,'#cfefff88',m*(a-6)/18+Math.sin(t/25)*.08)}
line([8,0,-12,0,-34,0],'#1bbf9f',4);oval(9,0,7,5,'#0e7c66');oval(17,0,5,6,'#123c35')}
else if(b.k=='ant'){for(let l=-1;l<2;l++)for(const m of[-1,1])line([l*3,0,l*6,m*5,l*9+Math.sin(t/70+l*2+m)*3,m*9],'#1a0f08',1.2);oval(-8,0,6,4.5,'#1a0f08');oval(0,0,3.5,3,'#1a0f08');oval(7,-1,4.5,4,'#1a0f08')}
else{if(b.k=='beetle')x.scale(-1,1);for(let l=-1;l<2;l++)line([l*7,4,l*10,10,l*12+Math.sin(t/120+l*2)*4,14],'#111',2);
oval(13,1,6,6,'#111');oval(0,0,14,11,b.k=='lady'?'#e63222':'#1d6f5a');line([-13,0,0,-3,11,0],'#111',1.5);
if(b.k=='lady')for(const[a,e]of[[-6,-5],[3,-6],[-2,4],[7,3]])oval(a,e,2.5,2.5,'#111');else oval(-3,-5,6,2,'#9fffe0aa')}
x.restore()}
function frame(t){if(!still)requestAnimationFrame(frame);if(!seen)return;
const sky=x.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#123c3a');sky.addColorStop(.6,'#8fbf8a');sky.addColorStop(1,'#d8d99a');x.fillStyle=sky;x.fillRect(0,0,w,h);
x.save();x.globalCompositeOperation='lighter';for(let i=0;i<5;i++){x.fillStyle=`rgba(255,240,170,${.045+.025*Math.sin(t/1700+i*2)})`;x.beginPath();const a=w*.68+i*40;x.moveTo(a,0);x.lineTo(a+30,0);x.lineTo(a-w*.3+i*90,h);x.lineTo(a-w*.3+i*90-90,h);x.fill()}x.restore();
layers.forEach((l,d)=>{x.drawImage(l,-60+px*(d+1)*13+Math.sin(t/2600+d)*d*1.5,py*d*4);
for(const b of bugs)if(b.d==d){move(b,t);if(d<3||b.k=='fly'||b.k=='bee'||b.k=='dragon'||b.k=='glow')paint(b,t)}
if(d<3){x.fillStyle='rgba(190,225,190,.11)';x.fillRect(0,0,w,h)}});
for(const g of grass){const s=Math.sin(t/900+g.p+g.x/140)*12;line([g.x,h,g.x,h-g.l*.6,g.x+s,h-g.l],`hsl(${g.hue} 45% 18%)`,3)}
for(const b of bugs)if(b.k=='ant'||b.k=='lady'||b.k=='beetle')paint(b,t);
x.fillStyle='rgba(4,20,18,.28)';x.fillRect(0,0,w,h)}
const P=e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;px=.5-mx/w;py=.5-my/h};
c.parentElement.addEventListener('pointermove',P);c.parentElement.addEventListener('pointerleave',()=>{mx=my=-999});
let last=c.offsetWidth;addEventListener('resize',()=>{if(c.offsetWidth!==last){last=c.offsetWidth;size();if(still)frame(0)}});
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(c);size();requestAnimationFrame(frame)})();
