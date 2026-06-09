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
