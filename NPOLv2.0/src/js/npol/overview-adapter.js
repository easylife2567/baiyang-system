(function attachOverviewAdapter(global) {
  const adaptOverviewData = (raw) => ({
    kpis: raw.kpis.map((item) => ({
      ...item,
      metricText: `${item.value}${item.unit || ''}`
    })),
    warnings: raw.warnings.map((item) => ({ ...item })),
    trend: { ...raw.trend },
    platformShare: raw.platformShare.map((item) => ({
      ...item,
      valueText: `${item.value}`
    })),
    topicTrend: { ...raw.topicTrend },
    liveFeed: raw.liveFeed.map((item) => ({ ...item })),
    mapDistribution: { ...raw.mapDistribution },
    sentiment: raw.sentiment.map((item) => ({ ...item })),
    mediaCategory: raw.mediaCategory.map((item) => ({
      ...item,
      valueText: `${item.value} 条`
    }))
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { adaptOverviewData };
  }

  global.npolOverviewAdapter = { adaptOverviewData };
})(typeof window !== 'undefined' ? window : globalThis);
