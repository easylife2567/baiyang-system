// ============================================================
// 情感分析模块（带交互） — 数据获取 & 图表初始化 & Excel 下载
// 依赖：jQuery, ECharts, utils, docReady, echartSetOption, getPosition, ExportJsonExcel
// ============================================================

// 全局缓存：最近一次情感数据，供图表重置、下载使用
var allEmotionList = [];

// 替换容器内加载动画为错误提示
function showLoadError(selector) {
    var $el = $(selector);
    if ($el.length) {
        $el.html('<div class="d-flex justify-content-center align-items-center text-400 fs--1" style="min-height:60px">加载失败</div>');
    }
}

// ============================================================
// 数据获取
// ============================================================

// 获取各媒体情感占比数据
function getModMediaNumberByTime(token, starttime, endtime) {
    $.ajax({
        url: url + 'getModMediaNumberByTime',
        type: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, startTime: starttime, endTime: endtime },
        dataType: 'json',
        success: function (data) {
            allEmotionList = data['data'];
            var emotionNum = emotioOfAllMedia(data['data']);
            var mediaNums = mediaOfAllEmotion(data['data']);
            docReady(echartsDoughnutChartInit1(data['data'], emotionNum));
            docReady(echartsPieChartInit1(mediaNums));
        },
        error: function (e) {
            console.error('getModMediaNumberByTime failed', e);
            showLoadError('.echart-doughnut-chart-example-mod');
            showLoadError('.echart-pie-chart-example-medianum');
        },
    });
}

// 重置媒体占比图（回到全媒体视图）
$('#reloadMediaChart').click(function () {
    var mediaNums = mediaOfAllEmotion(allEmotionList);
    docReady(echartsPieChartInit1(mediaNums));
    var $badge = $('#mediaNumOfEmotion');
    $badge.html('全部');
    $badge.removeClass();
    $badge.addClass('badge badge-soft-secondary');
});

// 重置情感图（回到全情感视图）
$('#reloadEmotionChart').click(function () {
    var emotionNum = emotioOfAllMedia(allEmotionList);
    docReady(echartsDoughnutChartInit1(allEmotionList, emotionNum));
    var $badge = $('#emotionNumOfMeida');
    $badge.html('全部');
    $badge.removeClass();
    $badge.addClass('badge badge-soft-secondary');
});

// 计算总情感占比（正面/偏正面/中立/偏负面/负面）
function emotioOfAllMedia(data) {
    var emotionNum = [0, 0, 0, 0, 0];
    Object.keys(data).forEach(function (key) {
        for (var i = 0; i < 5; i++) {
            emotionNum[i] += parseInt(data[key][i + 1]);
        }
    });
    return emotionNum;
}

// 计算总媒体占比（按媒体聚合）
function mediaOfAllEmotion(data) {
    var mediaNums = {};
    Object.keys(data).forEach(function (key) {
        var totalNum = 0;
        for (var i = 0; i < 5; i++) {
            totalNum += parseInt(data[key][i + 1]);
        }
        mediaNums[data[key][0]] = totalNum;
    });
    return mediaNums;
}

// 计算对应情感的各项媒体数量
function mediaOfOneEmotion(data, index) {
    var mediaNums = {};
    Object.keys(data).forEach(function (key) {
        mediaNums[data[key][0]] = data[key][1 + index];
    });
    return mediaNums;
}

// 获取情感趋势数据（按任意时间区间）
function getModTrendByTime(token, starttime, endtime, timeType, spanNumber) {
    var tempData = {};
    window.localStorage.removeItem('TempDatetrendAnyday');

    $.ajax({
        url: url + 'getModTrendByTime',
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
            tempData.dataLineChart = data.data;
            localStorage.setItem('TempDatetrendAnyday', JSON.stringify(tempData));

            var days_list = data['data']['todayChartData'];
            var data_list = data['data']['eachEmotionNumber'];
            docReady(emotionStackedLineChartInit(days_list, data_list));
        },
        error: function (e) {
            console.error('getModTrendByTime failed', e);
            showLoadError('.echart-traffic-channels-emotionchange');
        },
    });
}

