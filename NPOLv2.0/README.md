# NPOL v2.0

NPOL v2.0 rebuilds the current project on top of Falcon's official `gulp + src` workflow.

## What this workspace contains

- `src/pug/npol/layouts/NpolAppLayout.pug`
  Shared NPOLv2.0 application shell for the top nav, left nav, and page content frame.
- `src/pug/npol/overview.pug`
  The Figma-aligned overview entry page built from NPOL partials and the shared app shell.
- `src/pug/npol/partials/overview/*.pug`
  Regional overview sections for KPI strip, chart cards, live feed, world map, and right rail panels.
- `src/scss/npol/_overview.scss`
  Overview-specific styling layered on top of Falcon's theme and the NPOL shell.
- `src/js/npol/app-shell.js`
  Shell runtime for reusable navigation behavior.
- `src/js/npol/overview-data.js`, `src/js/npol/overview-adapter.js`, `src/js/npol/overview-page.js`
  Mock-contract loading, normalization, and page rendering for the rebuilt overview.
- `public/assets/data/npol/overview.mock.json`
  The current front-end mock contract shaped for future API integration.
- `public/assets/img`, `public/assets/overView`, `public/assets/data`
  Static resources required by the migrated pages.

## Recommended local workflow

1. Install dependencies
   `npm install`
2. Compile and watch Falcon source
   `npm start`
3. If you need the original NPOL backend proxy for local API requests
   `npm run serve:proxy`
4. If you need to verify the production build output
   `npm run build`
   `npm run serve:build`

## Current page entry

- Source page: `src/pug/npol/overview.pug`
- Compiled page: `public/npol/overview.html`
- Production preview page: `build/npol/overview.html`

## Current page set

- `npol/overview.html` — Figma-aligned overview implementation
- `npol/daily-brief.html` — shell page
- `npol/sentiment.html` — shell page
- `npol/search.html` — shell page
- `npol/media-classification.html` — shell page
- `npol/region-distribution.html` — shell page
- `npol/media-analysis.html` — shell page
- `npol/topic-analysis.html` — shell page
- `npol/trend-insight.html` — shell page
- `npol/account-analysis.html` — shell page
- `npol/major-events.html` — shell page
- `npol/warning-center.html` — shell page
- `npol/data-download.html` — shell page
- `npol/keyword-maintenance.html` — shell page
- `npol/admin.html` — shell page

## Verification

1. `npm test`
2. `npm run build`
3. `npm run serve:build`

## Migration rule for future pages

All future NPOL page upgrades should follow the same pattern:

1. Build page structure in `src/pug/npol/<page>.pug` on top of `NpolAppLayout`
2. Reuse the shared top nav and left nav baseline before introducing page-local structure
3. Keep page-specific styles in `src/scss/npol/_<page>.scss`
4. Keep page-specific logic in `src/js/npol/<page>.js`
5. Shape mock data around the future API contract before wiring real endpoints
6. Treat `overview` as the visual and structural baseline
