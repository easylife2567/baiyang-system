/* -------------------------------------------------------------------------- */

/*                               数据比例（第二个）                                    */

/* -------------------------------------------------------------------------- */
var echartsOverViewTodayPublicOpinionChartInit1 = function echartsPieEdgeAlignChartInit1() {
    var $echartPieAEdgeAlignChartEl = document.querySelector('.echart-overview-today-public-opinion-chart1');
    var data = [{
        value: 1800,
        name: '微博',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().warning, 0.9)
        }
    }, {
        value: 1048,
        name: '知乎',
        itemStyle: {
            color: utils.getColor('info')
        }
    }, {
        value: 735,
        name: '百度全网',
        itemStyle: {
            color: utils.getColor('primary')
        }
    }, {
        value: 580,
        name: '百度新闻',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().primary, 0.8)
        }
    }, {
        value: 484,
        name: '百家号',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().primary, 0.6)
        }
    }, {
        value: 600,
        name: '百度贴吧',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().primary, 0.4)
        }
    },  {
        value: 700,
        name: '微信',
        itemStyle: {
            color: utils.getColor('success')
        }
    },  {
        value: 300,
        name: '豆瓣',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().success, 0.7)
        }
    },{
        value: 300,
        name: '其他',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().dark, 0.4)
        }
    },{
        value: 300,
        name: '抖音',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().dark, 0.8)
        }
    },   {
        value: 300,
        name: '今日头条',
        itemStyle: {
            color: utils.getColor('danger')
        }
    },{
        value: 300,
        name: 'B站',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().danger, 0.8)
        }
    }, {
        value: 400,
        name: '快手',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().warning, 0.6)
        }
    }];

    if ($echartPieAEdgeAlignChartEl) {
        // Get options from data attribute
        var userOptions = utils.getData($echartPieAEdgeAlignChartEl, 'options');
        var chart = window.echarts.init($echartPieAEdgeAlignChartEl);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                title: [{
                    
                    left: 'center',
                    textStyle: {
                        color: utils.getGrays()['600']
                    }
                }, {
                    subtext: '各媒体数据量',
                    left: '50%',
                    top: '85%',
                    textAlign: 'center',
                    subtextStyle: {
                        color: utils.getGrays()['700']
                    }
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
                },
                series: [{
                    type: 'pie',
                    radius: window.innerWidth < 530 ? '45%' : '60%',
                    center: ['50%', '50%'],
                    data: data,
                    label: {
                        position: 'outer',
                        alignTo: 'edge',
                        margin: 20,
                        color: utils.getGrays()['700']
                    },
                    left: '5%',
                    right: '5%',
                    top: 0,
                    bottom: 0
                }]
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions); //- set chart radius on window resize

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
/* -------------------------------------------------------------------------- */

/*                               数据比例（第一个）                                    */

/* -------------------------------------------------------------------------- */
var echartsOverViewTodayPublicOpinionChartInit = function echartsPieEdgeAlignChartInit() {
    var $echartPieAEdgeAlignChartEl = document.querySelector('.echart-overview-today-public-opinion-chart');
    var data = [{
        value: 1800,
        name: '微博',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().warning, 0.9)
        }
    }, {
        value: 1048,
        name: '知乎',
        itemStyle: {
            color: utils.getColor('info')
        }
    }, {
        value: 735,
        name: '百度全网',
        itemStyle: {
            color: utils.getColor('primary')
        }
    }, {
        value: 580,
        name: '百度新闻',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().primary, 0.8)
        }
    }, {
        value: 484,
        name: '百家号',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().primary, 0.6)
        }
    }, {
        value: 600,
        name: '百度贴吧',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().primary, 0.4)
        }
    },  {
        value: 700,
        name: '微信',
        itemStyle: {
            color: utils.getColor('success')
        }
    },  {
        value: 300,
        name: '豆瓣',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().success, 0.7)
        }
    },{
        value: 300,
        name: '其他',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().dark, 0.4)
        }
    },{
        value: 300,
        name: '抖音',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().dark, 0.8)
        }
    },   {
        value: 300,
        name: '今日头条',
        itemStyle: {
            color: utils.getColor('danger')
        }
    },{
        value: 300,
        name: 'B站',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().danger, 0.8)
        }
    }, {
        value: 400,
        name: '快手',
        itemStyle: {
            color: utils.rgbaColor(utils.getColors().warning, 0.6)
        }
    }];

    if ($echartPieAEdgeAlignChartEl) {
        // Get options from data attribute
        var userOptions = utils.getData($echartPieAEdgeAlignChartEl, 'options');
        var chart = window.echarts.init($echartPieAEdgeAlignChartEl);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                title: [{
                    
                    left: 'center',
                    textStyle: {
                        color: utils.getGrays()['600']
                    }
                }, {
                    subtext: '各媒体数据量',
                    left: '50%',
                    top: '85%',
                    textAlign: 'center',
                    subtextStyle: {
                        color: utils.getGrays()['700']
                    }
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
                },
                series: [{
                    type: 'pie',
                    radius: window.innerWidth < 530 ? '45%' : '60%',
                    center: ['50%', '50%'],
                    data: data,
                    label: {
                        position: 'outer',
                        alignTo: 'edge',
                        margin: 20,
                        color: utils.getGrays()['700']
                    },
                    left: '5%',
                    right: '5%',
                    top: 0,
                    bottom: 0
                }]
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions); //- set chart radius on window resize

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
/* -------------------------------------------------------------------------- */

/*                               数据趋势（第一个）                               */

/* -------------------------------------------------------------------------- */

var echartsOverviewTodayDataLineInit = function totalSalesEcommerce() {
    var ECHART_LINE_TOTAL_SALES_ECOMM = '.echart-overview-data-line';
    var $echartsLineTotalSalesEcomm = document.querySelector(ECHART_LINE_TOTAL_SALES_ECOMM);
    var months = ['0时', '3时', '6时', '9时', '12时', '15时', '18时', '21时', '24时'];

    function getFormatter(params) {
        return params.map(function (_ref16, index) {
            var value = _ref16.value,
                borderColor = _ref16.borderColor;
            return "<span class= \"fas fa-circle\" style=\"color: ".concat(borderColor, "\"></span>\n    <span class='text-600'>").concat(index === 0 ? '当前数据' : '昨日数据', ": ").concat(value, "</span>");
        }).join('<br/>');
    }

    if ($echartsLineTotalSalesEcomm) {
        // Get options from data attribute
        var userOptions = utils.getData($echartsLineTotalSalesEcomm, 'options');
        var TOTAL_MOUNT_YESTERDAY = "#".concat(userOptions.optionOne);
        var TOTAL_MOUNT_TODAY = "#".concat(userOptions.optionTwo);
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
                        color: utils.getColors().dark
                    },
                    borderWidth: 1,
                    formatter: function formatter(params) {
                        return getFormatter(params);
                    },
                    transitionDuration: 0,
                    position: function position(pos, params, dom, rect, size) {
                        return getPosition(pos, params, dom, rect, size);
                    }
                },
                legend: {
                    data: ['今日数据', '昨日数据'],
                    show: false
                },
                xAxis: {
                    type: 'category',
                    data:['0时', '3时', '6时', '9时', '12时', '15时', '18时', '21时', '24时'],
                    boundaryGap: false,
                    axisPointer: {
                        lineStyle: {
                            color: utils.getColor('300'),
                            type: 'dashed'
                        }
                    },
                    splitLine: {
                        show: false
                    },
                    axisLine: {
                        lineStyle: {
                            // color: utils.getGrays()['300'],
                            color: utils.rgbaColor('#000', 0.01),
                            type: 'dashed'
                        }
                    },
                    axisTick: {
                        show: false
                    },
                    axisLabel: {
                        color: utils.getColor('400'),
                        // formatter: function formatter(value) {
                        //     // var date = new Date(value);
                        //     // return "".concat(months[date.getMonth()], " ").concat(date.getDate());
                        //     return ""
                        // },

                        margin: 15 // showMaxLabel: false

                    }
                },
                yAxis: {
                    type: 'value',
                    axisPointer: {
                        show: false
                    },
                    splitLine: {
                        lineStyle: {
                            color: utils.getColor('300'),
                            type: 'dashed'
                        }
                    },
                    boundaryGap: false,
                    axisLabel: {
                        show: true,
                        color: utils.getColor('400'),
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
                    name: '今日数据',
                    type: 'line',
                    data: [0, 30, 60, 62, 85, 90, 150, 180, 210],
                    lineStyle: {
                        color: utils.getColor('primary')
                    },
                    itemStyle: {
                        borderColor: utils.getColor('primary'),
                        borderWidth: 2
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
                            colorStops: [{
                                offset: 0,
                                color: utils.rgbaColor(utils.getColor('primary'), 0.2)
                            }, {
                                offset: 1,
                                color: utils.rgbaColor(utils.getColor('primary'), 0)
                            }]
                        }
                    }
                }, {
                    name: '昨日数据',
                    type: 'line',
                    data: [0, 15, 45, 49, 60, 110, 122, 130, 135],
                    lineStyle: {
                        color: utils.rgbaColor(utils.getColor('warning'), 0.3)
                    },
                    itemStyle: {
                        borderColor: utils.rgbaColor(utils.getColor('warning'), 0.6),
                        borderWidth: 2
                    },
                    symbol: 'circle',
                    symbolSize: 10,
                    hoverAnimation: true
                }],
                grid: {
                    right: '18px',
                    left: '40px',
                    bottom: '15%',
                    top: '5%'
                }
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
        totalSalesLastMonth.addEventListener('click', function () {
            chart.dispatchAction({
                type: 'legendToggleSelect',
                name: '今日数据'
            });
        });
        totalSalesPreviousYear.addEventListener('click', function () {
            chart.dispatchAction({
                type: 'legendToggleSelect',
                name: '昨日数据'
            });
        });
    }
};
/* -------------------------------------------------------------------------- */

