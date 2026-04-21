
/* -------------------------------------------------------------------------- */

/*                             微博微博媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var weibomediaMoodDoughnutChartInit = function weibomediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.weibo-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             微博媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var weibomediaLineAreaChartInit = function weibomediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.weibo-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };

  /* -------------------------------------------------------------------------- */

/*                             百度媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var baidumediaMoodDoughnutChartInit = function baidumediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.baidu-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             百度媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var baidumediaLineAreaChartInit = function baidumediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.baidu-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };

  /* -------------------------------------------------------------------------- */

/*                             百度新闻媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var baiduxinwenmediaMoodDoughnutChartInit = function baiduxinwenmediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.baiduxinwen-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             百度新闻媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var baiduxinwenmediaLineAreaChartInit = function baiduxinwenmediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.baiduxinwen-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };

  /* -------------------------------------------------------------------------- */

/*                             百家号媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var baijiahaomediaMoodDoughnutChartInit = function baijiahaomediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.baijiahao-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             百家号媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var baijiahaomediaLineAreaChartInit = function baijiahaomediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.baijiahao-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


    /* -------------------------------------------------------------------------- */

/*                             知乎媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var zhihumediaMoodDoughnutChartInit = function zhihumediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.zhihu-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             知乎媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var zhihumediaLineAreaChartInit = function zhihumediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.zhihu-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };

    /* -------------------------------------------------------------------------- */

/*                             今日头条媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var jinritoutiaomediaMoodDoughnutChartInit = function jinritoutiaomediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.jinritoutiao-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             今日头条媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var jinritoutiaomediaLineAreaChartInit = function jinritoutiaomediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.jinritoutiao-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };

    /* -------------------------------------------------------------------------- */

/*                             微信媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var weixinmediaMoodDoughnutChartInit = function weixinmediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.weixin-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             微信媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var weixinmediaLineAreaChartInit = function weixinmediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.weixin-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


    /* -------------------------------------------------------------------------- */

/*                             bilibili媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var bilibilimediaMoodDoughnutChartInit = function bilibilimediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.bilibili-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             bilibili媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var bilibilimediaLineAreaChartInit = function bilibilimediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.bilibili-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


    /* -------------------------------------------------------------------------- */

/*                             抖音媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var douyinmediaMoodDoughnutChartInit = function douyinmediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.douyin-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             抖音媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var douyinmediaLineAreaChartInit = function douyinmediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.douyin-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


    /* -------------------------------------------------------------------------- */

/*                             快手媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var kuaishoumediaMoodDoughnutChartInit = function kuaishoumediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.kuaishou-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             快手媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var kuaishoumediaLineAreaChartInit = function kuaishoumediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.kuaishou-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


    /* -------------------------------------------------------------------------- */

/*                             百度贴吧媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var baidutiebamediaMoodDoughnutChartInit = function baidutiebamediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.baidutieba-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             百度贴吧媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var baidutiebamediaLineAreaChartInit = function baidutiebamediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.baidutieba-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


    /* -------------------------------------------------------------------------- */

/*                             豆瓣媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var doubanmediaMoodDoughnutChartInit = function doubanmediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.douban-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             豆瓣媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var doubanmediaLineAreaChartInit = function doubanmediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.douban-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


    /* -------------------------------------------------------------------------- */

/*                             谷歌全网媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var gugemediaMoodDoughnutChartInit = function gugemediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.guge-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             谷歌全网媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var gugemediaLineAreaChartInit = function gugemediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.guge-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };

    /* -------------------------------------------------------------------------- */

/*                             谷歌新闻媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var gugexinwenmediaMoodDoughnutChartInit = function gugexinwenmediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.gugexinwen-media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


/* -------------------------------------------------------------------------- */

/*                             谷歌新闻媒体趋势图                            */

/* -------------------------------------------------------------------------- */

