// ============================================================
// Overview dashboard — data fetching & chart initialization
// Dependencies: jQuery, ECharts, utils, docReady, echartSetOption, getPosition, ExportJsonExcel
// ============================================================

// File-scoped variables shared between AJAX callbacks and ECharts init closures
let todayTimeAxis;
let todayDataPlie;
let weekTimeAxis;
let weekData;
let dataTotal;
let dataTrendList = [];
let platformList = [];
let npolAssetBase = window.NPOL_ASSET_BASE || './assets/';

// ============================================================
// Helpers
// ============================================================

function sum(arr) {
    return arr.reduce(function (a, b) { return a + parseInt(b); }, 0);
}

function npolAsset(path) {
    return npolAssetBase.replace(/\/?$/, '/') + path.replace(/^\//, '');
}

// 替换容器内加载动画为错误提示
function showLoadError(selector) {
    var $el = $(selector);
    if ($el.length) {
        $el.html('<div class="d-flex justify-content-center align-items-center text-400 fs--1" style="min-height:60px">加载失败</div>');
    }
}

function getOverviewIconName(platform) {
    var iconMap = {
        '头条': '今日头条',
        'Google': '谷歌全网',
        'GoogleNews': '谷歌新闻',
        'YouTube': 'Youtube',
        'youtube': 'Youtube',
    };
    return iconMap[platform] || platform;
}

// ============================================================
// Data fetching
// ============================================================

// 获得一天各媒体的数据，生成预警模块和各媒体今日舆情占比
function getOneDayData(token, oneDate) {
    $.ajax({
        url: url + 'getOneDayAllInfoNumber',
        type: 'post',
        dataType: 'json',
        data: { token: token, oneday: oneDate },
        success: function (data) { DataWarning(data['data']); },
        error: function (e) { console.error('getOneDayAllInfoNumber failed', e); showLoadError('#todayDate'); showLoadError('#dataWarning'); },
    });
}

// 数据预警模块生成
function DataWarning(data) {
    var $container = $('#todayDate');
    $container.html('');
    var warningCount = 0;
    Object.keys(data).forEach(function (key) {
        var type = data[key] < 1 ? 'bg-danger' : 'bg-success';
        if (data[key] < 1) { warningCount += 1; }
        $container.append(
            '<div class="overview-feed-item">' +
                '<div class="overview-feed-item-label">' +
                    '<span class="dot ' + type + '"></span>' +
                    '<span>' + key + '</span>' +
                '</div>' +
                '<div class="overview-feed-item-value">' + data[key] + '</div>' +
            '</div>'
        );
    });
    $('#dataWarning').html(warningCount + '处异常');
}

// 今日舆情总量
function todayDataTotal(token, day) {
    $.ajax({
        url: url + 'getDayNumber',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, day: day },
        success: function (data) {
            todayDataTotalDeal(data);
            docReady(echartsOverViewTodayTotalChartInit);
        },
        error: function (e) { console.error('getDayNumber failed', e); showLoadError('#todayDataTotal'); showLoadError('.echart-overview-today-total'); },
    });
}

function todayDataTotalDeal(data) {
    todayTimeAxis = data['data']['timeData'];
    todayDataPlie = data['data']['dayNumber'];
    dataTotal = sum(todayDataPlie);
    $('#todayDataTotal').html(String(dataTotal));
}

// 过去一周数据总量
function weekDataTotal(token) {
    $.ajax({
        url: url + 'getWeekNumber',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token },
        success: function (data) {
            weekDataTotalDeal(data);
            docReady(echartsOverViewLastWeekChartInit);
        },
        error: function (e) { console.error('getWeekNumber failed', e); showLoadError('#weekDataTotal'); showLoadError('.echart-overview-last-week'); },
    });
}

function weekDataTotalDeal(data) {
    weekTimeAxis = data['data']['timeData'];
    weekData = data['data']['WeekdayNumber'];
    dataTotal = data['data']['totalNumbe'];
    $('#weekDataTotal').html(String(dataTotal));
}

// 话题趋势 — 按关键词获取任意时间段数据
function getTrendByKeywords(token, starttime, endtime, timeType, spanNumber, keywords) {
    $.ajax({
        url: url + 'getTrendByKeywords',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
            MinuteHourDayMonth: timeType,
            SpanNumber: spanNumber,
            keywords: keywords,
        },
        success: function (data) {
            var timeline = data.data.todayChartData;
            timeline.unshift('时间');
            var mediaNumber = data.data.eachMediaNumber;
            var source = [timeline];

            for (var i = 0; i < mediaNumber.length; i++) {
                var total = 0;
                for (var j = 1; j < mediaNumber[i].length; j++) {
                    total += Number(mediaNumber[i][j]) || 0;
                }
                if (total <= 0) { continue; }
                source.push(mediaNumber[i]);
            }
            if (source.length === 1) {
                source.push(['暂无数据'].concat(timeline.slice(1).map(function () { return 0; })));
            }

            docReady(echartsLineShareDatasetChartInit(source));
        },
        error: function (e) { console.error('getTrendByKeywords failed', e); showLoadError('.echart-overview-today-topic-chart-example'); },
    });
}

