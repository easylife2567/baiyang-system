(function attachOverviewAdapter(global) {
  const cloneList = (items) => (Array.isArray(items) ? items.map((item) => ({ ...item })) : []);

  const adaptOverviewData = (raw) => ({
    kpis: raw.kpis.map((item) => ({
      ...item,
      metricText: `${item.value}${item.unit || ''}`,
      sparkline: Array.isArray(item.sparkline) ? item.sparkline.slice() : []
    })),
    warnings: cloneList(raw.warnings),
    trend: {
      ...raw.trend,
      labels: Array.isArray(raw.trend.labels) ? raw.trend.labels.slice() : [],
      points: Array.isArray(raw.trend.points) ? raw.trend.points.slice() : [],
      comparisonPoints: Array.isArray(raw.trend.comparisonPoints)
        ? raw.trend.comparisonPoints.slice()
        : []
    },
    platformShare: raw.platformShare.map((item) => ({
      ...item,
      valueText: `${item.value}`
    })),
    topicTrend: {
      ...raw.topicTrend,
      tags: Array.isArray(raw.topicTrend.tags) ? raw.topicTrend.tags.slice() : [],
      labels: Array.isArray(raw.topicTrend.labels) ? raw.topicTrend.labels.slice() : [],
      points: Array.isArray(raw.topicTrend.points) ? raw.topicTrend.points.slice() : []
    },
    liveFeed: cloneList(raw.liveFeed),
    mapDistribution: {
      ...raw.mapDistribution,
      series: cloneList(raw.mapDistribution.series),
      tableRows: cloneList(raw.mapDistribution.tableRows)
    },
    sentiment: cloneList(raw.sentiment),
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
