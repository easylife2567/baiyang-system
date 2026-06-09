// ============================================================
// 今日舆情页（今日模式） — 页面编排器
// ============================================================

// 默认时间范围：前 12 小时
var rangeStar = moment().subtract(12, 'hours').format('YYYY-MM-DD HH:mm');
var rangeOff = moment().format('YYYY-MM-DD HH:mm');
var startRecord = rangeStar;
var endRecord = rangeOff;

// 新闻筛选默认值
emotion = 2;  // 全部情感
media = '';   // 全部媒体

// 时间参数（12 小时，1 小时间隔）
var timeRangeType = 1;
var timeSpanNumber = 'hours';

// 全局变量
var dailyList;
var legendData;

// ============================================================
// 页面初始化
// ============================================================

newsListInit();

getTimeToday(token, 12, 'hours', 1, 1);
dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

// 时间范围切换按钮
$('#inlineRadio1').click(function () {
    chartAndListsGen(token, 6, 'hours', 0, 30);
});
$('#inlineRadio2').click(function () {
    chartAndListsGen(token, 12, 'hours', 1, 1);
});
$('#inlineRadio3').click(function () {
    chartAndListsGen(token, 24, 'hours', 1, 2);
});

// Excel 下载按钮
$('#today-data-download').click(function () {
    todayDownloadFromLocal();
});