// 数据趋势 — 今日 vs 昨日
function getTrendByTodayAndYestoday(token, timeType, spanNumber) {
    $.ajax({
        url: url + 'getTrendByTodayAndYestoday',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, MinuteHourDayMonth: timeType, SpanNumber: spanNumber },
        success: function (data) {
            var dayData = data.data.eachMediaNumber;
            var todayData = dayData[0];
            todayData[0] = '0';
            var yesterdayData = dayData[1];
            yesterdayData[0] = '0';
            $('#nowDataNum').html(':' + todayData[todayData.length - 1]);
            $('#yesDataNum').html(':' + yesterdayData[yesterdayData.length - 1]);
            dataTrendList = data['data'];
            docReady(totalSalesEcommerce(todayData, yesterdayData));
        },
        error: function (e) { console.error('getTrendByTodayAndYestoday failed', e); showLoadError('.echart-overview-data-line'); },
    });
}

// 数据趋势 Excel 下载
function downloadDataTrend() {
    var sheetheader = dataTrendList.todayChartData;
    sheetheader.unshift('时间');
    var sheetdata = [];

    var obj = {};
    obj[1] = '中传';
    for (var i = 1; i < dataTrendList.eachMediaNumber[0].length; i++) {
        obj[i + 1] = dataTrendList.eachMediaNumber[0][i];
    }
    sheetdata.push(obj);

    var obj1 = {};
    obj1[1] = '中国传媒大学';
    for (var j = 1; j < dataTrendList.eachMediaNumber[1].length; j++) {
        obj1[j + 1] = dataTrendList.eachMediaNumber[1][j];
    }
    sheetdata.push(obj1);

    getExcel('数据趋势' + startRecord + '_to_' + endRecord, sheetheader, sheetdata);
}

// 情感分析
function getModMediaNumberByTime(token, starttime, endtime) {
    var tempData = {};
    window.localStorage.removeItem('TempDataplatformTrend');
    $.ajax({
        url: url + 'getModMediaNumberByTime',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, startTime: starttime, endTime: endtime },
        success: function (data) {
            tempData.dataChart = data.data;
            localStorage.setItem('TempDataplatformTrend', JSON.stringify(tempData));

            var newArray = data.data[0].map(function (col, i) {
                return data.data.map(function (row) { return row[i]; });
            });
            docReady(echartsHorizontalStackedChartInit(newArray));
        },
        error: function (e) { console.error('getModMediaNumberByTime failed', e); showLoadError('.echart-overview-feeling-chart'); },
    });
}

// 情感分析 Excel 下载
function downloadModMedia() {
    var dataChart = JSON.parse(localStorage.getItem('TempDataplatformTrend')).dataChart;
    var sheetheader = ['媒体', '正面', '偏正面', '中立', '偏负面', '负面'];
    var sheetdata = [];
    for (var j = 0; j < dataChart.length; j++) {
        var obj = {};
        for (var i = 0; i < dataChart[j].length; i++) {
            obj[i + 1] = dataChart[j][i];
        }
        sheetdata.push(obj);
    }
    getExcel('媒体分析', sheetheader, sheetdata);
}

// 平台占比 legend 渲染
function renderPlatformShareLegend(mediaList, total) {
    var legend = document.getElementById('platformShareLegend');
    if (!legend) { return; }

    legend.innerHTML = '';

    var colorMap = {
        '知乎': utils.getColor('info'),
        '快手': utils.getColor('warning'),
        '百度全网': utils.getColor('primary'),
        '百度新闻': utils.rgbaColor(utils.getColors().primary, 0.8),
        '百家号': utils.rgbaColor(utils.getColors().primary, 0.6),
        '贴吧': utils.rgbaColor(utils.getColors().info, 0.6),
        '微博': utils.getColor('danger'),
        '今日头条': utils.rgbaColor(utils.getColors().danger, 0.8),
        'B站': utils.rgbaColor(utils.getColors().danger, 0.6),
        '微信': utils.getColor('success'),
        '豆瓣': utils.rgbaColor(utils.getColors().success, 0.8),
        '抖音': utils.rgbaColor(utils.getColors().dark, 0.8),
        '谷歌全网': utils.rgbaColor(utils.getColors().warning, 0.8),
        '谷歌新闻': utils.rgbaColor(utils.getColors().info, 0.8),
        'Youtube': '#ff3b30',
        'Facebook': utils.rgbaColor(utils.getColors().info, 0.6),
    };

    mediaList.slice(0, 5).forEach(function (item) {
        var name = item[0];
        var value = Number(item[1]) || 0;
        var percent = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';
        legend.insertAdjacentHTML(
            'beforeend',
            '<div class="overview-market-share-legend-item">' +
                '<div class="overview-market-share-legend-label">' +
                    '<span class="overview-market-share-dot" style="background:' +
                    (colorMap[name] || utils.getColor('primary')) + '"></span>' +
                    '<span class="overview-market-share-name">' + name + '</span>' +
                '</div>' +
                '<span class="overview-market-share-value">' + percent + '%</span>' +
            '</div>'
        );
    });
}

