# NPOLv2.0 App Shell and Overview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a reusable NPOLv2.0 application shell on top of Falcon, wire the first-wave placeholder pages into that shell, and rebuild `overview` with a Figma-aligned layout powered by a lightweight mock data contract.

**Architecture:** Keep Falcon's gulp + Pug + SCSS + plain-browser-JS stack as the foundation, then add a thin NPOL-specific shell layer for top nav, side nav, page header, shell pages, and overview composition. Use configuration and JSON data where it reduces repetition, but keep browser code simple and page-oriented rather than introducing a framework or heavy component system.

**Tech Stack:** Pug, SCSS, plain JavaScript, gulp, Node built-in test runner, Bootstrap 5, ECharts, Falcon theme assets

---

## File Map

### Create

- `NPOLv2.0/src/pug/npol/data/navigation.json`
- `NPOLv2.0/src/pug/npol/layouts/NpolAppLayout.pug`
- `NPOLv2.0/src/pug/npol/mixins/NpolTopNav.pug`
- `NPOLv2.0/src/pug/npol/mixins/NpolSideNav.pug`
- `NPOLv2.0/src/pug/npol/mixins/NpolPageHeader.pug`
- `NPOLv2.0/src/pug/npol/mixins/NpolPlaceholderPage.pug`
- `NPOLv2.0/src/pug/npol/daily-brief.pug`
- `NPOLv2.0/src/pug/npol/sentiment.pug`
- `NPOLv2.0/src/pug/npol/search.pug`
- `NPOLv2.0/src/pug/npol/media-classification.pug`
- `NPOLv2.0/src/pug/npol/region-distribution.pug`
- `NPOLv2.0/src/pug/npol/media-analysis.pug`
- `NPOLv2.0/src/pug/npol/topic-analysis.pug`
- `NPOLv2.0/src/pug/npol/trend-insight.pug`
- `NPOLv2.0/src/pug/npol/account-analysis.pug`
- `NPOLv2.0/src/pug/npol/major-events.pug`
- `NPOLv2.0/src/pug/npol/warning-center.pug`
- `NPOLv2.0/src/pug/npol/data-download.pug`
- `NPOLv2.0/src/pug/npol/keyword-maintenance.pug`
- `NPOLv2.0/src/pug/npol/admin.pug`
- `NPOLv2.0/src/pug/npol/partials/overview/kpi-strip.pug`
- `NPOLv2.0/src/pug/npol/partials/overview/analysis-matrix.pug`
- `NPOLv2.0/src/pug/npol/partials/overview/realtime-feed.pug`
- `NPOLv2.0/src/pug/npol/partials/overview/map-panel.pug`
- `NPOLv2.0/src/pug/npol/partials/overview/right-rail.pug`
- `NPOLv2.0/src/scss/npol/_app-shell.scss`
- `NPOLv2.0/src/scss/npol/_placeholder-pages.scss`
- `NPOLv2.0/public/assets/data/npol/overview.mock.json`
- `NPOLv2.0/src/js/npol/app-shell.js`
- `NPOLv2.0/src/js/npol/overview-data.js`
- `NPOLv2.0/src/js/npol/overview-adapter.js`
- `NPOLv2.0/src/js/npol/overview-page.js`
- `NPOLv2.0/tests/navigation-data.test.js`
- `NPOLv2.0/tests/npol-shell-pug.test.js`
- `NPOLv2.0/tests/app-shell.test.js`
- `NPOLv2.0/tests/overview-contract.test.js`
- `NPOLv2.0/tests/overview-template.test.js`
- `NPOLv2.0/tests/overview-page.test.js`

### Modify

- `NPOLv2.0/package.json`
- `NPOLv2.0/gulp/pug.gulp.js`
- `NPOLv2.0/src/scss/user.scss`
- `NPOLv2.0/src/pug/npol/overview.pug`
- `NPOLv2.0/src/scss/npol/_overview.scss`
- `NPOLv2.0/tests/watch-config.test.js`
- `NPOLv2.0/README.md`

### Verification Commands

- `cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0 && npm test`
- `cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0 && npm run build`
- `cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0 && npm run serve:build`

### Manual Review Targets

- `http://localhost:3001/npol/overview.html`
- `http://localhost:3001/npol/daily-brief.html`
- `http://localhost:3001/npol/search.html`
- `http://localhost:3001/npol/media-analysis.html`

Use these viewport widths during manual review:

- `1366x768`
- `1440x900`
- `1920x1080`

## Task 1: Add the Navigation Data Source and Test Harness

**Files:**
- Create: `NPOLv2.0/src/pug/npol/data/navigation.json`
- Create: `NPOLv2.0/tests/navigation-data.test.js`
- Modify: `NPOLv2.0/package.json`
- Modify: `NPOLv2.0/gulp/pug.gulp.js`
- Modify: `NPOLv2.0/tests/watch-config.test.js`

- [ ] **Step 1: Write the failing tests for the navigation data and migrate the existing watch test to `node:test`**

```js
// NPOLv2.0/tests/navigation-data.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

test('navigation data exposes four sections and overview as the first implemented page', () => {
  const filePath = path.join(__dirname, '../src/pug/npol/data/navigation.json');
  const navigation = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  assert.equal(navigation.sections.length, 4);
  assert.equal(navigation.sections[0].items[0].id, 'overview');
  assert.equal(navigation.sections[0].items[0].implemented, true);
});

test('navigation data includes all first-wave primary page ids', () => {
  const filePath = path.join(__dirname, '../src/pug/npol/data/navigation.json');
  const navigation = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const primaryIds = navigation.sections.flatMap((section) =>
    section.items.filter((item) => item.level === 1).map((item) => item.id)
  );

  assert.deepEqual(primaryIds, [
    'overview',
    'daily-brief',
    'sentiment',
    'search',
    'media-classification',
    'region-distribution',
    'media-analysis',
    'topic-analysis',
    'trend-insight',
    'account-analysis',
    'major-events',
    'warning-center',
    'data-download',
    'keyword-maintenance',
    'admin'
  ]);
});
```

