var allEmotionList = [] //存放五度情感值

function getModMediaNumberByTime(token, starttime, endtime) {
    // var TempDateEmotion = {};
    $.ajax({
        url: url + 'getModMediaNumberByTime', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startTime": starttime,
            "endTime": endtime,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数
            // console.log("..........")
            // console.log(data)
            // TempDateEmotion.dataEmotionChart = data.data;
            // localStorage.setItem("TempDateEmotion", JSON.stringify(TempDateEmotion));
            allEmotionList = data["data"]
            var emotionNum = emotioOfAllMedia(data["data"]);
            var mediaNums = mediaOfAllEmotion(data["data"]);

            docReady(echartsDoughnutChartInit1(data["data"], emotionNum));
            docReady(echartsPieChartInit1(mediaNums));
        }, error: function (e) { //失败的回调函数
            console.log(e);

        }
    });
}

//重置媒体占比图
$("#reloadMediaChart").click(() => {
    var mediaNums = mediaOfAllEmotion(allEmotionList);
    var retClass = "badge badge-soft-secondary"
    //重置图表
    docReady(echartsPieChartInit1(mediaNums))
    console.log("媒体占比图重置成功啦~")

    //重置徽章
    $("#mediaNumOfEmotion").html("全部");
    $("#mediaNumOfEmotion").removeClass();
    $("#mediaNumOfEmotion").addClass(retClass);

});

//重置情感图
$("#reloadEmotionChart").click(() => {
    var emotionNum = emotioOfAllMedia(allEmotionList);
    var retClass = "badge badge-soft-secondary"
    //重置图表
    docReady(echartsDoughnutChartInit1(allEmotionList, emotionNum));
    console.log("重置情感图重置成功啦~")

    //重置徽章
    $("#emotionNumOfMeida").html("全部");
    $("#emotionNumOfMeida").removeClass();
    $("#emotionNumOfMeida").addClass(retClass);
});


// 计算总情感占比
function emotioOfAllMedia(data) {
    var emotionNum = [0, 0, 0, 0, 0]
    Object.keys(data).forEach(function (key) {
        for (var i = 0; i < 5; i++) {
            emotionNum[i] += parseInt(data[key][i + 1])
        }
    });
    return emotionNum
}

// 计算总媒体占比
function mediaOfAllEmotion(data) {
    var mediaNums = new Object();
    Object.keys(data).forEach(function (key) {
        var totalNum = 0;//总数
        for (var i = 0; i < 5; i++) {
            totalNum += parseInt(data[key][i + 1])
        }
        mediaNums[data[key][0]] = totalNum;
    });
    console.log(mediaNums);
    return mediaNums;
}

//计算对应情感的媒体数
function mediaOfOneEmotion(data, index) {
    console.log('我的index：' + index)
    var mediaNums = new Object();
    Object.keys(data).forEach(function (key) {
        mediaNums[data[key][0]] = data[key][1 + index];
    });
    return mediaNums;
}




// 生成情感趋势图
// token:令牌
// timeRange:开始和结束的时间间隔；
// rangetype:时间间隔的类型；
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔
function getModTrendByTime(token, starttime, endtime, timeType, spanNumber) {
    var TempDatetrendAnyday = {};
    // 清空localStorage中TempData数据
    window.localStorage.removeItem("TempDatetrendAnyday");

    $.ajax({
        url: url + 'getModTrendByTime', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startTime": starttime,
            "endTime": endtime,
            "MinuteHourDayMonth": timeType,
            "SpanNumber": spanNumber
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数
            TempDatetrendAnyday.dataLineChart = data.data;
            localStorage.setItem("TempDatetrendAnyday", JSON.stringify(TempDatetrendAnyday));
            var days_list = data["data"]["todayChartData"];
            var data_list = data["data"]["eachEmotionNumber"];

            docReady(emotionStackedLineChartInit(days_list, data_list));

        }, error: function (e) { //失败的回调函数
            console.log(e);

        }
    });
}