// 媒体分类 & 平台占比
function meidaClassify(token, starttime, endtime, timeType, spanNumber) {
    $.ajax({
        url: url + 'getEachMediaNumber',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, startTime: starttime, endTime: endtime },
        success: function (data) {
            platformList = data['data'];
            var mediaList = [];
            var allNums = 0;

            for (var media in platformList) {
                if (!Object.prototype.hasOwnProperty.call(platformList, media)) { continue; }
                var mediaCount = Number(platformList[media]) || 0;
                mediaList.push([media, mediaCount]);
                allNums += mediaCount;
            }

            renderPlatformShareLegend(mediaList, allNums);
            docReady(echartsPieEdgeAlignChartInit(data.data));

            // 按数量降序排列
            mediaList.sort(function (a, b) { return parseInt(b[1]) - parseInt(a[1]); });

            var $mc = $('#mediaClassify');
            $mc.html('');
            for (var i = 0; i < mediaList.length; i++) {
                var num = mediaList[i][1];
                var pr = allNums > 0 ? ((num / allNums) * 100).toFixed(1) : '0.0';
                var color;
                if (pr < 0.1) { color = 'danger'; }
                else if (pr < 2) { color = 'warning'; }
                else { color = 'success'; }
                $mc.append(
                    '<div class="overview-media-item">' +
                        '<img src="' + npolAsset('img/ico/' + getOverviewIconName(mediaList[i][0]) + '.svg') + '" alt="" />' +
                        '<div><strong>' + mediaList[i][0] + '</strong>' +
                        '<small>' + mediaList[i][1] + ' 条</small></div>' +
                        '<span class="badge badge-soft-' + color + '">' + pr + '%</span>' +
                    '</div>'
                );
            }
        },
        error: function (e) { console.error('getEachMediaNumber failed', e); showLoadError('#mediaClassify'); showLoadError('.echart-overview-today-public-opinion-chart'); showLoadError('#platformShareLegend'); },
    });
}

// 平台占比 Excel 下载
function downloadPlatform() {
    var sheetheader = ['媒体', '数量'];
    var sheetdata = [];

    for (var item in platformList) {
        var obj = {};
        obj[1] = item;
        obj[2] = platformList[item];
        sheetdata.push(obj);
    }

    getExcel('平台占比' + startRecord + '_to_' + endRecord, sheetheader, sheetdata);
}

// 实时信息
function getSpanTimeTop10MediaInfo(token, starttime, endtime) {
    $.ajax({
        url: url + 'getSpanTimeTop10MediaInfo',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, startDay: starttime, endDay: endtime },
        success: function (data) {
            var news = data.data;
            var $container = $('#timeNews10');
            $container.html('');
            for (var i = 0; i < news.length; i++) {
                var text = news[i].title || news[i].text;
                $container.append(
                    '<div class="overview-live-item">' +
                        '<div class="overview-live-item-head">' +
                            '<div class="avatar avatar-s">' +
                                '<img class="rounded-soft" src="' + npolAsset('img/ico/' +
                                getOverviewIconName(news[i].platform) + '.svg') + '" alt="' + news[i].platform + '">' +
                            '</div>' +
                            '<span class="fw-semi-bold text-900 fs--1">' + news[i].platform + '</span>' +
                            '<span class="ms-auto text-500 fs--2">' + news[i].pubTime + '</span>' +
                        '</div>' +
                        '<p class="overview-live-item-title fs--1 mb-0">' + text + '</p>' +
                    '</div>'
                );
            }
        },
        error: function (e) { console.error('getSpanTimeTop10MediaInfo failed', e); showLoadError('#timeNews10'); },
    });
}

// 时间区间设置
function timeSet(dayNums, dayType) {
    if (dayType === 'hours') {
        rangeStar = moment().subtract(dayNums, dayType).format('YYYY-MM-DD HH:mm');
        rangeOff = moment().format('YYYY-MM-DD HH:mm');
    } else {
        rangeStar = moment().subtract(dayNums, dayType).format('YYYY-MM-DD');
        rangeOff = moment().format('YYYY-MM-DD');
    }
    document.getElementById('SearchDateRange').flatpickr({
        mode: 'range',
        disableMobile: true,
        defaultDate: [rangeStar, rangeOff],
    });
}

