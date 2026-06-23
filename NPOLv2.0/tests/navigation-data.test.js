const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

test('navigation data exposes four sections and overview as the first implemented page', () => {
  const filePath = path.join(__dirname, '../src/pug/npol/data/navigation.json');
  const navigation = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  assert.equal(navigation.sections.length, 4);
  assert.deepEqual(
    navigation.sections.map((section) => section.label),
    ['舆情速览', '分类查询', '舆情分析', '更多功能']
  );
  assert.deepEqual(
    navigation.focusOptions.map((option) => option.label),
    ['北京', '重大专项', '思政课']
  );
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
    'knowledge-graph',
    'account-analysis',
    'major-events',
    'warning-center',
    'data-download',
    'tracking-collection',
    'keyword-maintenance',
    'admin'
  ]);
});

test('overview suite preserves the nested quick-access labels from the figma navigation', () => {
  const filePath = path.join(__dirname, '../src/pug/npol/data/navigation.json');
  const navigation = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const overviewSuite = navigation.sections[0];

  assert.deepEqual(
    overviewSuite.items.map((item) => item.label),
    ['舆情总览', '每日舆情', '正负面舆情', '每日舆情', '趋势与占比', '情感倾向']
  );
  assert.equal(
    overviewSuite.items.find((item) => item.id === 'daily-brief').defaultExpanded,
    true
  );
});