// 获取情感趋势数据（今日模式，基于时间范围计算起止时间）
function getModTrendByTimeToday(token, timeRange, rangeType, timeType, spanNumber) {
    var endtime = moment().format('YYYY-MM-DD HH:mm');
    var starttime = moment().subtract(timeRange, rangeType).format('YYYY-MM-DD HH:mm');
    var tempData = {};
    window.localStorage.removeItem('TempDatetrendToday');

    // 同时刷新情感占比数据
    getModMediaNumberByTime(token, starttime, endtime);

    $.ajax({
        url: url + 'getModTrendByTime',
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
            tempData.dataLineChart = data.data;
            localStorage.setItem('TempDatetrendToday', JSON.stringify(tempData));

            media = ''; // 重置媒体筛选
            var days_list = data['data']['todayChartData'];
            var data_list = data['data']['eachEmotionNumber'];
            // 时间格式化：截取月-日部分
            for (var i = 0; i < days_list.length; i++) {
                days_list[i] = days_list[i].slice(5);
            }
            docReady(emotionStackedLineChartInit(days_list, data_list));
        },
        error: function (e) {
            console.error('getModTrendByTimeToday failed', e);
            showLoadError('.echart-traffic-channels-emotionchange');
        },
    });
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

// ============================================================
// ECharts 图表初始化
// ============================================================

// 各媒体数量分布 — 饼图（支持点击下钻到情感分布）
function echartsPieChartInit1(data) {
    var $el = document.querySelector('.echart-pie-chart-example-medianum');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);

    // 平台与颜色的映射
    var platformColors = {
        '知乎': utils.rgbaColor(utils.getColors().warning, 1),
        '快手': utils.rgbaColor(utils.getColors().warning, 1),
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
    };

    var getDefaultOptions = function () {
        return {
            legend: {
                left: 'center',
                data: ['微博', '知乎', '百度全网', '百度新闻', '百家号', '百度贴吧', '微信', '豆瓣', '抖音', '快手', '今日头条', 'B站'],
            },
            toolbox: {
                show: true,
                feature: { dataView: { readOnly: false }, saveAsImage: {} },
                top: 20,
            },
            title: { text: '各媒体分布占比', left: 'center', top: 'bottom' },
            series: [{
                type: 'pie',
                radius: window.innerWidth < 530 ? '35%' : '55%',
                label: { color: utils.getGrays()['700'] },
                center: ['50%', '50%'],
                data: Object.keys(platformColors).map(function (name) {
                    return { value: data[name], name: name, itemStyle: { color: platformColors[name] } };
                }),
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: utils.rgbaColor(utils.getGrays()['600'], 0.5),
                    },
                },
            }],
            tooltip: {
                trigger: 'item',
                formatter: '{b} : {c} ({d}%)',
                padding: [7, 10],
                backgroundColor: utils.getGrays()['100'],
                borderColor: utils.getGrays()['300'],
                textStyle: { color: utils.getColors().dark },
                borderWidth: 1,
                transitionDuration: 0,
                axisPointer: { type: 'none' },
            },
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);

    // 点击媒体 → 下钻到该媒体的情感分布
    chart.off('click');
    chart.on('click', function (param) {
        var $badge = $('#mediaNumOfEmotion');
        if ($badge.html() !== '全部') {
            return; // 已经在下钻状态，需要先重置
        }

        var media = param.data.name;
        // 从全局缓存中提取该媒体的情感数据
        var clickData = [];
        for (var i = 0; i < allEmotionList.length; i++) {
            if (allEmotionList[i][0] === media) {
                var row = allEmotionList[i];
                for (var j = 1; j < row.length; j++) {
                    clickData.push(row[j]);
                }
                break;
            }
        }
        docReady(echartsDoughnutChartInit1(param.data, clickData));

        // 更新徽章
        $('#emotionNumOfMeida').html(media);
        $('#emotionNumOfMeida').removeClass();
        $('#emotionNumOfMeida').addClass('badge badge-soft-success');

        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
    });

    // 响应式半径
    utils.resize(function () {
        chart.setOption({ series: [{ radius: window.innerWidth < 530 ? '45%' : '60%' }] });
    });
}