// 舆情预警
function getYujing(token, starttime, endtime) {
    $.ajax({
        url: url + 'getYujing',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, startTime: starttime, endTime: endtime },
        success: function (data) {
            var warningList = data.data.wordFreq;
            $('#daily-warning').html('');
            $('#daily-warning-total').html(data.data.total);
            var chartData = [];
            for (var i in warningList) {
                chartData.push({ value: warningList[i], name: i });
                $('#daily-warning').append(
                    '<div class="overview-feed-item">' +
                        '<div class="overview-feed-item-label">' +
                            '<span class="dot bg-success"></span><span>' + i + '</span>' +
                        '</div>' +
                        '<div class="overview-feed-item-value">' + warningList[i] + '</div>' +
                    '</div>'
                );
            }
            docReady(initWarningRingChart('.echart-overview-normal-warning', chartData));
        },
        error: function (e) { console.error('getYujing failed', e); showLoadError('.echart-overview-normal-warning'); showLoadError('#daily-warning'); },
    });
}

// 专项预警
function getYujingZhongda(token, starttime, endtime) {
    $.ajax({
        url: url + 'getYujingZhongda',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, startTime: starttime, endTime: endtime },
        success: function (data) {
            var warningList = data.data.wordFreq;
            $('#zhongda-warning').html('');
            $('#zhongda-warning-total').html(data.data.total);
            var chartData = [];
            for (var i in warningList) {
                chartData.push({ value: warningList[i], name: i });
                $('#zhongda-warning').append(
                    '<div class="overview-feed-item">' +
                        '<div class="overview-feed-item-label">' +
                            '<span class="dot bg-success"></span><span>' + i + '</span>' +
                        '</div>' +
                        '<div class="overview-feed-item-value">' + warningList[i] + '</div>' +
                    '</div>'
                );
            }
            docReady(initWarningRingChart('.echart-overview-special-warning', chartData));
        },
        error: function (e) { console.error('getYujingZhongda failed', e); showLoadError('.echart-overview-special-warning'); showLoadError('#zhongda-warning'); },
    });
}

// 短信预警
function getMesgList(token, starttime, endtime) {
    $.ajax({
        url: url + 'getMesgList',
        type: 'POST',
        dataType: 'json',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, startTime: starttime, endTime: endtime },
        success: function (data) {
            $('#info-warning').html('');
            $('#info-warning-nums').html(data.data.total);
            for (var i = 0; i < data.data.msgInfo.length; i++) {
                $('#info-warning').append(
                    '<div class="overview-feed-item">' +
                        '<div class="overview-feed-item-label">' +
                            '<span>' + data.data.msgInfo[i].title + '</span>' +
                        '</div>' +
                    '</div>'
                );
            }
        },
        error: function (e) { console.error('getMesgList failed', e); showLoadError('#info-warning'); },
    });
}

// ============================================================
// 地图 — 地区分布 (static demo data on page load)
// ============================================================

function randomValue() {
    return Math.round(Math.random() * 1000);
}

var dataList = [
    { name: '南海诸岛', value: 0 },
    { name: '北京', value: randomValue() },
    { name: '天津', value: randomValue() },
    { name: '上海', value: randomValue() },
    { name: '重庆', value: randomValue() },
    { name: '河北', value: randomValue() },
    { name: '河南', value: randomValue() },
    { name: '云南', value: randomValue() },
    { name: '辽宁', value: randomValue() },
    { name: '黑龙江', value: randomValue() },
    { name: '湖南', value: randomValue() },
    { name: '安徽', value: randomValue() },
    { name: '山东', value: randomValue() },
    { name: '新疆', value: randomValue() },
    { name: '江苏', value: randomValue() },
    { name: '浙江', value: randomValue() },
    { name: '江西', value: randomValue() },
    { name: '湖北', value: randomValue() },
    { name: '广西', value: randomValue() },
    { name: '甘肃', value: randomValue() },
    { name: '山西', value: randomValue() },
    { name: '内蒙古', value: randomValue() },
    { name: '陕西', value: randomValue() },
    { name: '吉林', value: randomValue() },
    { name: '福建', value: randomValue() },
    { name: '贵州', value: randomValue() },
    { name: '广东', value: randomValue() },
    { name: '青海', value: randomValue() },
    { name: '西藏', value: randomValue() },
    { name: '四川', value: randomValue() },
    { name: '宁夏', value: randomValue() },
    { name: '海南', value: randomValue() },
    { name: '台湾', value: randomValue() },
    { name: '香港', value: randomValue() },
    { name: '澳门', value: randomValue() },
];

