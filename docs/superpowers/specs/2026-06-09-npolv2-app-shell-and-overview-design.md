# NPOLv2.0 App Shell and Overview Design

Date: 2026-06-09
Status: Approved for planning
Scope: NPOLv2.0 global layout baseline, overview implementation, first-wave shell pages, and mock data contract

## 1. Intent

This design defines the first formal frontend baseline for `NPOLv2.0`.

The goal is not to polish the existing demo-grade overview page. The goal is to establish a light, reusable NPOL application shell on top of Falcon's official source-build architecture so that:

- the new Figma-driven `overview` page can be implemented with high fidelity in the key regions,
- top navigation and left navigation become shared infrastructure for later pages,
- current first-wave navigation entries can open inside a consistent shell,
- the current demo-style overview data and scripts can be replaced with a cleaner mock-contract-based frontend model,
- future Figma designs can be implemented faster without rebuilding layout foundations each time.

## 2. Confirmed Decisions

The following product and implementation decisions are treated as fixed for this phase:

- Use the Falcon source-build workflow already present in `NPOLv2.0`, not direct edits to compiled output.
- Use a layout-first strategy rather than implementing `overview` as a standalone page first.
- Promote top navigation and left navigation into a reusable global app shell for later NPOLv2.0 pages.
- Treat the current `src/js/npol/overview*.js` logic as demo-grade and replace it rather than preserve compatibility.
- Use a frontend mock data layer shaped like a future API contract instead of connecting real interfaces in this phase.
- Follow Figma for navigation grouping and overall visual direction, but keep source paths and page identifiers as compatible and engineering-friendly as possible.
- Build shell pages for the left-side first-wave visible primary entries, not the entire product.
- Preserve most of the useful Falcon layout behavior, including navigation expansion/collapse, content shell rhythm, and responsive layout handling, but do not carry over non-essential theme utilities such as settings-panel-style extras.
- Favor a balanced implementation approach: high visual fidelity for the first screen and key cards, with pragmatic engineering adaptation elsewhere.
- Keep the implementation intentionally light. Only abstract patterns that are clearly reused.

## 3. Phase-1 Deliverables

Phase 1 will produce the following:

1. A reusable NPOL application shell in `NPOLv2.0`.
2. A shared navigation configuration that powers the top and left navigation.
3. A fully rebuilt `overview` page implemented inside the new shell.
4. First-wave placeholder shell pages for the visible primary left-nav entries.
5. A lightweight mock data contract and adapter flow for `overview`.
6. A small set of reusable page primitives that can accelerate later Figma-to-frontend work.

Phase 1 will not produce the following:

- real backend API integration,
- full business implementation for all secondary pages,
- a heavy component platform,
- a generic design-token engine,
- preservation of the current demo overview scripts and DOM structure.

## 4. Architecture Summary

`NPOLv2.0` will be organized as four practical layers:

### 4.1 Falcon Base Layer

This remains the stable foundation:

- `src/pug/layouts/*`
- `src/pug/mixins/navbars/*`
- `src/scss/theme/*`
- `src/js/navbar-*.js`

This layer should be reused rather than heavily rewritten. Falcon remains the structural base, not the business UI source of truth.

### 4.2 NPOL App Shell Layer

This is the new shared layout baseline for all upgraded pages.

Expected responsibilities:

- NPOL-specific top navigation
- NPOL-specific left navigation
- content shell and page wrapper
- page header rhythm
- current page highlighting
- navigation grouping and collapse state
- first-wave responsive behavior
- monitoring-focus switcher and similar global controls

Expected file direction:

- `src/pug/npol/layouts/NpolAppLayout.pug`
- `src/pug/npol/mixins/NpolTopNav.pug`
- `src/pug/npol/mixins/NpolSideNav.pug`
- `src/pug/npol/mixins/NpolPageHeader.pug`
- `src/scss/npol/_app-shell.scss`
- `src/js/npol/app-shell.js`
- `src/js/npol/navigation.js`

These names are directional, not mandatory, but the separation of responsibilities is mandatory.

### 4.3 NPOL Page Layer

Business pages continue to live under `src/pug/npol/`.

The first production-grade page is:

- `src/pug/npol/overview.pug`

Additional phase-1 shell pages should live alongside it, using the same app shell and page-level wrapper pattern.