// 情感分类分布 — 环形图（支持点击下钻到媒体分布）
function echartsDoughnutChartInit1(data, emotionNum) {
    var $el = document.querySelector('.echart-doughnut-chart-example-mod');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);

    // 情感与筛选参数映射
    var emotionFilterMap = {
        0: { emotion: 1, className: 'badge badge-soft-primary', label: '正面' },
        1: { emotion: 1, className: 'badge badge-soft-info', label: '偏正面' },
        2: { emotion: 0, className: 'badge badge-soft-success', label: '中立' },
        3: { emotion: -1, className: 'badge badge-soft-warning', label: '偏负面' },
        4: { emotion: -1, className: 'badge badge-soft-danger', label: '负面' },
    };

    var getDefaultOptions = function () {
        return {
            legend: { left: 'center', top: 'top', textStyle: { color: utils.getGrays()['600'] } },
            title: { text: '情感倾向占比', left: 'center', top: 'bottom' },
            toolbox: { show: true, feature: { dataView: { readOnly: false }, saveAsImage: {} }, top: 20 },
            series: [{
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '50%'],
                avoidLabelOverlap: false,
                label: { show: false, position: 'center' },
                labelLine: { show: false },
                data: [
                    { value: emotionNum[0], name: '正面', itemStyle: { color: utils.getColor('primary') } },
                    { value: emotionNum[1], name: '偏正面', itemStyle: { color: utils.getColor('info') } },
                    { value: emotionNum[2], name: '中立', itemStyle: { color: utils.rgbaColor(utils.getColors().success, 0.8) } },
                    { value: emotionNum[3], name: '偏负面', itemStyle: { color: utils.getColor('warning') } },
                    { value: emotionNum[4], name: '负面', itemStyle: { color: utils.getColor('danger') } },
                ],
            }],
            tooltip: {
                trigger: 'item',
                padding: [7, 10],
                backgroundColor: utils.getGrays()['100'],
                borderColor: utils.getGrays()['300'],
                textStyle: { color: utils.getColors().dark },
                borderWidth: 1,
                transitionDuration: 0,
                axisPointer: { type: 'none' },
            },
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);

    // 点击情感 → 查看该情感下的媒体分布
    chart.off('click');
    chart.on('click', function (param) {
        var $badge = $('#emotionNumOfMeida');
        if ($badge.html() !== '全部') {
            return; // 已经在下钻状态
        }

        var mediaNums = mediaOfOneEmotion(data, param.dataIndex);
        docReady(echartsPieChartInit1(mediaNums));

        var filter = emotionFilterMap[param.dataIndex] || { emotion: 2, className: 'badge badge-soft-secondary', label: '全部' };
        dataNewsList(token, rangeStar, rangeOff, filter.emotion, media, page, newsNum);

        var $mediaBadge = $('#mediaNumOfEmotion');
        $mediaBadge.html(filter.label);
        $mediaBadge.removeClass();
        $mediaBadge.addClass(filter.className);
    });
}

// 舆情情感趋势变化 — 堆叠折线图（支持点击时间点筛选新闻）
function emotionStackedLineChartInit(days_list, data_list) {
    var $el = document.querySelector('.echart-traffic-channels-emotionchange');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);

    // 各情感系列的配置
    var emotionSeries = [
        { name: '正面', color: utils.getColor('primary') },
        { name: '偏正面', color: utils.getColor('info') },
        { name: '中立', color: utils.getColor('success') },
        { name: '偏负面', color: utils.getColor('warning') },
        { name: '负面', color: utils.getColor('danger') },
    ];

    // 情感名称 → 筛选值映射
    var emotionClickMap = { '负面': -1, '偏负面': -1, '中立': 0, '偏正面': 1, '正面': 1 };

    var getDefaultOptions = function () {
        return {
            tooltip: {
                trigger: 'axis',
                padding: [7, 10],
                backgroundColor: utils.getGrays()['100'],
                borderColor: utils.getGrays()['300'],
                textStyle: { color: utils.getColors().dark },
                borderWidth: 1,
                transitionDuration: 0,
                position: function (pos, params, dom, rect, size) {
                    return getPosition(pos, params, dom, rect, size);
                },
                axisPointer: { type: 'cross', label: { backgroundColor: '#6a7985' } },
                formatter: function (datas) {
                    // 点击触发新闻筛选
                    var rangeStar1 = datas.name;
                    var rangeOff1 = moment(rangeStar1).add(1, 'days').format('YYYY-MM-DD HH:mm');
                    emotion = emotionClickMap[datas.seriesName] != null ? emotionClickMap[datas.seriesName] : 2;
                    media = '';
                    dataNewsList(token, rangeStar1, rangeOff1, emotion, media, page, newsNum);

                    // 构建 tooltip
                    var res = datas[0].name + '<br/>';
                    for (var i = 0; i < datas.length; i++) {
                        var platformIndex = datas[i].dimensionNames.indexOf(datas[i].seriesName);
                        var marker = datas[i].marker.replace('#fff', datas[i].borderColor);
                        res += marker + datas[i].seriesName + '：' + datas[i].data[platformIndex] + '<br/>';
                    }
                    return res;
                },
            },
            toolbox: { show: true, feature: { dataView: { readOnly: false }, saveAsImage: {} } },
            xAxis: {
                type: 'category',
                data: days_list,
                boundaryGap: false,
                axisLine: { lineStyle: { color: utils.getGrays()['300'], type: 'solid' } },
                axisTick: { show: false },
                axisLabel: { color: utils.getGrays()['400'], margin: 6 },
                splitLine: { show: false },
            },
            yAxis: {
                type: 'value',
                splitLine: { lineStyle: { color: utils.getGrays()['200'] } },
                boundaryGap: false,
                axisLabel: { show: true, color: utils.getGrays()['400'], margin: 15 },
                axisTick: { show: false },
                axisLine: { show: false },
            },
            series: emotionSeries.map(function (s, idx) {
                return {
                    name: s.name,
                    type: 'line',
                    symbolSize: 6,
                    itemStyle: { color: utils.getGrays().white, borderColor: s.color, borderWidth: 2 },
                    areaStyle: { color: utils.rgbaColor(s.color, 0.3) },
                    lineStyle: { color: s.color },
                    symbol: 'circle',
                    stack: 'product',
                    data: data_list[idx],
                };
            }),
            grid: { right: 10, left: 5, bottom: 5, top: 8, containLabel: true },
        };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);

    // 通过像素坐标反查点击的数据点（比 tooltip formatter 更精确）
    chart.getZr().on('click', function (param) {
        var pointInPixel = [param.offsetX, param.offsetY];
        if (!chart.containPixel('grid', pointInPixel)) { return; }

        var xIndex = chart.convertFromPixel({ seriesIndex: 0 }, pointInPixel)[0];
        var startTime, endTime;

        if (dayOrAnyday) {
            // 今日模式：根据 emotionTimeClick 决定时间跨度
            endTime = moment().year() + '-' + days_list[xIndex];
            if (emotionTimeClick === 6) {
                startTime = moment(endTime).subtract(30, 'minutes').format('YYYY-MM-DD HH:mm');
            } else if (emotionTimeClick === 12) {
                startTime = moment(endTime).subtract(1, 'hours').format('YYYY-MM-DD HH:mm');
            } else if (emotionTimeClick === 24) {
                startTime = moment(endTime).subtract(2, 'hours').format('YYYY-MM-DD HH:mm');
            }
        } else {
            // 任意天模式：往前推一天
            endTime = moment(days_list[xIndex]).format('YYYY-MM-DD HH:mm:ss');
            startTime = moment(endTime).subtract(1, 'days').format('YYYY-MM-DD HH:mm:ss');
        }

        dataNewsList(token, startTime, endTime, emotion, media, page, newsNum);
        rangeStar = startTime;
        rangeOff = endTime;
    });
}

