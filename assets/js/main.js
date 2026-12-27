const DATA_URL = 'data/chapters.json';
const searchInput = document.querySelector('#chapter-search');
const categoryFilter = document.querySelector('#category-filter');
const results = document.querySelector('#chapter-results');
const emptyState = document.querySelector('#empty-state');
let chapters = [];

async function loadLibrary() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`Could not load chapter data (${response.status})`);
    chapters = await response.json();
    populateCategories(chapters);
    renderChapters();
    document.querySelector('#chapter-count').textContent = String(chapters.filter(c => c.reviewStatus === 'published').length).padStart(2, '0');
  } catch (error) {
    results.innerHTML = `<p class="loading">Chapter data could not be loaded. Run this site through GitHub Pages or a local web server. Details: ${escapeHTML(error.message)}</p>`;
  }
}
function populateCategories(items) {
  [...new Set(items.map(item => item.category).filter(Boolean))].sort().forEach(category => {
    const option = document.createElement('option'); option.value = category; option.textContent = category; categoryFilter.append(option);
  });
}
function renderChapters() {
  const query = (searchInput.value || '').trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = chapters.filter(ch => {
    const haystack = [ch.id, ch.title, ch.category, ch.summary, ...(ch.keywords || [])].join(' ').toLowerCase();
    return (!query || haystack.includes(query)) && (!category || ch.category === category);
  });
  results.innerHTML = filtered.map(ch => `
    <article class="chapter-card">
      <div class="card-top"><span>${escapeHTML(ch.id)} · ${escapeHTML(ch.category || 'Uncategorised')}</span><span class="status">${escapeHTML(ch.reviewStatus || 'draft')}</span></div>
      <h3>${escapeHTML(ch.title)}</h3><p>${escapeHTML(ch.summary || '')}</p>
      <div class="card-bottom"><span>${escapeHTML(ch.contributor?.name || 'Contributor to be added')}</span><a href="chapters/chapter.html?id=${encodeURIComponent(ch.id)}">Read chapter ↗</a></div>
    </article>`).join('');
  emptyState.hidden = filtered.length !== 0;
}
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
searchInput?.addEventListener('input', renderChapters);
categoryFilter?.addEventListener('change', renderChapters);
document.querySelector('.menu-toggle')?.addEventListener('click', event => {
  const nav = document.querySelector('.primary-nav');
  const isOpen = nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.primary-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.primary-nav').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
}));
document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault(); searchInput?.focus();
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
loadLibrary();

// Ladybird reading progress
const bug=document.body.appendChild(Object.assign(document.createElement('div'),{className:'bug-bar'}));
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;bug.style.width=(m>0?scrollY/m*100:0)+'%'},{passive:true});
