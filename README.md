# Elmurad Abdrakhmanov — Personal Portfolio Website

Personal portfolio website built for **KBTU Software Engineering TSIS #01 ("Vibe-Coded Personal Website")**. Designed as a lightweight, zero-build static web application with full trilingual support (**English**, **Russian**, and **Kazakh**), semantic HTML5, accessible navigation, and privacy-by-design defaults.

- **Live URL:** https://aelmurad.freedev.app
- **Hosting Target:** InfinityFree free static hosting (`htdocs/`)
- **Author:** Elmurad Abdrakhmanov (`e_abdrakhmanov@kbtu.kz`)

---

## Features

- **Zero-Build Static Architecture:** Semantic HTML5, Tailwind CSS via Play CDN, custom CSS (including a lightweight CSS-only hero background accent), and modular Vanilla JavaScript (`js/i18n.js`, `js/app.js`). No build tools, npm, frameworks, PHP, or backend required.
- **Trilingual UI (`EN | RU | KZ`):** Instant in-place language switching via `setLanguage(langCode, options)` without page reload or losing scroll position, with `aria-live="polite"` status announcements (`#lang-status`) on explicit user switches. Persists the selected language locally in `localStorage` under `preferred_lang`.
- **Responsive & Accessible:** Adapts cleanly across mobile (`360px`/`375px`), tablet (`768px`), and desktop (`1280px+`) viewports, featuring a skip-to-content link (`tabindex="-1"` on `<main>`), WCAG AA contrast, keyboard-accessible controls, a modal mobile drawer menu with `Tab`/`Shift+Tab` focus trapping and background `inert` handling, and `@media (prefers-reduced-motion: reduce)` support.
- **Privacy & Security Trade-Offs:** No personal identifiers beyond university email and public GitHub, no grades or GPA, no private repository links, no analytics, and no tracking cookies. Uses `<meta name="referrer" content="strict-origin-when-cross-origin">`. The unpinned Tailwind Play CDN script is an intentional zero-build trade-off for free static hosting on InfinityFree, and a restrictive meta-CSP is omitted to avoid breaking InfinityFree's anti-bot challenge or Tailwind CDN's runtime style injection.

---

## Repository Structure

```text
.
├── index.html              # Single-page responsive website with 6 semantic sections
├── css/
│   └── styles.css          # Custom typography, focus styles, nav states, scroll-reveal
├── js/
│   ├── i18n.js             # Trilingual dictionary (en, ru, kk) & setLanguage() controller
│   └── app.js              # Sticky header, active section tracking, mobile drawer, reveal
├── docs/
│   ├── components.mmd      # Mermaid component architecture diagram
│   └── sequence_i18n.mmd   # Mermaid sequence diagram for language switching
├── README.md               # Project documentation & attributions
├── AGENTS.md               # Engineering guidelines & acceptance criteria for coding agents
└── .gitignore              # OS and editor ignore rules
```

---

## Architecture Diagrams

UML / Mermaid diagrams documenting the system design are stored in `docs/`:

- **Component Diagram:** [`docs/components.mmd`](docs/components.mmd) — illustrates the static bundle (`index.html`, `styles.css`, `app.js`, `i18n.js`), InfinityFree hosting (`htdocs/`), and external links (GitHub, `mailto:`).
- **i18n Sequence Diagram:** [`docs/sequence_i18n.mmd`](docs/sequence_i18n.mmd) — illustrates the `setLanguage(langCode)` flow from clicking the header switcher through `localStorage` persistence (`preferred_lang`) and in-place DOM updates.

---

## Local Preview

Because the site is a zero-build static bundle, you can preview it directly with any static file server:

### Using Python 3

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### Using VS Code Live Server

Open the repository folder in VS Code, right-click `index.html`, and select **Open with Live Server**.

---

## Deployment (InfinityFree)

Upload `index.html`, `css/`, and `js/` directly into the `htdocs/` directory on InfinityFree via FTP or the File Manager. No build step or server-side configuration is required.

---

## Third-Party License Attributions

- **Tailwind CSS** (loaded via CDN) — Licensed under the [MIT License](https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE).
- **Inline Lucide-style SVG Icons** — Based on [Lucide Icons](https://lucide.dev/), licensed under the [ISC / MIT License](https://github.com/lucide-icons/lucide/blob/main/LICENSE).
- **Google Fonts (`Inter` and `JetBrains Mono`)** — Licensed under the [SIL Open Font License 1.1 (OFL)](https://scripts.sil.org/OFL).
