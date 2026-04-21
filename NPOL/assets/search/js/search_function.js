/* -------------------------------------------------------------------------- */

/*                               今日舆情                                    */

/* -------------------------------------------------------------------------- */
function echartsSearchMediaSourceChartInit(mediaAndNumber) {
  var $echartPieAEdgeAlignChartEl = document.querySelector(
    ".echart-search-media-source-chart"
  );
  var data = [
    {
      value: mediaAndNumber["微博"],
      name: "微博",
      itemStyle: {
        color: utils.rgbaColor(utils.getColors().warning, 0.9),
      },
    },
    {
      value: mediaAndNumber["知乎"],
      name: "知乎",
      itemStyle: {
        color: utils.getColor("info"),
      },
    },
    {
      value: mediaAndNumber["百度全网"],
      name: "百度全网",
      itemStyle: {
        color: utils.getColor("primary"),
      },
    },
    {
      value: mediaAndNumber["百度新闻"],
      name: "百度新闻",
      itemStyle: {
        color: utils.rgbaColor(utils.getColors().primary, 0.8),
      },
    },
    {
      value: mediaAndNumber["百家号"],
      name: "百家号",
      itemStyle: {
        color: utils.rgbaColor(utils.getColors().primary, 0.6),
      },
    },
    {
      value: mediaAndNumber["贴吧"],
      name: "百度贴吧",
      itemStyle: {
        color: utils.rgbaColor(utils.getColors().primary, 0.4),
      },
    },
    {
      value: mediaAndNumber["微信"],
      name: "微信",
      itemStyle: {
        color: utils.getColor("success"),
      },
    },
    {
      value: mediaAndNumber["豆瓣"],
      name: "豆瓣",
      itemStyle: {
        color: utils.rgbaColor(utils.getColors().success, 0.7),
      },
    },
    {
      value: mediaAndNumber["抖音"],
      name: "抖音",
      itemStyle: {
        color: utils.rgbaColor(utils.getColors().dark, 0.8),
      },
    },
    {
      value: mediaAndNumber["今日头条"],
      name: "今日头条",
      itemStyle: {
        color: utils.getColor("danger"),
      },
    },
    {
      value: mediaAndNumber["B站"],
      name: "B站",
      itemStyle: {
        color: utils.rgbaColor(utils.getColors().danger, 0.8),
      },
    },
    {
      value: mediaAndNumber["快手"],
      name: "快手",
      itemStyle: {
        color: utils.rgbaColor(utils.getColors().warning, 0.6),
      },
    },
  ];

  if ($echartPieAEdgeAlignChartEl) {
    // Get options from data attribute
    var userOptions = utils.getData($echartPieAEdgeAlignChartEl, "options");
    var chart = window.echarts.init($echartPieAEdgeAlignChartEl);

    var getDefaultOptions = function getDefaultOptions() {
      return {
        title: [
          {
            text: "截止到当前今日舆情",
            left: "center",
            textStyle: {
              color: utils.getGrays()["600"],
            },
          },
          {
            subtext: "各媒体数据量",
            left: "50%",
            top: "85%",
            textAlign: "center",
            subtextStyle: {
              color: utils.getGrays()["700"],
            },
          },
        ],
        tooltip: {
          trigger: "item",
          padding: [7, 10],
          backgroundColor: utils.getGrays()["100"],
          borderColor: utils.getGrays()["300"],
          textStyle: {
            color: utils.getColors().dark,
          },
          borderWidth: 1,
          transitionDuration: 0,
          axisPointer: {
            type: "none",
          },
        },
        series: [
          {
            type: "pie",
            radius: window.innerWidth < 530 ? "45%" : "60%",
            center: ["50%", "50%"],
            data: data,
            label: {
              position: "outer",
              alignTo: "edge",
              margin: 20,
              color: utils.getGrays()["700"],
            },
            left: "5%",
            right: "5%",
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
              radius: "45%",
            },
          ],
        });
      } else {
        chart.setOption({
          series: [
            {
              radius: "60%",
            },
          ],
        });
      }
    });
  }
}