/*                               数据趋势（第二个）                               */

/* -------------------------------------------------------------------------- */

var echartsOverviewTodayDataLineInit1 = function totalSalesEcommerce1() {
    var ECHART_LINE_TOTAL_SALES_ECOMM = '.echart-overview-data-line1';
    var $echartsLineTotalSalesEcomm = document.querySelector(ECHART_LINE_TOTAL_SALES_ECOMM);
    var months = ['0时', '3时', '6时', '9时', '12时', '15时', '18时', '21时', '24时'];

    function getFormatter(params) {
        return params.map(function (_ref16, index) {
            var value = _ref16.value,
                borderColor = _ref16.borderColor;
            return "<span class= \"fas fa-circle\" style=\"color: ".concat(borderColor, "\"></span>\n    <span class='text-600'>").concat(index === 0 ? '当前数据' : '昨日数据', ": ").concat(value, "</span>");
        }).join('<br/>');
    }

    if ($echartsLineTotalSalesEcomm) {
        // Get options from data attribute
        var userOptions = utils.getData($echartsLineTotalSalesEcomm, 'options');
        var TOTAL_MOUNT_YESTERDAY = "#".concat(userOptions.optionOne);
        var TOTAL_MOUNT_TODAY = "#".concat(userOptions.optionTwo);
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
                        color: utils.getColors().dark
                    },
                    borderWidth: 1,
                    formatter: function formatter(params) {
                        return getFormatter(params);
                    },
                    transitionDuration: 0,
                    position: function position(pos, params, dom, rect, size) {
                        return getPosition(pos, params, dom, rect, size);
                    }
                },
                legend: {
                    data: ['今日数据', '昨日数据'],
                    show: false
                },
                xAxis: {
                    type: 'category',
                    data:['0时', '3时', '6时', '9时', '12时', '15时', '18时', '21时', '24时'],
                    boundaryGap: false,
                    axisPointer: {
                        lineStyle: {
                            color: utils.getColor('300'),
                            type: 'dashed'
                        }
                    },
                    splitLine: {
                        show: false
                    },
                    axisLine: {
                        lineStyle: {
                            // color: utils.getGrays()['300'],
                            color: utils.rgbaColor('#000', 0.01),
                            type: 'dashed'
                        }
                    },
                    axisTick: {
                        show: false
                    },
                    axisLabel: {
                        color: utils.getColor('400'),
                        // formatter: function formatter(value) {
                        //     // var date = new Date(value);
                        //     // return "".concat(months[date.getMonth()], " ").concat(date.getDate());
                        //     return ""
                        // },

                        margin: 15 // showMaxLabel: false

                    }
                },
                yAxis: {
                    type: 'value',
                    axisPointer: {
                        show: false
                    },
                    splitLine: {
                        lineStyle: {
                            color: utils.getColor('300'),
                            type: 'dashed'
                        }
                    },
                    boundaryGap: false,
                    axisLabel: {
                        show: true,
                        color: utils.getColor('400'),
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
                    name: '今日数据',
                    type: 'line',
                    data: [0, 30, 60, 62, 85, 90, 150, 180, 210],
                    lineStyle: {
                        color: utils.getColor('primary')
                    },
                    itemStyle: {
                        borderColor: utils.getColor('primary'),
                        borderWidth: 2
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
                            colorStops: [{
                                offset: 0,
                                color: utils.rgbaColor(utils.getColor('primary'), 0.2)
                            }, {
                                offset: 1,
                                color: utils.rgbaColor(utils.getColor('primary'), 0)
                            }]
                        }
                    }
                }, {
                    name: '昨日数据',
                    type: 'line',
                    data: [0, 15, 45, 49, 60, 110, 122, 130, 135],
                    lineStyle: {
                        color: utils.rgbaColor(utils.getColor('warning'), 0.3)
                    },
                    itemStyle: {
                        borderColor: utils.rgbaColor(utils.getColor('warning'), 0.6),
                        borderWidth: 2
                    },
                    symbol: 'circle',
                    symbolSize: 10,
                    hoverAnimation: true
                }],
                grid: {
                    right: '18px',
                    left: '40px',
                    bottom: '15%',
                    top: '5%'
                }
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
        totalSalesLastMonth.addEventListener('click', function () {
            chart.dispatchAction({
                type: 'legendToggleSelect',
                name: '今日数据'
            });
        });
        totalSalesPreviousYear.addEventListener('click', function () {
            chart.dispatchAction({
                type: 'legendToggleSelect',
                name: '昨日数据'
            });
        });
    }
};
//数据比例
docReady(echartsOverViewTodayPublicOpinionChartInit);
//数据趋势
docReady(echartsOverviewTodayDataLineInit);
//数据比例
docReady(echartsOverViewTodayPublicOpinionChartInit1);
//数据趋势
docReady(echartsOverviewTodayDataLineInit1);