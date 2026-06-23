const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

test('overview mock contract exposes the agreed top-level keys', () => {
  const filePath = path.join(
    __dirname,
    '../public/assets/data/npol/overview.mock.json'
  );
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  assert.deepEqual(Object.keys(data), [
    'kpis',
    'warnings',
    'trend',
    'platformShare',
    'topicTrend',
    'liveFeed',
    'mapDistribution',
    'sentiment',
    'mediaCategory'
  ]);
});

test('overview adapter returns a stable object with normalized arrays', () => {
  const raw = {
    kpis: [{ id: 'today-total', value: 61, helper: '较昨日 +12' }],
    warnings: [{ id: 'sms', total: 0, pendingLabel: '0 条待处理' }],
    trend: { today: 61, yesterday: 86, points: [18, 20, 28] },
    platformShare: [{ label: '谷歌新闻', value: 29 }],
    topicTrend: { tags: ['北京'], points: [1, 2, 3] },
    liveFeed: [
      {
        id: 'feed-1',
        source: '谷歌全网',
        title: 'Example',
        timestamp: '2026/06/09 10:00:00'
      }
    ],
    mapDistribution: {
      tableRows: [
        {
          country: 'Bahrain',
          users: '900',
          revenue: '$3997',
          status: 'Unavailable'
        }
      ]
    },
    sentiment: [
      {
        id: 'sentiment-1',
        label: '谷歌新闻',
        negative: 67,
        neutral: 23,
        positive: 10
      }
    ],
    mediaCategory: [{ id: 'media-1', label: '谷歌新闻', value: 29 }]
  };

  const { adaptOverviewData } = require('../src/js/npol/overview-adapter.js');
  const adapted = adaptOverviewData(raw);

  assert.equal(adapted.kpis[0].metricText, '61');
  assert.equal(adapted.liveFeed.length, 1);
  assert.equal(adapted.mediaCategory[0].valueText, '29 条');
});