// ============================================================
// Excel 下载
// ============================================================

// 媒体情感数据下载（今日）
function downloadMeidaChartToday() {
    var sheetheader = ['媒体', '1', '0.5', '0', '-0.5', '-1'];
    var sheetdata = [];
    for (var i = 0; i < allEmotionList.length; i++) {
        sheetdata.push(allEmotionList[i]);
    }
    getExcel('媒体情感' + moment().format('YYYY-MM-DD HH:mm'), sheetheader, sheetdata);
}

// 媒体情感数据下载（任意天）
function downloadMeidaChartAnyday() {
    var sheetheader = ['媒体', '1', '0.5', '0', '-0.5', '-1'];
    var sheetdata = [];
    for (var i = 0; i < allEmotionList.length; i++) {
        sheetdata.push(allEmotionList[i]);
    }
    getExcel('媒体情感' + startRecord + '_to_' + endRecord, sheetheader, sheetdata);
}

// 趋势图数据下载（今日）
function downloadLineChartToday() {
    var stored = JSON.parse(localStorage.getItem('TempDatetrendToday'));
    if (!stored) { return; }
    var dataLineChart = stored.dataLineChart;

    var sheetheader = dataLineChart.todayChartData;
    sheetheader.unshift('五度情感值');

    var sheetdata = [];
    var count = 0;
    for (var i = 0; i < dataLineChart.eachEmotionNumber.length; i++) {
        var obj = dataLineChart.eachEmotionNumber[i];
        obj.unshift(1 - count * 0.5);
        count++;
        sheetdata.push(obj);
    }

    var nameString = '舆情变换趋势_' + sheetheader[1] + '_to_' + sheetheader[sheetheader.length - 1];
    getExcel(nameString, sheetheader, sheetdata);
}

// 趋势图数据下载（任意天）
function downloadLineChartAnyday() {
    var stored = JSON.parse(localStorage.getItem('TempDatetrendAnyday'));
    if (!stored) { return; }
    var dataLineChart = stored.dataLineChart;

    var sheetheader = dataLineChart.todayChartData;
    sheetheader.unshift('五度情感值');

    var sheetdata = [];
    var count = 0;
    for (var i = 0; i < dataLineChart.eachEmotionNumber.length; i++) {
        var obj = dataLineChart.eachEmotionNumber[i];
        obj.unshift(1 - count * 0.5);
        count++;
        sheetdata.push(obj);
    }

    var nameString = '舆情变换趋势_' + sheetheader[1] + '_to_' + sheetheader[sheetheader.length - 1];
    getExcel(nameString, sheetheader, sheetdata);
}
