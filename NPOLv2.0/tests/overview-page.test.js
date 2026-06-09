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

test('buildMapTableRowMarkup renders country, metrics, and status pill', () => {
  const { buildMapTableRowMarkup } = require('../src/js/npol/overview-page.js');
  const html = buildMapTableRowMarkup({
    country: 'Belgium',
    users: '27k',
    revenue: '$73000',
    status: 'Available'
  });

  assert.match(html, /Belgium/);
  assert.match(html, /27k/);
  assert.match(html, /\$73000/);
  assert.match(html, /Available/);
  assert.match(html, /badge/);
});

test('buildLiveFeedItemMarkup escapes unsafe title content', () => {
  const { buildLiveFeedItemMarkup } = require('../src/js/npol/overview-page.js');
  const html = buildLiveFeedItemMarkup({
    source: 'Twitter',
    timestamp: '2026/06/09 15:08:24',
    title: '<script>alert(1)</script>'
  });

  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
});
