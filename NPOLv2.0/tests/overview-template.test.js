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