var optionOverviewMap = {
    tooltip: {
        formatter: function (params) {
            return params.seriesName + '<br />' + params.name + '：' + params.value;
        },
    },
    toolbox: {
        show: true,
        feature: { saveAsImage: {} },
        right: 12,
        top: 8,
    },
    visualMap: {
        min: 0,
        max: 1500,
        left: 12,
        bottom: 12,
        text: ['高', '低'],
        inRange: { color: ['#e0ffff', '#0d40c2'] },
        show: true,
    },
    geo: {
        map: 'china',
        roam: false,
        zoom: 1,
        layoutCenter: ['53%', '54%'],
        layoutSize: window.innerWidth < 768 ? '96%' : '92%',
        label: {
            normal: { show: true, fontSize: '10', color: 'rgba(0,0,0,0.7)' },
        },
        itemStyle: {
            normal: { borderColor: 'rgba(0, 0, 0, 0.2)' },
            emphasis: {
                areaColor: '#e06585',
                shadowOffsetX: 0,
                shadowOffsetY: 0,
                shadowBlur: 20,
                borderWidth: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
        },
    },
    series: [
        { name: '数量', type: 'map', geoIndex: 0, data: dataList },
    ],
};

var myChartOverviewMap = null;
var overviewMapEl = document.getElementById('overviewMap');
if (overviewMapEl) {
    myChartOverviewMap = echarts.init(overviewMapEl);
    myChartOverviewMap.setOption(optionOverviewMap);
} else {
    console.error('overviewMap element not found');
}

// ============================================================
// ECharts init closures
// ============================================================

// 今日数据总量 mini line chart
var echartsOverViewTodayTotalChartInit = function () {
    var $el = document.querySelector('.echart-overview-today-total');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);

    var getDefaultOptions = function () {
        return {
            tooltip: {
                triggerOn: 'mousemove',
                trigger: 'axis',
                padding: [7, 10],
                formatter: '{b0}: {c0}',
                backgroundColor: utils.getGrays()['100'],
                borderColor: utils.getGrays()['300'],
                textStyle: { color: utils.getColors().dark },
                borderWidth: 1,
                transitionDuration: 0,
                position: function (pos, params, dom, rect, size) {
                    return getPosition(pos, params, dom, rect, size);
                },
            },
            xAxis: {
                type: 'category',
                data: todayTimeAxis,
                boundaryGap: false,
                splitLine: { show: false },
                axisLine: { show: false, lineStyle: { color: utils.getGrays()['300'], type: 'dashed' } },
                axisLabel: { show: false },
                axisTick: { show: false },
                axisPointer: { type: 'none' },
            },
            yAxis: {
                type: 'value',
                splitLine: { show: false },
                axisLine: { show: false },
                axisLabel: { show: false },
                axisTick: { show: false },
                axisPointer: { show: false },
            },
            series: [{
                type: 'line',
                lineStyle: { color: utils.getColors().primary, width: 3 },
                itemStyle: { color: utils.getGrays().white, borderColor: utils.getColors().primary, borderWidth: 2 },
                hoverAnimation: false,
                animation: false,
                data: todayDataPlie,
                smooth: 0.6,
                smoothMonotone: 'x',
                showSymbol: false,
                symbol: 'circle',
                symbolSize: 8,
                areaStyle: {
                    color: {
                        type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: utils.rgbaColor(utils.getColors().primary, 0.25) },
                            { offset: 1, color: utils.rgbaColor(utils.getColors().primary, 0) },
                        ],
                    },
                },
            }],
            grid: { bottom: '0', top: '2%', right: '0', left: '0' },
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);
};

// 过去一周数据 bar chart
var echartsOverViewLastWeekChartInit = function () {
    var $el = document.querySelector('.echart-overview-last-week');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);

    var getDefaultOptions = function () {
        return {
            tooltip: {
                trigger: 'axis',
                padding: [7, 10],
                formatter: '{b0} : {c0}',
                transitionDuration: 0,
                backgroundColor: utils.getGrays()['100'],
                borderColor: utils.getGrays()['300'],
                textStyle: { color: utils.getColors().dark },
                borderWidth: 1,
                position: function (pos, params, dom, rect, size) {
                    return getPosition(pos, params, dom, rect, size);
                },
            },
            xAxis: {
                type: 'category',
                data: weekTimeAxis,
                boundaryGap: false,
                axisLine: { show: false },
                axisLabel: { show: false },
                axisTick: { show: false },
                axisPointer: { type: 'none' },
            },
            yAxis: {
                type: 'value',
                splitLine: { show: false },
                axisLine: { show: false },
                axisLabel: { show: false },
                axisTick: { show: false },
                axisPointer: { type: 'none' },
            },
            series: [{
                type: 'bar',
                showBackground: true,
                backgroundStyle: { borderRadius: 10 },
                barWidth: '5px',
                itemStyle: { barBorderRadius: 10, color: utils.getColors().primary },
                data: weekData,
                z: 10,
                emphasis: { itemStyle: { color: utils.getColors().primary } },
            }],
            grid: { right: '10px', left: '10px', top: '2%', bottom: '0' },
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);
};

