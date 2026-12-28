# ArthroVerse
### The Interactive Entomology Field Guide

A responsive, searchable entomology learning repository built with HTML5, CSS3, vanilla JavaScript and JSON. Designed for free deployment with GitHub Pages.

> Explore · Learn · Observe · Document

## Current build
- Homepage with project overview, navigation, category search and chapter cards.
- One complete sample chapter: **ENT-001 — Pitfall Traps**.
- Chapter reader with contents navigation, reading progress, tables, figure placeholders and previous/next chapter navigation.
- Sections for project information, field gallery, learning resources, academic supervision and development-team credits.
- Responsive layout, keyboard-friendly navigation and reduced-motion support.

The project blueprint describes a future 76-topic library. This first release intentionally publishes one topic only. Do not display future chapters as published until their content has been submitted and reviewed.

## Technology
- HTML5 — semantic structure
- CSS3 — responsive editorial design
- Vanilla JavaScript (not Java) — search, filters and chapter rendering
- JSON — chapter and contributor data
- GitHub Pages — static hosting

No build tools, framework, database or server are required.

## Run locally
Because the site loads JSON with `fetch()`, do not open `index.html` directly as a `file://` URL. Start a local static server from the project root.

### Python
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.


## Add a new topic later
The chapter system is JSON-driven. You do not need to create a new HTML page for every chapter.

1. Copy `data/chapter-template.json`.
2. Add the new object to the array in `data/chapters.json` (keep the surrounding `[` and `]`, and separate objects with commas).
3. Assign the next unique ID: `ENT-002`, `ENT-003` … up to `ENT-076`.
4. Create a folder: `assets/images/chapters/ENT-002/`.
5. Put the chapter's image files in that folder. Use descriptive names such as `cover.webp`, `fig-1-trap-design.webp`, `fig-2-field-setup.webp`.
6. Update each figure's `image`, `alt`, `caption` and `placeholder` values in the JSON.
7. Add the chapter category to `data/categories.json` if it is a genuinely new approved category. The current category dropdown is populated from the chapters already in the library.
8. Preview locally, check all links/images and verify the chapter opens from the homepage.
9. Change `reviewStatus` to `published` only after the required review and approval. Until then use `draft`, `submitted`, `under-review` or `revision-required`.



