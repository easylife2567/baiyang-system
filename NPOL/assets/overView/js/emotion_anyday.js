// ============================================================
// 情感分析（任意天模式） — 页面编排器
// ============================================================

// 默认时间范围：前 7 天
var rangeStar = moment().subtract(7, 'days').format('YYYY-MM-DD');
var rangeOff = moment().format('YYYY-MM-DD');
var dayOrAnyday = 0; // 0: 任意天模式

// 筛选默认值
emotion = 2;  // 全部情感
media = '';   // 全部媒体

// ============================================================
// 初始化加载
// ============================================================

getModMediaNumberByTime(token, rangeStar, rangeOff);
getModTrendByTime(token, rangeStar, rangeOff, 2, 1);

newsListInit();
dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

// ============================================================
// 时间选择器
// ============================================================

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
        getModMediaNumberByTime(token, rangeStar, rangeOff);
        getModTrendByTime(token, rangeStar, rangeOff, 2, 1);
        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
    },
});