function getModTrendByTimeToday(token, timeRange, rangeType, timeType, spanNumber) {
    var endtime = moment().format("YYYY-MM-DD HH:mm");
    var starttime = moment().subtract(timeRange, rangeType).format("YYYY-MM-DD HH:mm");
    var TempDatetrendToday = {};
    // 清空localStorage中TempData数据
    window.localStorage.removeItem("TempDatetrendToday");
    getModMediaNumberByTime(token, starttime, endtime);
    $.ajax({
        url: url + 'getModTrendByTime', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startTime": starttime,
            "endTime": endtime,
            "MinuteHourDayMonth": timeType,
            "SpanNumber": spanNumber
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数
            TempDatetrendToday.dataLineChart = data.data;
            localStorage.setItem("TempDatetrendToday", JSON.stringify(TempDatetrendToday));
            media = "";//重置媒体
            var days_list = data["data"]["todayChartData"];
            var data_list = data["data"]["eachEmotionNumber"];
            // 处理时间数据
            for (var i = 0; i < days_list.length; i++) {
                days_list[i] = days_list[i].slice(5,)
                console.log(days_list[i])
            }

            docReady(emotionStackedLineChartInit(days_list, data_list));
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}



// 获取新闻数据
// token
// starttime：开始时间，格式：“YYYY-MM-DD HH:mm”
// endtime：结束时间，格式：“YYYY-MM-DD HH:mm”
// page：当前页数
// newsNum：每页新闻条数
function getNewsData(token, starttime, endtime, page, newsNum) {
    $.ajax({
        url: url + 'getSpanTimeMediaInfo', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startDay": starttime,
            "endDay": endtime,
            "page": page,
            "number": newsNum
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数
            media = "";
            // dayNews = data;
            console.log("获取信息成功：", data);
            dataInit(data.data);


        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    })
}




/* -------------------------------------------------------------------------- */

/*                            各媒体数量分布                                   */

/* -------------------------------------------------------------------------- */

// var echartsPieChartInit1 = 
function echartsPieChartInit1(data) {
    var $pieChartEl = document.querySelector('.echart-pie-chart-example-medianum');

    if ($pieChartEl) {
        // Get options from data attribute
        var userOptions = utils.getData($pieChartEl, 'options');
        var chart = window.echarts.init($pieChartEl);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                legend: {

                    left: 'center',
                    data: ['微博', '知乎', '百度全网', '百度新闻', '百家号', '百度贴吧', '微信', '豆瓣', '抖音', '快手', '今日头条', 'B站']

                },
                toolbox: {
                    show: true,
                    feature: {

                        dataView: { readOnly: false },
                        saveAsImage: {},
                    },
                    top: 20
                },
                title: {
                    text: '各媒体分布占比',
                    left: 'center',
                    top: 'bottom',
                },
                series: [{
                    type: 'pie',
                    radius: window.innerWidth < 530 ? '35%' : '55%',
                    label: {
                        color: utils.getGrays()['700']
                    },
                    center: ['50%', '50%'],
                    data: [{
                        value: data['知乎'],
                        name: '知乎',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().warning, 1)
                        }
                    },
                    {
                        value: data['快手'],
                        name: '快手',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().warning, 1)
                        }
                    }, {
                        value: data['百度全网'],
                        name: '百度全网',
                        itemStyle: {
                            color: utils.getColor('primary')
                        }
                    }, {
                        value: data['百度新闻'],
                        name: '百度新闻',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().primary, 0.8)
                        }
                    }, {
                        value: data['百家号'],
                        name: '百家号',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().primary, 0.6)
                        }
                    }, {
                        value: data['贴吧'],
                        name: '贴吧',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().info, 0.6)
                        }
                    }, {
                        value: data['微博'],
                        name: '微博',
                        itemStyle: {
                            color: utils.getColor('danger'),
                        }
                    }, {
                        value: data['今日头条'],
                        name: '今日头条',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().danger, 0.8),
                        }
                    }, {
                        value: data['B站'],
                        name: 'B站',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().danger, 0.6),
                        }
                    }, {
                        value: data['微信'],
                        name: '微信',
                        itemStyle: {
                            color: utils.getColor('success'),
                        }
                    }, {
                        value: data['豆瓣'],
                        name: '豆瓣',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().success, 0.8),
                        }
                    }, {
                        value: data['抖音'],
                        name: '抖音',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().dark, 0.8),
                        }
                    }, {
                        value: data['谷歌全网'],
                        name: '谷歌全网',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().warning, 0.8),
                        }
                    }, {
                        value: data['谷歌新闻'],
                        name: '谷歌新闻',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().info, 0.8),
                        }
                    }],

                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: utils.rgbaColor(utils.getGrays()['600'], 0.5)
                        }
                    }
                }],
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)',
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    axisPointer: {
                        type: 'none'
                    }
                }
            };
        };

        //点击生成对应媒体的各情感占比图
        echartSetOption(chart, userOptions, getDefaultOptions); //- set chart radius on window resize

        chart.off('click');
        chart.on('click', function (param) {
            let mediaCont = $("#mediaNumOfEmotion")
            console.log(mediaCont.html())
            if (mediaCont.html() =='全部'){
                var media = param.data.name;
            // console.log("1111111111111")
            // console.log(param.data);
            let clickName = param.data.name;
            console.log("clickName", clickName)
            let clickList = []
            console.log('allEmotionList', allEmotionList)
            console.log("1111111111111")
            let clickData = []
            for (let i of allEmotionList) {
                if (i[0] == clickName) {
                    clickList = i
                }
            }
            for (let j = 1; j < clickList.length; j++) {
                clickData.push(clickList[j])
            }
            // console.log('clickData',clickData)
            // var emotionNum = emotionOfOneMedia(clickData,param.dataIndex);

            //销毁'.echart-doughnut-chart-example-mod'
            // var $deldoughnutChartEl = document.querySelector('.echart-doughnut-chart-example-mod');
            // echarts.init($deldoughnutChartEl).dispose();

            docReady(echartsDoughnutChartInit1(param.data, clickData));
            console.log("点击生成对应媒体的各情感占比图~")
            
            var MediaClass;
            var media5;

            //设置徽章名字和样式
            media5 = param.data.name;
            MediaClass = "badge badge-soft-success";


            dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
            $("#emotionNumOfMeida").html(media5);
            $("#emotionNumOfMeida").removeClass();
            $("#emotionNumOfMeida").addClass(MediaClass);
            }
            else{
                console.log("需要重置图表")
            }
            
        });

        utils.resize(function () {
            if (window.innerWidth < 530) {
                chart.setOption({
                    series: [{
                        radius: '45%'
                    }]
                });
            } else {
                chart.setOption({
                    series: [{
                        radius: '60%'
                    }]
                });
            }
        });
    }

};

