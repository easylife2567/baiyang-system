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
