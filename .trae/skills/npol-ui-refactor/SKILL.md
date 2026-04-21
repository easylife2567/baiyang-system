---
name: "npol-ui-refactor"
description: "Guidelines and rules for refactoring NPOL pages to modern SaaS/Falcon design. Invoke when user wants to refactor, upgrade, or fix UI/UX issues in the NPOL project."
---

# NPOL UI/UX Refactoring Guidelines

This skill provides the mandatory design system rules, CSS overrides, grid system structures, and ECharts bug fixes derived from the successful `overview.html` refactor using Falcon v3.17.0 and `ui-ux-pro-max` principles. **Always strictly follow these rules when refactoring any page in the NPOL project.**

## 1. Global CSS & SaaS Card System (`.card-saas`)

All primary content blocks must be wrapped in a modern SaaS card instead of basic Bootstrap cards.

- **Class Usage**: Use `<div class="card card-saas">` (DO NOT use `shadow-sm border-0 bg-light`).
- **Hover Effects**: The `.card-saas` class automatically provides smooth `transform: translateY(-2px)` and shadow enhancements on hover.
- **Dark Mode Support**: The class uses `backdrop-filter: blur(10px)` and low-opacity backgrounds to natively support dark mode without breaking contrast.

## 2. Card Header Typography & Icons

Do not use custom background boxes for header icons unless specifically requested for a highly emphasized metric. Use the clean, native Falcon approach.

**Correct Implementation:**
```html
<div class="card-header d-flex flex-between-center">
    <h6 class="mb-0 text-900 fs-0 d-flex align-items-center">
        <span class="fs-1 fas fa-chart-line text-primary me-2"></span>
        数据趋势
    </h6>
</div>
```
- **Icon Sizing**: `fs-1`
- **Text Color**: `text-900`
- **Spacing**: `me-2` on the icon.
- **Backgrounds**: NO `bg-light` on the `.card-header`.

## 3. Responsive Grid System (Bootstrap 5)

Never rely exclusively on `col-xxl-*` for layouts. Always build from mobile up.

- **Full Width to Halves**: Use `col-12 col-lg-6` (instead of just `col-md-6 col-xxl-6`).
- **Thirds**: Use `col-12 col-md-4` (instead of `col-md-4 col-xxl-4`).
- **Quarters**: Use `col-12 col-md-6 col-lg-3`.
- **Main Content vs Sidebar**: Use `col-12 col-xl-8 col-xxl-9` for main content and `col-12 col-xl-4 col-xxl-3` for the sidebar, ensuring the sidebar drops below the main content on smaller laptop screens instead of crushing the charts.

## 4. ECharts Canvas Overflow Fixes (CRITICAL)

ECharts canvases easily break Flexbox and CSS Grid containers. Follow these exact steps for every ECharts instance:

**HTML Level:**
1. The `.card-body` must have `w-100` and `p-0` (if full bleed) or appropriate padding.
2. The ECharts container `div` MUST have `w-100 overflow-hidden`.
3. Do NOT use `d-flex flex-column` and `flex-1` on the parent wrappers of ECharts, as this sets `min-width: auto` and prevents the canvas from shrinking.

**Correct HTML Example:**
```html
<div class="card-body p-0 w-100">
    <div class="echart-overview-today-total w-100 overflow-hidden" style="min-height: 140px; margin-top: -20px;" data-echart-responsive="true"></div>
</div>
```

**JavaScript Level (Grid Options):**
To achieve a "Full Bleed" effect (chart touching the absolute edges of the card), set the ECharts `grid` option to `0` for the relevant edges.
```javascript
grid: {
    top: '2%',
    bottom: 0,
    left: 0,
    right: 0
}
```

## 5. Timeline & List Item Refactoring

Avoid deep grid nesting (e.g., `row > col > row > col-12`). Use modern Flexbox with ellipsis truncation for cleaner UI.

**Correct Implementation:**
```html
<div class="row g-3 mb-2 pb-2 border-bottom hover-bg-100 transition-base rounded-2 p-1" style="cursor: pointer;">
    <div class="col-12">
        <div class="d-flex align-items-center mb-1">
            <div class="avatar avatar-s me-2">
                <img class="rounded-soft" src="assets/img/ico/Icon.svg">
            </div>
            <span class="fw-semi-bold text-900 fs--1">Platform</span>
            <span class="ms-auto text-500 fs--2">Time</span>
        </div>
        <p class="fs--1 text-700 mb-1" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; line-height: 1.5;">
            Long text content goes here...
        </p>
    </div>
</div>
```
- **Hover**: Always use `hover-bg-100 transition-base rounded-2` and `cursor: pointer` for interactive list items.
- **Truncation**: Use the `-webkit-box` line-clamp method for multi-line ellipsis.