/* -------------------------------------------------------------------------- */

/*                               数据趋势                               */

/* -------------------------------------------------------------------------- */
function echartsSearchDataLineInit(arrLabel, arrNum) {
  var $echartsLinePaymentChart = document.querySelector(
    ".echart-search-result-data-chart"
  );
  var dataset = {
    // all: [4, 1, 6, 2, 7, 12, 4, 6, 5, 4, 5, 10],
    // arrNum: [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8],
    successful: arrNum,
    // failed: [1, 0, 2, 1, 2, 1, 1, 0, 0, 1, 0, 2]
  };
  // var labels = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'];
  var labels = arrLabel;

  if ($echartsLinePaymentChart) {
    var userOptions = utils.getData($echartsLinePaymentChart, "options");
    var chart = window.echarts.init($echartsLinePaymentChart);

    var getDefaultOptions = function getDefaultOptions() {
      return {
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "none",
          },
          padding: [7, 10],
          backgroundColor: utils.getGrays()["100"],
          borderColor: utils.getGrays()["300"],
          borderWidth: 1,
          transitionDuration: 0,
          formatter: function formatter(params) {
            return ""
              .concat(params[0].axisValue, " - ")
              .concat(params[0].value);
          },
          textStyle: {
            fontWeight: 500,
            fontSize: 12,
            color: utils.getColors().dark,
          },
        },

        toolbox: {
          show: true,
          feature: {
            dataView: { readOnly: false },
            saveAsImage: {},
          },
          // top : 20
        },

        xAxis: {
          type: "category",
          data: labels,
          splitLine: {
            show: true,
            lineStyle: {
              color: utils.rgbaColor("#2c7be5", 0.1),
            },
            interval: 0,
          },
          axisLine: {
            lineStyle: {
              color: utils.rgbaColor("#2c7be5", 0.1),
            },
          },
          axisTick: {
            show: true,
            length: 10,
            lineStyle: {
              color: utils.rgbaColor("#2c7be5", 0.1),
            },
          },
          axisLabel: {
            color: utils.getGrays()["400"],
            fontWeight: 600,
            // formatter: function formatter(value) {
            //     return value.substring(0, value.length - 3);
            // },
            fontSize: 10,
            // interval: window.innerWidth < 768 ? "auto" : 0,
            interval: 0,
            margin: 15,
          },
          boundaryGap: false,
        },
        yAxis: {
          type: "value",
          axisPointer: {
            show: false,
          },
          splitLine: {
            show: false,
          },
          axisLabel: {
            show: false,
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
            type: "line",
            smooth: true,
            data: dataset.successful,
            symbol: "emptyCircle",
            itemStyle: {
              color:
                localStorage.getItem("theme") === "light"
                  ? utils.getColors().primary
                  : utils.getColors().primary,
            },
            lineStyle: {
              color:
                localStorage.getItem("theme") === "light"
                  ? utils.rgbaColor(utils.getColors().primary, 0.8)
                  : utils.getColors().primary,
            },
            areaStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 0,
                    color:
                      localStorage.getItem("theme") === "light"
                        ? "rgba(255, 255, 255, 0.5)"
                        : utils.rgbaColor(utils.getColors().primary, 0.5),
                  },
                  {
                    offset: 1,
                    color:
                      localStorage.getItem("theme") === "light"
                        ? "rgba(255, 255, 255, 0)"
                        : utils.rgbaColor(utils.getColors().primary, 0),
                  },
                ],
              },
            },
            emphasis: {
              lineStyle: {
                width: 2,
              },
            },
          },
        ],
        grid: {
          right: 30,
          left: 30,
          bottom: "15%",
          top: 20,
        },
      };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);
    utils.resize(function () {
      if (window.innerWidth < 768) {
        chart.setOption({
          xAxis: {
            axisLabel: {
              interval: "auto",
            },
          },
        });
      }
    });
    // var selectMenu = document.querySelector('#dashboard-chart-select');
    //
    // if (selectMenu) {
    //     selectMenu.addEventListener('change', function (e) {
    //         var value = e.currentTarget.value;
    //         chart.setOption({
    //             series: [{
    //                 data: dataset[value].map(function (d) {
    //                     return (d * 3.14).toFixed(2);
    //                 })
    //             }]
    //         });
    //     });
    // }
  }
}

