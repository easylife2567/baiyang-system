// 获得一天各媒体的的数据，生成预警预警模块和各媒体今日舆情占比
// token：token
// oneDate：那一天，今日"todayDate"，昨日"yesterdayDate"
// 日期：YYYY-MM-DD
function getOneDayData(token, oneDate) {
    $.ajax({
        url: url + 'getOneDayAllInfoNumber', //获取验证码,
        type: 'post',
        dataType: 'json',

        data: {
            token: token,
            oneday: oneDate,
        },
        success: function (data) {
            //成功执行的方法
            DataWarning(data['data']);
            console.log(data['data']);
        },
        error: function () {},
    });
}

// 数据预警模块生成
// data:今日各媒体数据
function DataWarning(data) {
    $('#todayDate').html('');
    // console.log(data)
    var warningCount = 0;
    Object.keys(data).forEach(function (key) {
        // console.log(data)
        // 颜色标记
        var type = 'bg-success';
        if (data[key] < 1) {
            console.log(key);
            type = 'bg-danger';
            warningCount += 1;
        }
        var dataItems =
            '<div class="d-flex flex-between-center mb-1"><div class="d-flex align-items-center"><span class="dot ' +
            type +
            '"></span><span class="fw-semi-bold">' +
            key +
            '</span></div><div  style="margin-right: 15px">' +
            data[key] +
            '</div></div>';
        $('#todayDate').append(dataItems);
        $('#dataWarning').html(warningCount + '处异常');
    });
}

var todayTimeAxis;
var todayDataPlie;
var dataTotal;
var weekTimeAxis;
var weekData;

