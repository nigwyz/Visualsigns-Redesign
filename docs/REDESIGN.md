# VisualSigns — redesign workspace

Standalone repo for the Canva-inspired redesign. It is **not** connected to
`Academy-VisualSigns`; the original app stays untouched.

## Run locally

```bash
npm install
npm run dev -- --port 5175
```

Open <http://localhost:5175/>.

The dev server proxies `/api` and `/uploads` to `http://127.0.0.1:5001` by
default (the local NestJS API). Override with:

```bash
VITE_DEV_API_TARGET=https://api.visualsignsacademy.com npm run dev -- --port 5175
```

## What lives where

- `src/components/redesign/` — new header, journey hero, audience cards and
  path picker.
- `src/i18n/locales/{en,fr,ar}.json` — new copy lives under the `journey` key.
- `docs/research/canva/` — source screenshots, extracted text and media used to
  rebuild the design.
- `src/assets/redesign/` — optimised WebP assets (hero background, cut-outs).

## Current scope

- Canva-style hero with three audience cards (Student / Employee / B2B).
- Functional path picker (audience → goal → format → language) that pre-fills
  the registration form and keeps the selection in the URL + session storage.
- Mission and Team sections merged into the existing page; Courses, Register,
  Blog, FAQ, CTA and Footer are still the original sections.
- Full EN / FR / AR with RTL.

The placement test has been removed from this redesign: no `/test` route, no
nav entry, no registration prefill and no placement bundle/assets.

## Checks

```bash
npm run lint
npm run build
```