// 预警环形图 (normal & special — consolidated)
function initWarningRingChart(selector, data) {
    var $el = document.querySelector(selector);
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);

    var getDefaultOptions = function () {
        return {
            color: [utils.getColors().primary, utils.getColors().info, utils.getGrays()[300]],
            tooltip: {
                trigger: 'item',
                padding: [7, 10],
                backgroundColor: utils.getGrays()['100'],
                borderColor: utils.getGrays()['300'],
                textStyle: { color: utils.getColors().dark },
                borderWidth: 1,
                transitionDuration: 0,
                formatter: function (params) {
                    return '<strong>' + params.data.name + ':</strong> ' + params.percent + '%';
                },
            },
            position: function (pos, params, dom, rect, size) {
                return getPosition(pos, params, dom, rect, size);
            },
            legend: { show: false },
            series: [{
                type: 'pie',
                radius: ['100%', '84%'],
                avoidLabelOverlap: false,
                hoverAnimation: false,
                itemStyle: { borderWidth: 2, borderColor: utils.getColor('card-bg') },
                label: {
                    normal: {
                        show: false,
                        position: 'center',
                        textStyle: { fontSize: '20', fontWeight: '500', color: utils.getGrays()['700'] },
                    },
                    emphasis: { show: false },
                },
                labelLine: { normal: { show: false } },
                data: data,
                color: [
                    utils.getColors().primary,
                    utils.getColors().success,
                    utils.getColors().info,
                    utils.getColors().warning,
                    '#d8e2ef',
                ],
            }],
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);
}

// 向后兼容别名
function marketShareInit(data) {
    initWarningRingChart('.echart-overview-normal-warning', data);
}
function marketShareEcommerceInit(data) {
    initWarningRingChart('.echart-overview-special-warning', data);
}

// 今日舆情 pie chart (平台占比)
function echartsPieEdgeAlignChartInit(data) {
    var $el = document.querySelector('.echart-overview-today-public-opinion-chart');
    if (!$el) { return; }

    var chartData = [
        { value: data['知乎'], name: '知乎', itemStyle: { color: utils.getColor('info') } },
        { value: data['快手'], name: '快手', itemStyle: { color: utils.rgbaColor(utils.getColors().warning, 1) } },
        { value: data['百度全网'], name: '百度全网', itemStyle: { color: utils.getColor('primary') } },
        { value: data['百度新闻'], name: '百度新闻', itemStyle: { color: utils.rgbaColor(utils.getColors().primary, 0.8) } },
        { value: data['百家号'], name: '百家号', itemStyle: { color: utils.rgbaColor(utils.getColors().primary, 0.6) } },
        { value: data['贴吧'], name: '贴吧', itemStyle: { color: utils.rgbaColor(utils.getColors().info, 0.6) } },
        { value: data['微博'], name: '微博', itemStyle: { color: utils.getColor('danger') } },
        { value: data['今日头条'], name: '今日头条', itemStyle: { color: utils.rgbaColor(utils.getColors().danger, 0.8) } },
        { value: data['B站'], name: 'B站', itemStyle: { color: utils.rgbaColor(utils.getColors().danger, 0.6) } },
        { value: data['微信'], name: '微信', itemStyle: { color: utils.getColor('success') } },
        { value: data['豆瓣'], name: '豆瓣', itemStyle: { color: utils.rgbaColor(utils.getColors().success, 0.8) } },
        { value: data['抖音'], name: '抖音', itemStyle: { color: utils.rgbaColor(utils.getColors().dark, 0.8) } },
        { value: data['谷歌全网'], name: '谷歌全网', itemStyle: { color: utils.rgbaColor(utils.getColors().warning, 0.8) } },
        { value: data['谷歌新闻'], name: '谷歌新闻', itemStyle: { color: utils.rgbaColor(utils.getColors().info, 0.8) } },
        { value: data['Youtube'], name: 'Youtube', itemStyle: { color: '#ff3b30' } },
        { value: data['Facebook'], name: 'Facebook', itemStyle: { color: utils.rgbaColor(utils.getColors().info, 0.6) } },
    ].filter(function (item) { return Number(item.value) > 0; });

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);
    var total = chartData.reduce(function (sum, item) { return sum + (Number(item.value) || 0); }, 0);

    var getDefaultOptions = function () {
        return {
            tooltip: {
                trigger: 'item',
                padding: [7, 10],
                backgroundColor: utils.getGrays()['100'],
                borderColor: utils.getGrays()['300'],
                textStyle: { color: utils.getColors().dark },
                borderWidth: 1,
                transitionDuration: 0,
                axisPointer: { type: 'none' },
                formatter: function (params) {
                    return params.name + '：' + params.value;
                },
            },
            graphic: {
                elements: [
                    {
                        type: 'text',
                        left: 'center',
                        top: '42%',
                        style: {
                            text: String(total),
                            fill: utils.getGrays()['900'],
                            fontWeight: 700,
                            fontSize: window.innerWidth < 768 ? 24 : 30,
                        },
                    },
                    {
                        type: 'text',
                        left: 'center',
                        top: '58%',
                        style: {
                            text: '总量',
                            fill: utils.getGrays()['500'],
                            fontWeight: 600,
                            fontSize: window.innerWidth < 768 ? 10 : 12,
                        },
                    },
                ],
            },
            series: [{
                type: 'pie',
                radius: window.innerWidth < 768 ? ['50%', '68%'] : ['54%', '72%'],
                center: ['50%', '50%'],
                data: chartData,
                label: { show: false },
                labelLine: { show: false },
                itemStyle: { borderColor: utils.getColor('card-bg'), borderWidth: 3 },
                hoverAnimation: false,
                animation: false,
            }],
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);
}

