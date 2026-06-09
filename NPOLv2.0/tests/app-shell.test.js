const test = require('node:test');
const assert = require('node:assert/strict');

test('normalizePath removes trailing slash and .html suffix', () => {
  const { normalizePath } = require('../src/js/npol/app-shell.js');

  assert.equal(normalizePath('/npol/overview.html'), '/npol/overview');
  assert.equal(normalizePath('/npol/media-analysis/'), '/npol/media-analysis');
});
