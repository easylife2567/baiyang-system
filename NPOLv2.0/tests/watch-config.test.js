const assert = require('assert');
const fs = require('fs');
const path = require('path');

const watchSource = fs.readFileSync(
  path.join(__dirname, '../gulp/watch.gulp.js'),
  'utf8'
);

assert.match(
  watchSource,
  /gulp\.watch\(\s*paths\.script\.npol\s*,\s*gulp\.series\('script'\)\s*\)/,
  'gulp watch should recompile scripts when src/js/npol files change'
);
