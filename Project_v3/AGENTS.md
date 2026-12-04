# AGENTS.md

Instructions for AI coding agents working in this repository.

## Project
Personal portfolio website of Timur Kim in Kazakh (kk), Russian (ru) and English (en). Built for a university assignment (Software Engineering, TSIS #01). Static site: React + Vite, hosted on InfinityFree. Visual concept: an engineering drawing sheet, each page is a different drawing type.

## Tech stack
- Vite, React (JavaScript), react-router-dom.
- Plain CSS in `src/styles`. No UI kit, no Tailwind, no icon library, no web fonts, no analytics, no images.
- Runtime dependencies (production): react, react-dom, react-router-dom only. Ask before adding anything else.
- Development tools: vite, @vitejs/plugin-react, eslint (with its plugins), vitest, jsdom, @testing-library/*.

## Structure
- `src/content/en.js`, `ru.js`, `kk.js`: all text. The three files must always have identical keys (a test checks this).
- `src/pages/`: one component per page (Home, Education, Achievements, Projects, Learning, Interests, Contact), plus LanguageChooser and NotFound. Pages never render their own `<main>`; Layout does.
- `src/components/`: Layout (header, navigation, language switch, footer, title block, reveal on scroll), Seo, EmailLink.
- `src/styles/`: `main.css` base, `blueprint-base.css` tokens and skin, `blueprint-sections.css` one drawing type per page, `blueprint-extras.css` reveal, print and small fixes.
- `src/test/`: tests. `public/.htaccess`: fallback to index.html on Apache.

## Routing and languages
- `/` is the language chooser. Pages live under `/:lang` and `/:lang/<page>` where lang is kk, ru or en.
- The language switcher keeps the current page and saves the choice.
- On every route change the Seo component sets `lang`, the title, the meta description and hreflang alternates (with `x-default`).
- Browser storage (language choice only) must always be wrapped in try/catch.

## Commands
- `npm install`, `npm run dev`, `npm run build`, `npm run preview`.
- `npm test`: automated tests. `npm run lint`: ESLint.
- `npm audit --omit=dev`: must report 0 vulnerabilities.

## Rules
1. Never invent personal facts. Use only content already present in `src/content`. If information is missing, leave it out.
2. Privacy: never add phone number, address, grades, birth date or age, document scans, registry numbers, gaming nicknames, teammates' names or the literal e-mail address (the address is assembled at runtime in `EmailLink`; do not write it in code, tests or docs).
3. No external network requests, trackers, remote images or remote fonts. Contact and certificate links are plain links only.
4. Wording about certificates must stay "certificate of attendance"; never write "certified".
5. Accessibility: semantic landmarks, one h1 per page, visible focus, keyboard-operable menu, localized `aria-label`s from `content[lang].labels`, `lang` attribute on text in another language, WCAG AA contrast.
6. Layout must work from 320 px to 1920 px without horizontal scrolling.
7. Motion: animate only `transform` and `opacity`; everything must be off under `prefers-reduced-motion`.
8. New CSS classes use the `bp-` prefix; remove CSS that nothing uses.
9. No secrets, tokens or passwords in code, history or documentation.
10. Keep changes small and readable. When changing text in one language, update all three and keep keys identical.
11. Before finishing a task run `npm run lint`, `npm test` and `npm run build`, and fix errors and warnings.
12. Reused third-party code or assets must be named with their license in README.md.
