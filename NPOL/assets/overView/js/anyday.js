// ============================================================
// 今日舆情页（任意天模式） — 页面编排器
// ============================================================

// 默认时间范围：前 7 天
var rangeStar = moment().subtract(7, 'days').format('YYYY-MM-DD');
var rangeOff = moment().format('YYYY-MM-DD');
var startRecord = rangeStar;
var endRecord = rangeOff;

// 新闻筛选默认值
emotion = 2;  // 全部情感
media = '';   // 全部媒体

// 图表时间参数
var timeRangeType = 'days';
var timeSpanNumber = 1;

// 全局变量（供图表函数使用）
var dailyList;
var legendData;

// ============================================================
// 页面初始化
// ============================================================

newsListInit();

// 时间选择器
document.getElementById('CRMDateRange').flatpickr({
    mode: 'range',
    disableMobile: true,
    defaultDate: [rangeStar, rangeOff],
    onClose: function (dateObj, dateStr) {
        rangeStar = dateStr.slice(0, 10);
        rangeOff = dateStr.slice(13);
        startRecord = rangeStar;
        endRecord = rangeOff;
        page = 1;
        getTimeAnyday(token, rangeStar, rangeOff, 2, 1);
        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
    },
});

// 初始加载
getTimeAnyday(token, rangeStar, rangeOff, 2, 1);
dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

// Excel 下载按钮
$('#anyday-data-download').click(function () {
    anydayDownloadFromLocal();
});