// 话题趋势 line chart
function echartsLineShareDatasetChartInit(source) {
    var $el = document.querySelector('.echart-overview-today-topic-chart-example');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);
    var seriesCount = Math.max(source.length - 1, 1);
    var palette = [
        utils.getColor('primary'),
        utils.getColor('info'),
        utils.getColor('success'),
        utils.getColor('warning'),
        utils.getColor('danger'),
    ];

    var getDefaultOptions = function () {
        return {
            animation: false,
            color: palette,
            legend: {
                type: 'scroll',
                top: 4,
                left: 0,
                right: 28,
                textStyle: { color: utils.getGrays()['700'], fontSize: 10 },
            },
            tooltip: {
                trigger: 'axis',
                showContent: true,
                axisPointer: { type: 'cross' },
            },
            toolbox: {
                show: true,
                feature: { saveAsImage: {} },
                right: 8,
                top: 8,
            },
            dataset: { source: source },
            xAxis: {
                type: 'category',
                axisLine: { lineStyle: { color: utils.getGrays()['300'] } },
                axisLabel: { color: utils.getGrays()['600'] },
                axisTick: { show: false },
                axisPointer: { lineStyle: { color: utils.getGrays()['300'] } },
            },
            yAxis: {
                gridIndex: 0,
                axisLabel: { color: utils.getGrays()['600'] },
                splitLine: { lineStyle: { color: utils.getGrays()['200'] } },
            },
            series: Array.from({ length: seriesCount }, function (_, index) {
                return {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    showSymbol: true,
                    symbolSize: 7,
                    hoverAnimation: false,
                    animation: false,
                    emphasis: { focus: 'series' },
                    itemStyle: {
                        color: utils.getGrays().white,
                        borderColor: palette[index % palette.length],
                        borderWidth: 2,
                    },
                    lineStyle: { color: palette[index % palette.length], width: 2 },
                    symbol: 'circle',
                };
            }),
            grid: {
                right: 8,
                left: 4,
                bottom: 6,
                top: window.innerWidth < 768 ? 88 : 74,
                containLabel: true,
            },
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);
}

