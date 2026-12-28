// Old bound book: content flows into fixed pages (no scrolling) with a curling page turn
window.makeBook=()=>{const root=document.querySelector('#chapter-content'),el=(c,h='')=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;return d};
const studied=root.querySelector(':scope>button'),flow=el('flow');flow.append(...root.querySelectorAll(':scope>section'));
flow.querySelectorAll('details').forEach(d=>d.open=true);flow.querySelectorAll('img').forEach(m=>m.loading='eager');
const cover=el('flow cover');cover.append(...[...root.children].filter(e=>e!==studied));
const book=el('book'),nav=el('book-nav','<button class="btn">Previous page</button><span></span><button class="btn">Next page</button>');
const stage=el('stage closed'),hard=el('hardcover'),face=el('hc');hard.tabIndex=0;hard.setAttribute('role','button');hard.setAttribute('aria-label','Open the book');
face.append(el('brandline','ArthroVerse'),...['.chapter-kicker','.chapter-title','.chapter-subtitle','.chapter-meta'].map(q=>cover.querySelector(q)?.cloneNode(true)).filter(Boolean),el('open-cue','Open the book'));hard.append(face);
stage.append(book,hard);root.append(stage,nav);const shut=()=>stage.classList.contains('closed'),setOpen=v=>{stage.classList.toggle('closed',!v);hard.tabIndex=v?-1:0;show()};
const edges=()=>[el('edge l'),el('edge r')];if(studied)root.append(studied);const[prev,count,next]=nav.children;
const narrow=matchMedia('(max-width:760px)'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,G=60;
let i=0,busy=false,total=1,W=0,H=0,starts={};const step=()=>narrow.matches?1:2;
function page(n,side){const p=el('page '+side);if(n==null||n<0||n>=total)return p;const win=el('window');let c;
if(n===0)c=cover.cloneNode(true);else{c=flow.cloneNode(true);c.style.cssText=`width:${W}px;height:${H}px;column-width:${W}px;transform:translateX(${-(n-1)*(W+G)}px)`}
c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));win.append(c);p.append(win,el('folio',n?String(n):''));return p}
function show(){const two=step()==2;book.replaceChildren(...edges(),el('ribbon'),page(i,two?'left':'single'),...(two?[page(i+1,'right')]:[]));
const done=i/Math.max(1,total-1);book.style.setProperty('--l',10+done*16+'px');book.style.setProperty('--r',26-done*16+'px');
count.textContent=`Page ${i+1}${two&&i+1<total?'–'+(i+2):''} of ${total}`;prev.disabled=shut();prev.textContent=i?'Previous page':'Close book';if(shut())count.textContent='Front cover';next.disabled=!shut()&&i+step()>=total;next.textContent=shut()?'Open book':'Next page';
document.querySelector('#reading-progress-bar').style.width=Math.min(100,(i+step())/total*100)+'%';
const now=i+step()-1;let cur;for(const id in starts)if(starts[id]<=now)cur=id;
document.querySelectorAll('#chapter-toc a').forEach(a=>a.classList.toggle('active',a.hash==='#'+cur))}
function layout(){if(busy)return;book.replaceChildren();const probe=el('page '+(step()==2?'left':'single')),win=el('window');probe.append(win);book.append(probe);
W=win.clientWidth;H=win.clientHeight;book.style.setProperty('--h',H+'px');flow.style.cssText=`width:${W}px;height:${H}px;column-width:${W}px`;win.append(flow);
total=1+Math.max(1,Math.round((flow.scrollWidth+G)/(W+G)));const x0=flow.getBoundingClientRect().left;starts={};
flow.querySelectorAll(':scope>section').forEach(s=>starts[s.id]=1+Math.round((s.getClientRects()[0].left-x0)/(W+G)));
flow.remove();i=Math.min(i,total-1);i-=i%step();show()}
function go(n){const s=step();n=Math.max(0,Math.min(n,total-1));n-=n%s;if(n===i||busy)return;
if(still){i=n;return show()}busy=true;const two=s==2,fwd=n>i,lo=Math.min(i,n),hi=Math.max(i,n);
const under=two?[page(lo,'left'),page(hi+1,'right')]:[page(fwd?hi:i,'single')];book.replaceChildren(...edges(),el('ribbon'),...under);
const front=two?(fwd?i+1:n+1):lo,back=two?(fwd?n:i):null,N=10,pw=under[0].offsetWidth,sw=pw/N,leaf=el('leaf '+(two?'two':'one')),strips=[];
let parent=leaf;for(let k=0;k<N;k++){const st=el('strip');st.style.width=sw+'px';st.style.left=k?sw+'px':'0';
for(const[cls,num,off]of[['front',front,k],['back',back,N-1-k]]){const face=el('face '+cls),p=page(num,cls=='front'?(two?'right':'single'):'left');p.style.width=pw+'px';p.style.left=-off*sw+'px';face.append(p);st.append(face)}
parent.append(st);strips.push(st);parent=st}book.append(leaf);let t0;
(function turn(t){t0??=t;const q=Math.min(1,(t-t0)/1100),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2,p=fwd?e:1-e,bend=Math.sin(p*Math.PI);let abs=0;
strips.forEach((st,k)=>{const a=k?bend*56/(N-1):-180*p-bend*35;abs+=a;st.style.transform=`rotateY(${a}deg)`;st.style.setProperty('--sh',Math.abs(Math.sin(abs*Math.PI/180))*.3)});
if(q<1)requestAnimationFrame(turn);else{i=n;busy=false;show()}})(performance.now())}
prev.onclick=()=>{if(busy||shut())return;i?go(i-step()):setOpen(false)};next.onclick=()=>shut()?setOpen(true):go(i+step());
hard.onclick=()=>setOpen(true);hard.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setOpen(true)}};
addEventListener('keydown',e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()});
let sx=0;book.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
book.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(i+(dx<0?step():-step()))});
book.addEventListener('click',e=>{const m=e.target.closest('img');if(m){const box=document.querySelector('#image-lightbox'),z=box.querySelector('img');z.src=m.src;z.alt=m.alt;box.querySelector('p').textContent=m.closest('figure')?.querySelector('figcaption')?.textContent||m.alt;box.hidden=false}
else if(!e.target.closest('a')){const r=book.getBoundingClientRect(),u=(e.clientX-r.left)/r.width;if(u>.9)next.click();if(u<.1)prev.click()}});
document.querySelector('#chapter-toc').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();if(shut())setOpen(true);go(starts[a.hash.slice(1)]??0);book.scrollIntoView({block:'nearest'})});
let timer;const later=()=>{clearTimeout(timer);timer=setTimeout(layout,200)};addEventListener('resize',later);
flow.querySelectorAll('img').forEach(m=>{m.addEventListener('load',later);m.addEventListener('error',later)});
document.fonts.ready.then(later);layout()};
