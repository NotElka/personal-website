# AGENTS.md — Engineering Guidelines

This file provides instructions, architecture rules, and acceptance criteria for AI coding agents and contributors working on this repository.

---

## 1. Project Scope & Constraints

- **Purpose:** Personal portfolio website for Elmurad Abdrakhmanov (KBTU Software Engineering TSIS #01).
- **Deployment Target:** InfinityFree free static hosting (`https://aelmurad.freedev.app`, uploaded directly to `htdocs/`).
- **Strict Zero-Build Policy:** Use only semantic HTML5, Tailwind CSS (via CDN), custom CSS (`css/styles.css`), and Vanilla JavaScript (`js/i18n.js`, `js/app.js`).
- **Prohibited Technologies:** Do **not** introduce React, Vue, Angular, Vite, Webpack, npm, `package.json`, `node_modules`, PHP, databases, or any backend/server-side code.
- **Protected Files:** Do **not** modify or delete existing documentation artifacts in `docs/` (`docs/components.mmd`, `docs/sequence_i18n.mmd`) or `.docx` report files unless explicitly requested.

---

## 2. File Map

| Path | Responsibility |
| --- | --- |
| `index.html` | Single-page layout with UTF-8 encoding, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), skip-to-content link, and 6 anchor sections: `#home`, `#education`, `#projects`, `#achievements`, `#plans`, `#contact`. |
| `css/styles.css` | Custom CSS variables, typography, sticky header shadow, active nav indicators, focus-visible outlines, mobile drawer transitions, and `@media (prefers-reduced-motion: reduce)`-safe scroll-reveal animations. |
| `js/i18n.js` | Complete trilingual dictionary (`en`, `ru`, `kk`) and `setLanguage(langCode)` controller persisting `preferred_lang` in `localStorage`. |
| `js/app.js` | Initializes language switcher, sticky header state, active section highlighting, accessible mobile drawer menu (`< 768px`), and `IntersectionObserver` scroll-reveal logic. |
| `docs/components.mmd` | Mermaid component diagram of the static bundle and external links. |
| `docs/sequence_i18n.mmd` | Mermaid sequence diagram of the `setLanguage(langCode)` workflow. |
| `README.md` | Project overview, structure, preview/deploy steps, and license attributions. |

---

## 3. Local Preview Commands

Run a local static server from the repository root:

```bash
# Python 3
python -m http.server 8000

# PowerShell (alternative if Python is installed as py)
py -m http.server 8000
```

Visit `http://localhost:8000` and test desktop (`1280px+`), tablet (`768px`), and mobile (`360px`/`375px`) viewports.

---

## 4. Coding & i18n Conventions

- **HTML:**
  - Maintain logical heading hierarchy (`h1` -> `h2` -> `h3` -> `h4`).
  - Include `<meta name="referrer" content="strict-origin-when-cross-origin">`; avoid restrictive `<meta http-equiv="Content-Security-Policy">` tags that conflict with InfinityFree anti-bot scripts or Tailwind Play CDN runtime styles.
  - Keep `tabindex="-1"` on `<main id="main-content">` so the skip-to-content link moves keyboard focus reliably.
  - Keep the visually hidden `#lang-status` live region (`role="status" aria-live="polite" aria-atomic="true"`) for language-switch announcements.
  - All decorative inline SVGs must include `aria-hidden="true"`.
  - External links must include `target="_blank" rel="noopener noreferrer"`.
  - Mobile drawer (`#mobile-menu`) must use `role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title"`, trap `Tab`/`Shift+Tab` focus while open, and toggle `inert` on `<header>`, `<main>`, and `<footer>`; its toggle button must maintain `aria-expanded` and `aria-controls="mobile-menu"`.
  - Language switcher buttons must maintain `data-lang="en|ru|kk"` and `aria-pressed="true|false"`.
- **CSS:**
  - Keep custom styles minimal and complementary to Tailwind utility classes.
  - Prevent horizontal overflow (`overflow-x: clip`) across all viewports.
  - Honor `@media (prefers-reduced-motion: reduce)` for all transitions and smooth scrolling.
- **JavaScript:**
  - Use strict mode inside IIFEs; avoid polluting the global scope except `window.I18N` and `window.setLanguage`.
  - Always use `textContent` (never `innerHTML`) when injecting translated strings.
  - Load `js/i18n.js` before `js/app.js`.
- **i18n (`js/i18n.js`):**
  - Separate all user-visible strings from HTML via `[data-i18n]` and `[data-i18n-aria]`.
  - Use the exact `localStorage` key `preferred_lang`.
  - Keep identical key structures across `en`, `ru`, and `kk`. Never leave untranslated keys or fallback placeholders.
  - `setLanguage(langCode, options)` updates `<html lang="...">`, `<title>`, `<meta name="description">`, DOM text/ARIA labels, and announces changes to `#lang-status` unless `{ announce: false }` is passed (used on initial page load).

---

## 5. Privacy & Security Boundaries

- **Never publish private identifiers:** No phone numbers, personal Gmail addresses, date of birth, home address, grades/GPA, student/national IDs, or private repository URLs.
- **AU Copy Project Rule:** Must be explicitly labeled as a private repository (translated in EN/RU/KZ) with **no** repository link.
- **No Auth / Tracking:** No login forms, hardcoded secrets, API keys, tracking cookies, or third-party analytics scripts.
- **Truthfulness:** Do not invent extra projects, jobs, certificates, photos, social links, or metrics.

---

## 6. Acceptance Criteria (`AC-01`–`AC-06`)

- **AC-01 (Navigation & Trilingual Switching):** Sticky header provides 1-click navigation to all 6 sections and an always-visible `EN | RU | KZ` switcher. Switching languages calls `setLanguage(langCode)`, saves `preferred_lang` in `localStorage`, updates `<html lang>`, `<title>`, `<meta name="description">`, and all `[data-i18n]` / `[data-i18n-aria]` elements in place without reload or scroll jump.
- **AC-02 (Education & Coursework):** `#education` displays KBTU, KGU "Daryn", and all 7 completed courses with concise 1-sentence descriptions and no grades or GPA.
- **AC-03 (Projects):** `#projects` displays `abai_review` with a public GitHub link opening in a new tab (`target="_blank" rel="noopener noreferrer"`), and `AU Copy` with its 5-layer architecture and a translated "Private repository" label with no repository link.
- **AC-04 (Responsive Layout):** Clean layout across `360px`/`375px` mobile, `768px` tablet, and `1280px+` desktop viewports with zero horizontal overflow and comfortable tap targets.
- **AC-05 (Contact & Privacy):** `#contact` displays `mailto:e_abdrakhmanov@kbtu.kz`, `https://github.com/NotElka` (`target="_blank" rel="noopener noreferrer"`), and the short privacy statement.
- **AC-06 (Performance & UTF-8 Typography):** Lightweight initial load (`< 1 MB`) with `Inter` and `JetBrains Mono` (`cyrillic-ext`) cleanly rendering all Kazakh (`ә, і, ң, ғ, ү, ұ, қ, ө, һ`) and Cyrillic characters.
