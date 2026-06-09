// ============================================================
// 媒体情感日报 — 页面编排器
// ============================================================

// 默认时间范围：前一天
var rangeStar = moment().subtract(1, 'days').format('YYYY-MM-DD');
var rangeOff = moment().format('YYYY-MM-DD');
var startRecord = rangeStar;
var endRecord = rangeOff;

// 筛选默认值
var emotion = 2;  // 全部情感
var media = '';   // 全部媒体

// 全局变量
var dailyList;
var legendData;

// ============================================================
// 时间选择器
// ============================================================

document.getElementById('CRMDateRange').flatpickr({
    mode: 'range',
    disableMobile: true,
    defaultDate: [rangeStar, rangeOff],
    onClose: function (dateObj, dateStr) {
        let a = dateStr.slice(0, 10);
        let b = dateStr.slice(13);
        if (rangeStar !== a || rangeOff !== b) {
            rangeStar = a;
            rangeOff = b;
            $('#newsplace').removeClass('d-none');
            $('#newslists').addClass('d-none');
            page = 1;
            dataNewsList(token, a, b, emotion, media, page, newsNum);
            getEachMediaNumber(token, a, b, function () {
                navControl();
            });
        }
    },
});

// ============================================================
// 初始化
// ============================================================

getEachMediaNumber(token, rangeStar, rangeOff, function () {
    navControl();
});

newsListInit();
dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

// ============================================================
// 媒体导航（动态生成后绑定事件）
// ============================================================

function navControl() {
    $('.media-nav').children('a').click(function () {
        $('#newsplace').removeClass('d-none');
        $('#newslists').addClass('d-none');

        let $active = $(this);
        $('.media-nav').children('a').removeClass('active');
        $active.addClass('active');
        media = $active.children('.media-tag').text();
        page = 1;
        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
    });
}

// 情感选择
$('.emotion-nav').children('a').click(function () {
    let $active = $(this);
    $('.emotion-nav').children('a').removeClass('active');
    $active.addClass('active');

    // 情感 ID → emotion 值映射
    let emotionMap = { 'e-all': 2, 'e-p': 1, 'e-m': 0, 'e-n': -1 };
    emotion = emotionMap[$active.attr('id')] || 2;
    page = 1;
    dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
});
