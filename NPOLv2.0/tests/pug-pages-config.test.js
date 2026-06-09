const test = require('node:test');
const assert = require('node:assert/strict');

const gulpConfig = require('../gulp/gulp.json');

test('pug pages exclude npol internal support directories', () => {
  assert.ok(
    gulpConfig.pug.src.pages.includes('!npol/layouts/**/*.pug'),
    'layout templates should not compile into standalone html files'
  );
  assert.ok(
    gulpConfig.pug.src.pages.includes('!npol/mixins/**/*.pug'),
    'mixins should not compile into standalone html files'
  );
  assert.ok(
    gulpConfig.pug.src.pages.includes('!npol/partials/**/*.pug'),
    'partials should not compile into standalone html files'
  );
});