//情感数据toExcel今日
function downloadMeidaChartToday(){
     //设置表头
    sheetheader = ['媒体', '1', '0.5', '0', '-0.5', '-1']
    
    //将表格体设置为对象，注意对象的第一个key不能为0，可能会导致错误
    sheetdata = [];
    for (var item of allEmotionList) {
      sheetdata.push(item);
    }
    console.log(sheetheader)
    console.log("emotionsheetdata", sheetdata)

    let fileName = "媒体情感" + moment().format("YYYY-MM-DD HH:mm");
    getExcel(fileName, sheetheader, sheetdata);
}

//情感数据toExcel Anyday
function downloadMeidaChartAnyday(){
    //设置表头
   sheetheader = ['媒体', '1', '0.5', '0', '-0.5', '-1']
   
   //将表格体设置为对象，注意对象的第一个key不能为0，可能会导致错误
   sheetdata = [];
   for (var item of allEmotionList) {
     sheetdata.push(item);
   }
   console.log(sheetheader)
   console.log("emotionsheetdata", sheetdata)

   let fileName = "媒体情感" + startRecord + "_to_" + endRecord
   getExcel(fileName, sheetheader, sheetdata);
}

/* -------------------------------------------------------------------------- */

/*                           情感分类分布情况                                  */

/* -------------------------------------------------------------------------- */
// var echartsDoughnutChartInit1 = 
function echartsDoughnutChartInit1(data, emotionNum) {
    var $doughnutChartEl = document.querySelector('.echart-doughnut-chart-example-mod');

    if ($doughnutChartEl) {
        // Get options from data attribute
        var userOptions = utils.getData($doughnutChartEl, 'options');
        var chart = window.echarts.init($doughnutChartEl);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                legend: {
                    left: 'center',
                    top: 'top',
                    textStyle: {
                        color: utils.getGrays()['600']
                    }
                },
                title: {
                    text: '情感倾向占比',
                    left: 'center',
                    top: 'bottom',
                },
                toolbox: {
                    show: true,
                    feature: {

                        dataView: { readOnly: false },
                        saveAsImage: {},
                    },
                    top: 20
                },
                series: [{
                    type: 'pie',
                    radius: ['40%', '70%'],
                    center: ['50%', '50%'],
                    avoidLabelOverlap: false,
                    label: {
                        show: false,
                        position: 'center'
                    },
                    labelLine: {
                        show: false
                    },
                    data: [{
                        value: emotionNum[0],
                        name: '正面',
                        itemStyle: {
                            color: utils.getColor('primary')
                        }
                    }, {
                        value: emotionNum[1],
                        name: '偏正面',
                        itemStyle: {
                            color: utils.getColor('info')
                        }
                    }, {
                        value: emotionNum[2],
                        name: '中立',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().success, 0.8)
                        }
                    }, {
                        value: emotionNum[3],
                        name: '偏负面',
                        itemStyle: {
                            color: utils.getColor('warning')
                        }
                    }, {
                        value: emotionNum[4],
                        name: '负面',
                        itemStyle: {
                            color: utils.getColor('danger')
                        }
                    }]
                }],
                tooltip: {
                    trigger: 'item',
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    axisPointer: {
                        type: 'none'
                    }
                }
            };
        };

        // 点击生成对应情感的各媒体占比图
        echartSetOption(chart, userOptions, getDefaultOptions);

        chart.off('click');
        chart.on('click', function (param) {

            let emotinCont = $("#emotionNumOfMeida")
            console.log(emotinCont.html())
            if (emotinCont.html() =='全部'){
                var mediaNums = mediaOfOneEmotion(data, param.dataIndex);


             //销毁'.echart-pie-chart-example-medianum'
            //  var $delpieChartEl = document.querySelector('.echart-pie-chart-example-medianum');
            //  echarts.init($delpieChartEl).dispose();

            docReady(echartsPieChartInit1(mediaNums));
            console.log("生成对应情感的各媒体占比图啦~")

            var emotionClass;
            var emotion5;
            switch (param.dataIndex) {
                case 0:
                    emotion5 = "正面";
                    emotion = 1;
                    emotionClass = "badge badge-soft-primary";
                    break;
                case 1:
                    emotion5 = "偏正面";
                    emotion = 1;
                    emotionClass = "badge badge-soft-info";
                    break;
                case 2:
                    emotion5 = "中立";
                    emotion = 0;
                    emotionClass = "badge badge-soft-success";
                    break;
                case 3:
                    emotion5 = "偏负面";
                    emotion = -1;
                    emotionClass = "badge badge-soft-warning";
                    break;
                case 4:
                    emotion5 = "负面";
                    emotion = -1;
                    emotionClass = "badge badge-soft-danger";
                    break;
                default:
                    break;
            }
            dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
            $("#mediaNumOfEmotion").html(emotion5);
            $("#mediaNumOfEmotion").removeClass();
            $("#mediaNumOfEmotion").addClass(emotionClass);
            } 
            else{
                console.log("需要重置图表")
            }
        });
    }
};


