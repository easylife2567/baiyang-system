// ============================================================
// 今日舆情 / 任意天 — 数据获取 & 图表初始化 & Excel 下载
// 依赖：jQuery, ECharts, utils, docReady, echartSetOption, ExportJsonExcel, moment
// ============================================================

// 全局缓存
var TempData = {};
var dayNews;
var dailyList;   // 图表数据（dataset 格式）
var legendData;  // legend 条目

// 替换容器内加载动画为错误提示
function showLoadError(selector) {
    var $el = $(selector);
    if ($el.length) {
        $el.html('<div class="d-flex justify-content-center align-items-center text-400 fs--1" style="min-height:60px">加载失败</div>');
    }
}

// ============================================================
// 数据获取 & 处理
// ============================================================

// 图表 + 新闻列表联合生成（触发入口）
// timeType: 0:分钟, 1:小时, 2:天, 3:月
function chartAndListsGen(token, timeRange, rangeType, timeType, spanNumber) {
    // 时间类型 → 字符串映射
    var typeMap = { 0: 'minutes', 1: 'hours', 2: 'days' };
    timeRangeType = typeMap[timeType] || 'days';
    timeSpanNumber = spanNumber;

    // 刷新图表数据
    getTimeToday(token, timeRange, rangeType, timeType, spanNumber);

    // 更新全局时间变量
    rangeStar = moment().subtract(timeRange, rangeType).format('YYYY-MM-DD');
    rangeOff = moment().format('YYYY-MM-DD');
    startRecord = rangeStar;
    endRecord = rangeOff;
    page = 1;

    // 刷新新闻列表
    dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
}

// 获取今日舆情数据（基于时间范围）
function getTimeToday(token, timeRange, rangeType, timeType, spanNumber) {
    window.localStorage.removeItem('TempData');
    var endtime = moment().format('YYYY-MM-DD HH:mm');
    var starttime = moment().subtract(timeRange, rangeType).format('YYYY-MM-DD HH:mm');

    $.ajax({
        url: url + 'getTrendByTime',
        type: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
            MinuteHourDayMonth: timeType,
            SpanNumber: spanNumber,
        },
        dataType: 'json',
        success: function (data) {
            TempData.todaydata = data.data;
            localStorage.setItem('TempData', JSON.stringify(TempData));
            media = '';
            dailyList = dailyDataFormat(data);
            legendData = dailyLegendData(dailyList);
            updateTodayKPI(dailyList);
            docReady(echartsLineShareDailyChartInit);
        },
        error: function (e) {
            console.error('getTimeToday failed', e);
            showLoadError('.echart-line-share-daily');
        },
    });
}


// 从 dailyList 提取 KPI 数据并更新 today.html 卡片
function updateTodayKPI(dailyList) {
    if (!dailyList || dailyList.length < 2) { return; }
    var totalCount = 0;
    var platformTotals = [];
    for (var i = 1; i < dailyList.length; i++) {
        var row = dailyList[i];
        var rowSum = 0;
        for (var j = 1; j < row.length; j++) { rowSum += Number(row[j]) || 0; }
        totalCount += rowSum;
        platformTotals.push({ name: row[0], total: rowSum });
    }
    var totalEl = document.getElementById('todayTotalCount');
    if (totalEl) { totalEl.innerHTML = totalCount.toLocaleString(); }
    platformTotals.sort(function (a, b) { return b.total - a.total; });
    var top = platformTotals[0];
    if (top) {
        var nameEl = document.getElementById('todayTopPlatform');
        var valEl = document.getElementById('todayTopPlatformValue');
        if (nameEl) { nameEl.innerHTML = top.name; }
        if (valEl) { valEl.innerHTML = '<div class="overview-feed-item"><span class="overview-feed-item-value">' + top.total.toLocaleString() + ' 条</span></div>'; }
    }
    if (dailyList[1] && dailyList[1].length > 2) {
        var timeLen = dailyList[1].length - 1;
        var mid = Math.floor(timeLen / 2);
        var firstHalf = 0, secondHalf = 0;
        for (var k = 1; k < dailyList.length; k++) {
            for (var m = 1; m <= mid; m++) { firstHalf += Number(dailyList[k][m]) || 0; }
            for (var m = mid + 1; m <= timeLen; m++) { secondHalf += Number(dailyList[k][m]) || 0; }
        }
        if (firstHalf > 0) {
            var change = (((secondHalf - firstHalf) / firstHalf) * 100).toFixed(1);
            var dir = Number(change) >= 0 ? '&uarr;' : '&darr;';
            var cls = Number(change) >= 0 ? 'text-success' : 'text-danger';
            var trendEl = document.getElementById('todayTrendChange');
            var detailEl = document.getElementById('todayTrendDetail');
            if (trendEl) { trendEl.innerHTML = '<span class="' + cls + '">' + dir + ' ' + Math.abs(Number(change)) + '%</span>'; }
            if (detailEl) { detailEl.innerHTML = '<div class="overview-feed-item"><span class="overview-feed-item-label">后半段 vs 前半段</span></div>'; }
        }
    }
}