// 生成今日舆情总量图表
function todayDataTotal(token, day) {
    $.ajax({
        url: url + 'getDayNumber', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',

        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
            day: day,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数
            todayDataTotalDeal(data);
            docReady(echartsOverViewTodayTotalChartInit);
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}

// 处理今日数据总量数据
function todayDataTotalDeal(data) {
    todayTimeAxis = data['data']['timeData'];
    todayDataPlie = data['data']['dayNumber'];
    console.log(todayDataPlie);
    // 计算今日数据总量
    dataTotal = sum(todayDataPlie);
    // console.log(dataTotal);
    $('#todayDataTotal').html(dataTotal + '');
}

// 生成生成一周数据总量图表
function weekDataTotal(token) {
    $.ajax({
        url: url + 'getWeekNumber', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',

        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数
            console.log('生成生成一周数据总量图表');
            console.log(data);
            weekDataTotalDeal(data);
            docReady(echartsOverViewLastWeekChartInit);
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}
// 处理一周数据总量数据
function weekDataTotalDeal(data) {
    weekTimeAxis = data['data']['timeData'];
    weekData = data['data']['WeekdayNumber'];
    // console.log(weekData);
    // 计算今日数据总量
    dataTotal = data['data']['totalNumbe'];

    $('#weekDataTotal').html(dataTotal + '');
}

// 求和函数
function sum(arr) {
    var len = arr.length;
    if (len == 0) {
        return 0;
    } else if (len == 1) {
        return parseInt(arr[0]);
    } else {
        return parseInt(arr[0]) + sum(arr.slice(1));
    }
}

// 今日话题
// 获取任意时间段舆情数据的函数
// token:令牌
// starttime:开始时间；
// endtime:结束时间；
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔
// keywords默认为空
function getTrendByKeywords(token, starttime, endtime, timeType, spanNumber, keywords) {
    $.ajax({
        url: url + 'getTrendByKeywords', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
            MinuteHourDayMonth: timeType,
            SpanNumber: spanNumber,
            keywords: keywords,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数
            var timeline = data.data.todayChartData;
            timeline.unshift('时间');
            var MediaNumber = data.data.eachMediaNumber;
            var source = [];
            source.push(timeline);

            // 去除为0的数
            for (let i = 0; i < MediaNumber.length; i++) {
                if (MediaNumber[i][6] == '0') {
                    continue;
                }
                source.push(MediaNumber[i]);
            }
            console.log(source);

            docReady(echartsLineShareDatasetChartInit(source));
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}

// 数据趋势
// 获取今日和昨日的数据趋势
// token:令牌
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔
var dataTrendList = [];
function getTrendByTodayAndYestoday(token, timeType, spanNumber) {
    // var TempDatetrendData = {};
    // // 清空localStorage中TempData数据
    // window.localStorage.removetrendItem("TempDatetrendData");
    $.ajax({
        url: url + 'getTrendByTodayAndYestoday', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
            MinuteHourDayMonth: timeType,
            SpanNumber: spanNumber,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数

            console.log('获取今日和昨日的数据趋势');
            console.log(data);

            // TempDatetrendData.dataLineChart = data.data;
            // localStorage.setItem("TempDatetrendData", JSON.stringify(TempDatetrendData));
            // var days_list = data["data"]["todayChartData"];
            // var data_list = data["data"]["eachEmotionNumber"];

            var dayData = data.data.eachMediaNumber;
            var todayData = dayData[0];
            todayData[0] = '0';
            var yesterdayData = dayData[1];
            yesterdayData[0] = '0';
            $('#nowDataNum').html(':' + todayData[todayData.length - 1]);
            $('#yesDataNum').html(':' + yesterdayData[yesterdayData.length - 1]);
            console.log('0000000');
            dataTrendList = data['data'];
            console.log(dataTrendList);

            docReady(totalSalesEcommerce(todayData, yesterdayData));
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}
//数据趋势Excel下载
function downloadDataTrend() {
    //设置表头
    sheetheader = dataTrendList.todayChartData;
    sheetheader.unshift('时间');
    // sheetheader = ["名称"]

    //将表格体设置为对象，注意对象的第一个key不能为0，可能会导致错误
    sheetdata = [];
    console.log('111111');

    // for (var item of dataTrendList.eachMediaNumber[0]) {
    //     // let obj = {};
    //     // obj[1] = item;
    //     // obj[2] = dataTrendList[item];
    //     // sheetdata.push(obj);
    //     console.log(item);
    //   }
    let obj = {};
    obj[1] = '中传';
    for (let i = 1; i < dataTrendList.eachMediaNumber[0].length; i++) {
        obj[i + 1] = dataTrendList.eachMediaNumber[0][i];
    }
    console.log('5555555');
    console.log(obj);
    sheetdata.push(obj);
    let obj1 = {};
    obj1[1] = '中国传媒大学';
    for (let i = 1; i < dataTrendList.eachMediaNumber[1].length; i++) {
        obj1[i + 1] = dataTrendList.eachMediaNumber[1][i];
    }
    sheetdata.push(obj1);

    console.log(sheetheader);
    console.log(sheetdata);

    let fileName = '数据趋势' + startRecord + '_to_' + endRecord;
    getExcel(fileName, sheetheader, sheetdata);
}

// 获取各媒体情感占比
// token:令牌
// starttime:开始时间；
// endtime:结束时间；

function getModMediaNumberByTime(token, starttime, endtime) {
    //情感分析
    var TempDataplatformTrend = {};
    // 清空localStorage中TempData数据
    window.localStorage.removeItem('TempDataplatformTrend');
    $.ajax({
        url: url + 'getModMediaNumberByTime', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数
            console.log(data);
            console.log('kankan');
            TempDataplatformTrend.dataChart = data.data;
            localStorage.setItem('TempDataplatformTrend', JSON.stringify(TempDataplatformTrend));

            // var ModMeidia = [];
            // for(var i = 0 ; i < data.data.length(); i++){
            //     var list = []
            // }
            var newArray = data.data[0].map(function (col, i) {
                return data.data.map(function (row) {
                    return row[i];
                });
            });
            console.log(newArray);
            docReady(echartsHorizontalStackedChartInit(newArray));
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}

//情感分析Excel下载

function downloadModMedia() {
    console.log('点击下载');
    var dataChart = JSON.parse(localStorage.getItem('TempDataplatformTrend')).dataChart;
    console.log(dataChart[0]);
    sheetheader = ['媒体', '正面', '偏正面', '中立', '偏负面', '负面'];
    sheetdata = [];
    for (var j = 0; j < dataChart.length; j++) {
        let obj = {};
        for (var i = 0; i < dataChart[j].length; i++) {
            obj[i + 1] = dataChart[j][i]; //key从1开始
        }
        sheetdata.push(obj);
    }
    console.log('sheetdata', sheetdata);
    console.log(sheetheader);

    // 格式必须完全正确
    var nameString = '媒体分析';
    getExcel(nameString, sheetheader, sheetdata);
}

// 媒体分类
// 获取时间段内各媒体的信息总数，借助getTrendByTime实现
// token:令牌
// starttime:开始时间；
// endtime:结束时间；
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔

var platformList = [];
function meidaClassify(token, starttime, endtime, timeType, spanNumber) {
    //平台占比
    $.ajax({
        url: url + 'getEachMediaNumber', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数
            console.log(data);
            console.log('hhhhhhhh');
            platformList = data['data'];
            console.log(platformList);
            var mediaList = [];
            var allNums = 0;

            console.log(allNums);
            console.log(mediaList);

            //平台占比
            // var mediaData = {}
            // for(var j = 0; j< mediaList.length;j++){

            //     mediaData[mediaList[j][0]] = mediaList[j][1]
            // }
            // console.log(mediaData)
            docReady(echartsPieEdgeAlignChartInit(data.data));

            // 动态生成媒体列表，按数量排序
            $('#mediaClassify').html('');
            mediaList = bubble(mediaList);
            console.log(mediaList);
            for (var i = 0; i < mediaList.length; i++) {
                var num = mediaList[i][1];
                var pr = ((num / allNums) * 100).toFixed(1);
                var color = 'success';
                if (pr < 0.1) {
                    color = 'danger';
                } else if (pr < 2) {
                    color = 'warning';
                }
                var addList =
                    '<div class="d-flex align-items-center position-relative mb-3 mt-1"><img class="d-flex align-self-center me-2" src="./assets/img/ico/' +
                    mediaList[i][0] +
                    '.svg" alt="" width="30" /><div class="flex-1 "><h6 class="mb-0 fw-semi-bold"><a class="stretched-link text-900" href="#">' +
                    mediaList[i][0] +
                    '</a></h6><p class="text-500 fs--2 mb-0">' +
                    mediaList[i][1] +
                    '</p></div><span class="badge badge-soft-' +
                    color +
                    '">' +
                    pr +
                    '%数量占比</span></div>';
                $('#mediaClassify').append(addList);
            }
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}
//平台占比Excel下载
function downloadPlatform() {
    //设置表头
    sheetheader = ['媒体', '数量'];

    //将表格体设置为对象，注意对象的第一个key不能为0，可能会导致错误
    sheetdata = [];
    console.log('111111');

    for (var item in platformList) {
        let obj = {};
        obj[1] = item;
        obj[2] = platformList[item];
        sheetdata.push(obj);
    }

    console.log(sheetheader);
    console.log(sheetdata);

    let fileName = '平台占比' + startRecord + '_to_' + endRecord;
    getExcel(fileName, sheetheader, sheetdata);
}

// 二维数组排序
function bubble(arr) {
    var i, j, d;
    for (i = 0; i < arr.length; i++) {
        for (j = 0; j < arr.length; j++) {
            if (parseInt(arr[i][1]) > parseInt(arr[j][1])) {
                d = arr[j];
                arr[j] = arr[i];
                arr[i] = d;
            }
        }
    }
    return arr;
}

// 实时信息
function getSpanTimeTop10MediaInfo(token, starttime, endtime) {
    $.ajax({
        url: url + 'getSpanTimeTop10MediaInfo', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
            startDay: starttime,
            endDay: endtime,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数

            var news = data.data;
            // console.log(news)
            // console.log(news[0].platform)
            $('#timeNews10').html('');
            for (var i = 0; i < news.length; i++) {
                var text;
                if (news[i].title == '') {
                    text = news[i].text;
                } else {
                    text = news[i].title;
                }

                var list = `
                <div class="row g-3 mb-2 pb-2 border-bottom hover-bg-100 transition-base rounded-2 p-1" style="cursor: pointer;">
                    <div class="col-12">
                        <div class="d-flex align-items-center mb-1">
                            <div class="avatar avatar-s me-2">
                                <img class="rounded-soft" src="assets/img/ico/${news[i].platform}.svg" alt="${news[i].platform}">
                            </div>
                            <span class="fw-semi-bold text-900 fs--1">${news[i].platform}</span>
                            <span class="ms-auto text-500 fs--2">${news[i].pubTime}</span>
                        </div>
                        <p class="fs--1 text-700 mb-1" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; line-height: 1.5;">
                            ${text}
                        </p>
                        <div class="text-end">
                            <a class="fs--2 text-primary fw-semi-bold" href="#">详细 <span class="fas fa-angle-right ms-1" data-fa-transform="down-1"></span></a>
                        </div>
                    </div>
                </div>`;

                $('#timeNews10').append(list);
            }
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}

function timeSet(dayNums, dayType) {
    if (dayType == 'hours') {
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
        url: url + 'getYujing', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数

            console.log('预警');
            console.log(data);
            var warningData;
            var warningList = data.data.wordFreq;
            $('#daily-warning-total').html(data.data.total);
            var chartData = [];
            for (let i in warningList) {
                chartData.push({ value: warningList[i], name: i });
                warningData =
                    ' <div class="d-flex flex-between-center mb-1"><div class="d-flex align-items-center"><span class="dot bg-success"></span><span class="fw-semi-bold">' +
                    i +
                    '</span></div><div style="margin-right: 7px">' +
                    warningList[i] +
                    '</div></div>';
                $('#daily-warning').append(warningData);
            }
            console.log(chartData);
            docReady(marketShareInit(chartData));
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}

// 舆情预警
function getYujingZhongda(token, starttime, endtime) {
    $.ajax({
        url: url + 'getYujingZhongda', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数

            console.log('预警');
            console.log(data);
            var warningData;
            var warningList = data.data.wordFreq;
            $('#zhongda-warning-total').html(data.data.total);
            var chartData = [];
            for (let i in warningList) {
                chartData.push({ value: warningList[i], name: i });
                warningData =
                    ' <div class="d-flex flex-between-center mb-1"><div class="d-flex align-items-center"><span class="dot bg-success"></span><span class="fw-semi-bold">' +
                    i +
                    '</span></div><div style="margin-right: 7px">' +
                    warningList[i] +
                    '</div></div>';
                $('#zhongda-warning').append(warningData);
            }
            console.log(chartData);
            docReady(marketShareEcommerceInit(chartData));
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}

//短信预警

function getMesgList(token, starttime, endtime) {
    $.ajax({
        url: url + 'getMesgList', //请求地址
        type: 'POST', //请求的格式
        dataType: 'json',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
        }, //请求的数据
        dataType: 'json', //返回的数据格式
        success: function (data) {
            //成功的回调函数

            console.log('短信预警');
            console.log(data);
            var warningData;
            $('#info-wrning-nums').html(data.data.total);
            for (var i = 0; i < data.data.msgInfo.length; i++) {
                warningData =
                    ' <div class="d-flex flex-between-center mb-1"><div class="d-flex align-items-center"><span class="fw-semi-bold">' +
                    data.data.msgInfo[i].title +
                    '</span></div></div>';
                $('#info-warning').append(warningData);
            }
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}

/* -------------------------------------------------------------------------- */

/*                        地图map  地区分布                                     */

/* -------------------------------------------------------------------------- */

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
var myChartOverviewMap = echarts.init(document.getElementById('overviewMap'));
function randomValue() {
    return Math.round(Math.random() * 1000);
}
optionOverviewMap = {
    tooltip: {
        formatter: function (params, ticket, callback) {
            return params.seriesName + '<br />' + params.name + '：' + params.value;
        }, //数据格式化
    },
    toolbox: {
        show: true,
        feature: {
            dataView: { readOnly: false },
            saveAsImage: {},
        },
        top: 20,
    },
    visualMap: {
        min: 0,
        max: 1500,
        left: 'left',
        top: 'bottom',
        text: ['高', '低'], //取值范围的文字
        inRange: {
            color: ['#e0ffff', '#0d40c2'], //取值范围的颜色
        },
        show: true, //图注
    },
    geo: {
        map: 'china',
        roam: false, //不开启缩放和平移
        zoom: 1.23, //视角缩放比例
        label: {
            normal: {
                show: true,
                fontSize: '10',
                color: 'rgba(0,0,0,0.7)',
            },
        },
        itemStyle: {
            normal: {
                borderColor: 'rgba(0, 0, 0, 0.2)',
            },
            emphasis: {
                areaColor: '#e06585', //鼠标选择区域颜色
                shadowOffsetX: 0,
                shadowOffsetY: 0,
                shadowBlur: 20,
                borderWidth: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
        },
    },
    series: [
        {
            name: '数量',
            type: 'map',
            geoIndex: 0,
            data: dataList,
        },
    ],
};
myChartOverviewMap.setOption(optionOverviewMap);
// myChartOverviewMap.on('click', function (params) {
//     // alert(params.name);
// });

/*  setTimeout(function () {
      myChart.setOption({
          series : [
              {
                  name: '信息量',
                  type: 'map',
                  geoIndex: 0,
                  data:dataList
              }
          ]
      });
  },1000)*/
/* -------------------------------------------------------------------------- */

/*                                 今日数据总量                             */

/* -------------------------------------------------------------------------- */

var echartsOverViewTodayTotalChartInit = function totalOrderInit() {
    var ECHART_LINE_TOTAL_ORDER = '.echart-overview-today-total'; //
    // ─── TOTAL ORDER CHART ──────────────────────────────────────────────────────────
    //

    var $echartLineTotalOrder = document.querySelector(ECHART_LINE_TOTAL_ORDER);

    if ($echartLineTotalOrder) {
        // Get options from data attribute
        var userOptions = utils.getData($echartLineTotalOrder, 'options');
        var chart = window.echarts.init($echartLineTotalOrder); // Default options

        var getDefaultOptions = function getDefaultOptions() {
            return {
                tooltip: {
                    triggerOn: 'mousemove',
                    trigger: 'axis',
                    padding: [7, 10],
                    formatter: '{b0}: {c0}',
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark,
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    position: function position(pos, params, dom, rect, size) {
                        return getPosition(pos, params, dom, rect, size);
                    },
                },
                xAxis: {
                    type: 'category',
                    data: todayTimeAxis,
                    boundaryGap: false,
                    splitLine: {
                        show: false,
                    },
                    axisLine: {
                        show: false,
                        lineStyle: {
                            color: utils.getGrays()['300'],
                            type: 'dashed',
                        },
                    },
                    axisLabel: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                    axisPointer: {
                        type: 'none',
                    },
                },
                yAxis: {
                    type: 'value',
                    splitLine: {
                        show: false,
                    },
                    axisLine: {
                        show: false,
                    },
                    axisLabel: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                    axisPointer: {
                        show: false,
                    },
                },
                series: [
                    {
                        type: 'line',
                        lineStyle: {
                            color: utils.getColors().primary,
                            width: 3,
                        },
                        itemStyle: {
                            color: utils.getGrays().white,
                            borderColor: utils.getColors().primary,
                            borderWidth: 2,
                        },
                        hoverAnimation: true,
                        data: todayDataPlie,
                        // connectNulls: true,
                        smooth: 0.6,
                        smoothMonotone: 'x',
                        showSymbol: false,
                        symbol: 'circle',
                        symbolSize: 8,
                        areaStyle: {
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: utils.rgbaColor(utils.getColors().primary, 0.25),
                                    },
                                    {
                                        offset: 1,
                                        color: utils.rgbaColor(utils.getColors().primary, 0),
                                    },
                                ],
                            },
                        },
                    },
                ],
                grid: {
                    bottom: '0',
                    top: '2%',
                    right: '0',
                    left: '0',
                },
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
    }
};
/* -------------------------------------------------------------------------- */

/*                                  过去一周数据                               */

/* -------------------------------------------------------------------------- */

var echartsOverViewLastWeekChartInit = function weeklySalesInit() {
    var ECHART_BAR_WEEKLY_SALES = '.echart-overview-last-week';
    var $echartBarWeeklySales = document.querySelector(ECHART_BAR_WEEKLY_SALES);

    if ($echartBarWeeklySales) {
        // Get options from data attribute
        var userOptions = utils.getData($echartBarWeeklySales, 'options');
        var data = weekData; // Max value of data

        var yMax = Math.max.apply(Math, data); // const dataBackground = data.map(() => yMax);

        var chart = window.echarts.init($echartBarWeeklySales); // Default options

        var getDefaultOptions = function getDefaultOptions() {
            return {
                tooltip: {
                    trigger: 'axis',
                    padding: [7, 10],
                    formatter: '{b0} : {c0}',
                    transitionDuration: 0,
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark,
                    },
                    borderWidth: 1,
                    position: function position(pos, params, dom, rect, size) {
                        return getPosition(pos, params, dom, rect, size);
                    },
                },
                xAxis: {
                    type: 'category',
                    data: weekTimeAxis,
                    boundaryGap: false,
                    axisLine: {
                        show: false,
                    },
                    axisLabel: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                    axisPointer: {
                        type: 'none',
                    },
                },
                yAxis: {
                    type: 'value',
                    splitLine: {
                        show: false,
                    },
                    axisLine: {
                        show: false,
                    },
                    axisLabel: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                    axisPointer: {
                        type: 'none',
                    },
                },

                series: [
                    {
                        type: 'bar',
                        showBackground: true,
                        backgroundStyle: {
                            borderRadius: 10,
                        },
                        barWidth: '5px',
                        itemStyle: {
                            barBorderRadius: 10,
                            color: utils.getColors().primary,
                        },
                        data: data,

                        z: 10,
                        emphasis: {
                            itemStyle: {
                                color: utils.getColors().primary,
                            },
                        },
                    },
                ],
                grid: {
                    right: '10px',
                    left: '10px',
                    top: '2%',
                    bottom: '0',
                },
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
    }
};
/* -------------------------------------------------------------------------- */

/*                                专项预警                             */

/* -------------------------------------------------------------------------- */

// var echartsOverViewSpecialWarningChartInit = function marketShareEcommerceInit() {
//     var ECHART_PRODUCT_SHARE = '.echart-overview-special-warning';
//     var $echartProductShare = document.querySelector(ECHART_PRODUCT_SHARE);

//     if ($echartProductShare) {
//         var userOptions = utils.getData($echartProductShare, 'options');
//         var chart = window.echarts.init($echartProductShare);

//         var getDefaultOptions = function getDefaultOptions() {
//             return {
//                 color: [utils.getColors().primary, utils.getColors().info, utils.getColors().warning],
//                 tooltip: {
//                     trigger: 'item',
//                     padding: [7, 10],
//                     backgroundColor: utils.getGrays()['100'],
//                     borderColor: utils.getGrays()['300'],
//                     textStyle: {
//                         color: utils.getColors().dark
//                     },
//                     borderWidth: 1,
//                     transitionDuration: 0,
//                     formatter: function formatter(params) {
//                         return "<strong>".concat(params.data.name, ":</strong> ").concat(params.percent, "%");
//                     }
//                 },
//                 position: function position(pos, params, dom, rect, size) {
//                     return getPosition(pos, params, dom, rect, size);
//                 },
//                 legend: {
//                     show: false
//                 },
//                 series: [{
//                     type: 'pie',
//                     radius: ['100%', '80%'],
//                     avoidLabelOverlap: false,
//                     hoverAnimation: false,
//                     itemStyle: {
//                         borderWidth: 2,
//                         borderColor: utils.getColor('card-bg')
//                     },
//                     label: {
//                         normal: {
//                             show: false,
//                             position: 'center',
//                             textStyle: {
//                                 fontSize: '20',
//                                 fontWeight: '500',
//                                 color: utils.getGrays()['700']
//                             }
//                         },
//                         emphasis: {
//                             show: false
//                         }
//                     },
//                     labelLine: {
//                         normal: {
//                             show: false
//                         }
//                     },
//                     data: [{
//                         value: 115,
//                         name: '双一流'
//                     }, {
//                         value: 121,
//                         name: '民族司'
//                     }, {
//                         value: 630,
//                         name: '思政课',
//                         itemStyle: {
//                             color: utils.getColor('300')
//                         }
//                     },{
//                         value: 431,
//                         name: '小白杨',
//                         itemStyle: {
//                             color: utils.rgbaColor(utils.getColors().info, 0.6)
//                         }
//                     }, {
//                         value: 131,
//                         name: '孔子学院'
//                     }, {
//                         value: 230,
//                         name: '国舆'
//                     }]
//                 }]
//             };
//         };

//         echartSetOption(chart, userOptions, getDefaultOptions);
//     }
// };
function marketShareEcommerceInit(data) {
    var ECHART_MARKET_SHARE = '.echart-overview-special-warning';
    var $echartMarketShare = document.querySelector(ECHART_MARKET_SHARE);

    if ($echartMarketShare) {
        var userOptions = utils.getData($echartMarketShare, 'options');
        var chart = window.echarts.init($echartMarketShare);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                color: [utils.getColors().primary, utils.getColors().info, utils.getGrays()[300]],
                tooltip: {
                    trigger: 'item',
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark,
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    formatter: function formatter(params) {
                        return '<strong>'
                            .concat(params.data.name, ':</strong> ')
                            .concat(params.percent, '%');
                    },
                },
                position: function position(pos, params, dom, rect, size) {
                    return getPosition(pos, params, dom, rect, size);
                },
                legend: {
                    show: false,
                },
                series: [
                    {
                        type: 'pie',
                        radius: ['100%', '84%'],
                        avoidLabelOverlap: false,
                        hoverAnimation: false,
                        itemStyle: {
                            borderWidth: 2,
                            borderColor: utils.getColor('card-bg'),
                        },
                        label: {
                            normal: {
                                show: false,
                                position: 'center',
                                textStyle: {
                                    fontSize: '20',
                                    fontWeight: '500',
                                    color: utils.getGrays()['700'],
                                },
                            },
                            emphasis: {
                                show: false,
                            },
                        },
                        labelLine: {
                            normal: {
                                show: false,
                            },
                        },
                        data: data,
                        color: [
                            utils.getColors().primary,
                            utils.getColors().success,
                            utils.getColors().info,
                            utils.getColors().warning,
                            '#d8e2ef',
                        ],
                    },
                ],
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
    }
}
/* -------------------------------------------------------------------------- */

/*                                常态预警                         */

/* -------------------------------------------------------------------------- */

function marketShareInit(data) {
    var ECHART_MARKET_SHARE = '.echart-overview-normal-warning';
    var $echartMarketShare = document.querySelector(ECHART_MARKET_SHARE);

    if ($echartMarketShare) {
        var userOptions = utils.getData($echartMarketShare, 'options');
        var chart = window.echarts.init($echartMarketShare);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                color: [utils.getColors().primary, utils.getColors().info, utils.getGrays()[300]],
                tooltip: {
                    trigger: 'item',
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark,
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    formatter: function formatter(params) {
                        return '<strong>'
                            .concat(params.data.name, ':</strong> ')
                            .concat(params.percent, '%');
                    },
                },
                position: function position(pos, params, dom, rect, size) {
                    return getPosition(pos, params, dom, rect, size);
                },
                legend: {
                    show: false,
                },
                series: [
                    {
                        type: 'pie',
                        radius: ['100%', '84%'],
                        avoidLabelOverlap: false,
                        hoverAnimation: false,
                        itemStyle: {
                            borderWidth: 2,
                            borderColor: utils.getColor('card-bg'),
                        },
                        label: {
                            normal: {
                                show: false,
                                position: 'center',
                                textStyle: {
                                    fontSize: '20',
                                    fontWeight: '500',
                                    color: utils.getGrays()['700'],
                                },
                            },
                            emphasis: {
                                show: false,
                            },
                        },
                        labelLine: {
                            normal: {
                                show: false,
                            },
                        },
                        data: data,
                        color: [
                            utils.getColors().primary,
                            utils.getColors().success,
                            utils.getColors().info,
                            utils.getColors().warning,
                            '#d8e2ef',
                        ],
                    },
                ],
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
    }
}
/* -------------------------------------------------------------------------- */

/*                               今日舆情                                    */

/* -------------------------------------------------------------------------- */

function echartsPieEdgeAlignChartInit(data) {
    var $echartPieAEdgeAlignChartEl = document.querySelector(
        '.echart-overview-today-public-opinion-chart'
    );
    var data = [
        {
            value: data['知乎'],
            name: '知乎',
            itemStyle: {
                color: utils.getColor('info'),
            },
        },
        {
            value: data['快手'],
            name: '快手',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().warning, 1),
            },
        },
        {
            value: data['百度全网'],
            name: '百度全网',
            itemStyle: {
                color: utils.getColor('primary'),
            },
        },
        {
            value: data['百度新闻'],
            name: '百度新闻',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().primary, 0.8),
            },
        },
        {
            value: data['百家号'],
            name: '百家号',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().primary, 0.6),
            },
        },
        {
            value: data['贴吧'],
            name: '贴吧',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().info, 0.6),
            },
        },
        {
            value: data['微博'],
            name: '微博',
            itemStyle: {
                color: utils.getColor('danger'),
            },
        },
        {
            value: data['今日头条'],
            name: '今日头条',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().danger, 0.8),
            },
        },
        {
            value: data['B站'],
            name: 'B站',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().danger, 0.6),
            },
        },
        {
            value: data['微信'],
            name: '微信',
            itemStyle: {
                color: utils.getColor('success'),
            },
        },
        {
            value: data['豆瓣'],
            name: '豆瓣',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().success, 0.8),
            },
        },
        {
            value: data['抖音'],
            name: '抖音',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().dark, 0.8),
            },
        },
        {
            value: data['谷歌全网'],
            name: '谷歌全网',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().warning, 0.8),
            },
        },
        {
            value: data['谷歌新闻'],
            name: '谷歌新闻',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().info, 0.8),
            },
        },
        {
            value: data['Youtube'],
            name: 'Youtube',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().denger, 0.9),
            },
        },
        {
            value: data['Facebook'],
            name: 'Facebook',
            itemStyle: {
                color: utils.rgbaColor(utils.getColors().info, 0.6),
            },
        },
    ];

    if ($echartPieAEdgeAlignChartEl) {
        // Get options from data attribute
        var userOptions = utils.getData($echartPieAEdgeAlignChartEl, 'options');
        var chart = window.echarts.init($echartPieAEdgeAlignChartEl);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                title: [
                    {
                        text: '截止到当前今日舆情',
                        left: 'center',
                        textStyle: {
                            color: utils.getGrays()['600'],
                        },
                    },
                    {
                        subtext: '各媒体数据量',
                        left: '50%',
                        top: '85%',
                        textAlign: 'center',
                        subtextStyle: {
                            color: utils.getGrays()['700'],
                        },
                    },
                ],
                toolbox: {
                    show: true,
                    feature: {
                        dataView: { readOnly: false },
                        saveAsImage: {},
                    },
                    top: 0,
                },
                tooltip: {
                    trigger: 'item',
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark,
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    axisPointer: {
                        type: 'none',
                    },
                },
                series: [
                    {
                        type: 'pie',
                        radius: window.innerWidth < 530 ? '30%' : '50%',
                        center: ['50%', '50%'],
                        data: data,
                        label: {
                            position: 'outer',
                            alignTo: 'edge',
                            margin: 0,
                            color: utils.getGrays()['700'],
                        },
                        left: '5%',
                        right: '5%',
                        top: 0,
                        bottom: 0,
                    },
                ],
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions); //- set chart radius on window resize

        utils.resize(function () {
            if (window.innerWidth < 530) {
                chart.setOption({
                    series: [
                        {
                            radius: '45%',
                        },
                    ],
                });
            } else {
                chart.setOption({
                    series: [
                        {
                            radius: '60%',
                        },
                    ],
                });
            }
        });
    }
}
/* -------------------------------------------------------------------------- */

