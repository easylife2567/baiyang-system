# NPOL v2.0

NPOL v2.0 rebuilds the current project on top of Falcon's official `gulp + src` workflow.

## What this workspace contains

- `src/pug/npol/overview.pug`
  The first migrated sample page. This is the baseline template for future page upgrades.
- `src/pug/npol/partials/overview-body.html`
  The current validated overview content extracted from the legacy page.
- `src/scss/npol/_overview.scss`
  Overview-specific styling layered on top of Falcon's theme.
- `src/js/npol/*`
  NPOL compatibility scripts and overview logic.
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

- `npol/overview.html` — full business page
- `npol/daily-brief.html` — shell page
- `npol/search.html` — shell page
- `npol/media-analysis.html` — shell page

## Verification

1. `npm test`
2. `npm run build`
3. `npm run serve:build`

## Migration rule for future pages

All future NPOL page upgrades should follow the same pattern:

1. Build page structure in `src/pug/npol/<page>.pug`
2. Reuse Falcon layout and card rhythm
3. Keep page-specific styles in `src/scss/npol/_<page>.scss`
4. Keep page-specific logic in `src/js/npol/<page>.js`
5. Treat `overview` as the visual and structural baseline