var gugexinwenmediaLineAreaChartInit = function gugexinwenmediaLineAreaChartInit() {
    var $lineAreaChartEl = document.querySelector('.gugexinwen-media-line-area-chart-example');
  
    if ($lineAreaChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($lineAreaChartEl, 'options');
      var chart = window.echarts.init($lineAreaChartEl);
      var months = ['12时', '13时', '14时', '15时', '16时', '17时', '18时', '19时', '20时', '21时', '22时', '23时'];
      var data = [1142, 1160, 1179, 946, 1420, 1434, 986, 1247, 1051, 1297, 927, 1282];
    
      function arrayMin(arr) {
        var len = arr.length, min = Infinity;
        while (len--) {
          if (Number(arr[len]) < min) {
            min = Number(arr[len]);
          }
        }
        return min;
      };

      var minLine = arrayMin(data)-100;

      var _tooltipFormatter8 = function _tooltipFormatter8(params) {
        return "\n      <div>\n          <h6 class=\"fs--1 text-700 mb-0\">\n            <span class=\"fas fa-circle me-1\" style='color:".concat(params[0].borderColor, "'></span>\n            ").concat(params[0].name, " : ").concat(params[0].value, "\n          </h6>\n      </div>\n      ");
      };
  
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
            formatter: _tooltipFormatter8,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'category',
            data: months,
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
              formatter: function formatter(value) {
                return value.substring(0, 3);
              },
              margin: 15
            },           
             axisTick: {
                show: true
              },
            splitLine: {
              show: false
            }
          },
          yAxis: {
            type: 'value',
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              },
              show: false
            },
            boundaryGap: false,
            axisLabel: {
              show: false,
              color: utils.getGrays()['400'],
              margin: 15
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            min: minLine
          },
          series: [{
            type: 'line',
            data: data,
            itemStyle: {
              color: utils.getGrays().white,
              borderColor: utils.getColor('primary'),
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            showSymbol: false,
            symbolSize: 10,
            symbol: 'circle',
            smooth: false,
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
                  color: utils.rgbaColor(utils.getColors().primary, 0.5)
                }, {
                  offset: 1,
                  color: utils.rgbaColor(utils.getColors().primary, 0)
                }]
              }
            }
          }],
          grid: {
            right: '3%',
            left: '3%',
            bottom: '20%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };



  /* -------------------------------------------------------------------------- */

/*                             媒体关键词情感占比                           */

/* -------------------------------------------------------------------------- */


var mediaHorizontalStackedChartInit = function mediaHorizontalStackedChartInit() {
    var $horizontalStackChartEl = document.querySelector('.media-horizontal-stacked-chart-example');
  
    if ($horizontalStackChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($horizontalStackChartEl, 'options');
      var chart = window.echarts.init($horizontalStackChartEl);
      var days = ['中国传媒大学', '小白杨', '高教', '思政课', '中传', '广院'];
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          color: [utils.getColor('primary'), utils.getColor('danger'), utils.getColor('info')],
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            },
            padding: [7, 10],
            backgroundColor: utils.getGrays()['100'],
            borderColor: utils.getGrays()['300'],
            textStyle: {
              color: utils.getColors().dark
            },
            borderWidth: 1,
            transitionDuration: 0,
            formatter: tooltipFormatter
          },
          toolbox: {
            feature: {
              magicType: {
                type: ['stack', 'tiled']
              }
            },
            right: 0
          },
          legend: {
            data: ['正面', '负面', '中立'],
            textStyle: {
              color: utils.getGrays()['600']
            },
            left: 'center'
          },
          xAxis: {
            type: 'value',
            axisLine: {
              show: false,
              lineStyle: {
                color: utils.getGrays()['300']
              }
            },
            axisTick: {
              show: false
            },
            axisLabel: {
                show: false,
              color: utils.getGrays()['500']
            },
            splitLine: {
              lineStyle: {
                show: false,
                color: utils.getGrays()['200']
              }
            }
          },
          yAxis: {
            type: 'category',
            data: days,
            axisLine: {
              lineStyle: {
                show: true,
                color: utils.getGrays()['300']
              }
            },
            axisTick: {
              show: false
            },
            axisLabel: {
              color: utils.getGrays()['500'],
              formatter: function formatter(value) {
                return value.substring(0, 3);
              }
            }
          },
          series: [{
            name: '正面',
            type: 'bar',
            stack: 'total',
            label: {
              show: true,
              textStyle: {
                color: '#fff'
              }
            },
            emphasis: {
              focus: 'series'
            },
            data: [120, 102, 131, 134, 90, 130]
          }, {
            name: '负面',
            type: 'bar',
            stack: 'total',
            label: {
              show: true
            },
            emphasis: {
              focus: 'series'
            },
            data: [120, 188, 101, 20, 30, 130]
          }, {
            name: '中立',
            type: 'bar',
            stack: 'total',
            label: {
              show: true,
              textStyle: {
                color: '#fff'
              }
            },
            emphasis: {
              focus: 'series'
            },
            data: [30, 182, 191, 234, 90, 30]
          }],
          grid: {
            right: 15,
            left: 5,
            bottom: 5,
            top: '13%',
            containLabel: true
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };

var bandwidthSavedInit = function bandwidthSavedInit() {
  var $echartsBandwidthSaved = document.querySelector('.echart-bandwidth-saved');

  if ($echartsBandwidthSaved) {
    var userOptions = utils.getData($echartsBandwidthSaved, 'options');
    var chart = window.echarts.init($echartsBandwidthSaved);

    var getDefaultOptions = function getDefaultOptions() {
      return {
        series: [{
          type: 'gauge',
          startAngle: 90,
          endAngle: -270,
          radius: '90%',
          pointer: {
            show: false
          },
          progress: {
            show: true,
            overlap: false,
            roundCap: true,
            clip: false,
            itemStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [{
                  offset: 0,
                  color: '#1970e2'
                }, {
                  offset: 1,
                  color: '#4695ff'
                }]
              }
            }
          },
          axisLine: {
            lineStyle: {
              width: 8,
              color: [[1, utils.getColor('200')]]
            }
          },
          splitLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          axisLabel: {
            show: false
          },
          data: [{
            value: 93,
            detail: {
              offsetCenter: ['7%', '4%']
            }
          }],
          detail: {
            width: 50,
            height: 14,
            fontSize: 28,
            fontWeight: 500,
            fontFamily: 'poppins',
            color: utils.getColor('500'),
            formatter: '{value}%',
            valueAnimation: true
          },
          animationDuration: 3000
        }]
      };
    };

    var initChart = function initChart() {
      if (utils.isScrolledIntoView($echartsBandwidthSaved)) {
        echartSetOption(chart, userOptions, getDefaultOptions);
        window.removeEventListener('scroll', initChart);
      }
    };

    window.addEventListener('scroll', initChart);
  }
};