/* -------------------------------------------------------------------------- */

/*                                舆情情感趋势变化                           */

/* -------------------------------------------------------------------------- */

// var emotionStackedLineChartInit =
function emotionStackedLineChartInit(days_list, data_list) {
    var $stackedLineChartEl = document.querySelector('.echart-traffic-channels-emotionchange');

    var tooltipFormatter = function tooltipFormatter(params) {
        var tooltipItem = "";
        params.forEach(function (el) {
            tooltipItem = tooltipItem + "<div class='ms-1'> \n        <h6 class=\"text-700\"><span class=\"fas fa-circle me-1 fs--2\" style=\"color:".concat(el.borderColor ? el.borderColor : el.color, "\"></span>\n          ").concat(el.seriesName, " : ").concat(_typeof(el.value) === 'object' ? el.value[1] : el.value, "\n        </h6>\n      </div>");
        });
        return "<div>\n            <p class='mb-2 text-600'>\n              ".concat(params[0].axisValue, "\n            </p>\n            ").concat(tooltipItem, "\n          </div>");
    };



    if ($stackedLineChartEl) {
        // Get options from data attribute
        var userOptions = utils.getData($stackedLineChartEl, 'options');
        var chart = window.echarts.init($stackedLineChartEl);
        var days = days_list;
        // console.log(data_list)
        var getDefaultOptions = function getDefaultOptions() {
            return {
                tooltip: {
                    trigger: 'axis',
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    position: function position(pos, params, dom, rect, size) {
                        return getPosition(pos, params, dom, rect, size);
                    },
                    axisPointer: {
                        type: 'cross',
                        label: {
                            backgroundColor: '#6a7985'
                        }
                    },
                    triggerOn: 'click',
                    formatter: function (datas) {

                        var rangeStar1 = datas.name;
                        var rangeOff1 = moment(rangeStar1).add(1, 'days').format("YYYY-MM-DD HH:mm");

                        switch (datas.seriesName) {
                            case "负面":
                                emotion = -1;
                                break;
                            case "偏负面":
                                emotion = -1;
                                break;
                            case "中立":
                                emotion = 0;
                                break;
                            case "偏正面":
                                emotion = 1;
                                break;
                            case "正面":
                                emotion = 1;
                                break;
                            default:
                                emotion = 2;
                                break;
                        }
                        media = "";
                        dataNewsList(token, rangeStar1, rangeOff1, emotion, media, page, newsNum);
                        // 当数据改变时，打印数据
                        // if (datas[0].axisValue != tempData) {
                        //     // console.log(datas);
                        //     tempData = datas[0].axisValue;
                        //     // 加载新闻列表
                        //     // 初始化参数
                        //     rangeStar = moment().year() + "-" + tempData;
                        //     rangeOff = moment(rangeStar).add(1, 'days').format("YYYY-MM-DD HH:mm");
                        //     page = 1;
                        //     dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
                        // }
                        // 数据格式
                        var res = datas[0].name + '<br/>'//时间
                        var mediaList = []
                        for (var i = 0, length = datas.length - 1; i < length; i++) {
                            var platformIndex = datas[i].dimensionNames.indexOf(datas[i].seriesName)
                            var marker = datas[i].marker.replace("#fff", datas[i].borderColor)
                            res += marker + datas[i].seriesName + '：'
                                + datas[i].data[platformIndex] + '<br/>';
                            mediaList[i] = datas[i].seriesName;
                        }
                        return res

                    },
                    formatter: tooltipFormatter
                },
                toolbox: {
                    show: true,
                    feature: {

                        dataView: { readOnly: false },
                        saveAsImage: {},
                    }
                },
                xAxis: {
                    type: 'category',
                    data: days,
                    boundaryGap: false,
                    axisLine: {
                        lineStyle: {
                            color: utils.getGrays()['300'],
                            type: 'solid'
                        }
                    },
                    axisTick: {
                        show: false
                    },
                    axisLabel: {
                        color: utils.getGrays()['400'],
                        margin: 6,

                    },
                    splitLine: {
                        show: false
                    }
                },
                yAxis: {
                    type: 'value',
                    splitLine: {
                        lineStyle: {
                            color: utils.getGrays()['200'],

                        }
                    },
                    boundaryGap: false,
                    axisLabel: {
                        show: true,
                        color: utils.getGrays()['400'],
                        margin: 15
                    },
                    axisTick: {
                        show: false
                    },
                    axisLine: {
                        show: false
                    }
                },
                series: [{
                    name: '正面',
                    type: 'line',
                    symbolSize: 6,
                    itemStyle: {
                        color: utils.getGrays().white,
                        borderColor: utils.getColor('primary'),
                        borderWidth: 2
                    },
                    areaStyle: {
                        color: utils.rgbaColor(utils.getColor('primary'), 0.3)
                    },
                    lineStyle: {
                        color: utils.getColor('primary')
                    },
                    symbol: 'circle',
                    stack: 'product',
                    data: data_list[0]
                }, {
                    name: '偏正面',
                    type: 'line',
                    symbolSize: 6,
                    itemStyle: {
                        color: utils.getGrays().white,
                        borderColor: utils.getColor('info'),
                        borderWidth: 2
                    },
                    areaStyle: {
                        color: utils.rgbaColor(utils.getColor('info'), 0.3)
                    },
                    lineStyle: {
                        color: utils.getColor('info')
                    },
                    symbol: 'circle',
                    stack: 'product',
                    data: data_list[1]
                }, {
                    name: '中立',
                    type: 'line',
                    symbolSize: 6,
                    itemStyle: {
                        color: utils.getGrays().white,
                        borderColor: utils.getColor('success'),
                        borderWidth: 2
                    },
                    areaStyle: {
                        color: utils.rgbaColor(utils.getColor('success'), 0.3)
                    },
                    lineStyle: {
                        color: utils.getColor('success')
                    },
                    symbol: 'circle',
                    stack: 'product',
                    data: data_list[2]
                }, {
                    name: '偏负面',
                    type: 'line',
                    symbolSize: 6,
                    itemStyle: {
                        color: utils.getGrays().white,
                        borderColor: utils.getColor('warning'),
                        borderWidth: 2
                    },
                    areaStyle: {
                        color: utils.rgbaColor(utils.getColor('warning'), 0.3)
                    },
                    lineStyle: {
                        color: utils.getColor('warning')
                    },
                    symbol: 'circle',
                    stack: 'product',
                    data: data_list[3]
                }, {
                    name: '负面',
                    type: 'line',
                    symbolSize: 6,
                    itemStyle: {
                        color: utils.getGrays().white,
                        borderColor: utils.getColor('danger'),
                        borderWidth: 2
                    },
                    areaStyle: {
                        color: utils.rgbaColor(utils.getColor('danger'), 0.3)
                    },
                    lineStyle: {
                        color: utils.getColor('danger')
                    },
                    symbol: 'circle',
                    stack: 'product',
                    data: data_list[4]
                }],
                grid: {
                    right: 10,
                    left: 5,
                    bottom: 5,
                    top: 8,
                    containLabel: true
                }
            };
        };


        echartSetOption(chart, userOptions, getDefaultOptions);


        chart.getZr().on('click', function(param) {
            // 获取 点击的 触发点像素坐标
            const pointInPixel = [param.offsetX, param.offsetY]
            // 判断给定的点是否在指定的坐标系或者系列上
            if (chart.containPixel('grid', pointInPixel)) {
                // 获取到点击的 x轴 下标  转换为逻辑坐标
              let xIndex = chart.convertFromPixel({ seriesIndex: 0 },pointInPixel)[0]
              // 做一些其他事情
              console.log(xIndex)

              if (dayOrAnyday){
                var startTime;
                var endTime = moment().year() + "-" + days_list[xIndex];

                if (emotionTimeClick == 6) {
                    startTime = moment(endTime).subtract(30, 'minutes').format("YYYY-MM-DD HH:mm");
                }
                else if (emotionTimeClick == 12) {
                    startTime = moment(endTime).subtract(1, 'hours').format("YYYY-MM-DD HH:mm");
                }
                else if (emotionTimeClick == 24) {
                    startTime = moment(endTime).subtract(2, 'hours').format("YYYY-MM-DD HH:mm");
                }
               
                console.log(startTime)
                console.log(endTime)
                
                dataNewsList(token, startTime, endTime, emotion, media, page, newsNum);
                rangeStar = startTime;
                rangeOff = endTime;
                
            }
            else if (!dayOrAnyday){
                var startTime;
                var endTime = moment(days_list[xIndex]).format("YYYY-MM-DD HH:mm:ss");

                startTime = moment(endTime).subtract(1, "days").format("YYYY-MM-DD HH:mm:ss");
                dataNewsList(token, startTime, endTime, emotion, media, page, newsNum);

                console.log("任意时间的开始和结束时间")
                console.log(startTime)
                console.log(endTime)
                
            }

            rangeStar = startTime;
            rangeOff = endTime;


            }
          });
          


    }
};