// 获取任意时间段舆情数据
function getTimeAnyday(token, starttime, endtime, timeType, spanNumber) {
    window.localStorage.removeItem('TempData');

    $.ajax({
        url: url + 'getTrendByTime',
        type: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
            MinuteHourDayMonth: timeType,
            SpanNumber: spanNumber,
        },
        dataType: 'json',
        success: function (data) {
            TempData.anydaydata = data.data;
            localStorage.setItem('TempData', JSON.stringify(TempData));
            media = '';
            dailyList = dailyDataFormat(data);
            legendData = dailyLegendData(dailyList);
            docReady(echartsLineShareDailyChartInit);
        },
        error: function (e) {
            console.error('getTimeAnyday failed', e);
            showLoadError('.echart-line-share-daily');
        },
    });
}

// 数据格式化：将后端数据转为 dataset 格式
function dailyDataFormat(data) {
    var timeAxis = data['data']['todayChartData'];
    timeAxis.unshift('platform');
    var list = data['data']['eachMediaNumber'];
    list.unshift(timeAxis);
    return list;
}

// 提取 legend 条目
function dailyLegendData(list) {
    var items = [];
    for (var i = 1; i < list.length; i++) {
        items.push(list[i][0]);
    }
    return items;
}

// 获取新闻列表数据
function getNewsData(token, starttime, endtime, page, newsNum) {
    $.ajax({
        url: url + 'getSpanTimeMediaInfo',
        type: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: {
            token: token,
            startDay: starttime,
            endDay: endtime,
            page: page,
            number: newsNum,
        },
        dataType: 'json',
        success: function (data) {
            media = '';
            dataInit(data.data);
        },
        error: function (e) {
            console.error('getNewsData failed', e);
        },
    });
}

// 获取各媒体数量，生成导航栏
function getEachMediaNumber(token, starttime, endtime, callback) {
    $('#loading').removeClass('d-none');
    $('#media-nav').addClass('d-none');

    $.ajax({
        url: url + 'getEachMediaNumber',
        type: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, startTime: starttime, endTime: endtime },
        dataType: 'json',
        success: function (data) {
            genMediaNav(data.data);
            callback();
        },
        error: function (e) {
            console.error('getEachMediaNumber failed', e);
        },
    });
}

// 生成媒体导航栏 HTML
function genMediaNav(data) {
    var $nav = $('#media-nav');
    $nav.html('');
    var allNum = 0;

    for (var key in data) {
        if (data[key] !== 0) {
            $nav.append(
                '<li class="nav-item media-nav"><a class="nav-link" href="#">' +
                    '<div class="avatar avatar-s">' +
                        '<img class="rounded-soft" src="assets/img/ico/' + key + '.svg" alt="">' +
                    '</div>' +
                    '<span class="media-tag ms-1">' + key + '</span>' +
                    '<span class="media-num badge badge-soft-success badge-pill ms-1">' + data[key] + '</span>' +
                '</a></li>'
            );
            allNum += data[key];
        }
    }

    // 前置"全部"选项
    $nav.prepend(
        '<li class="nav-item media-nav">' +
            '<a class="nav-link active" href="#">' +
                '<span id="all-media-tag">全部</span>' +
                '<span id="all-media-num" class="badge badge-soft-success badge-pill ms-1">' + allNum + '</span>' +
            '</a>' +
        '</li>'
    );

    $('#loading').addClass('d-none');
    $('#media-nav').removeClass('d-none');
}