```js
// NPOLv2.0/tests/watch-config.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

test('gulp watch recompiles npol scripts when src/js/npol changes', () => {
  const watchSource = fs.readFileSync(
    path.join(__dirname, '../gulp/watch.gulp.js'),
    'utf8'
  );

  assert.match(
    watchSource,
    /gulp\.watch\(\s*paths\.script\.npol\s*,\s*gulp\.series\('script'\)\s*\)/,
    'gulp watch should recompile scripts when src/js/npol files change'
  );
});
```

- [ ] **Step 2: Run the tests to verify they fail before implementation**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
node --test tests/navigation-data.test.js tests/watch-config.test.js
```

Expected:

- `navigation-data.test.js` fails with `ENOENT` because `src/pug/npol/data/navigation.json` does not exist yet.
- `watch-config.test.js` passes after the conversion.

- [ ] **Step 3: Add the test script, inject the navigation JSON into Pug locals, and create the navigation data file**

```json
// NPOLv2.0/package.json
{
  "scripts": {
    "start": "gulp",
    "test": "node --test tests/*.test.js",
    "build": "cross-env MODE=PROD gulp build",
    "build:test": "cross-env MODE=PROD gulp build:test",
    "live": "gulp compile:all && cross-env MODE=PROD gulp live",
    "serve:proxy": "cross-env STATIC_ROOT=public node server.js",
    "serve:build": "cross-env STATIC_ROOT=build node server.js"
  }
}
```

```js
// NPOLv2.0/gulp/pug.gulp.js
const readJson = (relativePath) =>
  JSON.parse(
    fs.readFileSync(path.resolve(__dirname, '..', relativePath), 'utf8')
  );

const locals = {
  name: (name.charAt(0).toUpperCase() + name.slice(1)).replace(/-/g, ' '),
  version,
  jsPretty: pretty,
  ENV: process.env.MODE || 'DEVELOPMENT',
  uuid,
  npolNavigation: readJson('src/pug/npol/data/navigation.json'),
  flatSitemap(siteMap) {
    function flatInnter(pages) {
      let flat = [];

      pages.map((page) => {
        if (!page.hasOwnProperty('pages')) {
          flat = [...flat, page];
        } else {
          flat = [...flat, ...flatInnter(page.pages)];
        }
      });

      return flat;
    }

    const paths = {};

    flatInnter(siteMap.flatMap((item) => item.pages))
      .filter((item) => item.name !== '#!')
      .forEach((item) => {
        paths[item.pathName] = item.path + '.html';
      });

    return paths;
  }
};
```

```json
// NPOLv2.0/src/pug/npol/data/navigation.json
{
  "focusOptions": [
    { "id": "beijing", "label": "北京", "active": true },
    { "id": "major-project", "label": "重大专项", "active": false },
    { "id": "ideology-course", "label": "思政课", "active": false }
  ],
  "sections": [
    {
      "id": "overview-suite",
      "label": "舆情速览",
      "items": [
        { "id": "overview", "label": "舆情总览", "path": "npol/overview", "icon": "fas fa-calendar-alt", "implemented": true, "level": 1 },
        { "id": "daily-brief", "label": "每日舆情", "path": "npol/daily-brief", "icon": "fas fa-newspaper", "implemented": false, "level": 1 },
        { "id": "positive-negative", "label": "正负面舆情", "path": "npol/sentiment", "implemented": false, "level": 2, "parentId": "daily-brief", "navOnly": true },
        { "id": "daily-trend", "label": "每日舆情", "path": "npol/daily-brief", "implemented": false, "level": 2, "parentId": "daily-brief", "navOnly": true },
        { "id": "trend-share", "label": "趋势与占比", "path": "npol/trend-insight", "implemented": false, "level": 2, "parentId": "daily-brief", "navOnly": true },
        { "id": "sentiment", "label": "情感倾向", "path": "npol/sentiment", "icon": "fas fa-heart", "implemented": false, "level": 1 }
      ]
    },
    {
      "id": "query-suite",
      "label": "分类查询",
      "items": [
        { "id": "search", "label": "舆情搜索", "path": "npol/search", "icon": "fas fa-search", "implemented": false, "level": 1 },
        { "id": "media-classification", "label": "媒体分类", "path": "npol/media-classification", "icon": "fas fa-photo-video", "implemented": false, "level": 1 },
        { "id": "region-distribution", "label": "地区分布", "path": "npol/region-distribution", "icon": "fas fa-map-marked-alt", "implemented": false, "level": 1 }
      ]
    },
    {
      "id": "analysis-suite",
      "label": "舆情分析",
      "items": [
        { "id": "media-analysis", "label": "媒体分析", "path": "npol/media-analysis", "icon": "fas fa-file-alt", "implemented": false, "level": 1 },
        { "id": "topic-analysis", "label": "话题分析", "path": "npol/topic-analysis", "icon": "fas fa-table", "implemented": false, "level": 1 },
        { "id": "trend-insight", "label": "态势感知", "path": "npol/trend-insight", "icon": "fas fa-chart-line", "implemented": false, "level": 1 },
        { "id": "account-analysis", "label": "账号分析", "path": "npol/account-analysis", "icon": "fas fa-user-circle", "implemented": false, "level": 1 },
        { "id": "major-events", "label": "重大舆情", "path": "npol/major-events", "icon": "fas fa-exclamation-circle", "implemented": false, "level": 1 },
        { "id": "warning-center", "label": "舆情预警", "path": "npol/warning-center", "icon": "fas fa-bell", "implemented": false, "level": 1 }
      ]
    },
    {
      "id": "tools-suite",
      "label": "更多功能",
      "items": [
        { "id": "data-download", "label": "数据下载", "path": "npol/data-download", "icon": "fas fa-download", "implemented": false, "level": 1 },
        { "id": "keyword-maintenance", "label": "关键词维护", "path": "npol/keyword-maintenance", "icon": "fas fa-key", "implemented": false, "level": 1 },
        { "id": "admin", "label": "管理", "path": "npol/admin", "icon": "fas fa-cog", "implemented": false, "level": 1 }
      ]
    }
  ]
}
```

- [ ] **Step 4: Run the automated tests again**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
npm test
```

Expected:

- `watch-config.test.js` passes.
- `navigation-data.test.js` passes.

