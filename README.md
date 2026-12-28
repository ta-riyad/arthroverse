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


## Add a new topic
See [ADD-A-CHAPTER.md](ADD-A-CHAPTER.md).