// ============================================================
// Excel 下载
// ============================================================

// 今日舆情 Excel 下载
function todayDownloadFromLocal() {
    var stored = JSON.parse(localStorage.getItem('TempData'));
    if (!stored || !stored.todaydata) { return; }
    var todaydata = stored.todaydata;

    var sheetheader = todaydata.todayChartData;
    sheetheader.unshift('媒体');

    var sheetdata = [];
    for (var k = 0; k < todaydata.eachMediaNumber.length; k++) {
        var item = todaydata.eachMediaNumber[k];
        var obj = {};
        for (var i = 0; i < item.length; i++) {
            obj[i + 1] = item[i];
        }
        sheetdata.push(obj);
    }

    var name = '今日舆情数据汇总' + sheetheader[1] + '_to_' + sheetheader[sheetheader.length - 1];
    getExcel(name, sheetheader, sheetdata);
}

// 任意时间段舆情 Excel 下载
function anydayDownloadFromLocal() {
    var stored = JSON.parse(localStorage.getItem('TempData'));
    if (!stored || !stored.anydaydata) { return; }
    var anydaydata = stored.anydaydata;

    var sheetheader = anydaydata.todayChartData;
    sheetheader.unshift('媒体');

    var sheetdata = [];
    for (var k = 0; k < anydaydata.eachMediaNumber.length; k++) {
        var item = anydaydata.eachMediaNumber[k];
        var obj = {};
        for (var i = 0; i < item.length; i++) {
            obj[i + 1] = item[i];
        }
        sheetdata.push(obj);
    }

    var name = '任意时间段舆情数据汇总' + sheetheader[1] + '_to_' + sheetheader[sheetheader.length - 1];
    getExcel(name, sheetheader, sheetdata);
}

// ============================================================
// ECharts 图表初始化
// ============================================================

var tempData = null; // tooltip 触发去重用

// 16 种媒体颜色序列
var MEDIA_COLORS = [
    utils.getColor('info'),
    utils.rgbaColor(utils.getColors().warning, 1),
    utils.getColor('primary'),
    utils.rgbaColor(utils.getColors().primary, 0.8),
    utils.rgbaColor(utils.getColors().primary, 0.6),
    utils.rgbaColor(utils.getColors().danger, 0.8),
    utils.rgbaColor(utils.getColors().danger, 0.6),
    utils.getColor('success'),
    utils.rgbaColor(utils.getColors().info, 0.6),
    utils.rgbaColor(utils.getColors().success, 0.8),
    utils.rgbaColor(utils.getColors().dark, 0.8),
    utils.rgbaColor(utils.getColors().warning, 0.8),
    utils.rgbaColor(utils.getColors().info, 0.8),
    utils.getColor('danger'),
    utils.rgbaColor(utils.getColors().danger, 0.9),
    utils.rgbaColor(utils.getColors().info, 0.6),
];