- [ ] **Step 5: Commit the harness and navigation data**

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
git add package.json gulp/pug.gulp.js src/pug/npol/data/navigation.json tests/watch-config.test.js tests/navigation-data.test.js
git commit -m "test: add npol navigation data harness"
```

## Task 2: Build the Shared NPOL Pug App Shell

**Files:**
- Create: `NPOLv2.0/src/pug/npol/layouts/NpolAppLayout.pug`
- Create: `NPOLv2.0/src/pug/npol/mixins/NpolTopNav.pug`
- Create: `NPOLv2.0/src/pug/npol/mixins/NpolSideNav.pug`
- Create: `NPOLv2.0/src/pug/npol/mixins/NpolPageHeader.pug`
- Create: `NPOLv2.0/tests/npol-shell-pug.test.js`
- Modify: `NPOLv2.0/src/pug/npol/overview.pug`

- [ ] **Step 1: Write the failing shell structure test**

```js
// NPOLv2.0/tests/npol-shell-pug.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

test('NpolAppLayout composes the shared shell mixins', () => {
  const source = fs.readFileSync(
    path.join(__dirname, '../src/pug/npol/layouts/NpolAppLayout.pug'),
    'utf8'
  );

  assert.match(source, /include ..\/mixins\/NpolTopNav/);
  assert.match(source, /include ..\/mixins\/NpolSideNav/);
  assert.match(source, /block npolContent/);
});

test('overview uses the shared NPOL app shell layout', () => {
  const source = fs.readFileSync(
    path.join(__dirname, '../src/pug/npol/overview.pug'),
    'utf8'
  );

  assert.match(source, /extends \.\/layouts\/NpolAppLayout/);
  assert.match(source, /block npolContent/);
});
```

- [ ] **Step 2: Run the shell test and confirm it fails**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
node --test tests/npol-shell-pug.test.js
```

Expected:

- `NpolAppLayout.pug` test fails with `ENOENT`.
- `overview.pug` test fails because it still extends `../layouts/LayoutTheme`.

- [ ] **Step 3: Create the shared shell layout and point `overview` at it**

```pug
// NPOLv2.0/src/pug/npol/layouts/NpolAppLayout.pug
extends ../../layouts/LayoutTheme
include ../mixins/NpolTopNav
include ../mixins/NpolSideNav
include ../mixins/NpolPageHeader

append variables
  - var footer = false

append afterMainContent

block mainContent
  .npol-app-shell(data-npol-shell='true')
    +NpolSideNav({ sections: npolNavigation.sections })
    .npol-app-shell__main
      +NpolTopNav({ focusOptions: npolNavigation.focusOptions })
      main.npol-page-shell
        block npolPageHeader
        block npolContent
```

```pug
// NPOLv2.0/src/pug/npol/mixins/NpolTopNav.pug
mixin NpolTopNav(config)
  nav.navbar.navbar-light.npol-top-nav
    .npol-top-nav__left
      button.btn.btn-link.p-0.me-3(type='button' data-npol-nav-toggle='true' aria-label='切换导航')
        span.fas.fa-bars
      a.npol-brand(href=`${CWD}npol/overview.html`)
        span.npol-brand__mark f
        span.npol-brand__text 白杨舆情系统
    .npol-top-nav__right
      .npol-focus-switcher
        each option in config.focusOptions
          button.btn.btn-sm.rounded-pill(
            type='button'
            class=option.active ? 'btn-primary' : 'btn-falcon-default'
            data-npol-focus=option.id
          )= option.label
```

```pug
// NPOLv2.0/src/pug/npol/mixins/NpolSideNav.pug
mixin NpolSideNav(config)
  aside.npol-side-nav(data-npol-side-nav='true')
    each section in config.sections
      section.npol-side-nav__section
        .npol-side-nav__label= section.label
        each item in section.items
          if item.level === 1
            a.npol-side-nav__link(
              href=`${CWD}${item.path}.html`
              class=item.path === pathName ? 'is-active' : ''
              data-npol-page-id=item.id
            )
              if item.icon
                span(class=item.icon)
              span= item.label
          else
            a.npol-side-nav__link.npol-side-nav__link--child(
              href=`${CWD}${item.path}.html`
              data-npol-page-id=item.id
            )= item.label
```

```pug
// NPOLv2.0/src/pug/npol/mixins/NpolPageHeader.pug
mixin NpolPageHeader(config)
  header.npol-page-header
    .npol-page-header__copy
      h1.h4.mb-1= config.title
      if config.subtitle
        p.text-700.mb-0= config.subtitle
    if config.meta
      .npol-page-header__meta= config.meta
```

```pug
// NPOLv2.0/src/pug/npol/overview.pug
extends ./layouts/NpolAppLayout

append variables
  - var title = '白杨舆情系统 | 舆情总览';

append styles
  link(href=`${CWD}vendors/flatpickr/flatpickr.min.css`, rel='stylesheet')

prepend scripts
  script(src=`${CWD}vendors/jquery/jquery.min.js`)
  script(src=`${CWD}vendors/echarts/echarts.min.js`)
  script(src=`${CWD}vendors/dayjs/dayjs.min.js`)
  script(src=`${CWD}vendors/choices/choices.min.js`)
  script(src=`${CWD}vendors/legacy/moment/moment.js`)
  script(src=`${CWD}vendors/legacy/json-export-excel/JsonExportExcel.min.js`)
  script(src=`${CWD}assets/js/echarts-example.js`)
  script(src=`${CWD}assets/js/flatpickr.js`)

block npolPageHeader
  +NpolPageHeader({ title: '舆情总览', subtitle: 'Figma 对齐后的新版主界面将在这里承载。' })

block npolContent
  include ./partials/overview/kpi-strip.pug
  include ./partials/overview/analysis-matrix.pug
  include ./partials/overview/realtime-feed.pug
  include ./partials/overview/map-panel.pug
  include ./partials/overview/right-rail.pug

append scripts
  script(src=`${CWD}assets/js/npol/app-shell.js`)
  script(src=`${CWD}assets/js/npol/overview-data.js`)
  script(src=`${CWD}assets/js/npol/overview-adapter.js`)
  script(src=`${CWD}assets/js/npol/overview-page.js`)
```

