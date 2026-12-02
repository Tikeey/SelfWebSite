# AGENTS.md

Instructions for AI coding agents working in this repository.

## Project
Personal portfolio website of Timur Kim in Kazakh (kk), Russian (ru) and English (en). Built for a university assignment (Software Engineering, TSIS #01). Static site: React + Vite, hosted on InfinityFree.

## Tech stack
- Vite, React (JavaScript), react-router-dom.
- Plain CSS in `src/styles`. No UI kit, no Tailwind, no icon library, no web fonts, no analytics.
- Runtime dependencies (production): react, react-dom, react-router-dom only. Ask before adding anything else.
- Development tools: vite, @vitejs/plugin-react, eslint (with its plugins), vitest, jsdom, @testing-library/*.

## Structure
- `src/content/en.js`, `ru.js`, `kk.js`: all text and page content. The three files must always have identical keys.
- `src/pages/`: one component per page (Home, Education, Achievements, Projects, Learning, Interests, Contact).
- `src/components/`: Header, LanguageSwitch, Footer, Seo, Email and other shared parts.
- `public/.htaccess`: fallback to index.html for client-side routes on Apache.

## Routing and languages
- `/` is the language chooser. Pages live under `/:lang` and `/:lang/<page>` where lang is kk, ru or en.
- The language switcher keeps the current page.
- On every route change the Seo component sets `lang`, the title, the meta description and hreflang alternates.
- Browser storage (language choice only) must always be wrapped in try/catch.

## Commands
- `npm install`: install dependencies.
- `npm run dev`: local development.
- `npm run build`: production build into `dist/`.
- `npm run preview`: preview the build.
- `npm test`: run the automated tests (vitest).
- `npm run lint`: run ESLint.
- `npm audit --omit=dev`: must report 0 vulnerabilities for production dependencies.

## Rules
1. Never invent personal facts. Use only content already present in `src/content`. If information is missing, leave it out.
2. Privacy: never add phone number, address, grades, birth date or age, document scans, registry numbers, gaming nicknames or teammates' names.
3. No external network requests, trackers, remote images or remote fonts. Contact and certificate links are plain links only.
4. Wording about certificates must stay "certificate of attendance"; never write "certified".
5. Keep accessibility: semantic landmarks, one h1 per page, alt text for any image, visible focus, keyboard-operable menu, WCAG AA contrast.
6. Layout must work from 320 px to 1920 px without horizontal scrolling.
7. No secrets, tokens or passwords in code, history or documentation.
8. Keep changes small and readable. Remove unused code and files. When changing text in one language, update all three and keep keys identical.
9. Before finishing a task run `npm run build` and fix errors and warnings.
10. Reused third-party code or assets must be named with their license in README.md.