### 4.4 Page Modules and Data Adapter Layer

Page rendering must consume structured mock data rather than direct demo logic.

Responsibilities:

- mock data provider,
- page-specific adapter and formatter logic,
- chart bootstrapping,
- list and KPI rendering,
- page-region-level orchestration.

This layer should remain light and page-oriented. It is not intended to become a generic front-end framework.

## 5. Navigation and Page Strategy

### 5.1 Navigation Source of Truth

The left and top navigation should be driven by configuration rather than hardcoded Pug-only structure.

Each navigation item should support at least:

- `id`
- `label`
- `path`
- `icon`
- `group`
- `children`
- `status`
- `implemented`
- optional compatibility metadata such as `legacyAlias`

This makes it possible to change wording, grouping, and implementation state without restructuring templates every time.

### 5.2 Information Architecture Policy

The visual grouping and hierarchy should follow the new Figma direction.

The source-code path strategy should remain practical:

- keep file names short,
- use engineering-friendly identifiers,
- avoid using display labels as file names,
- preserve compatibility where reasonable with current page naming.

### 5.3 First-Wave Shell Pages

Phase 1 should create shell pages for the visible primary left-nav entries shown in the approved Figma direction.

Each shell page only needs:

- shared app shell,
- correct nav state and highlighting,
- page title and basic page header,
- layout container,
- clear placeholder or "coming next" content area.

These pages exist to validate the shared layout system, not to ship full business modules yet.

## 6. Figma-to-Frontend Baseline

This phase must establish a repeatable implementation path for later Figma-driven work without becoming overly complex.

The intended baseline is:

1. Figma defines page hierarchy and visual direction.
2. Shared shell and page primitives absorb repeated structure.
3. New pages are implemented as combinations of those primitives plus page-specific content.
4. Data comes from a page-level mock contract first, then can later switch to real APIs.

This does not aim to auto-generate pages from Figma. It aims to make future pages much faster to implement because the shared structure, navigation, and repeated visual language already exist.

To keep this practical, future Figma pages should ideally stay within the same design language established here:

- same shell,
- same card rhythm,
- same chart container behavior,
- same page header conventions,
- same navigation language.

## 7. Reusable Page Primitives

To avoid over-engineering, only a small set of repeatable primitives should be introduced.

### 7.1 Required Primitives

- `AppShell`
- `PageHeader`
- `KpiCard`
- `InfoCard`
- `ChartCard`
- `FilterBar`
- `PlaceholderPage`

### 7.2 Abstraction Rule

Do not abstract smaller elements unless they are clearly repeated and likely to recur in later pages.

Examples of what should stay page-local unless reuse becomes obvious:

- a one-off legend arrangement,
- a one-off realtime feed row style,
- overview-only sentiment row composition,
- map-specific summary footer details.

## 8. Overview Page Design

### 8.1 Overview Role

`overview` is the first full business page on the new baseline. It acts as both a user-facing dashboard and the canonical example for later page migrations.

### 8.2 Overview Composition

The page should be organized by business region, not by tiny component fragments:

1. Top KPI strip
2. Left-side four-card analysis matrix
3. Right-side realtime information card
4. Lower large map section
5. Right-side sentiment analysis and media classification stack

### 8.3 Visual Fidelity Rule

High fidelity is required for:

- first-screen hierarchy,
- KPI rhythm,
- left/right composition balance,
- key card sizing,
- navigation feel,
- spacing and emphasis around the main dashboard reading path.

Pragmatic engineering adaptation is allowed for:

- some deeper lower-screen spacing,
- chart internals that must be implemented through ECharts,
- placeholder shell-page visuals,
- reusable markup simplifications that do not break the overall design language.

### 8.4 Page Ownership

The page should no longer depend on the current demo `overview` implementation as a structural source of truth.

Existing code may still be referenced for asset reuse or business hints, but the new page structure should be treated as a rebuild.

## 9. Overview Mock Data Contract

The overview page should consume one structured mock contract, not multiple ad hoc globals.

Recommended top-level shape:

- `kpis`
- `warnings`
- `trend`
- `platformShare`
- `topicTrend`
- `liveFeed`
- `mapDistribution`
- `sentiment`
- `mediaCategory`

Rules for this contract:

- it should be human-readable,
- it should roughly resemble a future API response shape,
- page modules should read from it rather than mutate raw DOM directly,
- later real API integration should be able to replace the provider with minimal template changes.

The contract can remain overview-specific in phase 1. It does not need to become a global data schema system.

## 10. Styling Strategy

### 10.1 Styling Layers

Styling should be split into:

- Falcon base theme styles,
- NPOL app shell styles,
- overview page styles,
- minimal shell-page placeholder styles.

Expected source direction:

- `src/scss/npol/_app-shell.scss`
- `src/scss/npol/_overview.scss`
- optional small supporting page SCSS files only if needed

### 10.2 Styling Principles

- Reuse Falcon spacing, card, navbar, and grid behavior where it already works.
- Add NPOL-specific semantic classes for repeated page regions.
- Avoid utility-class stacking when it makes layout ownership unclear.
- Keep page region styling readable and strongly scoped.
- Do not create a second competing theme system.

## 11. JavaScript Strategy

### 11.1 Shared JavaScript

Shared JavaScript should stay minimal and focus on shell behaviors:

- navigation state,
- expansion/collapse handling if needed beyond Falcon defaults,
- monitoring-focus switcher behavior,
- page-shell utilities.

### 11.2 Overview JavaScript

Overview JavaScript should be rebuilt around page-region responsibilities:

- data acquisition from mock provider,
- region render orchestration,
- chart initialization,
- lightweight interaction wiring,
- formatting helpers only where necessary.

### 11.3 Complexity Rule

Avoid a large event bus, central state manager, or custom framework layer.

Simple, page-scoped orchestration is preferred.

## 12. Responsive and Interaction Baseline

Phase 1 should preserve the useful Falcon shell behavior and provide practical responsiveness.

Required baseline:

- left navigation collapse/expand behavior,
- top navigation usability,
- stable content container behavior,
- desktop and laptop friendliness,
- no obvious overlap or containment failures in the new shell.

This phase does not need to fully optimize every mobile pattern, but it should not block future responsive improvement.

## 13. Implementation Order

The implementation plan should follow this order:

1. Introduce navigation configuration and app-shell structure.
2. Implement shared top nav and side nav in the NPOL layer.
3. Add first-wave shell pages and verify navigation/highlighting.
4. Introduce overview mock data contract and adapter structure.
5. Rebuild `overview` inside the new app shell.
6. Polish high-fidelity first-screen layout and key card rhythm.
7. Verify shell-page consistency and overview behavior together.

This order is important. It prevents `overview` from becoming a one-off page that later pages must imitate manually.

## 14. Acceptance Criteria

This design is successful when all of the following are true:

1. `NPOLv2.0` has a reusable NPOL app shell layered on top of Falcon.
2. Top navigation and left navigation are shared infrastructure, not overview-only markup.
3. First-wave shell pages can be entered through the new navigation and render inside the same shell.
4. `overview` is rebuilt as the first real business page in the new shell.
5. The page uses a mock-contract-based data flow instead of the current demo script structure.
6. The first screen and key cards feel materially aligned with the approved Figma direction.
7. The implementation remains intentionally light and understandable rather than over-abstracted.
8. Future Figma pages can reasonably reuse the same shell, navigation, primitives, and page implementation pattern.

## 15. Risks and Controls

### 15.1 Risk: Over-abstracting too early

Control:

Only abstract patterns that clearly repeat in the shell or overview structure.

### 15.2 Risk: Rebuilding overview too locally

Control:

Build the shell and nav baseline first so overview lands inside shared infrastructure.

### 15.3 Risk: Figma fidelity fighting Falcon structure

Control:

Prioritize Figma fidelity in the first screen and key cards, while using Falcon as the layout and source-build backbone instead of copying Falcon demo content.

### 15.4 Risk: Future pages diverge from this baseline

Control:

Use this overview implementation as the reference path for later pages and keep the shell and page primitives small enough that teams will actually reuse them.

## 16. Planning Handoff

The implementation plan that follows this design should answer:

- exact file additions and updates,
- first-wave page list and page ids,
- navigation config structure,
- mock data file locations and ownership,
- overview region breakdown into implementation tasks,
- verification steps for shell behavior and overview fidelity.

That plan should stay aligned with the core rule of this design:

Build a reusable but lightweight NPOLv2.0 app shell first, then land `overview` as the first formal business page on top of it.
