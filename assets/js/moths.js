// Night light trap: moths gather around the pointer
(()=>{const c=document.querySelector('#trap');if(!c)return;const x=c.getContext('2d');let w,h,L;
const size=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;L={x:w*.75,y:h*.35}};size();addEventListener('resize',size);
c.parentElement.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();L={x:e.clientX-r.left,y:e.clientY-r.top}});
const m=Array.from({length:14},(_,i)=>({x:Math.random()*w,y:Math.random()*h,vx:0,vy:0,s:6+i%5*2,p:i}));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(t){x.clearRect(0,0,w,h);const g=x.createRadialGradient(L.x,L.y,0,L.x,L.y,130);g.addColorStop(0,'#fff3b0aa');g.addColorStop(1,'#fff3b000');x.fillStyle=g;x.fillRect(0,0,w,h);
for(const b of m){b.vx=(b.vx+(L.x-b.x)*.0006+(Math.random()-.5)*.9)*.97;b.vy=(b.vy+(L.y-b.y)*.0006+(Math.random()-.5)*.9)*.97;b.x+=b.vx;b.y+=b.vy;
const f=.35+Math.abs(Math.sin(t/70+b.p))*.65;x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx)+Math.PI/2);x.fillStyle=b.p%3?'#d9cbb0':'#f2a81d';
for(const d of[-1,1]){x.beginPath();x.ellipse(d*b.s*f,-b.s*.2,b.s*f,b.s*.7,d*.5,0,7);x.ellipse(d*b.s*.6*f,b.s*.6,b.s*.6*f,b.s*.45,-d*.5,0,7);x.fill()}
x.fillStyle='#4a3b2a';x.beginPath();x.ellipse(0,0,b.s*.18,b.s,0,0,7);x.fill();x.restore()}
if(!still)requestAnimationFrame(draw)}requestAnimationFrame(draw)})();
