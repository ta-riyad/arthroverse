const params = new URLSearchParams(location.search);
const chapterId = params.get('id') || 'ENT-001';
const contentRoot = document.querySelector('#chapter-content');
const toc = document.querySelector('#chapter-toc');
let currentIndex = 0;
let allChapters = [];

async function initReader() {
  try {
    const response = await fetch('../data/chapters.json');
    if (!response.ok) throw new Error('Chapter data could not be loaded.');
    allChapters = await response.json();
    currentIndex = allChapters.findIndex(ch => ch.id === chapterId);
    if (currentIndex < 0) throw new Error(`Chapter ${chapterId} was not found.`);
    renderChapter(allChapters[currentIndex]);
    setupProgress();
  } catch (error) {
    contentRoot.innerHTML = `<p class="loading">${escapeHTML(error.message)} Return to the <a href="../index.html">chapter library</a>.</p>`;
  }
}
function renderChapter(ch) {
  document.title = `${ch.title} — ENTO LIBRARY`;
  const status = ch.reviewStatus || 'draft';
  contentRoot.innerHTML = `
    <div class="breadcrumb"><a href="../index.html">Home</a> / <a href="../index.html#chapters">Chapter Library</a> / ${escapeHTML(ch.id)}</div>
    <p class="chapter-kicker">${escapeHTML(ch.id)} · ${escapeHTML(ch.category || 'ENTOMOLOGY')}</p>
    <h1 class="chapter-title">${escapeHTML(ch.title)}</h1>
    <p class="chapter-subtitle">${escapeHTML(ch.subtitle || ch.summary || "")}</p>
    <p class="chapter-meta"><span>${escapeHTML(ch.category || 'Field guide')}</span><span>•</span><span>Contributor: ${escapeHTML(ch.contributor?.name || 'To be added')}</span><span>•</span><span>Status: ${escapeHTML(status)}</span></p>
    ${ch.sections.map(renderSection).join('')}
    <p class="figure-credit">Image note: Figures are placeholders for original practical photographs or a student-prepared labelled diagram. External images require a source and appropriate permission or licence.</p>`;
  toc.innerHTML = ch.sections.map(section => `<a href="#${escapeHTML(section.id)}">${escapeHTML(section.title)}</a>`).join('');
  renderPagination();
  observeSections();
  setupLightbox();
}
function renderSection(section) {
  let body = '';
  if (section.type === 'callout') body = `<div class="chapter-callout">${escapeHTML(section.content)}</div>`;
  if (section.type === 'paragraphs') body = (section.content || []).map(p => `<p>${escapeHTML(p)}</p>`).join('');
  if (section.type === 'list') body = `<ul>${(section.items || []).map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`;
  if (section.type === 'table') body = renderTable(section.headers, section.rows);
  if (section.type === 'references') body = `<ol class="references-list">${(section.items || []).map(item => `<li>${linkify(escapeHTML(item))}</li>`).join('')}</ol>`;
  if (section.figure) body += renderFigure(section.figure);
  if (section.figures) body += section.figures.map(renderFigure).join('');
  if (section.table) body += renderTable(section.table.headers, section.table.rows);
  if (section.note) body += `<div class="chapter-note warning"><b>Important note</b><br>${escapeHTML(section.note)}</div>`;
  if (section.subheading) body += `<h3>${escapeHTML(section.subheading)}</h3>`;
  if (section.extraParagraph) body += `<p>${escapeHTML(section.extraParagraph)}</p>`;
  if (section.list2) body += `<ul>${section.list2.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul>`;
  if (section.subheading2) body += `<h3>${escapeHTML(section.subheading2)}</h3>`;
  if (section.subheading3) body += `<h3>${escapeHTML(section.subheading3)}</h3>`;
  if (section.extraParagraph2) body += `<p>${escapeHTML(section.extraParagraph2)}</p>`;
  if (section.note2) body += `<div class="chapter-note"><b>Better reporting</b><br>${escapeHTML(section.note2)}</div>`;
  return `<section class="chapter-section" id="${escapeHTML(section.id)}"><h2>${escapeHTML(section.title)}</h2>${body}</section>`;
}
function renderTable(headers, rows) {
  if (!headers || !rows) return '';
  return `<div class="chapter-table-wrap"><table class="chapter-table"><thead><tr>${headers.map(h=>`<th scope="col">${escapeHTML(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${escapeHTML(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function renderFigure(fig) {
  return `<figure class="figure-card">
    <img class="chapter-figure-image" src="../${escapeHTML(fig.image || '')}" alt="${escapeHTML(fig.alt || fig.title)}" loading="lazy">
    <div class="figure-placeholder" hidden><div><strong>${escapeHTML(fig.number)} · ${escapeHTML(fig.title)}</strong><small>${escapeHTML(fig.placeholder || 'Add the original figure file at the image path shown in the chapter JSON.')}</small><small style="margin-top:10px">IMAGE PATH: ${escapeHTML(fig.image || 'Add image path in chapter JSON')}</small></div></div>
    <figcaption><b>${escapeHTML(fig.number)}. ${escapeHTML(fig.title)}.</b> ${escapeHTML(fig.caption || '')}</figcaption>
  </figure>`;
}
function linkify(text) {
  return text.replace(/(https:\/\/doi\.org\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
}
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function renderPagination() {
  const prev = allChapters[currentIndex - 1], next = allChapters[currentIndex + 1];
  document.querySelector('#chapter-pagination').innerHTML = `${prev ? `<a href="?id=${encodeURIComponent(prev.id)}">← ${escapeHTML(prev.title)}</a>` : '<span></span>'}${next ? `<a href="?id=${encodeURIComponent(next.id)}">${escapeHTML(next.title)} →</a>` : '<a href="../index.html#chapters">Back to library →</a>'}`;
}
function setupProgress() {
  const bar = document.querySelector('#reading-progress-bar');
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
  };
  addEventListener('scroll', update, {passive:true}); update();
}
function observeSections() {
  const links = [...toc.querySelectorAll('a')];
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) links.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  }), {rootMargin:'-18% 0px -70% 0px'});
  document.querySelectorAll('.chapter-section').forEach(section => observer.observe(section));
}
function setupLightbox() {
  const lightbox = document.querySelector('#image-lightbox');
  document.querySelectorAll('.figure-card img').forEach(img => {
    img.addEventListener('error', () => {
      img.hidden = true;
      img.nextElementSibling.hidden = false;
    }, { once: true });
    img.addEventListener('click', () => {
      if (img.hidden) return;
      lightbox.querySelector('img').src = img.src; lightbox.querySelector('img').alt = img.alt;
      lightbox.querySelector('p').textContent = img.closest('figure').querySelector('figcaption').textContent;
      lightbox.hidden = false;
    });
  });
  const close = () => { lightbox.hidden = true; lightbox.querySelector('img').src = ''; };
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
}
initReader();

// Ladybird reading progress
const bug=document.body.appendChild(Object.assign(document.createElement('div'),{className:'bug-bar'}));
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;bug.style.width=(m>0?scrollY/m*100:0)+'%'},{passive:true});