/*                              今日话题                       */

/* -------------------------------------------------------------------------- */

function echartsLineShareDatasetChartInit(source) {
    var $lineShareChartEl = document.querySelector('.echart-overview-today-topic-chart-example');

    if ($lineShareChartEl) {
        // Get options from data attribute
        var userOptions = utils.getData($lineShareChartEl, 'options');
        var chart = window.echarts.init($lineShareChartEl);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                color: [
                    utils.getColor('danger'),
                    utils.getColor('warning'),
                    utils.getColor('info'),
                    utils.getColor('primary'),
                ],
                legend: {
                    top: 0,
                    left: 0,
                    textStyle: {
                        color: utils.getGrays()['700'],
                    },
                },
                tooltip: {
                    trigger: 'axis',
                    showContent: true,
                    axisPointer: {
                        animation: true,
                    },
                    axisPointer: {
                        type: 'cross',
                    },
                },
                toolbox: {
                    show: true,
                    feature: {
                        dataView: { readOnly: false },
                        saveAsImage: {},
                    },
                    top: 0,
                },

                dataset: {
                    source: source,
                    // [['时间', '0时', '3时', '6时', '9时', '12时', '15时', '18时', '21时', '24时'], ['疫情', 0, 30, 62, 130, 153, 185, 222, 330, 335], ['节日', 0, 30, 55, 80, 100, 150, 190, 220, 221], ['冬奥会', 0, 2, 10, 20, 45, 90, 110, 150, 160], ['民族', 0, 20, 40, 50, 75, 80, 90, 110, 120]]
                },
                xAxis: {
                    type: 'category',
                    axisLine: {
                        lineStyle: {
                            color: utils.getGrays()['300'],
                        },
                    },
                    axisLabel: {
                        color: utils.getGrays()['600'],
                    },
                    axisTick: {
                        show: false,
                    },
                    axisPointer: {
                        lineStyle: {
                            color: utils.getGrays()['300'],
                        },
                    },
                },
                yAxis: {
                    gridIndex: 0,
                    axisLabel: {
                        color: utils.getGrays()['600'],
                    },
                    splitLine: {
                        lineStyle: {
                            color: utils.getGrays()['200'],
                        },
                    },
                },
                series: [
                    {
                        type: 'line',
                        smooth: true,
                        seriesLayoutBy: 'row',
                        emphasis: {
                            focus: 'series',
                        },
                        symbolSize: 10,
                        itemStyle: {
                            color: utils.getGrays().white,
                            borderColor: utils.getColor('info'),
                            borderWidth: 2,
                        },
                        lineStyle: {
                            color: utils.getColor('info'),
                        },
                        symbol: 'circle',
                    },
                    {
                        type: 'line',
                        smooth: true,
                        seriesLayoutBy: 'row',
                        emphasis: {
                            focus: 'series',
                        },
                        symbolSize: 10,
                        itemStyle: {
                            color: utils.getGrays().white,
                            borderColor: utils.getColor('primary'),
                            borderWidth: 2,
                        },
                        lineStyle: {
                            color: utils.getColor('primary'),
                        },
                        symbol: 'circle',
                    },
                ],
                grid: {
                    right: 10,
                    left: 5,
                    bottom: '7%',
                    top: '18%',
                    containLabel: true,
                },
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
        chart.on('updateAxisPointer', function (event) {
            var xAxisInfo = event.axesInfo[0];

            if (xAxisInfo) {
                var dimension = xAxisInfo.value + 1;
                chart.setOption({
                    series: {
                        id: 'pie',
                        label: {
                            formatter: '{b}: {@['.concat(dimension, ']} ({d}%)'),
                        },
                        encode: {
                            value: dimension,
                            tooltip: dimension,
                        },
                    },
                });
            }
        });
    }
}

