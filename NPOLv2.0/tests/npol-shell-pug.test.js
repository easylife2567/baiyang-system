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
  assert.match(source, /showSettingsPanel = false/);
  assert.match(source, /inheritStoredLayoutPreferences = false/);
  assert.match(source, /data-npol-app/);
  assert.match(source, /'npol-app'/);
  assert.match(source, /block navbarVertical/);
  assert.match(source, /block navbarTop/);
  assert.match(source, /block navbarScript/);
  assert.match(source, /block npolContent/);
  assert.match(source, /footer\.footer\.npol-footer/);
  assert.match(source, /中国传媒大学国家舆情实验室/);
  assert.match(source, /v2\.0/);
});

test('NPOL navigation delegates to the official Falcon navbar mixins', () => {
  const source = fs.readFileSync(
    path.join(__dirname, '../src/pug/npol/mixins/NpolTopNav.pug'),
    'utf8'
  );
  const sideNav = fs.readFileSync(
    path.join(__dirname, '../src/pug/npol/mixins/NpolSideNav.pug'),
    'utf8'
  );

  assert.match(source, /include ..\/..\/mixins\/navbars\/NavbarTop/);
  assert.match(source, /\+NavbarTop\(/);
  assert.match(source, /assets\/img\/logo\.png/);
  assert.match(source, /白杨舆情系统/);
  assert.match(source, /data-npol-focus=/);
  assert.match(source, /input\.btn-check/);
  assert.match(source, /checked=option\.active/);
  assert.match(source, /label\.npol-focus-switcher__option/);
  assert.match(sideNav, /include ..\/..\/mixins\/navbars\/NavbarVertical/);
  assert.match(sideNav, /\+NavbarVertical\(/);
  assert.match(sideNav, /navId: item\.id/);
  assert.match(sideNav, /navId: child\.id/);
  assert.match(sideNav, /defaultExpanded: item\.defaultExpanded/);
  assert.match(sideNav, /inheritStoredStyle: false/);
});

test('Falcon layout preferences remain opt-out and NPOL does not inherit them', () => {
  const navbarVertical = fs.readFileSync(
    path.join(__dirname, '../src/pug/mixins/navbars/NavbarVertical.pug'),
    'utf8'
  );
  const layoutContent = fs.readFileSync(
    path.join(__dirname, '../src/pug/mixins/layouts/LayoutContent.pug'),
    'utf8'
  );
  const layoutContentProd = fs.readFileSync(
    path.join(__dirname, '../src/pug/mixins/layouts/LayoutContentProd.pug'),
    'utf8'
  );

  assert.match(navbarVertical, /inheritStoredStyle: true/);
  assert.match(navbarVertical, /if config\.inheritStoredStyle/);
  assert.match(navbarVertical, /page\.defaultExpanded/);
  assert.match(layoutContent, /if inheritStoredLayoutPreferences/);
  assert.match(layoutContentProd, /if inheritStoredLayoutPreferences/);
});

test('NPOL shell styles do not override Falcon container or navbar geometry', () => {
  const source = fs.readFileSync(
    path.join(__dirname, '../src/scss/npol/_app-shell.scss'),
    'utf8'
  );

  assert.doesNotMatch(source, /(^|\n)\s*\.container(?:\s|[.{:#])/);
  assert.doesNotMatch(source, /(^|\n)\s*\.navbar-top(?:\s|[.{:#])/);
  assert.doesNotMatch(source, /(^|\n)\s*\.navbar-vertical(?:\s|[.{:#])/);
  assert.doesNotMatch(source, /npol-layout-container|npol-page-shell/);
});

test('overview uses the figma board rows instead of free-floating column partials', () => {
  const source = fs.readFileSync(path.join(__dirname, '../src/pug/npol/overview.pug'), 'utf8');
  const rightRail = fs.readFileSync(
    path.join(__dirname, '../src/pug/npol/partials/overview/right-rail.pug'),
    'utf8'
  );
  const liveFeed = fs.readFileSync(
    path.join(__dirname, '../src/pug/npol/partials/overview/realtime-feed.pug'),
    'utf8'
  );

  assert.match(source, /extends \.\/layouts\/NpolAppLayout/);
  assert.match(source, /data-overview-board='true'/);
  assert.match(source, /npol-overview-board__row--top/);
  assert.match(source, /npol-overview-board__row--bottom/);
  assert.match(liveFeed, /data-overview-card='live'/);
  assert.match(rightRail, /data-overview-card='sentiment'/);
});

test('NPOL app shell matches the figma brand and focus switch dimensions', () => {
  const source = fs.readFileSync(
    path.join(__dirname, '../src/scss/npol/_app-shell.scss'),
    'utf8'
  );

  assert.match(source, /\.npol-app\s*\{/);
  assert.match(source, /\.npol-focus-switcher[\s\S]*width:\s*218px/);
  assert.match(source, /\.npol-focus-switcher[\s\S]*height:\s*45px/);
  assert.match(source, /\.npol-focus-switcher[\s\S]*gap:\s*6px/);
  assert.match(source, /\.npol-focus-switcher[\s\S]*padding:\s*4px/);
  assert.match(source, /\.npol-focus-switcher__option[\s\S]*height:\s*37px/);
  assert.match(source, /\.npol-focus-switcher__option[\s\S]*font-size:\s*14px/);
});
