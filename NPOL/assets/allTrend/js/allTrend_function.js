
// 获取任意时间段每日舆情数据的函数（总量）
// token:令牌
// starttime:开始时间；
// endtime:结束时间；
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔
function getTimeAnydayZongliang(token, starttime, endtime, timeType, spanNumber) {
    $.ajax({
        url: url + 'getTaishigangzhiTotalMediaTrendBytime', //请求地址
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
            media = "";
            dailyList = dailyDataFormat(data);
            legendData = dailyLegendData(dailyList);
            docReady(echartsLineDataSummaryZongliangChartInit);
            // console.log(dailyList)
            
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}

// 获取任意时间段每日舆情数据的函数（分平台）
// token:令牌
// starttime:开始时间；
// endtime:结束时间；
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔
function getTimeAnyday(token, starttime, endtime, timeType, spanNumber) {
    $.ajax({
        url: url + 'getTaishigangzhiEachMediaTrendBytime', //请求地址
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
            media = "";
            dailyList = dailyDataFormat(data);
            legendData = dailyLegendData(dailyList);
            docReady(echartsLineDataSummaryFenpingtaiChartInit);
            // console.log(legendData)
            
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}

// 获取任意时间段每日舆情五度情感的函数
// token:令牌
// timeRange:开始和结束的时间间隔；
// rangetype:时间间隔的类型；
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔
function getModTrendByTime(token, starttime, endtime, timeType, spanNumber) {
    $.ajax({
        url: url + 'getTaishigangzhiTotalModTrendByTime', //请求地址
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
            var days_list = data["data"]["todayChartData"];
            var data_list = data["data"]["eachEmotionNumber"];
            overviewData=addDataOverview(data_list);
            console.log(overviewData);
            dataOverviewDatasetChartInit(overviewData);

            docReady(echartsLineEmotionalTrendQingganDatasetChartInit(days_list,data_list));
            
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}

// 数据格式化，返回图表所需数据格式
function dailyDataFormat(data) {
    var timeAxis = data["data"]["todayChartData"];
    timeAxis.unshift("platform");
    var dailyList = data["data"]["eachMediaNumber"];
    dailyList.unshift(timeAxis);
    return dailyList
}

// legend条目
function dailyLegendData(dailyList) {
    legendData = [];
    for (var i = 1; i < dailyList.length; i++) {
        legendData.push(dailyList[i][0])
    }
    return legendData;
}

// 计算信息总量
function addDataOverview(data_list) {
    dataOverview_total=0;
    dataOverview_positiveTotal=0;
    dataOverview_neutralTotal=0;
    dataOverview_negativeTotal=0;
    console.log(data_list);
    for (var i = 1; i < data_list.length; i++) {
        for (var j = 1; j < data_list[i].length; j++) {
            if(i==0||i==1){
                dataOverview_positiveTotal+=parseInt(data_list[i][j]);
            }
            else if(i==2){
                dataOverview_neutralTotal+=parseInt(data_list[i][j]);
            }
            else{
                dataOverview_negativeTotal+=parseInt(data_list[i][j]);
            }
        }
    }
    dataOverview_total=parseInt(dataOverview_positiveTotal)+parseInt(dataOverview_neutralTotal)+parseInt(dataOverview_negativeTotal);
    var overviewData = [dataOverview_total,  dataOverview_positiveTotal, dataOverview_neutralTotal, dataOverview_negativeTotal]; 
    return overviewData;
}

//数据概览
function dataOverviewDatasetChartInit(overviewData){
    $("#dataOverview_total").html(overviewData[0]);
    $("#dataOverview_positiveTotal").html(overviewData[1]);
    $("#dataOverview_neutralTotal").html(overviewData[2]);
    $("#dataOverview_negativeTotal").html(overviewData[3]);


};

//折线图1 总量趋势
var echartsLineDataSummaryZongliangChartInit = function echartsLineDataSummaryZongliangDatasetChartInit() {
    var $dataSummaryZongliangLineChart = document.querySelector('.dataSummaryZongliang');
    
    if ($dataSummaryZongliangLineChart) {
        // Get options from data attribute
        var userOptions = utils.getData($dataSummaryZongliangLineChart, 'options');
        var chart;
        if (chart != null && chart != "" && chart != undefined) {
            chart.dispose();
        }

        // 基于准备好的dom，初始化echarts实例
        chart = window.echarts.init($dataSummaryZongliangLineChart);
        var newdata = dailyList.slice();
        // console.log(newdata)
        // 指定图表的配置项和数据
        var getDefaultOptions = function getDefaultOptions() {
            return {
                tooltip: {
                trigger: 'axis',
                axisPointer: {
                    animation: false
                }
                },

                dataset: {
                    source: newdata
                },
                xAxis: {
                type: 'category',
                },
                yAxis: {
                type: 'value'
                },
                series: [{
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                }
                ],
                grid:{
                    x:80,
                    y:20,
                }
                
            };
        };
        // 使用刚指定的配置项和数据显示图表。
        echartSetOption(chart, userOptions, getDefaultOptions);
        
    }
};

//折线图2 分平台趋势
var echartsLineDataSummaryFenpingtaiChartInit = function echartsLineDataSummaryFenpingtaiDatasetChartInit() {
    var $dataSummaryFenpingtaiLineChart = document.querySelector('.dataSummaryFenpingtai');
    
    if ($dataSummaryFenpingtaiLineChart) {
        // Get options from data attribute
        var userOptions = utils.getData($dataSummaryFenpingtaiLineChart, 'options');
        var chart;
        if (chart != null && chart != "" && chart != undefined) {
            chart.dispose();
        }

        // 基于准备好的dom，初始化echarts实例
        chart = window.echarts.init($dataSummaryFenpingtaiLineChart);
        var newdata = dailyList.slice();
        // console.log(newdata)
        // 指定图表的配置项和数据
        var getDefaultOptions = function getDefaultOptions() {
            return {
                legend: {
                    left: 'center',
                    bottom: 'bottom',
                    type:'scroll',
                },
                tooltip: {
                trigger: 'axis',
                axisPointer: {
                    animation: false
                }
                },

                dataset: {
                    source: newdata
                },
                xAxis: {
                type: 'category',
                },
                yAxis: {
                type: 'value'
                },
                series: [{
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                }, {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                }, {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                }, {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                },
                {
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },

                }
                ],
                grid:{
                    x:80,
                    y:20,
                }
                
            };
        };
        // 使用刚指定的配置项和数据显示图表。
        echartSetOption(chart, userOptions, getDefaultOptions);
        
    }
};

//折线图3-1 情感走势
function echartsLineEmotionalTrendQingganDatasetChartInit(days_list,data_list) {
    var $emotionalTrendQingganLineChart = document.querySelector('.emotionalTrendQinggan');

    if ($emotionalTrendQingganLineChart) {
        // Get options from data attribute
        var userOptions = utils.getData($emotionalTrendQingganLineChart, 'options');
        var chart;
        var days = days_list;
        if (chart != null && chart != "" && chart != undefined) {
            chart.dispose();
        }

        // 基于准备好的dom，初始化echarts实例
        chart = window.echarts.init($emotionalTrendQingganLineChart);
        
       
        // 指定图表的配置项和数据
        var getDefaultOptions = function getDefaultOptions() {
            return {
                legend: {
                    left: 'center',
                    bottom: 'bottom',
                    type:'scroll',
                },
                tooltip: {
                trigger: 'axis',
                axisPointer: {
                    animation: false
                }
                },
                xAxis: {
                type: 'category',
                data: days,
                },
                yAxis: {
                type: 'value'
                },
                series: [{
                    name: '正面',
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                    data: data_list[0]
                }, {
                    name: '偏正面',
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                    data: data_list[1]
                }, {
                    name: '中立',
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                    data: data_list[2]
                }, {
                    name: '偏负面',
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                    data: data_list[3]
                }, {
                    name: '负面',
                    type: 'line',
                    smooth: true,
                    seriesLayoutBy: 'row',
                    emphasis: {
                        focus: 'series'
                    },
                    data: data_list[4]
                }
                ],
                grid:{
                    x:80,
                    y:20,
                }
                
            };
        };
        // 使用刚指定的配置项和数据显示图表。
        echartSetOption(chart, userOptions, getDefaultOptions);
        
    }
};

