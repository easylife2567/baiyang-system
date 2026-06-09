// ============================================================
// 概览页 — 主编排器
// 负责：时间选择器绑定、板块跳转、数据初始化调度
// ============================================================

// 日期初始化
var todayDate = moment().add(1, 'days').format('YYYY-MM-DD');
var yesterdayDate = moment().format('YYYY-MM-DD');

// 时间区间默认值
var rangeOff = todayDate;
var rangeStar = yesterdayDate;

// ============================================================
// 时间选择器
// ============================================================

document.getElementById('SearchDateRange').flatpickr({
    mode: 'range',
    disableMobile: true,
    defaultDate: [rangeStar, rangeOff],
    onClose: function (dateObj, dateStr) {
        rangeStar = dateStr.slice(0, 10);
        rangeOff = dateStr.slice(13);
        let rangeStarMoment = moment(rangeStar);
        let rangeOffMoment = moment(rangeOff);
        $('.form-check-input').removeAttr('checked');
        let duration = rangeOffMoment.diff(rangeStarMoment, 'days');

        meidaClassify(token, rangeStar, rangeOff, 2, duration);
        getModMediaNumberByTime(token, rangeStar, rangeOff);

        if (duration > 6) {
            let span = Math.floor(duration / 15);
            getTrendByKeywords(token, rangeStar, rangeOff, 2, span, '');
        } else {
            let span = Math.floor(duration / 12);
            getTrendByKeywords(token, rangeStar, rangeOff, 1, span, '');
        }
    },
});

// ============================================================
// 时间范围快捷按钮
// ============================================================

$('#timeRange24h').click(function () {
    timeSet(24, 'hours');
    meidaClassify(token, rangeStar, rangeOff);
    getTrendByKeywords(token, rangeStar, rangeOff, 1, 2, '');
});

$('#timeRange7d').click(function () {
    timeSet(7, 'days');
    meidaClassify(token, rangeStar, rangeOff);
    getModMediaNumberByTime(token, rangeStar, rangeOff);
    getTrendByKeywords(token, rangeStar, rangeOff, 2, 1, '');
});

$('#timeRange15d').click(function () {
    timeSet(15, 'days');
    meidaClassify(token, rangeStar, rangeOff);
    getModMediaNumberByTime(token, rangeStar, rangeOff);
    getTrendByKeywords(token, rangeStar, rangeOff, 2, 1, '');
});

$('#timeRange30d').click(function () {
    timeSet(30, 'days');
    meidaClassify(token, rangeStar, rangeOff);
    getModMediaNumberByTime(token, rangeStar, rangeOff);
    getTrendByKeywords(token, rangeStar, rangeOff, 2, 2, '');
});

// ============================================================
// 板块跳转（预警详情页）
// ============================================================

$('#normal-warning-going').click(function () {
    if (!$('#pagebody').length) {
        console.info('normal warning page has not been migrated to NPOL v2.0 yet');
        return;
    }
    $('#pagebody').load('./pages/3analysis/warning/normal_warning.html', function () {
        $('#outScript1').html('');
        $('.outscript1').appendTo('#outScript1');
    });
});

$('#special-warning-going').click(function () {
    if (!$('#pagebody').length) {
        console.info('special warning page has not been migrated to NPOL v2.0 yet');
        return;
    }
    $('#pagebody').load('./pages/3analysis/warning/special_warning.html', function () {
        $('#outScript1').html('');
        $('.outscript1').appendTo('#outScript1');
    });
});

$('#mesg-warning-going').click(function () {
    if (!$('#pagebody').length) {
        console.info('message warning page has not been migrated to NPOL v2.0 yet');
        return;
    }
    $('#pagebody').load('./pages/3analysis/warning/message_warning.html', function () {
        $('#outScript1').html('');
        $('.outscript1').appendTo('#outScript1');
    });
});

// ============================================================
// 数据初始化（页面加载时执行）
// ============================================================

// KPI 指标
todayDataTotal(token, yesterdayDate);
weekDataTotal(token);
getOneDayData(token, yesterdayDate);

// 预警数据
getMesgList(token, yesterdayDate, todayDate);
getYujing(token, yesterdayDate, todayDate);
getYujingZhongda(token, yesterdayDate, todayDate);

// 实时信息
getSpanTimeTop10MediaInfo(token, yesterdayDate, todayDate);

// 媒体分类（默认按小时，间隔 24）
meidaClassify(token, rangeStar, rangeOff);

// 数据趋势
getTrendByTodayAndYestoday(token, 1, 3);

// 话题趋势
getTrendByKeywords(token, rangeStar, rangeOff, 1, 2, '');

// 情感分析
getModMediaNumberByTime(token, rangeStar, rangeOff);
