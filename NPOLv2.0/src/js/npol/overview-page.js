(function attachOverviewPage(global) {
  const KPI_ICON_MAP = {
    'today-total': 'fas fa-clock',
    'week-total': 'fas fa-user',
    'warning-total': 'fas fa-bolt',
    'heat-ratio': 'fas fa-check'
  };

  const PANEL_ICON_MAP = {
    warning: 'far fa-bell',
    trend: 'fas fa-arrow-up',
    platform: 'far fa-clock',
    topic: 'fas fa-arrow-up',
    live: 'far fa-newspaper',
    sentiment: 'fas fa-heart',
    media: 'far fa-newspaper'
  };

  const STATUS_TONE_MAP = {
    Unavailable: 'danger',
    'Early beta': 'warning',
    Available: 'success'
  };

  const SOURCE_COLOR_MAP = {
    '谷歌全网': '#d9e8fb',
    '谷歌新闻': '#d3f6e1',
    Youtube: '#f8dbe2',
    Twitter: '#dbe8ff'
  };

  const TOPIC_TAG_DEFAULT = '北京';
  const chartInstances = [];
  let resizeBound = false;

  const escapeHtml = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (character) => {
      const entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      };

      return entities[character];
    });

  const normalizeNumberList = (items) =>
    Array.isArray(items) ? items.map((item) => Number(item) || 0) : [];

  const getPanelIconMarkup = (name) =>
    `<span class="npol-panel-card__icon-badge"><i class="${escapeHtml(
      PANEL_ICON_MAP[name] || 'far fa-circle'
    )}"></i></span>`;

  const getKpiIconMarkup = (id) =>
    `<span class="npol-kpi-tile__icon"><i class="${escapeHtml(
      KPI_ICON_MAP[id] || 'far fa-circle'
    )}"></i></span>`;

  const buildWarningItemMarkup = (item) => `
    <div class="npol-warning-list__item">
      <div class="npol-warning-list__meta">
        <span class="npol-dot npol-dot--${escapeHtml(item.accent || 'primary')}"></span>
        <span class="npol-warning-list__label">${escapeHtml(item.label)}</span>
        <span class="npol-warning-list__pending">${escapeHtml(item.pendingLabel)}</span>
      </div>
      <strong class="npol-warning-list__total">${escapeHtml(item.total)}</strong>
    </div>
  `;

  const buildPlatformLegendItemMarkup = (item) => `
    <div class="npol-platform-legend__item">
      <div class="npol-platform-legend__label">
        <span class="npol-platform-legend__dot" style="background:${escapeHtml(
          item.color || '#2A7BE4'
        )}"></span>
        <span>${escapeHtml(item.label)}</span>
      </div>
      <strong>${escapeHtml(item.valueText || item.value)}</strong>
    </div>
  `;

  const buildLiveFeedItemMarkup = (item) => `
    <article class="npol-live-feed__item">
      <div class="npol-live-feed__meta">
        <div class="npol-live-feed__source">
          <span class="npol-live-feed__avatar" style="background:${escapeHtml(
            SOURCE_COLOR_MAP[item.source] || '#d8e2ee'
          )}"></span>
          <strong>${escapeHtml(item.source)}</strong>
        </div>
        <span class="npol-live-feed__timestamp">${escapeHtml(item.timestamp)}</span>
      </div>
      <p class="npol-live-feed__title">${escapeHtml(item.title)}</p>
    </article>
  `;

  const buildMapTableRowMarkup = (row) => {
    const tone = STATUS_TONE_MAP[row.status] || 'secondary';

    return `
      <tr>
        <td><a href="#!">${escapeHtml(row.country)}</a></td>
        <td>${escapeHtml(row.users)}</td>
        <td>${escapeHtml(row.revenue)}</td>
        <td>
          <span class="badge rounded-pill bg-${tone}-subtle text-${tone}">
            ${escapeHtml(row.status)}
          </span>
        </td>
      </tr>
    `;
  };

  const buildSentimentRowMarkup = (item) => `
    <div class="npol-sentiment-list__item">
      <div class="npol-sentiment-list__label">${escapeHtml(item.label)}</div>
      <div class="npol-sentiment-list__bar">
        <span class="npol-sentiment-list__segment is-negative" style="width:${escapeHtml(
          item.negative
        )}%"></span>
        <span class="npol-sentiment-list__segment is-neutral" style="width:${escapeHtml(
          item.neutral
        )}%"></span>
        <span class="npol-sentiment-list__segment is-positive" style="width:${escapeHtml(
          item.positive
        )}%"></span>
      </div>
    </div>
  `;

  const buildMediaCategoryItemMarkup = (item) => `
    <div class="npol-media-category__item">
      <div class="npol-media-category__label">
        <span class="npol-platform-legend__dot" style="background:${escapeHtml(
          item.color || '#2A7BE4'
        )}"></span>
        <span>${escapeHtml(item.label)}</span>
      </div>
      <strong>${escapeHtml(item.valueText || item.value)}</strong>
    </div>
  `;

  const buildTopicTagMarkup = (label, active) => `
    <button class="npol-topic-tag${active ? ' is-active' : ''}" type="button">
      ${escapeHtml(label)}
    </button>
  `;

  const buildChartOption = (points, color, areaColor, labels) => ({
    animation: false,
    grid: { top: 8, right: 6, bottom: 6, left: 6, containLabel: false },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      show: false,
      data: labels && labels.length ? labels : points.map((_, index) => `${index + 1}`)
    },
    yAxis: { type: 'value', show: false },
    series: [
      {
        type: 'line',
        smooth: true,
        symbol: 'none',
        data: points,
        lineStyle: { width: 3, color },
        areaStyle: areaColor ? { color: areaColor } : undefined
      }
    ]
  });

  const setChartOption = (element, option) => {
    if (!element || !global.echarts) {
      return;
    }

    const instance = global.echarts.getInstanceByDom(element) || global.echarts.init(element);
    instance.setOption(option);

    if (!chartInstances.includes(instance)) {
      chartInstances.push(instance);
    }

    if (!resizeBound && typeof window !== 'undefined') {
      window.addEventListener('resize', () => {
        chartInstances.forEach((chart) => chart.resize());
      });
      resizeBound = true;
    }
  };

  const renderKpis = (root, items) => {
    items.forEach((item) => {
      const tile = root.querySelector(`[data-kpi-card="${item.id}"]`);

      if (!tile) {
        return;
      }

      tile.dataset.accent = item.accent || 'primary';
      const icon = tile.querySelector(`[data-kpi-icon="${item.id}"]`);
      const title = tile.querySelector(`[data-kpi-title="${item.id}"]`);
      const metric = tile.querySelector(`[data-kpi-metric="${item.id}"]`);
      const helper = tile.querySelector(`[data-kpi-helper="${item.id}"]`);
      const spark = tile.querySelector(`[data-kpi-spark="${item.id}"]`);

      if (icon) {
        icon.innerHTML = getKpiIconMarkup(item.id);
      }
      if (title) {
        title.textContent = item.title;
      }
      if (metric) {
        metric.textContent = item.metricText;
      }
      if (helper) {
        helper.textContent = item.helper;
      }
      if (spark) {
        setChartOption(
          spark,
          buildChartOption(
            normalizeNumberList(item.sparkline),
            item.color || '#2A7BE4',
            item.areaColor || 'rgba(42, 123, 228, 0.08)'
          )
        );
      }
    });
  };

  const renderWarnings = (root, items) => {
    const container = root.querySelector('[data-overview-warnings="true"]');
    if (container) {
      container.innerHTML = items.map(buildWarningItemMarkup).join('');
    }
  };

  const renderTrendSummary = (root, trend) => {
    const today = root.querySelector('[data-trend-today="true"]');
    const yesterday = root.querySelector('[data-trend-yesterday="true"]');
    const chart = root.querySelector('[data-chart="trend"]');

    if (today) {
      today.textContent = `今日当前数据:${trend.today}`;
    }
    if (yesterday) {
      yesterday.textContent = `昨日数据量:${trend.yesterday}`;
    }
    if (chart) {
      setChartOption(chart, {
        animation: false,
        color: ['#2A7BE4', '#F5803E'],
        grid: { top: 16, left: 8, right: 8, bottom: 8, containLabel: false },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: trend.labels,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { show: false }
        },
        yAxis: {
          type: 'value',
          splitLine: {
            lineStyle: { color: '#d8e2ee', type: 'dashed' }
          },
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { show: false }
        },
        series: [
          {
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 8,
            data: normalizeNumberList(trend.points),
            lineStyle: { width: 3 },
            itemStyle: { color: '#2A7BE4', borderColor: '#ffffff', borderWidth: 2 }
          },
          {
            type: 'line',
            smooth: true,
            symbol: 'none',
            data: normalizeNumberList(trend.comparisonPoints),
            lineStyle: { width: 2, color: '#F5803E' }
          }
        ]
      });
    }
  };

  const renderPlatformShare = (root, items) => {
    const legend = root.querySelector('[data-platform-legend="true"]');
    const chart = root.querySelector('[data-chart="platform-share"]');

    if (legend) {
      legend.innerHTML = items.map(buildPlatformLegendItemMarkup).join('');
    }

    if (chart) {
      setChartOption(chart, {
        animation: false,
        tooltip: { trigger: 'item' },
        color: items.map((item) => item.color),
        series: [
          {
            type: 'pie',
            radius: ['58%', '80%'],
            center: ['50%', '50%'],
            avoidLabelOverlap: false,
            label: { show: false },
            data: items.map((item) => ({
              name: item.label,
              value: item.value
            }))
          }
        ]
      });
    }
  };

  const renderTopicTrend = (root, topicTrend) => {
    const tags = root.querySelector('[data-topic-tags="true"]');
    const chart = root.querySelector('[data-chart="topic-trend"]');

    if (tags) {
      tags.innerHTML = topicTrend.tags
        .map((tag) => buildTopicTagMarkup(tag, tag === (topicTrend.activeTag || TOPIC_TAG_DEFAULT)))
        .join('');
    }

    if (chart) {
      setChartOption(chart, {
        animation: false,
        color: ['#2A7BE4'],
        grid: { top: 16, left: 8, right: 8, bottom: 8, containLabel: false },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: topicTrend.labels,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { show: false }
        },
        yAxis: {
          type: 'value',
          splitLine: {
            lineStyle: { color: '#d8e2ee', type: 'dashed' }
          },
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { show: false }
        },
        series: [
          {
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 8,
            data: normalizeNumberList(topicTrend.points),
            lineStyle: { width: 3 },
            itemStyle: { color: '#2A7BE4', borderColor: '#ffffff', borderWidth: 2 }
          }
        ]
      });
    }
  };

  const renderLiveFeed = (root, items) => {
    const container = root.querySelector('[data-live-feed="true"]');
    if (container) {
      container.innerHTML = items.map(buildLiveFeedItemMarkup).join('');
    }
  };

  const renderMap = (root, mapDistribution) => {
    const map = root.querySelector('[data-overview-map="true"]');
    const table = root.querySelector('[data-map-table="true"]');

    if (table) {
      table.innerHTML = mapDistribution.tableRows.map(buildMapTableRowMarkup).join('');
    }

    if (map) {
      setChartOption(map, {
        animation: false,
        tooltip: { trigger: 'item' },
        visualMap: {
          min: 0,
          max: mapDistribution.choroplethMax,
          show: false,
          inRange: {
            color: ['#d6e7ff', '#9bc3ff', '#2A7BE4']
          }
        },
        series: [
          {
            type: 'map',
            map: 'world',
            roam: true,
            zoom: 1.1,
            top: 0,
            bottom: 0,
            itemStyle: {
              borderColor: '#ffffff',
              borderWidth: 1,
              areaColor: '#dce8f8'
            },
            emphasis: {
              label: { show: false },
              itemStyle: { areaColor: '#5BC0FF' }
            },
            data: mapDistribution.series
          }
        ]
      });
    }
  };

  const renderSentiment = (root, items) => {
    const container = root.querySelector('[data-sentiment-list="true"]');
    if (container) {
      container.innerHTML = items.map(buildSentimentRowMarkup).join('');
    }
  };

  const renderMediaCategory = (root, items) => {
    const container = root.querySelector('[data-media-category="true"]');
    if (container) {
      container.innerHTML = items.map(buildMediaCategoryItemMarkup).join('');
    }
  };

  const renderPanelIcons = (root) => {
    root.querySelectorAll('[data-panel-icon]').forEach((element) => {
      element.innerHTML = getPanelIconMarkup(element.dataset.panelIcon);
    });
  };

  const renderOverviewPage = (root, payload) => {
    renderPanelIcons(root);
    renderKpis(root, payload.kpis);
    renderWarnings(root, payload.warnings);
    renderTrendSummary(root, payload.trend);
    renderPlatformShare(root, payload.platformShare);
    renderTopicTrend(root, payload.topicTrend);
    renderLiveFeed(root, payload.liveFeed);
    renderMap(root, payload.mapDistribution);
    renderSentiment(root, payload.sentiment);
    renderMediaCategory(root, payload.mediaCategory);
  };

  const initOverviewPage = async () => {
    if (typeof document === 'undefined') {
      return;
    }

    const root = document.querySelector('[data-npol-overview="true"]');

    if (!root || root.dataset.ready === 'true') {
      return;
    }

    root.dataset.ready = 'true';

    try {
      const raw = await global.npolOverviewData.fetchOverviewData();
      const payload = global.npolOverviewAdapter.adaptOverviewData(raw);
      renderOverviewPage(root, payload);
    } catch (error) {
      root.dataset.ready = 'error';
      console.error('Failed to initialize NPOL overview page', error);
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      escapeHtml,
      buildLiveFeedItemMarkup,
      buildMapTableRowMarkup
    };
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initOverviewPage);
    } else {
      initOverviewPage();
    }
  }

  global.npolOverviewPage = {
    buildLiveFeedItemMarkup,
    buildMapTableRowMarkup,
    initOverviewPage
  };
})(typeof window !== 'undefined' ? window : globalThis);
