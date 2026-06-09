// ============================================================
// 情感分析（今日模式） — 页面编排器
// ============================================================

// 默认时间范围：前 12 小时
var rangeStar = moment().subtract(12, 'hours').format('YYYY-MM-DD HH:mm');
var rangeOff = moment().format('YYYY-MM-DD HH:mm');
var emotionTimeClick = 12; // 当前选中的时间间隔
var dayOrAnyday = 1;       // 1: 今日模式

// 筛选默认值
page = 1;
emotion = 2;  // 全部情感
media = '';   // 全部媒体

// ============================================================
// 初始化加载
// ============================================================

getModMediaNumberByTime(token, rangeStar, rangeOff);
getModTrendByTimeToday(token, 12, 'hours', 1, 1);

newsListInit();
dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

// ============================================================
// 时间范围切换
// ============================================================

$('#inlineRadio1').click(function () {
    getModTrendByTimeToday(token, 6, 'hours', 0, 30);
    emotionTimeClick = 6;
});

$('#inlineRadio2').click(function () {
    getModTrendByTimeToday(token, 12, 'hours', 1, 1);
    emotionTimeClick = 12;
});

$('#inlineRadio3').click(function () {
    getModTrendByTimeToday(token, 24, 'hours', 1, 2);
    emotionTimeClick = 24;
});
