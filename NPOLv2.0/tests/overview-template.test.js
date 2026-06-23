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

test('overview cards use Falcon card semantics and preserve data anchors', () => {
  const partialDirectory = path.join(
    __dirname,
    '../src/pug/npol/partials/overview'
  );
  const sources = fs
    .readdirSync(partialDirectory)
    .filter((fileName) => fileName.endsWith('.pug'))
    .map((fileName) =>
      fs.readFileSync(path.join(partialDirectory, fileName), 'utf8')
    )
    .join('\n');

  assert.doesNotMatch(sources, /section\.npol-kpi-strip/);
  assert.doesNotMatch(sources, /section\.npol-overview-matrix/);
  assert.match(sources, /article\.card\.npol-card\.npol-kpi-board/);
  assert.match(sources, /article\.card\.npol-card\.npol-panel-card/);
  assert.match(sources, /article\.card\.npol-card\.npol-map-card/);
  assert.match(sources, /\.card-header\.npol-map-card__header/);
  assert.match(sources, /\.card-body\.npol-panel-card__body/);
  assert.match(sources, /data-overview-card='kpis'/);
  assert.match(sources, /data-overview-map='true'/);
  assert.match(sources, /data-sentiment-list='true'/);
  assert.match(sources, /data-media-category='true'/);
});

test('overview stylesheet encodes the figma desktop coordinate system', () => {
  const source = fs.readFileSync(
    path.join(__dirname, '../src/scss/npol/_overview.scss'),
    'utf8'
  );

  assert.match(source, /max-width:\s*1195px/);
  assert.match(source, /padding-top:\s*8px/);
  assert.match(source, /margin-left:\s*21px/);
  assert.match(
    source,
    /grid-template-columns:\s*minmax\(0,\s*787fr\)\s+minmax\(0,\s*388fr\)/
  );
  assert.match(source, /gap:\s*20px/);
  assert.match(
    source,
    /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/
  );
  assert.match(source, /gap:\s*20px 12px/);
  assert.match(source, /\.npol-kpi-board[\s\S]*height:\s*137px/);
  assert.match(source, /\.npol-live-card[\s\S]*height:\s*484px/);
  assert.match(source, /\.npol-map-card[\s\S]*height:\s*702px/);
  assert.match(
    source,
    /\.npol-panel-card\[data-overview-card='sentiment'\][\s\S]*height:\s*360px/
  );
  assert.match(
    source,
    /\.npol-panel-card\[data-overview-card='media'\][\s\S]*height:\s*331px/
  );
  assert.match(source, /@media \(max-width:\s*1599\.98px\)/);
  assert.match(
    source,
    /@media \(max-width:\s*1599\.98px\)[\s\S]*\.npol-panel-card__icon-badge[\s\S]*width:\s*34px/
  );
  assert.match(
    source,
    /@media \(max-width:\s*1599\.98px\)[\s\S]*\.npol-chart-shell--donut[\s\S]*width:\s*100px/
  );
  assert.match(
    source,
    /@media \(max-width:\s*1199\.98px\)[\s\S]*\.npol-kpi-board\s*\{[\s\S]*height:\s*auto/
  );
  assert.match(
    source,
    /@media \(max-width:\s*1199\.98px\)[\s\S]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/
  );
  assert.match(
    source,
    /@media \(max-width:\s*767\.98px\)[\s\S]*\.npol-kpi-board__grid[\s\S]*grid-template-columns:\s*1fr/
  );
  assert.match(
    source,
    /@media \(max-width:\s*1199\.98px\)[\s\S]*\.npol-panel-card\[data-overview-card='warnings'\][\s\S]*height:\s*auto/
  );
  assert.match(
    source,
    /@media \(max-width:\s*1199\.98px\)[\s\S]*\.npol-panel-card\[data-overview-card='sentiment'\][\s\S]*height:\s*auto/
  );
});
