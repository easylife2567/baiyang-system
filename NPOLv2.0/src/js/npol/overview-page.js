(function attachOverviewPage(global) {
  const KPI_ICON_MAP = {
    'today-total': 'fas fa-phone',
    'week-total': 'fas fa-user',
    'warning-total': 'fas fa-bolt',
    'heat-ratio': 'fas fa-check'
  };

  const PANEL_ICON_MAP = {
    warning: 'far fa-bell',
    trend: 'fas fa-chart-line',
    platform: 'far fa-clock',
    topic: 'fas fa-chart-line',
    live: 'far fa-list-alt',
    sentiment: 'fas fa-heart',
    media: 'far fa-list-alt'
  };

  const STATUS_TONE_MAP = {
    Unavailable: 'danger',
    'Early beta': 'warning',
    Available: 'success'
  };

  const SOURCE_COLOR_MAP = {
    '谷歌全网': '#edf4ff',
    '谷歌新闻': '#ddf7e8',
    Youtube: '#f8dbe2',
    Twitter: '#edf4ff'
  };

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

  const bindResize = () => {
    if (resizeBound || typeof window === 'undefined') {
      return;
    }

    window.addEventListener('resize', () => {
      chartInstances.forEach((chart) => chart.resize());
    });

    resizeBound = true;
  };

  const setChartOption = (element, option) => {
    if (!element || !global.echarts) {
      return null;
    }

    const instance = global.echarts.getInstanceByDom(element) || global.echarts.init(element);
    instance.setOption(option);

    if (!chartInstances.includes(instance)) {
      chartInstances.push(instance);
    }

    bindResize();
    return instance;
  };

  const getKpiIconMarkup = (id) =>
    `<span class="npol-kpi-tile__icon"><i class="${escapeHtml(
      KPI_ICON_MAP[id] || 'far fa-circle'
    )}"></i></span>`;

  const getPanelIconMarkup = (id) =>
    `<span class="npol-panel-card__icon-badge"><i class="${escapeHtml(
      PANEL_ICON_MAP[id] || 'far fa-circle'
    )}"></i></span>`;

  const buildWarningItemMarkup = (item) => `
    <div class="npol-warning-list__item">
      <div class="npol-warning-list__meta">
        <span class="npol-dot npol-dot--${escapeHtml(item.accent || 'info')}"></span>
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
          item.color || '#2a7be4'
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

  const buildLiveFeedItemMarkup = (item) => `
    <article class="npol-live-feed__item">
      <div class="npol-live-feed__meta">
        <div class="npol-live-feed__source">
          <span class="npol-live-feed__avatar" style="background:${escapeHtml(
            SOURCE_COLOR_MAP[item.source] || '#edf4ff'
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
        <td><span class="badge npol-status-pill is-${escapeHtml(tone)}">${escapeHtml(
          row.status
        )}</span></td>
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
          item.color || '#2a7be4'
        )}"></span>
        <span>${escapeHtml(item.label)}</span>
      </div>
      <strong>${escapeHtml(item.valueText || item.value)}</strong>
    </div>
  `;

  const buildSparklineOption = (points, color) => ({
    animation: false,
    grid: { top: 0, right: 0, bottom: 0, left: 0 },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      show: false,
      data: points.map((_, index) => `${index + 1}`)
    },
    yAxis: { type: 'value', show: false },
    series: [
      {
        type: 'line',
        smooth: false,
        symbol: 'none',
        data: points,
        lineStyle: { width: 2.5, color }
      }
    ]
  });

  const buildLineChartBase = (labels, points, color, extra) => ({
    animation: false,
    grid: { top: 10, right: 0, bottom: 0, left: 0 },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: labels,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { show: false }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { show: false },
      splitLine: {
        lineStyle: {
          color: '#d8e2ee',
          type: 'dashed'
        }
      }
    },
    series: [
      {
        type: 'line',
        smooth: false,
        symbol: 'circle',
        symbolSize: 8,
        data: points,
        lineStyle: { width: 3, color },
        itemStyle: {
          color,
          borderColor: '#fff',
          borderWidth: 2
        }
      }
    ],
    ...extra
  });

  const renderPanelIcons = (root) => {
    root.querySelectorAll('[data-panel-icon]').forEach((element) => {
      element.innerHTML = getPanelIconMarkup(element.dataset.panelIcon);
    });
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
        setChartOption(spark, buildSparklineOption(normalizeNumberList(item.sparkline), item.color));
      }
    });
  };

  const renderWarnings = (root, items) => {
    const container = root.querySelector('[data-overview-warnings="true"]');

    if (container) {
      container.innerHTML = items.map(buildWarningItemMarkup).join('');
    }
  };

  const renderTrend = (root, trend) => {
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
        ...buildLineChartBase(trend.labels, normalizeNumberList(trend.points), '#2a7be4'),
        series: [
          {
            type: 'line',
            smooth: false,
            symbol: 'circle',
            symbolSize: 8,
            data: normalizeNumberList(trend.points),
            lineStyle: { width: 3, color: '#2a7be4' },
            itemStyle: {
              color: '#2a7be4',
              borderColor: '#fff',
              borderWidth: 2
            }
          },
          {
            type: 'line',
            smooth: false,
            symbol: 'none',
            data: normalizeNumberList(trend.comparisonPoints),
            lineStyle: { width: 2, color: '#f7aa80' }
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
            radius: ['56%', '82%'],
            center: ['50%', '50%'],
            avoidLabelOverlap: false,
            label: { show: false },
            labelLine: { show: false },
            itemStyle: {
              borderColor: '#fff',
              borderWidth: 6
            },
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
        .map((tag) => buildTopicTagMarkup(tag, tag === topicTrend.activeTag))
        .join('');
    }

    if (chart) {
      setChartOption(
        chart,
        buildLineChartBase(topicTrend.labels, normalizeNumberList(topicTrend.points), '#2a7be4')
      );
    }
  };

  const renderLiveFeed = (root, items) => {
    const container = root.querySelector('[data-live-feed="true"]');

    if (container) {
      container.innerHTML = items.map(buildLiveFeedItemMarkup).join('');
    }
  };

  const bindMapControls = (root, chart) => {
    if (!chart) {
      return;
    }

    root.querySelectorAll('[data-map-zoom]').forEach((button) => {
      button.addEventListener('click', () => {
        const currentZoom = Number(chart.__npolZoom || 1.08);
        const nextZoom =
          button.dataset.mapZoom === 'in'
            ? Math.min(currentZoom + 0.12, 2)
            : Math.max(currentZoom - 0.12, 0.7);

        chart.__npolZoom = nextZoom;
        chart.setOption({
          series: [
            {
              zoom: nextZoom
            }
          ]
        });
      });
    });
  };

  const renderMap = (root, mapDistribution) => {
    const map = root.querySelector('[data-overview-map="true"]');
    const table = root.querySelector('[data-map-table="true"]');

    if (table) {
      table.innerHTML = mapDistribution.tableRows.map(buildMapTableRowMarkup).join('');
    }

    if (!map) {
      return;
    }

    const chart = setChartOption(map, {
      animation: false,
      tooltip: { trigger: 'item' },
      visualMap: {
        min: 0,
        max: mapDistribution.choroplethMax,
        show: false,
        inRange: {
          color: ['#d6e7ff', '#9bc3ff', '#2a7be4']
        }
      },
      series: [
        {
          type: 'map',
          map: 'world',
          roam: false,
          zoom: 1.08,
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          itemStyle: {
            borderColor: '#ffffff',
            borderWidth: 1,
            areaColor: '#dce8f8'
          },
          emphasis: {
            label: { show: false },
            itemStyle: { areaColor: '#5bc0ff' }
          },
          data: mapDistribution.series
        }
      ]
    });

    if (chart && !map.dataset.controlsBound) {
      chart.__npolZoom = 1.08;
      bindMapControls(root, chart);
      map.dataset.controlsBound = 'true';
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

  const renderOverviewPage = (root, payload) => {
    renderPanelIcons(root);
    renderKpis(root, payload.kpis);
    renderWarnings(root, payload.warnings);
    renderTrend(root, payload.trend);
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
      buildWarningItemMarkup,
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
    buildWarningItemMarkup,
    buildLiveFeedItemMarkup,
    buildMapTableRowMarkup,
    initOverviewPage
  };
})(typeof window !== 'undefined' ? window : globalThis);
