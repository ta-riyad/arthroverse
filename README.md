# ENTO LIBRARY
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

## Publish with GitHub Pages
1. Create a GitHub repository named `ento-library` (or another name).
2. Upload the contents of this folder to the repository root. `index.html` must be at the root—not inside an extra nested folder.
3. Commit and push to the `main` branch.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select branch `main`, folder `/ (root)`, then Save.
7. Wait for the deployment and open the Pages URL shown by GitHub.

If the repository is named `username.github.io`, the site will use the account root URL. If it is a normal project repository, the URL will include `/ento-library/`. All included links are relative so both patterns work.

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

### Figure naming system
Use a consistent pattern:
- `cover.webp` — chapter cover image
- `fig-1-...webp` — Figure 1
- `fig-2-...webp` — Figure 2
- `fig-1-1-...webp` — optional subfigure 1.1
- `fig-1-2-...webp` — optional subfigure 1.2

For a composite figure, keep panel labels (A), (B), etc. inside the figure and explain them in the caption. Use original photographs or properly licensed material and record the photographer/source credit. Never publish a placeholder as if it were a real field photograph.

## Update an existing chapter
Edit the relevant object in `data/chapters.json`. Keep IDs and section IDs stable. Section types supported by the reader:
- `paragraphs` — `content: ["paragraph one", "paragraph two"]`
- `list` — `items: ["item one", "item two"]`
- `table` — `headers: ["Column A", "Column B"]`, `rows: [["A1", "B1"]]`
- `references` — `items: ["Full reference with DOI/URL"]`
- `callout` — `content: "Short highlighted statement"`

A section may also contain `figure`, `figures`, `table`, `note`, `subheading`, `extraParagraph`, `list2`, `subheading2`, `subheading3`, `extraParagraph2` and `note2` fields as demonstrated in ENT-001.

## Important content and publishing rules
- The current Pitfall Traps text follows the supplied revised chapter document. Do not interpret capture percentages as the proportion of all field insects killed or caught.
- The source chapter explicitly distinguishes insects from other arthropods such as spiders, mites, centipedes and millipedes.
- Replace all `[bracketed]` academic/team credit details only after confirmation and consent.
- Use `reviewStatus: "published"` only after the appropriate academic/editorial review.
- Use only original, permission-cleared or correctly licensed photographs, diagrams and videos. Add photographer/source credits.
- Follow teacher-approved safety protocols, product labels and local regulations. This educational repository is not a substitute for professional pest-management advice.
- Do not publish personal contact details or student identifiers unless there is a clear need and explicit permission.

## Main project structure
```text
ento-library/
├── index.html
├── chapters/
│   └── chapter.html
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── chapter.css
│   ├── js/
│   │   ├── main.js
│   │   └── chapter-renderer.js
│   └── images/
│       ├── brand/
│       ├── team/
│       └── chapters/
│           └── ENT-001/
├── data/
│   ├── chapters.json
│   ├── chapter-template.json
│   ├── categories.json
│   └── contributors.json
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Credits
Academic supervision and student development-team credits are placeholders pending confirmation. Add only accurate roles and approved profile information.
