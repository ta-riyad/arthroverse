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
    renderDrawer();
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

function renderDrawer() {
  let done = [];
  try { done = JSON.parse(localStorage.getItem('studied')) || []; } catch {}
  document.querySelector('#drawer').innerHTML = Array.from({length: 76}, (_, i) => {
    const id = 'ENT-' + String(i + 1).padStart(3, '0'), ch = chapters.find(c => c.id === id);
    return ch ? `<a class="${done.includes(id) ? 'done' : ''}" href="chapters/chapter.html?id=${id}" title="${escapeHTML(ch.title)}" aria-label="${escapeHTML(ch.title)}">${['🪲','🦋','🐝','🐜','🦗','🐞'][i % 6]}</a>` : `<span>${i + 1}</span>`;
  }).join('');
  document.querySelector('#progress').textContent = `${chapters.length} of 76 topics in the drawer. You have studied ${chapters.filter(c => done.includes(c.id)).length}.`;
}