//趋势图ExcelToday
function downloadLineChartToday() {
    console.log("点击下载");
    var dataLineChart = JSON.parse(localStorage.getItem("TempDatetrendToday")).dataLineChart;
    console.log("dataLineChart",dataLineChart)
    // 设置表格头
    sheetheader = dataLineChart.todayChartData;
    sheetheader.unshift("五度情感值");

    //将表格体设置为对象，注意对象的第一个key不能为0，可能会导致错误
    sheetdata = [];
    let count = 0;
    for (var item of dataLineChart.eachEmotionNumber) {
      let obj = {};
      obj = item;
      obj.unshift(1-count*0.5);
      count++;
      sheetdata.push(obj);
    }

    console.log("sheetdata",sheetdata);
    console.log(sheetheader);

    // 格式必须完全正确
    var nameString = "舆情变换趋势_" + sheetheader[1] + "_to_" + sheetheader[sheetheader.length - 1]
    getExcel(nameString, sheetheader, sheetdata);
}

//趋势图Excel任意day
function downloadLineChartAnyday() {
    console.log("点击下载");
    var dataLineChart = JSON.parse(localStorage.getItem("TempDatetrendAnyday")).dataLineChart;
    console.log("dataLineChart",dataLineChart)
    // 设置表格头
    sheetheader = dataLineChart.todayChartData;
    sheetheader.unshift("五度情感值");

    //将表格体设置为对象，注意对象的第一个key不能为0，可能会导致错误
    sheetdata = [];
    let count = 0;
    for (var item of dataLineChart.eachEmotionNumber) {
      let obj = {};
      obj = item;
      obj.unshift(1-count*0.5);
      count++;
      sheetdata.push(obj);
    }

    console.log("sheetdata",sheetdata);
    console.log(sheetheader);

    // 格式必须完全正确
    var nameString = "舆情变换趋势_" + sheetheader[1] + "_to_" + sheetheader[sheetheader.length - 1]
    getExcel(nameString, sheetheader, sheetdata);
}