/* -------------------------------------------------------------------------- */

/*                               数据趋势                               */

/* -------------------------------------------------------------------------- */

function totalSalesEcommerce(todayData, yesterdayData) {
    var ECHART_LINE_TOTAL_SALES_ECOMM = '.echart-overview-data-line';
    var $echartsLineTotalSalesEcomm = document.querySelector(ECHART_LINE_TOTAL_SALES_ECOMM);
    var months = ['0时', '3时', '6时', '9时', '12时', '15时', '18时', '21时', '24时'];

    function getFormatter(params) {
        return params
            .map(function (_ref16, index) {
                var value = _ref16.value,
                    borderColor = _ref16.borderColor;
                return '<span class= "fas fa-circle" style="color: '
                    .concat(borderColor, "\"></span>\n    <span class='text-600'>")
                    .concat(index === 0 ? '当前数据' : '昨日数据', ': ')
                    .concat(value, '</span>');
            })
            .join('<br/>');
    }

    if ($echartsLineTotalSalesEcomm) {
        // Get options from data attribute
        var userOptions = utils.getData($echartsLineTotalSalesEcomm, 'options');
        var TOTAL_MOUNT_YESTERDAY = '#'.concat(userOptions.optionOne);
        var TOTAL_MOUNT_TODAY = '#'.concat(userOptions.optionTwo);
        var totalSalesLastMonth = document.querySelector(TOTAL_MOUNT_YESTERDAY);
        var totalSalesPreviousYear = document.querySelector(TOTAL_MOUNT_TODAY);
        var chart = window.echarts.init($echartsLineTotalSalesEcomm);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                color: utils.getGrays()['100'],
                tooltip: {
                    trigger: 'axis',
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark,
                    },
                    borderWidth: 1,
                    formatter: function formatter(params) {
                        return getFormatter(params);
                    },
                    transitionDuration: 0,
                    position: function position(pos, params, dom, rect, size) {
                        return getPosition(pos, params, dom, rect, size);
                    },
                },
                toolbox: {
                    show: true,
                    feature: {
                        dataView: { readOnly: false },
                        saveAsImage: {},
                    },
                    top: 0,
                },
                legend: {
                    data: ['今日数据', '昨日数据'],
                    show: false,
                },
                xAxis: {
                    type: 'category',
                    data: ['0时', '3时', '6时', '9时', '12时', '15时', '18时', '21时', '24时'],
                    boundaryGap: false,
                    axisPointer: {
                        lineStyle: {
                            color: utils.getColor('300'),
                            type: 'dashed',
                        },
                    },
                    splitLine: {
                        show: false,
                    },
                    axisLine: {
                        lineStyle: {
                            // color: utils.getGrays()['300'],
                            color: utils.rgbaColor('#000', 0.01),
                            type: 'dashed',
                        },
                    },
                    axisTick: {
                        show: false,
                    },
                    axisLabel: {
                        color: utils.getColor('400'),
                        // formatter: function formatter(value) {
                        //     // var date = new Date(value);
                        //     // return "".concat(months[date.getMonth()], " ").concat(date.getDate());
                        //     return ""
                        // },

                        margin: 15, // showMaxLabel: false
                    },
                },
                yAxis: {
                    type: 'value',
                    axisPointer: {
                        show: false,
                    },
                    splitLine: {
                        lineStyle: {
                            color: utils.getColor('300'),
                            type: 'dashed',
                        },
                    },
                    boundaryGap: false,
                    axisLabel: {
                        show: true,
                        color: utils.getColor('400'),
                        margin: 15,
                    },
                    axisTick: {
                        show: false,
                    },
                    axisLine: {
                        show: false,
                    },
                },
                series: [
                    {
                        name: '今日数据',
                        type: 'line',
                        data: todayData,
                        lineStyle: {
                            color: utils.getColor('primary'),
                        },
                        itemStyle: {
                            borderColor: utils.getColor('primary'),
                            borderWidth: 2,
                        },
                        symbol: 'circle',
                        symbolSize: 10,
                        hoverAnimation: true,
                        areaStyle: {
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: utils.rgbaColor(utils.getColor('primary'), 0.2),
                                    },
                                    {
                                        offset: 1,
                                        color: utils.rgbaColor(utils.getColor('primary'), 0),
                                    },
                                ],
                            },
                        },
                    },
                    {
                        name: '昨日数据',
                        type: 'line',
                        data: yesterdayData,
                        lineStyle: {
                            color: utils.rgbaColor(utils.getColor('warning'), 0.3),
                        },
                        itemStyle: {
                            borderColor: utils.rgbaColor(utils.getColor('warning'), 0.6),
                            borderWidth: 2,
                        },
                        symbol: 'circle',
                        symbolSize: 10,
                        hoverAnimation: true,
                    },
                ],
                grid: {
                    right: '18px',
                    left: '40px',
                    bottom: '15%',
                    top: '5%',
                },
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
        totalSalesLastMonth.addEventListener('click', function () {
            chart.dispatchAction({
                type: 'legendToggleSelect',
                name: '今日数据',
            });
        });
        totalSalesPreviousYear.addEventListener('click', function () {
            chart.dispatchAction({
                type: 'legendToggleSelect',
                name: '昨日数据',
            });
        });
    }
}