- [ ] **Step 4: Run the shell tests again**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
npm test
```

Expected:

- `npol-shell-pug.test.js` passes.
- Task 1 tests stay green.

- [ ] **Step 5: Commit the shell Pug layer**

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
git add src/pug/npol/layouts/NpolAppLayout.pug src/pug/npol/mixins/NpolTopNav.pug src/pug/npol/mixins/NpolSideNav.pug src/pug/npol/mixins/NpolPageHeader.pug src/pug/npol/overview.pug tests/npol-shell-pug.test.js
git commit -m "feat: add shared npol pug shell"
```

## Task 3: Create the First-Wave Shell Pages and Shell Runtime

**Files:**
- Create: `NPOLv2.0/src/pug/npol/mixins/NpolPlaceholderPage.pug`
- Create: `NPOLv2.0/src/pug/npol/daily-brief.pug`
- Create: `NPOLv2.0/src/pug/npol/sentiment.pug`
- Create: `NPOLv2.0/src/pug/npol/search.pug`
- Create: `NPOLv2.0/src/pug/npol/media-classification.pug`
- Create: `NPOLv2.0/src/pug/npol/region-distribution.pug`
- Create: `NPOLv2.0/src/pug/npol/media-analysis.pug`
- Create: `NPOLv2.0/src/pug/npol/topic-analysis.pug`
- Create: `NPOLv2.0/src/pug/npol/trend-insight.pug`
- Create: `NPOLv2.0/src/pug/npol/account-analysis.pug`
- Create: `NPOLv2.0/src/pug/npol/major-events.pug`
- Create: `NPOLv2.0/src/pug/npol/warning-center.pug`
- Create: `NPOLv2.0/src/pug/npol/data-download.pug`
- Create: `NPOLv2.0/src/pug/npol/keyword-maintenance.pug`
- Create: `NPOLv2.0/src/pug/npol/admin.pug`
- Create: `NPOLv2.0/src/scss/npol/_app-shell.scss`
- Create: `NPOLv2.0/src/scss/npol/_placeholder-pages.scss`
- Create: `NPOLv2.0/src/js/npol/app-shell.js`
- Create: `NPOLv2.0/tests/app-shell.test.js`
- Modify: `NPOLv2.0/src/scss/user.scss`
- Modify: `NPOLv2.0/README.md`

- [ ] **Step 1: Write the failing runtime test for the shell helper and note the page list in README**

```js
// NPOLv2.0/tests/app-shell.test.js
const test = require('node:test');
const assert = require('node:assert/strict');

test('normalizePath removes trailing slash and .html suffix', () => {
  const { normalizePath } = require('../src/js/npol/app-shell.js');
  assert.equal(normalizePath('/npol/overview.html'), '/npol/overview');
  assert.equal(normalizePath('/npol/media-analysis/'), '/npol/media-analysis');
});
```

- [ ] **Step 2: Run the shell runtime test and confirm it fails**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
node --test tests/app-shell.test.js
```

Expected:

- failure with `Cannot find module '../src/js/npol/app-shell.js'`

- [ ] **Step 3: Add placeholder pages, shell styling, and the browser-safe shell helper**

```pug
// NPOLv2.0/src/pug/npol/mixins/NpolPlaceholderPage.pug
mixin NpolPlaceholderPage(config)
  .card.npol-placeholder-card
    .card-body
      h2.h5.mb-2= config.title
      p.text-700.mb-3= config.description
      .npol-placeholder-card__chips
        each chip in config.chips
          span.badge.rounded-pill.bg-primary-subtle.text-primary= chip
