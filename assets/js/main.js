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





const searchInput = document.getElementById("chapter-search");
const categorySelect = document.getElementById("category-filter");
const resultsEl = document.getElementById("chapter-results");
const emptyStateEl = document.getElementById("empty-state");

let chapters = [];

function normalizeText(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function scoreChapter(chapter, rawQuery) {
  const query = normalizeText(rawQuery);
  if (!query) return 0;

  const title = normalizeText(chapter.title);
  const subtitle = normalizeText(chapter.subtitle);
  const slug = normalizeText(chapter.slug);
  const id = normalizeText(chapter.id);
  const summary = normalizeText(chapter.summary);
  const keywords = normalizeText((chapter.keywords || []).join(" "));
  const haystack = `${title} ${subtitle} ${slug} ${id} ${summary} ${keywords}`;

  // Every typed token must match somewhere (supports partial words + out-of-order full names)
  const tokens = query.split(/\s+/);
  if (!tokens.every((token) => haystack.includes(token))) {
    return -1;
  }

  let score = 0;
  if (title === query) score += 100;
  else if (title.startsWith(query)) score += 75;
  else if (title.includes(query)) score += 50;

  if (id === query || slug === query) score += 60;
  if (keywords.includes(query)) score += 25;
  if (summary.includes(query)) score += 10;

  return score;
}

function renderChapters() {
  const query = searchInput.value;
  const selectedCategory = categorySelect.value;

  const matches = chapters
    .filter((ch) => !selectedCategory || ch.category === selectedCategory)
    .map((ch) => ({ ch, score: scoreChapter(ch, query) }))
    .filter(({ score }) => score >= 0)
    .sort((a, b) => b.score - a.score || (a.ch.serial ?? 999) - (b.ch.serial ?? 999))
    .map(({ ch }) => ch);

  if (matches.length === 0) {
    resultsEl.innerHTML = "";
    emptyStateEl.hidden = false;
    return;
  }

  emptyStateEl.hidden = true;
  resultsEl.innerHTML = matches
    .map(
      (ch) => `
      <article class="chapter-card">
        <a href="chapters/chapter.html?id=${encodeURIComponent(ch.id)}">
          <img src="${ch.coverImage}" alt="${ch.title}" loading="lazy">
          <div class="chapter-card-body">
            <span class="chapter-id">${ch.id}</span>
            <h3>${ch.title}</h3>
            <p>${ch.summary || ""}</p>
          </div>
        </a>
      </article>`
    )
    .join("");
}

function populateCategories() {
  const categories = [...new Set(chapters.map((ch) => ch.category).filter(Boolean))].sort();
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categorySelect.appendChild(opt);
  });
}

// Keyboard shortcut: press "/" to focus search
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== searchInput && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
    e.preventDefault();
    searchInput.focus();
  }
});

searchInput.addEventListener("input", renderChapters);
categorySelect.addEventListener("change", renderChapters);

fetch("data/chapters.json")
  .then((res) => res.json())
  .then((data) => {
    chapters = Array.isArray(data) ? data : [];
    populateCategories();
    renderChapters();
  })
  .catch(() => {
    resultsEl.innerHTML = '<p class="empty-state">Could not load chapters.</p>';
  });

// Ladybird reading progress
const bug=document.body.appendChild(Object.assign(document.createElement('div'),{className:'bug-bar'}));
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;bug.style.width=(m>0?scrollY/m*100:0)+'%'},{passive:true});