/* -------------------------------------------------------------------------- */

/*                             情感分析                             */

/* -------------------------------------------------------------------------- */
// data 0:媒体 1：正面 2：偏正面 3：中立 4：偏负面 5：负面

function echartsHorizontalStackedChartInit(data) {
    var $horizontalStackChartEl = document.querySelector('.echart-overview-feeling-chart');

    if ($horizontalStackChartEl) {
        // Get options from data attribute
        var userOptions = utils.getData($horizontalStackChartEl, 'options');
        var chart = window.echarts.init($horizontalStackChartEl);
        var days = data[0];
        var getDefaultOptions = function getDefaultOptions() {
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
                    axisPointer: {
                        type: 'shadow',
                    },
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark,
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    formatter: tooltipFormatter,
                },
                toolbox: {
                    feature: {
                        magicType: {
                            type: ['stack', 'tiled'],
                        },
                        dataView: { readOnly: false },
                        saveAsImage: {},
                    },
                    right: 0,
                },
                legend: {
                    data: ['负面', '偏负面', '中立', '偏正面', '正面'],
                    textStyle: {
                        color: utils.getGrays()['600'],
                    },
                    left: 46,
                },
                xAxis: {
                    type: 'value',
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: utils.getGrays()['300'],
                        },
                    },
                    axisTick: {
                        show: false,
                    },
                    axisLabel: {
                        color: utils.getGrays()['500'],
                    },
                    splitLine: {
                        lineStyle: {
                            show: true,
                            color: utils.getGrays()['200'],
                        },
                    },
                },
                yAxis: {
                    type: 'category',
                    data: days,
                    axisLine: {
                        lineStyle: {
                            show: true,
                            color: utils.getGrays()['300'],
                        },
                    },
                    axisTick: {
                        show: false,
                    },
                    axisLabel: {
                        color: utils.getGrays()['500'],
                        formatter: function formatter(value) {
                            return value.substring(0, 6);
                        },
                    },
                },
                series: [
                    {
                        name: '负面',
                        type: 'bar',
                        stack: 'total',
                        label: {
                            show: true,
                            textStyle: {
                                color: '#fff',
                                fontSize: 10,
                            },
                        },
                        emphasis: {
                            focus: 'series',
                        },
                        data: data[5],
                    },
                    {
                        name: '偏负面',
                        type: 'bar',
                        stack: 'total',
                        label: {
                            show: true,
                            color: '#2f2f2f',
                            textStyle: {
                                fontSize: 10,
                            },
                        },
                        emphasis: {
                            focus: 'series',
                        },
                        data: data[4],
                    },
                    {
                        name: '中立',
                        type: 'bar',
                        stack: 'total',
                        label: {
                            show: true,
                            textStyle: {
                                color: '#2f2f2f',
                                fontSize: 10,
                            },
                        },
                        emphasis: {
                            focus: 'series',
                        },
                        data: data[3],
                    },
                    {
                        name: '偏正面',
                        type: 'bar',
                        stack: 'total',
                        label: {
                            show: true,
                            textStyle: {
                                color: '#2f2f2f',
                                fontSize: 10,
                            },
                        },
                        emphasis: {
                            focus: 'series',
                        },
                        data: data[2],
                    },
                    {
                        name: '正面',
                        type: 'bar',
                        stack: 'total',
                        label: {
                            show: true,
                            textStyle: {
                                fontSize: 10,
                            },
                        },
                        emphasis: {
                            focus: 'series',
                        },
                        data: data[1],
                    },
                ],
                grid: {
                    right: 15,
                    left: 5,
                    bottom: 5,
                    top: '10%',
                    containLabel: true,
                },
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
    }
}