/* -------------------------------------------------------------------------- */

/*                            Bandwidth Saved                                 */

/* -------------------------------------------------------------------------- */


var mediaSavedInit = function mediaSavedInit() {
    var $echartsBandwidthSaved = document.querySelector('.echart-media-compute');
  
    if ($echartsBandwidthSaved) {
      var userOptions = utils.getData($echartsBandwidthSaved, 'options');
      var chart = window.echarts.init($echartsBandwidthSaved);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          series: [{
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            radius: '90%',
            pointer: {
              show: false
            },
            progress: {
              show: true,
              overlap: false,
              roundCap: true,
              clip: false,
              itemStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [{
                    offset: 0,
                    color: '#1970e2'
                  }, {
                    offset: 1,
                    color: '#4695ff'
                  }]
                }
              }
            },
            axisLine: {
              lineStyle: {
                width: 8,
                color: [[1, utils.getColor('200')]]
              }
            },
            splitLine: {
              show: false
            },
            axisTick: {
              show: false
            },
            axisLabel: {
              show: false
            },
            data: [{
              value: 93,
              detail: {
                offsetCenter: ['7%', '4%']
              }
            }],
            detail: {
              width: 50,
              height: 14,
              fontSize: 28,
              fontWeight: 500,
              fontFamily: 'poppins',
              color: utils.getColor('500'),
              formatter: '{value}%',
              valueAnimation: true
            },
            animationDuration: 3000
          }]
        };
      };
  
      var initChart = function initChart() {
        if (utils.isScrolledIntoView($echartsBandwidthSaved)) {
          echartSetOption(chart, userOptions, getDefaultOptions);
          window.removeEventListener('scroll', initChart);
        }
      };
  
      window.addEventListener('scroll', initChart);
    }
  };


  /* -------------------------------------------------------------------------- */

/*                            Bandwidth Saved                                 */

/* -------------------------------------------------------------------------- */


