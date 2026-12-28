// Turns the rendered chapter into a 3D page-turning book
window.makeBook=()=>{const root=document.querySelector('#chapter-content');
const cover=document.createElement('section');cover.className='chapter-section cover';
cover.append(...[...root.children].filter(e=>!e.matches('section,button')));
const pages=[cover,...root.querySelectorAll(':scope>section')],btn=root.querySelector(':scope>button');if(btn)pages.at(-1).append(btn);
const book=document.createElement('div');book.className='book';pages.forEach(p=>{p.classList.add('page');book.append(p)});
const nav=document.createElement('div');nav.className='book-nav';nav.innerHTML='<button class="btn">Previous page</button><span></span><button class="btn">Next page</button>';
root.append(book,nav);const[prev,count,next]=nav.children;
const narrow=matchMedia('(max-width:760px)'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let i=0,busy=false;const step=()=>narrow.matches?1:2;
const set=(l,r)=>pages.forEach(p=>{p.classList.toggle('left',p===l);p.classList.toggle('right',p===r)});
function show(){const s=step();set(pages[i],s==2?pages[i+1]:null);
count.textContent=`Page ${i+1}${s==2&&pages[i+1]?'–'+(i+2):''} of ${pages.length}`;prev.disabled=!i;next.disabled=i+s>=pages.length;
document.querySelector('#reading-progress-bar').style.width=Math.min(100,(i+s)/pages.length*100)+'%';
document.querySelectorAll('#chapter-toc a').forEach(a=>a.classList.toggle('active',[pages[i],s==2&&pages[i+1]].some(p=>p&&a.hash==='#'+p.id)))}
function face(p,cls){const f=p?p.cloneNode(true):document.createElement('section');f.removeAttribute('id');
if(!p)f.className='chapter-section';f.classList.remove('left','right');f.classList.add('page','face',cls);return f}
function go(n){const s=step();n=Math.max(0,Math.min(n,pages.length-1));n-=n%s;if(n===i||busy)return;
if(still){i=n;return show()}busy=true;const fwd=n>i,two=s==2,leaf=document.createElement('div');leaf.className='leaf';
if(two){leaf.style.left=fwd?'50%':'14px';leaf.style.width='calc(50% - 14px)';leaf.style.transformOrigin=fwd?'left':'right';
leaf.append(face(pages[fwd?i+1:i],'front'),face(pages[fwd?n:n+1],'back'));set(pages[fwd?i:n],pages[fwd?n+1:i+1])}
else{leaf.style.left='14px';leaf.style.width='calc(100% - 28px)';leaf.style.transformOrigin='left';
leaf.append(face(pages[fwd?i:n],'front'),face(null,'back'));set(pages[fwd?n:i])}
book.append(leaf);const turned=`rotateY(${two&&!fwd?180:-180}deg)`,k=[{transform:'rotateY(0deg)'},{transform:turned}];
leaf.animate(!two&&!fwd?k.reverse():k,{duration:900,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'}).onfinish=()=>{leaf.remove();i=n;busy=false;show()}}
prev.onclick=()=>go(i-step());next.onclick=()=>go(i+step());
addEventListener('keydown',e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()});
let sx=0,sy=0;book.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
book.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(e.changedTouches[0].clientY-sy)&&!e.target.closest('.chapter-table-wrap,table'))go(i+(dx<0?step():-step()))});
document.querySelector('#chapter-toc').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();go(pages.findIndex(p=>'#'+p.id===a.hash))});
narrow.addEventListener('change',()=>{i-=i%step();show()});show()};