// json转excel，单sheet
function getExcel(fileName, sheetheader, sheetdata) {
    if (sheetheader.length == Object.keys(sheetdata[0]).length) {
        console.log('jiancha');
        var option = {};
        option.fileName = fileName;
        option.datas = [
            {
                sheetName: 'sheet1', //excle表默认标签
                sheetData: sheetdata, //表格数据
                sheetHeader: sheetheader, //表头
            },
        ];
        console.log('zaijiancha');
        var toExcel = new ExportJsonExcel(option);
        console.log('youjiancha');
        toExcel.saveExcel();
        console.log('zuihou');
    } else {
        alert('数据格式异常，请检查相关函数');
    }
}
/* -------------------------------------------------------------------------- */

// 初始化执行
//今日数据总量
// docReady(echartsOverViewTodayTotalChartInit);
//上周数据
// docReady(echartsOverViewLastWeekChartInit);
//常态预警
// docReady(echartsOverViewNormalWarningChartInit);
//专项预警
// docReady(echartsOverViewSpecialWarningChartInit);

// 今日话题
// docReady(echartsOverviewTodayTopicChartInit);
//数据趋势
// docReady(echartsOverviewTodayDataLineInit);
//情感分析
// docReady(echartsOverviewFeelingChartInit);

/* -------------------------------------------------------------------------- */