var bandwidthSavedInit = function bandwidthSavedInit() {
    var $echartsBandwidthSaved = document.querySelector('.echart-bandwidth-saved');
  
    if ($echartsBandwidthSaved) {
      var userOptions = utils.getData($echartsBandwidthSaved, 'options');
      var chart = window.echarts.init($echartsBandwidthSaved);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          series: [{
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            radius: '90%',
            pointer: {
              show: false
            },
            progress: {
              show: true,
              overlap: false,
              roundCap: true,
              clip: false,
              itemStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [{
                    offset: 0,
                    color: '#1970e2'
                  }, {
                    offset: 1,
                    color: '#4695ff'
                  }]
                }
              }
            },
            axisLine: {
              lineStyle: {
                width: 6,
                color: [[1, utils.getColor('200')]]
              }
            },
            splitLine: {
              show: false
            },
            axisTick: {
              show: false
            },
            axisLabel: {
              show: false
            },
            data: [{
              value: 83.2,
              detail: {
                offsetCenter: ['2%', '4%']
              }
            }],
            detail: {
              width: 50,
              height: 14,
              fontSize: 28,
              fontWeight: 500,
              fontFamily: 'poppins',
              color: utils.getColor('500'),
              formatter: '{value}',
              valueAnimation: true
            },
            animationDuration: 3000
          }]
        };
      };
  
      var initChart = function initChart() {
        if (utils.isScrolledIntoView($echartsBandwidthSaved)) {
          echartSetOption(chart, userOptions, getDefaultOptions);
          window.removeEventListener('scroll', initChart);
        }
      };
  
      window.addEventListener('scroll', initChart);
    }
  };


  /* -------------------------------------------------------------------------- */

/*                             媒体情绪环形图                         */

/* -------------------------------------------------------------------------- */


