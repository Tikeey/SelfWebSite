# Timur Kim: personal website

Multilingual (Kazakh, Russian, English) personal portfolio built as a university assignment (Software Engineering, TSIS #01). The visual concept is an engineering drawing sheet: every section is drawn as a different kind of drawing (general arrangement, site plan, parts list, block schematic, section view, revisions, general notes).

- Live site: https://timurselfsite.infy.click
- Final commit / release tag: (add after the final deploy)

## What it contains
Home, Education, Achievements, Projects, Learning portfolio, Interests and plans, Contact with a privacy statement. Every page exists in Kazakh, Russian and English.

## Tech stack
- Vite + React (JavaScript) + react-router-dom
- Plain CSS (no UI framework, no external fonts, no analytics, no images)
- Hosting: InfinityFree (free subdomain, HTTPS)
- Tests: Vitest, jsdom, Testing Library

## Project structure
- `src/content/`: text for each language (en, ru, kk), identical keys
- `src/pages/`: one component per page, plus the language chooser and Not Found
- `src/components/`: Layout (header, navigation, language switch, footer, title block), Seo, EmailLink
- `src/styles/`: `main.css` (base), `blueprint-base.css` (tokens and skin), `blueprint-sections.css` (one drawing type per page), `blueprint-extras.css` (reveal on scroll, print, small fixes)
- `src/test/`: automated tests
- `public/.htaccess`: fallback to index.html for client-side routes on Apache
- `docs/`: diagrams and the audit report
- `AGENTS.md`: instructions for AI coding agents

## Run locally
```
npm install
npm run dev
```

## Quality checks
```
npm test                    # automated tests (Vitest)
npm run lint                # ESLint
npm run build               # production build
npm audit --omit=dev        # production dependencies: 0 vulnerabilities expected
```

## Build and deploy
```
npm run build
```
Upload the contents of `dist/` (including `.htaccess`) to the `htdocs` folder of the InfinityFree account using the File Manager or FTP. Open the site over HTTPS and check direct links such as `/kk/projects`.

## Languages and routing
Routes follow `/:lang/page` with lang `kk`, `ru` or `en`. The language switcher keeps the current page. The `lang` attribute, title, meta description and hreflang links (including `x-default`) are set on every route change. The chosen language is remembered in the browser (localStorage) and the site works without it.

## Accessibility
Skip link, landmarks, one h1 per page, visible focus, keyboard-operable menu, localized navigation labels, `lang` attributes on text in another language, WCAG AA contrast for text and accents, `prefers-reduced-motion` respected (all animation off), print stylesheet.

## Privacy
The site publishes only information the author chose to publish. No forms, cookies or tracking. Phone number, address, grades and documents are not published; copies of diplomas are available on request.

## AI use
The site was created with AI assistance (vibe coding in Bolt.new, planning, translations, tests and review in chat assistants). The AI evidence file submitted with the assignment records prompts, outputs, problems found and verification.

## Third-party components and licenses
- react, react-dom, react-router-dom, vite, @vitejs/plugin-react and the test tools: open-source packages, see their licenses in `node_modules`.
- No third-party images, icons or fonts.

## Known limitations
- Content is rendered by JavaScript; without it the page is empty (pre-rendering was considered and rejected for this assignment).
- The free host adds `?i=1` to the first request and does not allow custom security headers.
- Five audit findings exist in development tools only (Vite 5, Vitest 3); they are not part of the deployed site. Fixing them needs a breaking upgrade of Vite.
- The Kazakh and Russian text was drafted with AI assistance; the review record is in the report.
