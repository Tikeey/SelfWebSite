# Timur Kim: personal website

Multilingual (Kazakh, Russian, English) personal portfolio site built as a university assignment (Software Engineering, TSIS #01).

- Live site: (add the public HTTPS URL after launch)
- Final commit / release tag: (add after launch)

## What it contains
Home, Education, Achievements, Projects, Learning portfolio, Interests and plans, Contact with a privacy statement. Every page exists in Kazakh, Russian and English.

## Tech stack
- Vite + React (JavaScript) + react-router-dom
- Plain CSS, no UI framework, no external fonts, no analytics
- Hosting: InfinityFree (free subdomain, HTTPS)

## Project structure
- `src/content/`: text for each language (en, ru, kk), identical keys
- `src/pages/`: page components
- `src/components/`: shared components (header, language switch, footer, SEO, email)
- `public/.htaccess`: fallback to index.html for client-side routes
- `AGENTS.md`: instructions for AI coding agents

## Run locally
```
npm install
npm run dev
```

## Build and deploy
```
npm run build
```
Upload the contents of `dist/` (including `.htaccess`) to the `htdocs` folder of the InfinityFree account using the File Manager or FTP. Open the site over HTTPS and check direct links such as `/kk/projects`.

## Languages and routing
Routes follow `/:lang/page` with lang `kk`, `ru` or `en`. The language switcher keeps the current page. The `lang` attribute, title, meta description and hreflang links are set on every route change. The chosen language is remembered in the browser (localStorage) and the site works without it.

## Privacy
The site publishes only information the author chose to publish. No forms, cookies or tracking. Phone number, address, grades and documents are not published.

## AI use
The site was created with AI assistance (vibe coding in Bolt.new, planning and review in chat assistants). The AI evidence file submitted with the assignment records prompts, outputs, problems found and verification.

## Third-party components and licenses
- react, react-dom, react-router-dom, vite, @vitejs/plugin-react: open-source packages, see their licenses in `node_modules`.
- No third-party images, icons or fonts.

## Known limitations
- Content is rendered by JavaScript; the page is empty without it.
- Kazakh and Russian text was reviewed by the author.