var mediaMoodDoughnutChartInit = function mediaMoodDoughnutChartInit() {
    var $doughnutChartEl = document.querySelector('.media-mood-doughnut-chart');
  
    if ($doughnutChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($doughnutChartEl, 'options');
      var chart = window.echarts.init($doughnutChartEl);
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          legend: {
            left: 'center',
            top: 'bottom',
            
            textStyle: {
              color: utils.getGrays()['600']
            }
          },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [{
              value: 1048,
              name: '正面',
              itemStyle: {
                color: utils.getColor('primary')
              }
            }, {
              value: 735,
              name: '负面',
              itemStyle: {
                color: utils.getColor('danger')
              }
            }, {
              value: 580,
              name: '中立',
              itemStyle: {
                color: utils.getColor('info')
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
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


  /* -------------------------------------------------------------------------- */

/*                             Echarts Active Users                           */

/* -------------------------------------------------------------------------- */


var activeMediaChartReportInit = function activeMediaChartReportInit() {
    var $echartsActiveUsersChart = document.querySelector('.echart-active-media-report');
  
    if ($echartsActiveUsersChart) {
      var userOptions = utils.getData($echartsActiveUsersChart, 'options');
      var chart = window.echarts.init($echartsActiveUsersChart);
  
      var _tooltipFormatter = function _tooltipFormatter(params) {
        return "\n      <div>\n        <p class='mb-2 text-600'>".concat(window.dayjs(params[0].axisValue).format('MMM DD, YYYY'), "</p>\n        <div class='ms-1'>\n          <h6 class=\"fs--1 text-700\"><span class=\"fas fa-circle text-primary me-2\"></span>").concat(params[0].value, "</h6>\n          <h6 class=\"fs--1 text-700\"><span class=\"fas fa-circle text-danger me-2\"></span>").concat(params[1].value, "</h6>\n          <h6 class=\"fs--1 text-700\"><span class=\"fas fa-circle text-info me-2\"></span>").concat(params[2].value, "</h6>\n        </div>\n      </div>\n      ");
      };
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          color: [utils.getColor('primary'), utils.getColor('danger'), utils.getColor('info')],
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
            formatter: _tooltipFormatter
          },
          xAxis: {
            type: 'category',
            data: utils.getPastDates(30).map(function (date) {
              return window.dayjs(date).format('DD MMM, YYYY');
            }),
            boundaryGap: false,
            silent: true,
            axisPointer: {
              lineStyle: {
                color: utils.getGrays()['300']
              }
            },
            splitLine: {
              show: false
            },
            axisLine: {
              lineStyle: {
                color: utils.getGrays()['300']
              }
            },
            axisTick: {
              show: true,
              length: 20,
              lineStyle: {
                color: utils.getGrays()['200']
              },
              interval: 5
            },
            axisLabel: {
              color: utils.getGrays()['600'],
              formatter: function formatter(value) {
                return window.dayjs(value).format('MMM DD');
              },
              align: 'left',
              fontSize: 11,
              padding: [0, 0, 0, 5],
              interval: 5
            }
          },
          yAxis: {
            type: 'value',
            position: 'right',
            axisPointer: {
              show: false
            },
            splitLine: {
              lineStyle: {
                color: utils.getGrays()['200']
              }
            },
            axisLabel: {
              show: true,
              color: utils.getGrays()['600'],
              formatter: function formatter(value) {
                return "".concat(Math.round(value / 1000 * 10) / 10, "k");
              }
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            }
          },
          series: [{
            type: 'line',
            data: [4164, 4652, 4817, 4841, 4920, 5439, 5486, 5498, 5512, 5538, 5841, 5877, 6086, 6146, 6199, 6431, 6704, 7939, 8127, 8296, 8322, 8389, 8411, 8502, 8868, 8977, 9273, 9325, 9345, 9430],
            showSymbol: false,
            symbol: 'circle',
            itemStyle: {
              borderColor: utils.getColors().primary,
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('primary')
            },
            symbolSize: 2
          }, {
            type: 'line',
            data: [2164, 2292, 2386, 2430, 2528, 3045, 3255, 3295, 3481, 3604, 3688, 3840, 3932, 3949, 4003, 4298, 4424, 4869, 4922, 4973, 5155, 5267, 5566, 5689, 5692, 5758, 5773, 5799, 5960, 6000],
            showSymbol: false,
            symbol: 'circle',
            itemStyle: {
              borderColor: utils.getColors().danger,
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('danger')
            },
            symbolSize: 2
          }, {
            type: 'line',
            data: [1069, 1089, 1125, 1141, 1162, 1179, 1185, 1216, 1274, 1322, 1346, 1395, 1439, 1564, 1581, 1590, 1656, 1815, 1868, 2010, 2133, 2179, 2264, 2265, 2278, 2343, 2354, 2456, 2472, 2480],
            showSymbol: false,
            symbol: 'circle',
            itemStyle: {
              borderColor: utils.getColors().info,
              borderWidth: 2
            },
            lineStyle: {
              color: utils.getColor('info')
            },
            symbolSize: 2
          }],
          grid: {
            right: '30px',
            left: '5px',
            bottom: '20px',
            top: '20px'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };


// #####################################

  docReady(weibomediaLineAreaChartInit);
  docReady(weibomediaMoodDoughnutChartInit);
  docReady(baidumediaLineAreaChartInit);
  docReady(baidumediaMoodDoughnutChartInit);
  docReady(baiduxinwenmediaLineAreaChartInit);
  docReady(baiduxinwenmediaMoodDoughnutChartInit);
  docReady(baijiahaomediaLineAreaChartInit);
  docReady(baijiahaomediaMoodDoughnutChartInit);
  docReady(zhihumediaLineAreaChartInit);
  docReady(zhihumediaMoodDoughnutChartInit);
  docReady(jinritoutiaomediaLineAreaChartInit);
  docReady(jinritoutiaomediaMoodDoughnutChartInit);
  docReady(weixinmediaLineAreaChartInit);
  docReady(weixinmediaMoodDoughnutChartInit);
  docReady(bilibilimediaLineAreaChartInit);
  docReady(bilibilimediaMoodDoughnutChartInit);
  docReady(douyinmediaLineAreaChartInit);
  docReady(douyinmediaMoodDoughnutChartInit);
  docReady(kuaishoumediaLineAreaChartInit);
  docReady(kuaishoumediaMoodDoughnutChartInit);
  docReady(baidutiebamediaLineAreaChartInit);
  docReady(baidutiebamediaMoodDoughnutChartInit);
  docReady(doubanmediaLineAreaChartInit);
  docReady(doubanmediaMoodDoughnutChartInit);
  docReady(gugemediaLineAreaChartInit);
  docReady(gugemediaMoodDoughnutChartInit);
  docReady(gugexinwenmediaLineAreaChartInit);
  docReady(gugexinwenmediaMoodDoughnutChartInit);
  docReady(mediaHorizontalStackedChartInit);
  docReady(bandwidthSavedInit);
  docReady(mediaSavedInit);
  docReady(mediaMoodDoughnutChartInit)
  docReady(activeMediaChartReportInit)