# Visualsigns Redesign — preview

A standalone, static design preview of the VisualSigns Academy redesign. It is
**not** connected to the production site, API, or database.

## Local

```bash
npm install
npm run dev
```

Opens at <http://localhost:5173/>.

## Preview behavior

- Course data comes from bundled fallback data (`src/data/data.js`).
- Registration form is UI-only: it validates, but does not submit anywhere.
- No requests are made to `visualsignsacademy.com` or its API.

## Deploy

Pushed to `main` → GitHub Actions builds and deploys to GitHub Pages:

**https://nigwyz.github.io/Visualsigns-Redesign/**

Build command: `GITHUB_PAGES=true npm run build`.

## Structure

- `src/components/redesign/` — header, journey hero, audience cards, path picker.
- `src/i18n/locales/` — EN / FR / AR copy (`journey.*` keys).
- `src/assets/redesign/` — extracted and optimised design assets.
- `docs/research/canva/` — source screenshots and reference media.
- `docs/REDESIGN.md` — build notes and current scope.