var echartsLineShareDailyChartInit = function () {
    var $el = document.querySelector('.echart-line-share-daily');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);
    var newdata = dailyList.slice(0, -1);

    // 构建 line series：前 16 个有颜色，其余用默认
    var lineSeries = [];
    var maxLines = newdata.length - 1; // 减去表头行
    for (var i = 0; i < maxLines; i++) {
        lineSeries.push({
            type: 'line',
            smooth: true,
            seriesLayoutBy: 'row',
            emphasis: { focus: 'series' },
            lineStyle: {
                width: 0.8,
                color: MEDIA_COLORS[i] || utils.getColor('primary'),
            },
            symbol: 'none',
        });
    }

    // 饼图数据
    var pieData = getTotalCount(newdata);
    // rich text 样式（饼图标签）
    var labelRich = {
        a: { fontSize: 12, color: utils.getGrays()['600'] },
        b: { fontSize: 8, color: utils.getGrays()['400'] },
        c: {
            height: 16, padding: 2, fontSize: 12, fontWeight: 'bold',
            color: utils.getGrays()['700'],
            backgroundColor: utils.rgbaColor(utils.getColors().info, 0.2),
            borderRadius: 2,
        },
        d: { padding: 1, fontSize: 12, fontWeight: 'bold' },
    };

    var getDefaultOptions = function () {
        return {
            color: MEDIA_COLORS,
            legend: {
                top: 0,
                lineStyle: { opacity: 0 },
                textStyle: { color: utils.getGrays()['700'] },
            },
            tooltip: {
                trigger: 'axis',
                showContent: true,
                axisPointer: { type: 'cross', label: { backgroundColor: '#6a7985' } },
                triggerOn: 'click',
                formatter: function (datas) {
                    // 去重：同一时间点只加载一次新闻列表
                    if (datas[0].axisValue !== tempData) {
                        tempData = datas[0].axisValue;
                        rangeStar = moment().year() + '-' + tempData;
                        rangeOff = moment(rangeStar).add(1, 'days').format('YYYY-MM-DD HH:mm');
                        page = 1;
                        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
                    }
                    // 构建 tooltip
                    var res = datas[0].name + '<br/>';
                    for (var i = 0; i < datas.length - 1; i++) {
                        var pIdx = datas[i].dimensionNames.indexOf(datas[i].seriesName);
                        var marker = datas[i].marker.replace('#fff', datas[i].borderColor);
                        res += marker + datas[i].seriesName + '：' + datas[i].data[pIdx] + '<br/>';
                    }
                    return res;
                },
            },
            toolbox: {
                show: true,
                feature: { dataView: { readOnly: false }, saveAsImage: {} },
                top: 20,
            },
            dataset: { source: newdata },
            xAxis: {
                type: 'category',
                axisLine: { lineStyle: { color: utils.getGrays()['300'] } },
                axisLabel: { color: utils.getGrays()['600'] },
                axisPointer: { lineStyle: { color: utils.getGrays()['300'] } },
            },
            yAxis: {
                gridIndex: 0,
                axisLabel: { color: utils.getGrays()['600'] },
                splitLine: { lineStyle: { color: utils.getGrays()['200'] } },
            },
            series: lineSeries.concat([{
                type: 'pie',
                id: 'pie',
                radius: ['20%', '40%'],
                center: ['50%', '36%'],
                emphasis: { focus: 'data' },
                data: pieData,
                label: {
                    formatter: function (param) {
                        if (param.percent === 0) {
                            return '{b|' + param.name + ' ' + param.data.value + ' ' + param.percent + '%}';
                        }
                        return '{a|' + param.name + '} {d|' + param.data.value + '} {c|' + param.percent + '%}';
                    },
                    rich: labelRich,
                },
                labelLine: {},
            }]),
            grid: {
                right: 10, left: 5, bottom: 5,
                top: '55%',
                containLabel: true,
            },
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);

    // axis pointer 移动时动态更新饼图数据
    chart.on('updateAxisPointer', function (event) {
        var xAxisInfo = event.axesInfo[0];
        if (!xAxisInfo) { return; }

        var dimension = xAxisInfo.value + 1;
        chart.setOption({
            series: {
                id: 'pie',
                data: getTotalCount(newdata),
                label: {
                    formatter: function (param) {
                        if (param.percent === 0) {
                            return '{b|' + param.name + ' ' + param.data.value + ' ' + param.percent + '%}';
                        }
                        return '{a|' + param.name + '} {d|' + param.data.value + '} {c|' + param.percent + '%}';
                    },
                    rich: labelRich,
                },
                encode: { value: dimension, tooltip: dimension },
            },
        });
    });

    // 点击饼图 → 按媒体筛选新闻
    chart.on('click', function (param) {
        if (param.percent === 0) { return; }
        page = 1;
        media = param.name;
        rangeStar = moment().year() + '-' + dailyList[0][param.encode.value[0]];
        rangeOff = moment(rangeStar).add(timeSpanNumber, timeRangeType).format('YYYY-MM-DD HH:mm');
        if (media !== '所有') {
            dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
        }
    });
};

// 计算饼图数据：每个平台的总数据量
function getTotalCount(newdata) {
    var totalData = [];
    var len = newdata.length;
    var columns = newdata[1].length;
    for (var i = 1; i < len; i++) {
        var sum = 0;
        for (var j = 1; j < columns; j++) {
            sum += Number(newdata[i][j]);
        }
        totalData.push({ name: newdata[i][0], value: sum });
    }
    return totalData;
}