// 数据趋势 line chart
function totalSalesEcommerce(todayData, yesterdayData) {
    var $el = document.querySelector('.echart-overview-data-line');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var totalSalesLastMonth = document.querySelector('#' + userOptions.optionOne);
    var totalSalesPreviousYear = document.querySelector('#' + userOptions.optionTwo);
    var chart = window.echarts.init($el);

    function getFormatter(params) {
        return params.map(function (item, index) {
            return '<span class= "fas fa-circle" style="color: ' + item.borderColor + '"></span>\n' +
                '<span class=\'text-600\'>' + (index === 0 ? '当前数据' : '昨日数据') + ': ' + item.value + '</span>';
        }).join('<br/>');
    }

    var getDefaultOptions = function () {
        return {
            color: utils.getGrays()['100'],
            tooltip: {
                trigger: 'axis',
                padding: [7, 10],
                backgroundColor: utils.getGrays()['100'],
                borderColor: utils.getGrays()['300'],
                textStyle: { color: utils.getColors().dark },
                borderWidth: 1,
                formatter: getFormatter,
                transitionDuration: 0,
                position: function (pos, params, dom, rect, size) {
                    return getPosition(pos, params, dom, rect, size);
                },
            },
            toolbox: {
                show: true,
                feature: { saveAsImage: {} },
                right: 8,
                top: 8,
            },
            legend: { data: ['今日数据', '昨日数据'], show: false },
            xAxis: {
                type: 'category',
                data: ['0时', '3时', '6时', '9时', '12时', '15时', '18时', '21时', '24时'],
                boundaryGap: false,
                axisPointer: { lineStyle: { color: utils.getColor('300'), type: 'dashed' } },
                splitLine: { show: false },
                axisLine: { lineStyle: { color: utils.rgbaColor('#000', 0.01), type: 'dashed' } },
                axisTick: { show: false },
                axisLabel: { color: utils.getColor('400'), margin: 15 },
            },
            yAxis: {
                type: 'value',
                axisPointer: { show: false },
                splitLine: { lineStyle: { color: utils.getColor('300'), type: 'dashed' } },
                boundaryGap: false,
                axisLabel: { show: true, color: utils.getColor('400'), margin: 15 },
                axisTick: { show: false },
                axisLine: { show: false },
            },
            series: [
                {
                    name: '今日数据',
                    type: 'line',
                    data: todayData,
                    lineStyle: { color: utils.getColor('primary') },
                    itemStyle: { borderColor: utils.getColor('primary'), borderWidth: 2 },
                    symbol: 'circle',
                    symbolSize: 8,
                    hoverAnimation: false,
                    animation: false,
                    areaStyle: {
                        color: {
                            type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                            colorStops: [
                                { offset: 0, color: utils.rgbaColor(utils.getColor('primary'), 0.2) },
                                { offset: 1, color: utils.rgbaColor(utils.getColor('primary'), 0) },
                            ],
                        },
                    },
                },
                {
                    name: '昨日数据',
                    type: 'line',
                    data: yesterdayData,
                    lineStyle: { color: utils.rgbaColor(utils.getColor('warning'), 0.3) },
                    itemStyle: { borderColor: utils.rgbaColor(utils.getColor('warning'), 0.6), borderWidth: 2 },
                    symbol: 'circle',
                    symbolSize: 8,
                    hoverAnimation: false,
                    animation: false,
                },
            ],
            grid: {
                right: 10,
                left: 10,
                bottom: 10,
                top: window.innerWidth < 768 ? 62 : 58,
                containLabel: true,
            },
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);

    totalSalesLastMonth.addEventListener('click', function () {
        chart.dispatchAction({ type: 'legendToggleSelect', name: '今日数据' });
    });
    totalSalesPreviousYear.addEventListener('click', function () {
        chart.dispatchAction({ type: 'legendToggleSelect', name: '昨日数据' });
    });
}

// 情感分析 horizontal stacked bar
function echartsHorizontalStackedChartInit(data) {
    var $el = document.querySelector('.echart-overview-feeling-chart');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);

    var getDefaultOptions = function () {
        return {
            color: [
                utils.getColor('danger'),
                utils.getColor('warning'),
                utils.rgbaColor(utils.getColors().success, 0.8),
                utils.getColor('info'),
                utils.getColor('primary'),
            ],
            tooltip: {
                trigger: 'axis',
                axisPointer: { type: 'shadow' },
                padding: [7, 10],
                backgroundColor: utils.getGrays()['100'],
                borderColor: utils.getGrays()['300'],
                textStyle: { color: utils.getColors().dark },
                borderWidth: 1,
                transitionDuration: 0,
                formatter: function (params) {
                    return params.map(function (item) {
                        return item.seriesName + ': ' + item.value;
                    }).join('<br/>');
                },
            },
            toolbox: {
                feature: { saveAsImage: {} },
                right: 0,
                top: 0,
            },
            legend: {
                data: ['负面', '偏负面', '中立', '偏正面', '正面'],
                textStyle: { color: utils.getGrays()['600'], fontSize: 10 },
                top: 0, left: 0, right: 28,
            },
            xAxis: {
                type: 'value',
                axisLine: { show: true, lineStyle: { color: utils.getGrays()['300'] } },
                axisTick: { show: false },
                axisLabel: { color: utils.getGrays()['500'] },
                splitLine: { lineStyle: { show: true, color: utils.getGrays()['200'] } },
            },
            yAxis: {
                type: 'category',
                data: data[0],
                axisLine: { lineStyle: { show: true, color: utils.getGrays()['300'] } },
                axisTick: { show: false },
                axisLabel: {
                    color: utils.getGrays()['500'],
                    formatter: function (value) { return value.substring(0, 4); },
                    fontSize: 10,
                },
            },
            series: [
                { name: '负面', type: 'bar', stack: 'total', label: { show: true, formatter: function (p) { return p.value > 0 ? p.value : ''; }, textStyle: { color: '#fff', fontSize: 9 } }, emphasis: { focus: 'series' }, data: data[5] },
                { name: '偏负面', type: 'bar', stack: 'total', label: { show: true, formatter: function (p) { return p.value > 0 ? p.value : ''; }, color: '#2f2f2f', textStyle: { fontSize: 9 } }, emphasis: { focus: 'series' }, data: data[4] },
                { name: '中立', type: 'bar', stack: 'total', label: { show: true, formatter: function (p) { return p.value > 0 ? p.value : ''; }, textStyle: { color: '#2f2f2f', fontSize: 9 } }, emphasis: { focus: 'series' }, data: data[3] },
                { name: '偏正面', type: 'bar', stack: 'total', label: { show: true, formatter: function (p) { return p.value > 0 ? p.value : ''; }, textStyle: { color: '#2f2f2f', fontSize: 9 } }, emphasis: { focus: 'series' }, data: data[2] },
                { name: '正面', type: 'bar', stack: 'total', label: { show: true, formatter: function (p) { return p.value > 0 ? p.value : ''; }, textStyle: { fontSize: 9 } }, emphasis: { focus: 'series' }, data: data[1] },
            ],
            grid: {
                right: 0, left: 0, bottom: 0,
                top: window.innerWidth < 768 ? '20%' : '16%',
                containLabel: true,
            },
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);
}

// ============================================================
// Excel export
// ============================================================

function getExcel(fileName, sheetheader, sheetdata) {
    if (sheetheader.length !== Object.keys(sheetdata[0]).length) {
        alert('数据格式异常，请检查相关函数');
        return;
    }
    var option = {
        fileName: fileName,
        datas: [{
            sheetName: 'sheet1',
            sheetData: sheetdata,
            sheetHeader: sheetheader,
        }],
    };
    var toExcel = new ExportJsonExcel(option);
    toExcel.saveExcel();
}
