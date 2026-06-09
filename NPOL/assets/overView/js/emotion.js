// ============================================================
// 情感分析模块 — 数据获取 & 图表初始化
// 依赖：jQuery, ECharts, utils, docReady, echartSetOption, getPosition
// ============================================================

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
// token: 令牌
// starttime: 开始时间
// endtime: 结束时间
function getModMediaNumberByTime(token, starttime, endtime) {
    $.ajax({
        url: url + 'getModMediaNumberByTime',
        type: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: { token: token, startTime: starttime, endTime: endtime },
        dataType: 'json',
        success: function (data) {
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
// token: 令牌
// starttime/endtime: 起止时间
// timeType: 0:分钟, 1:小时, 2:天, 3:月
// spanNumber: 时间间隔
function getModTrendByTime(token, starttime, endtime, timeType, spanNumber) {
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

// 各媒体数量分布 — 饼图
function echartsPieChartInit1(data) {
    var $el = document.querySelector('.echart-pie-chart-example-medianum');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);

    // 平台与颜色的映射
    var platformColors = {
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

    // 点击图表中的媒体项 → 筛选新闻列表
    chart.on('click', function (param) {
        media = param.data.name;
        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
    });

    // 响应式半径调整
    utils.resize(function () {
        chart.setOption({
            series: [{ radius: window.innerWidth < 530 ? '45%' : '60%' }],
        });
    });
}

// 情感分类分布 — 环形图
function echartsDoughnutChartInit1(data, emotionNum) {
    var $el = document.querySelector('.echart-doughnut-chart-example-mod');
    if (!$el) { return; }

    var userOptions = utils.getData($el, 'options');
    var chart = window.echarts.init($el);

    // 情感名称与颜色映射
    var emotionMap = [
        { name: '正面', color: utils.getColor('primary'), value: emotionNum[0] },
        { name: '偏正面', color: utils.getColor('info'), value: emotionNum[1] },
        { name: '中立', color: utils.rgbaColor(utils.getColors().success, 0.8), value: emotionNum[2] },
        { name: '偏负面', color: utils.getColor('warning'), value: emotionNum[3] },
        { name: '负面', color: utils.getColor('danger'), value: emotionNum[4] },
    ];

    // 情感索引 → 筛选参数映射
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
            toolbox: {
                show: true,
                feature: { dataView: { readOnly: false }, saveAsImage: {} },
                top: 20,
            },
            series: [{
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '50%'],
                avoidLabelOverlap: false,
                label: { show: false, position: 'center' },
                labelLine: { show: false },
                data: emotionMap.map(function (item) {
                    return { value: item.value, name: item.name, itemStyle: { color: item.color } };
                }),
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

    // 点击环形图 → 查看该情感下各媒体的分布
    chart.on('click', function (param) {
        var mediaNums = mediaOfOneEmotion(data, param.dataIndex);
        docReady(echartsPieChartInit1(mediaNums));

        var filter = emotionFilterMap[param.dataIndex] || { emotion: 2, className: 'badge badge-soft-secondary', label: '全部' };
        emotion = filter.emotion;
        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

        var $badge = $('#mediaNumOfEmotion');
        $badge.html(filter.label);
        $badge.removeClass();
        $badge.addClass(filter.className);
    });
}

// 舆情情感趋势变化 — 堆叠折线图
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
    var emotionClickMap = {
        '负面': -1, '偏负面': -1,
        '中立': 0,
        '偏正面': 1, '正面': 1,
    };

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
                axisPointer: {
                    type: 'cross',
                    label: { backgroundColor: '#6a7985' },
                },
                formatter: function (datas) {
                    // 点击时触发新闻列表筛选
                    var rangeStar1 = datas.name;
                    var rangeOff1 = moment(rangeStar1).add(1, 'days').format('YYYY-MM-DD HH:mm');
                    emotion = emotionClickMap[datas.seriesName] != null ? emotionClickMap[datas.seriesName] : 2;
                    media = '';
                    dataNewsList(token, rangeStar1, rangeOff1, emotion, media, page, newsNum);

                    // 构建 tooltip 内容
                    var res = datas[0].name + '<br/>';
                    for (var i = 0; i < datas.length; i++) {
                        var platformIndex = datas[i].dimensionNames.indexOf(datas[i].seriesName);
                        var marker = datas[i].marker.replace('#fff', datas[i].borderColor);
                        res += marker + datas[i].seriesName + '：' + datas[i].data[platformIndex] + '<br/>';
                    }
                    return res;
                },
            },
            toolbox: {
                show: true,
                feature: { dataView: { readOnly: false }, saveAsImage: {} },
            },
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

    chart.on('click', function (param) {
        console.log(param);
    });
}