/* -------------------------------------------------------------------------- */

/*                             情感分析                             */

/* -------------------------------------------------------------------------- */
// data 0:媒体 1：正面 2：偏正面 3：中立 4：偏负面 5：负面

function echartsSearchEmoChartInit(data) {
  var $horizontalStackChartEl = document.querySelector(
    ".echart-search-feeling-chart"
  );

  if ($horizontalStackChartEl) {
    // Get options from data attribute
    var userOptions = utils.getData($horizontalStackChartEl, "options");
    var chart = window.echarts.init($horizontalStackChartEl);
    var days = data[0];
    var getDefaultOptions = function getDefaultOptions() {
      return {
        color: [
          utils.getColor("danger"),
          utils.getColor("warning"),
          utils.rgbaColor(utils.getColors().success, 0.8),
          utils.getColor("info"),
          utils.getColor("primary"),
        ],
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
          padding: [7, 10],
          backgroundColor: utils.getGrays()["100"],
          borderColor: utils.getGrays()["300"],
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
              type: ["stack", "tiled"],
            },
          },
          right: 0,
        },
        legend: {
          data: ["负面", "偏负面", "中立", "偏正面", "正面"],
          textStyle: {
            color: utils.getGrays()["600"],
          },
          left: 46,
        },
        xAxis: {
          type: "value",
          axisLine: {
            show: true,
            lineStyle: {
              color: utils.getGrays()["300"],
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            color: utils.getGrays()["500"],
          },
          splitLine: {
            lineStyle: {
              show: true,
              color: utils.getGrays()["200"],
            },
          },
        },
        yAxis: {
          type: "category",
          data: days,
          axisLine: {
            lineStyle: {
              show: true,
              color: utils.getGrays()["300"],
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            color: utils.getGrays()["500"],
            formatter: function formatter(value) {
              return value.substring(0, 6);
            },
          },
        },
        series: [
          {
            name: "负面",
            type: "bar",
            stack: "total",
            label: {
              show: true,
              textStyle: {
                color: "#fff",
                fontSize: 10,
              },
            },
            emphasis: {
              focus: "series",
            },
            data: data[5],
          },
          {
            name: "偏负面",
            type: "bar",
            stack: "total",
            label: {
              show: true,
              color: "#2f2f2f",
              textStyle: {
                fontSize: 10,
              },
            },
            emphasis: {
              focus: "series",
            },
            data: data[4],
          },
          {
            name: "中立",
            type: "bar",
            stack: "total",
            label: {
              show: true,
              textStyle: {
                color: "#2f2f2f",
                fontSize: 10,
              },
            },
            emphasis: {
              focus: "series",
            },
            data: data[3],
          },
          {
            name: "偏正面",
            type: "bar",
            stack: "total",
            label: {
              show: true,
              textStyle: {
                color: "#2f2f2f",
                fontSize: 10,
              },
            },
            emphasis: {
              focus: "series",
            },
            data: data[2],
          },
          {
            name: "正面",
            type: "bar",
            stack: "total",
            label: {
              show: true,
              textStyle: {
                fontSize: 10,
              },
            },
            emphasis: {
              focus: "series",
            },
            data: data[1],
          },
        ],
        grid: {
          right: 15,
          left: 5,
          bottom: 5,
          top: "10%",
          containLabel: true,
        },
      };
    };

    echartSetOption(chart, userOptions, getDefaultOptions);
  }
}
/* -------------------------------------------------------------------------- */

// 初始化执行

// //媒体占比
// docReady(echartsSearchMediaSourceChartInit);
// //数据趋势
// docReady(echartsSearchDataLineInit);
// //情感分析
// docReady(echartsSearchFeelingChartInit);

/* -------------------------------------------------------------------------- */
