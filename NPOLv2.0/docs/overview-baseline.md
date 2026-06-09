# Overview Baseline For NPOL v2.0

`overview.pug` is the first validated sample page in the `NPOLv2.0` source-build workspace.

Future page migrations should follow these rules:

## Layout

- Use Falcon's `LayoutTheme` as the page shell
- Use `row g-3` and `card h-100` as the default composition pattern
- Keep visual density close to the validated overview page

## Typography

- KPI numbers use a shared metric style and stay in the card's top-right zone
- Card titles and helper text should follow the same font scale as overview
- Do not reintroduce oversized numbers or inconsistent type ramps

## Components

- KPI cards follow the overview top-card pattern
- Filter bars follow the overview time-range shell pattern
- Warning/list cards follow the overview summary board pattern
- Large charts and analysis cards follow the overview matrix pattern

## Styling

- Put NPOL-specific styles in `src/scss/npol/`
- Do not add new page-level style systems outside Falcon + NPOL page partials
- Avoid hover-based motion for overview-style data cards

## Scripts

- Keep business logic in `src/js/npol/`
- Avoid hardcoded path assumptions; use compatibility variables when needed
- When migrating legacy scripts, remove dependencies on the old `nav.html` shell