```

```pug
// NPOLv2.0/src/pug/npol/daily-brief.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 每日舆情';
block npolPageHeader
  +NpolPageHeader({ title: '每日舆情', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '每日舆情', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/sentiment.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 情感倾向';
block npolPageHeader
  +NpolPageHeader({ title: '情感倾向', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '情感倾向', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/search.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 舆情搜索';
block npolPageHeader
  +NpolPageHeader({ title: '舆情搜索', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '舆情搜索', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/media-classification.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 媒体分类';
block npolPageHeader
  +NpolPageHeader({ title: '媒体分类', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '媒体分类', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/region-distribution.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 地区分布';
block npolPageHeader
  +NpolPageHeader({ title: '地区分布', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '地区分布', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/media-analysis.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 媒体分析';
block npolPageHeader
  +NpolPageHeader({ title: '媒体分析', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '媒体分析', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/topic-analysis.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 话题分析';
block npolPageHeader
  +NpolPageHeader({ title: '话题分析', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '话题分析', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/trend-insight.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 态势感知';
block npolPageHeader
  +NpolPageHeader({ title: '态势感知', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '态势感知', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/account-analysis.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 账号分析';
block npolPageHeader
  +NpolPageHeader({ title: '账号分析', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '账号分析', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/major-events.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 重大舆情';
block npolPageHeader
  +NpolPageHeader({ title: '重大舆情', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '重大舆情', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/warning-center.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 舆情预警';
block npolPageHeader
  +NpolPageHeader({ title: '舆情预警', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '舆情预警', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/data-download.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 数据下载';
block npolPageHeader
  +NpolPageHeader({ title: '数据下载', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '数据下载', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/keyword-maintenance.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 关键词维护';
block npolPageHeader
  +NpolPageHeader({ title: '关键词维护', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '关键词维护', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })

// NPOLv2.0/src/pug/npol/admin.pug
extends ./layouts/NpolAppLayout
include ./mixins/NpolPlaceholderPage
append variables
  - var title = '白杨舆情系统 | 管理';
block npolPageHeader
  +NpolPageHeader({ title: '管理', subtitle: '共享壳层已经接入，业务模块将在后续迁移中填充。' })
block npolContent
  +NpolPlaceholderPage({ title: '管理', description: '当前页面先用于验证导航、页头、内容壳层和路由命名。', chips: ['App Shell', 'Placeholder', 'Ready For Figma'] })
```

```scss
// NPOLv2.0/src/scss/npol/_app-shell.scss
.npol-app-shell {
  display: grid;
  grid-template-columns: 216px minmax(0, 1fr);
  min-height: 100vh;
  background: #edf2f8;
}

.npol-side-nav {
  padding: 1.5rem 1.25rem 2rem;
  background: #edf2f8;
  border-right: 1px solid #d8e2ee;
}

.npol-side-nav__label {
  margin: 1.5rem 0 0.625rem;
  color: rgba(93, 110, 130, 0.6);
  font-size: 0.6875rem;
  font-weight: 600;
}

.npol-side-nav__link {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.375rem 0;
  color: #5d6e82;
  text-decoration: none;
}

.npol-side-nav__link.is-active {
  color: #2a7be4;
  font-weight: 600;
}

.npol-side-nav__link--child {
  padding-left: 1.5rem;
  font-size: 0.875rem;
}

.npol-top-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 4.75rem;
  padding: 0 2rem;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(216, 226, 238, 0.9);
}

.npol-page-shell {
  padding: 1.25rem 2rem 2rem;
}

.npol-page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;
}
```

```scss
// NPOLv2.0/src/scss/npol/_placeholder-pages.scss
.npol-placeholder-card {
  border: 0;
  border-radius: 1rem;
  box-shadow: var(--falcon-box-shadow);
}

.npol-placeholder-card__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
```

```scss
// NPOLv2.0/src/scss/user.scss
@import "../../node_modules/bootstrap/scss/_functions";
@import "theme/functions";
@import "../../node_modules/bootstrap/scss/mixins";
@import "theme/mixins";
@import "user-variables";
@import "theme/colors";
@import "theme/variables";
@import "../../node_modules/bootstrap/scss/variables";
@import "../../node_modules/bootstrap/scss/variables-dark";
@import "npol/app-shell";
@import "npol/placeholder-pages";
@import "npol/overview";
```

```js
// NPOLv2.0/src/js/npol/app-shell.js
(function attachAppShell(global) {
  const normalizePath = (value) =>
    value.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');

  const bindNavToggle = (root) => {
    const toggle = root.querySelector('[data-npol-nav-toggle]');
    const sideNav = root.querySelector('[data-npol-side-nav]');
    if (!toggle || !sideNav) return;
    toggle.addEventListener('click', () => {
      sideNav.classList.toggle('is-collapsed');
    });
  };

  const initAppShell = () => {
    if (typeof document === 'undefined') return;
    bindNavToggle(document);
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { normalizePath };
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAppShell);
    } else {
      initAppShell();
    }
  }

  global.npolAppShell = { initAppShell, normalizePath };
})(typeof window !== 'undefined' ? window : globalThis);
```

```md
// NPOLv2.0/README.md
## Current page set

- `npol/overview.html` — full business page
- `npol/daily-brief.html` — shell page
- `npol/search.html` — shell page
- `npol/media-analysis.html` — shell page

## Verification

1. `npm test`
2. `npm run build`
3. `npm run serve:build`
```

- [ ] **Step 4: Run tests and build after wiring the shell pages**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
npm test
npm run build
```

Expected:

- `app-shell.test.js` passes.
- `build` finishes successfully and emits `build/npol/*.html`.

- [ ] **Step 5: Commit the shell pages and shell runtime**

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
git add src/pug/npol/mixins/NpolPlaceholderPage.pug src/pug/npol/*.pug src/scss/npol/_app-shell.scss src/scss/npol/_placeholder-pages.scss src/scss/user.scss src/js/npol/app-shell.js tests/app-shell.test.js README.md
git commit -m "feat: add npol shell pages and runtime"
```

## Task 4: Add the Overview Mock Contract and Testable Data Adapter

**Files:**
- Create: `NPOLv2.0/public/assets/data/npol/overview.mock.json`
- Create: `NPOLv2.0/src/js/npol/overview-data.js`
- Create: `NPOLv2.0/src/js/npol/overview-adapter.js`
- Create: `NPOLv2.0/tests/overview-contract.test.js`

- [ ] **Step 1: Write the failing contract and adapter test**

```js
// NPOLv2.0/tests/overview-contract.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

test('overview mock contract exposes the agreed top-level keys', () => {
  const filePath = path.join(__dirname, '../public/assets/data/npol/overview.mock.json');
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  assert.deepEqual(Object.keys(data), [
    'kpis',
    'warnings',
    'trend',
    'platformShare',
    'topicTrend',
    'liveFeed',
    'mapDistribution',
    'sentiment',
    'mediaCategory'
  ]);
});

test('overview adapter returns a stable object with normalized arrays', () => {
  const raw = {
    kpis: [{ id: 'today-total', value: 61, helper: '较昨日 +12' }],
    warnings: [{ id: 'sms', total: 0, pendingLabel: '0 条待处理' }],
    trend: { today: 61, yesterday: 86, points: [18, 20, 28] },
    platformShare: [{ label: '谷歌新闻', value: 29 }],
    topicTrend: { tags: ['北京'], points: [1, 2, 3] },
    liveFeed: [{ id: 'feed-1', source: '谷歌全网', title: 'Example', timestamp: '2026/06/09 10:00:00' }],
    mapDistribution: { tableRows: [{ country: 'Bahrain', users: '900', revenue: '$3997', status: 'Unavailable' }] },
    sentiment: [{ id: 'sentiment-1', label: '谷歌新闻', negative: 67, neutral: 23, positive: 10 }],
    mediaCategory: [{ id: 'media-1', label: '谷歌新闻', value: 29 }]
  };

  const { adaptOverviewData } = require('../src/js/npol/overview-adapter.js');
  const adapted = adaptOverviewData(raw);

  assert.equal(adapted.kpis[0].metricText, '61');
  assert.equal(adapted.liveFeed.length, 1);
  assert.equal(adapted.mediaCategory[0].valueText, '29 条');
});
```

- [ ] **Step 2: Run the contract tests and confirm they fail**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
node --test tests/overview-contract.test.js
```

Expected:

- `overview.mock.json` is missing.
- `overview-adapter.js` is missing.

- [ ] **Step 3: Add the mock JSON, data loader, and adapter**

```json
// NPOLv2.0/public/assets/data/npol/overview.mock.json
{
  "kpis": [
    { "id": "today-total", "title": "今日数据总量", "helper": "较昨日 +12", "value": 61, "accent": "primary" },
    { "id": "week-total", "title": "过去一周数据", "helper": "近 7 日累计", "value": 966, "accent": "info" },
    { "id": "warning-total", "title": "数据预警", "helper": "异常事件", "value": 23, "accent": "success" },
    { "id": "heat-ratio", "title": "舆情热度分布", "helper": "视频热点占比最高", "value": 42, "unit": "%", "accent": "warning" }
  ],
  "warnings": [
    { "id": "sms", "label": "短信预警", "pendingLabel": "0 条待处理", "total": 0, "accent": "info" },
    { "id": "normal", "label": "常态预警", "pendingLabel": "1 条待处理", "total": 1, "accent": "warning" },
    { "id": "special", "label": "专项预警", "pendingLabel": "0 条待处理", "total": 0, "accent": "danger" }
  ],
  "trend": {
    "today": 61,
    "yesterday": 86,
    "points": [18, 20, 28, 44, 53, 53, 61],
    "labels": ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00"]
  },
  "platformShare": [
    { "id": "google-news", "label": "谷歌新闻", "value": 29, "color": "#2A7BE4" },
    { "id": "twitter", "label": "Twitter", "value": 18, "color": "#5BC0FF" },
    { "id": "google-web", "label": "谷歌全网", "value": 13, "color": "#F5803E" },
    { "id": "youtube", "label": "Youtube", "value": 1, "color": "#00D27A" }
  ],
  "topicTrend": {
    "tags": ["北京", "高校", "舆情", "预警"],
    "points": [1, 1, 2, 3, 5, 8, 8]
  },
  "liveFeed": [
    { "id": "feed-1", "source": "谷歌全网", "timestamp": "2026/06/09 15:08:30", "title": "At Beijing's humanoid robot half marathon, a viral moment ..." },
    { "id": "feed-2", "source": "谷歌新闻", "timestamp": "2026/06/09 14:15:00", "title": "Sommerpalast Peking: Imperial Gardens of Beijing" },
    { "id": "feed-3", "source": "Youtube", "timestamp": "2026/06/09 14:20:41", "title": "Will Beijing Release Jimmy Lai? 北京会否放生黎智英?" },
    { "id": "feed-4", "source": "Twitter", "timestamp": "2026/06/09 15:08:24", "title": "ทำไมลูกแม่ไม่ไปปักกิ่งล่ะ (มือยูจริงมั้ย)" }
  ],
  "mapDistribution": {
    "choroplethMax": 100000,
    "tableRows": [
      { "country": "Bahrain", "users": "900", "revenue": "$3997", "status": "Unavailable" },
      { "country": "Bangladesh", "users": "123k", "revenue": "$6700", "status": "Early beta" },
      { "country": "Belgium", "users": "27k", "revenue": "$73000", "status": "Available" }
    ]
  },
  "sentiment": [
    { "id": "sentiment-google-news", "label": "谷歌新闻", "negative": 67, "neutral": 23, "positive": 10 },
    { "id": "sentiment-jrtt", "label": "今日头条", "negative": 52, "neutral": 6, "positive": 42 },
    { "id": "sentiment-douyin", "label": "抖音账户", "negative": 57, "neutral": 10, "positive": 33 },
    { "id": "sentiment-bilibili", "label": "B站账户", "negative": 49, "neutral": 7, "positive": 24 },
    { "id": "sentiment-weibo", "label": "微博账户", "negative": 41, "neutral": 5, "positive": 12 }
  ],
  "mediaCategory": [
    { "id": "media-google-news", "label": "谷歌新闻", "value": 29, "color": "#2A7BE4" },
    { "id": "media-twitter", "label": "Twitter", "value": 18, "color": "#5BC0FF" },
    { "id": "media-google-web", "label": "谷歌全网", "value": 13, "color": "#F5803E" },
    { "id": "media-youtube", "label": "Youtube", "value": 1, "color": "#E63757" },
    { "id": "media-baidu-news", "label": "百度新闻", "value": 0, "color": "#00D27A" },
    { "id": "media-weibo", "label": "微博", "value": 0, "color": "#D8E2EE" }
  ]
}
```

```js
// NPOLv2.0/src/js/npol/overview-data.js
(function attachOverviewData(global) {
  const readOverviewDataUrl = () =>
    global.npolOverviewDataUrl || '../assets/data/npol/overview.mock.json';

  const fetchOverviewData = async (fetchImpl) => {
    const requester = fetchImpl || global.fetch.bind(global);
    const response = await requester(readOverviewDataUrl());
    if (!response.ok) {
      throw new Error(`Failed to load overview data: ${response.status}`);
    }
    return response.json();
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { readOverviewDataUrl };
  }

  global.npolOverviewData = { fetchOverviewData, readOverviewDataUrl };
})(typeof window !== 'undefined' ? window : globalThis);
```

```js
// NPOLv2.0/src/js/npol/overview-adapter.js
(function attachOverviewAdapter(global) {
  const adaptOverviewData = (raw) => ({
    kpis: raw.kpis.map((item) => ({
      ...item,
      metricText: `${item.value}${item.unit || ''}`
    })),
    warnings: raw.warnings.map((item) => ({ ...item })),
    trend: { ...raw.trend },
    platformShare: raw.platformShare.map((item) => ({ ...item, valueText: `${item.value}` })),
    topicTrend: { ...raw.topicTrend },
    liveFeed: raw.liveFeed.map((item) => ({ ...item })),
    mapDistribution: { ...raw.mapDistribution },
    sentiment: raw.sentiment.map((item) => ({ ...item })),
    mediaCategory: raw.mediaCategory.map((item) => ({
      ...item,
      valueText: `${item.value} 条`
    }))
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { adaptOverviewData };
  }

  global.npolOverviewAdapter = { adaptOverviewData };
})(typeof window !== 'undefined' ? window : globalThis);
```

- [ ] **Step 4: Run the full test suite after adding the contract**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
npm test
```

Expected:

- `overview-contract.test.js` passes.
- earlier shell and navigation tests stay green.

- [ ] **Step 5: Commit the contract and adapter layer**

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
git add public/assets/data/npol/overview.mock.json src/js/npol/overview-data.js src/js/npol/overview-adapter.js tests/overview-contract.test.js
git commit -m "feat: add overview mock contract"
```

## Task 5: Rebuild the Overview Markup Around Business Regions

**Files:**
- Create: `NPOLv2.0/src/pug/npol/partials/overview/kpi-strip.pug`
- Create: `NPOLv2.0/src/pug/npol/partials/overview/analysis-matrix.pug`
- Create: `NPOLv2.0/src/pug/npol/partials/overview/realtime-feed.pug`
- Create: `NPOLv2.0/src/pug/npol/partials/overview/map-panel.pug`
- Create: `NPOLv2.0/src/pug/npol/partials/overview/right-rail.pug`
- Create: `NPOLv2.0/tests/overview-template.test.js`
- Modify: `NPOLv2.0/src/pug/npol/overview.pug`

- [ ] **Step 1: Write the failing template structure test**

```js
// NPOLv2.0/tests/overview-template.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

test('overview template is composed from regional partials', () => {
  const source = fs.readFileSync(
    path.join(__dirname, '../src/pug/npol/overview.pug'),
    'utf8'
  );

  assert.match(source, /partials\/overview\/kpi-strip\.pug/);
  assert.match(source, /partials\/overview\/analysis-matrix\.pug/);
  assert.match(source, /partials\/overview\/realtime-feed\.pug/);
  assert.match(source, /partials\/overview\/map-panel\.pug/);
  assert.match(source, /partials\/overview\/right-rail\.pug/);
});
```

- [ ] **Step 2: Run the template test and confirm it fails**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
node --test tests/overview-template.test.js
```

Expected:

- failure because the regional partial files do not exist yet

- [ ] **Step 3: Build the overview page out of regional partials**

```pug
// NPOLv2.0/src/pug/npol/partials/overview/kpi-strip.pug
.row.g-3.mb-3
  each card in ['today-total', 'week-total', 'warning-total', 'heat-ratio']
    .col-xl-3.col-md-6
      article.card.npol-kpi-card(
        data-kpi-card=card
        data-kpi-value=card
      )
        .card-body
          .npol-kpi-card__head
            .npol-kpi-card__eyebrow(data-kpi-title=card)
            .npol-kpi-card__metric(data-kpi-metric=card)
          .npol-kpi-card__helper(data-kpi-helper=card)
          .npol-kpi-card__spark(data-kpi-spark=card)
```

```pug
// NPOLv2.0/src/pug/npol/partials/overview/analysis-matrix.pug
.row.g-3.align-items-stretch
  .col-xl-8
    .row.g-3
      .col-md-6
        article.card.npol-region-card
          .card-body
            .d-flex.justify-content-between.align-items-center.mb-3
              h2.h6.mb-0 预警总览
              span.text-500.fs--2 短信 / 常态 / 专项
            .npol-warning-list(data-overview-warnings='true')
      .col-md-6
        article.card.npol-region-card
          .card-body
            .d-flex.justify-content-between.align-items-center.mb-3
              h2.h6.mb-0 数据趋势
              .text-500.fs--2
                span.me-3(data-trend-today='true')
                span(data-trend-yesterday='true')
            .npol-chart-shell(data-chart='trend')
      .col-md-6
        article.card.npol-region-card
          .card-body
            h2.h6.mb-3 平台占比
            .row.g-0.align-items-center
              .col-6
                .npol-legend-list(data-platform-legend='true')
              .col-6
                .npol-chart-shell(data-chart='platform-share')
      .col-md-6
        article.card.npol-region-card
          .card-body
            .d-flex.justify-content-between.align-items-center.mb-3
              h2.h6.mb-0 话题趋势
              span.text-500.fs--2 按时间趋势展示
            .npol-tag-list(data-topic-tags='true')
            .npol-chart-shell(data-chart='topic-trend')
```

```pug
// NPOLv2.0/src/pug/npol/partials/overview/realtime-feed.pug
  .col-xl-4
    article.card.npol-region-card.npol-live-feed-card
      .card-body
        .d-flex.justify-content-between.align-items-center.mb-3
          h2.h6.mb-0 实时信息
          span.text-500.fs--2 最新 10 条
        .npol-live-feed(data-live-feed='true')
```

```pug
// NPOLv2.0/src/pug/npol/partials/overview/map-panel.pug
.row.g-3.mt-0
  .col-xl-8
    article.card.npol-region-card.npol-map-card
      .card-body
        .d-flex.justify-content-between.align-items-center.mb-3
          h2.h6.mb-0 世界地图
          button.btn.btn-link.btn-sm.p-0(type='button')
            span.fas.fa-ellipsis-h
        .npol-map-shell#overviewMap(data-overview-map='true')
        .npol-map-scale.d-flex.justify-content-between.fs--2.text-500
          span less than 1k
          span more than 100k
        .table-responsive.mt-3
          table.table.table-sm.mb-0
            thead
              tr
                th Country
                th User Count
                th Revenue
                th Native Language Support
            tbody(data-map-table='true')
```

```pug
// NPOLv2.0/src/pug/npol/partials/overview/right-rail.pug
  .col-xl-4
    .d-grid.gap-3
      article.card.npol-region-card
        .card-body
          h2.h6.mb-3 情感分析
          .npol-sentiment-legend.mb-3
            span.badge.rounded-pill.bg-danger-subtle.text-danger 负面
            span.badge.rounded-pill.bg-success-subtle.text-success 中立
            span.badge.rounded-pill.bg-primary-subtle.text-primary 正面
          .npol-sentiment-list(data-sentiment-list='true')
      article.card.npol-region-card
        .card-body
          h2.h6.mb-3 媒体分类
          .npol-media-category-list(data-media-category='true')
```

- [ ] **Step 4: Run tests and build after the markup rebuild**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
npm test
npm run build
```

Expected:

- `overview-template.test.js` passes.
- `build/npol/overview.html` is generated successfully.

- [ ] **Step 5: Commit the overview markup structure**

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
git add src/pug/npol/overview.pug src/pug/npol/partials/overview/*.pug tests/overview-template.test.js
git commit -m "feat: rebuild overview page structure"
```

## Task 6: Add Overview Rendering, Styles, and Final Verification

**Files:**
- Create: `NPOLv2.0/src/js/npol/overview-page.js`
- Create: `NPOLv2.0/tests/overview-page.test.js`
- Modify: `NPOLv2.0/src/scss/npol/_overview.scss`
- Modify: `NPOLv2.0/README.md`

- [ ] **Step 1: Write the failing page-render helper test**

```js
// NPOLv2.0/tests/overview-page.test.js
const test = require('node:test');
const assert = require('node:assert/strict');

test('buildLiveFeedItemMarkup renders source, timestamp, and title', () => {
  const { buildLiveFeedItemMarkup } = require('../src/js/npol/overview-page.js');
  const html = buildLiveFeedItemMarkup({
    source: '谷歌全网',
    timestamp: '2026/06/09 15:08:30',
    title: 'Example title'
  });

  assert.match(html, /谷歌全网/);
  assert.match(html, /2026\/06\/09 15:08:30/);
  assert.match(html, /Example title/);
});
```

- [ ] **Step 2: Run the renderer test and confirm it fails**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
node --test tests/overview-page.test.js
```

Expected:

- failure with `Cannot find module '../src/js/npol/overview-page.js'`

- [ ] **Step 3: Implement the render helpers, DOM bootstrapping, and overview styles**

```js
// NPOLv2.0/src/js/npol/overview-page.js
(function attachOverviewPage(global) {
  const buildLiveFeedItemMarkup = (item) => `
    <article class="npol-live-item">
      <div class="npol-live-item__meta">
        <span class="npol-live-item__source">${item.source}</span>
        <span class="npol-live-item__time">${item.timestamp}</span>
      </div>
      <p class="npol-live-item__title">${item.title}</p>
    </article>
  `;

  const renderList = (selector, items, renderItem) => {
    const target = document.querySelector(selector);
    if (!target) return;
    target.innerHTML = items.map(renderItem).join('');
  };

  const initOverviewPage = async () => {
    if (typeof document === 'undefined') return;
    const raw = await global.npolOverviewData.fetchOverviewData();
    const data = global.npolOverviewAdapter.adaptOverviewData(raw);

    renderList('[data-live-feed="true"]', data.liveFeed, buildLiveFeedItemMarkup);

    data.kpis.forEach((item) => {
      const titleNode = document.querySelector(`[data-kpi-title="${item.id}"]`);
      const metricNode = document.querySelector(`[data-kpi-metric="${item.id}"]`);
      const helperNode = document.querySelector(`[data-kpi-helper="${item.id}"]`);
      if (titleNode) titleNode.textContent = item.title;
      if (metricNode) metricNode.textContent = item.metricText;
      if (helperNode) helperNode.textContent = item.helper;
    });
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildLiveFeedItemMarkup };
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initOverviewPage);
    } else {
      initOverviewPage();
    }
  }

  global.npolOverviewPage = { initOverviewPage, buildLiveFeedItemMarkup };
})(typeof window !== 'undefined' ? window : globalThis);
```

```scss
// NPOLv2.0/src/scss/npol/_overview.scss
.npol-kpi-card,
.npol-region-card {
  border: 0;
  border-radius: 1rem;
  box-shadow: var(--falcon-box-shadow);
}

.npol-kpi-card .card-body {
  display: grid;
  gap: 0.75rem;
  min-height: 7.25rem;
}

.npol-kpi-card__head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.npol-kpi-card__eyebrow {
  color: #5d6e82;
  font-size: 0.9375rem;
  font-weight: 600;
}

.npol-kpi-card__metric {
  color: #27364b;
  font-size: clamp(2rem, 2.6vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.04em;
}

.npol-chart-shell,
.npol-map-shell {
  min-height: 220px;
  border-radius: 0.875rem;
  background: linear-gradient(180deg, rgba(216, 226, 238, 0.18), rgba(216, 226, 238, 0.04));
}

.npol-live-feed {
  display: grid;
  gap: 1rem;
}

.npol-live-item {
  padding-bottom: 1rem;
  border-bottom: 1px solid #d8e2ee;
}

.npol-live-item:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.npol-live-item__meta {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.5rem;
  color: #5d6e82;
  font-size: 0.8125rem;
}

.npol-live-item__title {
  margin: 0;
  color: #526176;
  line-height: 1.6;
}

.npol-sentiment-list,
.npol-media-category-list,
.npol-warning-list,
.npol-legend-list {
  display: grid;
  gap: 0.75rem;
}

@media (max-width: 1199.98px) {
  .npol-app-shell {
    grid-template-columns: 1fr;
  }

  .npol-side-nav {
    border-right: 0;
    border-bottom: 1px solid #d8e2ee;
  }
}
```

```md
// NPOLv2.0/README.md
## Overview implementation notes

- The `overview` page is powered by `public/assets/data/npol/overview.mock.json`.
- The page shell is shared across first-wave NPOL entries.
- Replace the mock contract before wiring real APIs, not the page markup.
```

- [ ] **Step 4: Run the full automated and manual verification loop**

Run:

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
npm test
npm run build
npm run serve:build
```

Expected:

- all `tests/*.test.js` files pass
- `build/npol/overview.html` and the shell pages render without compile errors
- manual review at `http://localhost:3001/npol/overview.html` shows:
  - the new top nav and left nav shell
  - KPI strip at the top
  - left analysis matrix and right realtime feed
  - lower world-map block plus right-rail cards
  - no obvious overflow at `1366x768`, `1440x900`, or `1920x1080`

- [ ] **Step 5: Commit the overview renderer and styling pass**

```bash
cd /Users/easylife/Project/白杨舆情系统/NPOLv2.0
git add src/js/npol/overview-page.js src/scss/npol/_overview.scss tests/overview-page.test.js README.md
git commit -m "feat: implement overview shell rendering"
```

## Self-Review Notes

- Spec coverage:
  - shared shell: Tasks 1-3
  - first-wave shell pages: Task 3
  - overview mock contract: Task 4
  - overview rebuild: Tasks 5-6
  - light abstraction rule: file map and task boundaries keep only shell/page primitives
- Placeholder scan:
  - no `TBD`, `TODO`, or “implement later” markers are allowed during implementation
  - any additional page file introduced during execution must be listed explicitly in the task where it is created
- Type consistency:
  - navigation JSON uses `path` without `.html`; Pug appends `.html`
  - overview runtime uses `window.npolOverviewData`, `window.npolOverviewAdapter`, and `window.npolOverviewPage`
  - all overview DOM hooks use `data-*` selectors introduced in Tasks 5-6
