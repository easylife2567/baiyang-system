//==============================
// 功能函数
//==============================

// 获取今日舆情的数据,
// token:令牌
// timeRange:开始和结束的时间间隔；
// rangetype:时间间隔的类型；
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔
function chartAndListsGen(token, timeRange, rangeType, timeType, spanNumber) {
  switch (timeType) {
    case 0:
      timeRangeType = "minutes";
      break;
    case 1:
      timeRangeType = "hours";
      break;
    case 2:
      timeRangeType = "days";
      break;
    default:
      break;
  }
  timeSpanNumber = spanNumber;
  // console.log(timeRangeType + spanNumber)
  // 获取今日数据
  getTimeToday(token, timeRange, rangeType, timeType, spanNumber);
  // 初始化开始时间和结束时间，页数
  rangeStar = moment().subtract(timeRange, rangeType).format("YYYY-MM-DD");
  rangeOff = moment().format("YYYY-MM-DD");
  // 更新时间记录器，用于reload新闻数据
  startRecord = rangeStar;
  endRecord = rangeOff;
  page = 1;
  // 获取新闻数据
  dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
}

// 获取今日舆情的数据,
// token:令牌
// timeRange:开始和结束的时间间隔；
// rangetype:时间间隔的类型；
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔

// 暂存图标的json
var TempData = {};

function getTimeToday(token, timeRange, rangeType, timeType, spanNumber) {
  // 清空localStorage中TempData数据
  window.localStorage.removeItem("TempData");
  var endtime = moment().format("YYYY-MM-DD HH:mm");
  var starttime = moment()
    .subtract(timeRange, rangeType)
    .format("YYYY-MM-DD HH:mm");
  $.ajax({
    url: url + "getTrendByTime", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      startTime: starttime,
      endTime: endtime,
      MinuteHourDayMonth: timeType,
      SpanNumber: spanNumber,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      TempData.todaydata = data.data;
      localStorage.setItem("TempData", JSON.stringify(TempData)); // 暂存localstorage，方便快速下载
      media = ""; //重置媒体
      dailyList = dailyDataFormat(data);
      legendData = dailyLegendData(dailyList);
      // console.log(legendData);
      docReady(echartsLineShareDailyChartInit);
    },
    error: function (e) {
      const result = e;
      media = ""; //重置媒体
      dailyList = dailyDataFormat(result);
      legendData = dailyLegendData(dailyList);
      // console.log(legendData);
      docReady(echartsLineShareDailyChartInit);
    },
  });
}

// 获取任意时间段舆情数据的函数
// token:令牌
// starttime:开始时间；
// endtime:结束时间；
// timeType:   0：分钟，1：小时，2：天，3：月；
// spanNumber：时间间隔
function getTimeAnyday(token, starttime, endtime, timeType, spanNumber) {
  // 清空localStorage中TempData数据
  window.localStorage.removeItem("TempData");
  $.ajax({
    url: url + "getTrendByTime", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      startTime: starttime,
      endTime: endtime,
      MinuteHourDayMonth: timeType,
      SpanNumber: spanNumber,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      // console.log(data);
      TempData.anydaydata = data.data;
      localStorage.setItem("TempData", JSON.stringify(TempData)); // 暂存localstorage，方便快速下载
      media = "";
      dailyList = dailyDataFormat(data);
      legendData = dailyLegendData(dailyList);
      docReady(echartsLineShareDailyChartInit);
    },
    error: function (e) {
      //失败的回调函数
      // console.log(e);
      const result = e;
      media = ""; //重置媒体
      dailyList = dailyDataFormat(result);
      legendData = dailyLegendData(dailyList);
      // console.log(legendData);
      docReady(echartsLineShareDailyChartInit);
    },
  });
}

// 数据格式化，返回图标所需数据格式
function dailyDataFormat(data) {
  var timeAxis = data["data"]["todayChartData"];
  timeAxis.unshift("platform");
  var dailyList = data["data"]["eachMediaNumber"];
  dailyList.unshift(timeAxis);
  // console.log(dailyList);
  return dailyList;
}

// legend条目
function dailyLegendData(dailyList) {
  legendData = [];
  for (var i = 1; i < dailyList.length; i++) {
    legendData.push(dailyList[i][0]);
  }
  return legendData;
}

var dayNews;

// 获取新闻数据
// token
// starttime：开始时间，格式：“YYYY-MM-DD HH:mm”
// endtime：结束时间，格式：“YYYY-MM-DD HH:mm”
// page：当前页数
// newsNum：每页新闻条数
function getNewsData(token, starttime, endtime, page, newsNum) {
  $.ajax({
    url: url + "getSpanTimeMediaInfo", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      startDay: starttime,
      endDay: endtime,
      page: page,
      number: newsNum,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      media = "";
      // dayNews = data;
      // console.log("获取信息成功：", data);
      dataInit(data.data);
    },
    error: function (e) {
      //失败的回调函数
      // console.log(e);
    },
  });
}

// 获取某段时间各媒体的信息数量
function getEachMediaNumber(token, starttime, endtime, callback) {
  $("#loading").removeClass("d-none");
  $("#media-nav").addClass("d-none");

  $.ajax({
    url: url + "getEachMediaNumber", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      startTime: starttime,
      endTime: endtime,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数

      // console.log("获取信息成功：", data);
      // 生成导航栏
      genMediaNav(data.data);
      callback();
    },
    error: function (e) {
      //失败的回调函数
      // console.log(e);
    },
  });
}

//生成媒体导航栏
function genMediaNav(data) {
  $("#media-nav").html("");
  var itiem;
  var allNum = 0;
  for (let i in data) {
    if (data[i] != 0) {
      itiem =
        '<li class="nav-item media-nav"><a class="nav-link" href="#"><div class="avatar avatar-s"><img class="rounded-soft" src="assets/img/ico/' +
        i +
        '.svg" alt=""></div><span class="media-tag ms-1">' +
        i +
        '</span><span  class="media-num badge badge-soft-success badge-pill ms-1">' +
        data[i] +
        "</span></a></li>";
      $("#media-nav").append(itiem);
      allNum += data[i];
    }
  }

  $("#media-nav").prepend(
    '    <li class="nav-item media-nav"><a class="nav-link active" href="#"><span id="all-media-tag">全部</span><span id="all-media-num" class="badge badge-soft-success badge-pill ms-1">' +
      allNum +
      "</span></a></li>"
  );
  $("#loading").addClass("d-none");
  $("#media-nav").removeClass("d-none");
}

// 今日舆情模块图表数据下载，从localstorage
function todayDownloadFromLocal() {
  var todaydata = JSON.parse(localStorage.getItem("TempData")).todaydata;

  // 设置表格头
  sheetheader = todaydata.todayChartData;
  // console.log(sheetheader);
  sheetheader.unshift("媒体");

  //将表格体设置为对象，注意对象的第一个key不能为0，可能会导致错误
  sheetdata = [];
  for (var item of todaydata.eachMediaNumber) {
    let obj = {};
    for (var i = 0; i < item.length; i++) {
      obj[i + 1] = item[i]; //key从1开始
    }
    sheetdata.push(obj);
  }

  console.log(sheetdata);
  console.log(sheetheader);

  // 格式必须完全正确
  getExcel(
    `今日舆情数据汇总${sheetheader[1]}_to_${
      sheetheader[sheetheader.length - 1]
    }`,
    sheetheader,
    sheetdata
  );
}

// 任意时间段舆情模块图表图表数据下载，从localstorage
function anydayDownloadFromLocal() {
  var anydaydata = JSON.parse(localStorage.getItem("TempData")).anydaydata;

  // 设置表格头
  // console.log(anydaydata)
  sheetheader = anydaydata.todayChartData;
  // console.log(sheetheader);
  sheetheader.unshift("媒体");

  //将表格体设置为对象，注意对象的第一个key不能为0，可能会导致错误
  sheetdata = [];
  for (var item of anydaydata.eachMediaNumber) {
    let obj = {};
    for (var i = 0; i < item.length; i++) {
      obj[i + 1] = item[i]; //key从1开始
    }
    sheetdata.push(obj);
  }

  console.log(sheetdata);
  console.log(sheetheader);

  // 格式必须完全正确
  getExcel(
    `任意时间段舆情数据汇总${sheetheader[1]}_to_${
      sheetheader[sheetheader.length - 1]
    }`,
    sheetheader,
    sheetdata
  );
}
// 新闻列表已经移入public.js
// function dataNewsList(token, starttime, endtime,emotion,media, page, newsNum){
//     $.ajax({
//         url: url + 'getEachdaySpanTimeMediaInfo', //请求地址
//         type: 'POST', //请求的格式
//         headers: {
//             "Content-Type": "application/x-www-form-urlencoded",
//         },
//         data: {
//             "token": token,
//             "startTime": starttime,
//             "endTime": endtime,
//             "emotion":emotion,
//             "media":media,
//             "page": page,
//             "number": newsNum
//         }, //请求的数据
//         dataType: "json", //返回的数据格式
//         success: function (data) { //成功的回调函数
//             media = "";
//             // dayNews = data;
//             console.log("获取信息成功：", data);
//             dataInit(data.data);

//         }, error: function (e) { //失败的回调函数
//             console.log(e);
//         }
//     })
// }

//====================================
// END
//====================================

//==============================
// 图表
//==============================

// 图表
var tempData = null;

var echartsLineShareDailyChartInit = function () {
  var $lineShareChartEl = document.querySelector(".echart-line-share-daily");

  if ($lineShareChartEl) {
    // Get options from data attribute

    var userOptions = utils.getData($lineShareChartEl, "options");
    var chart;
    if (chart != null && chart != "" && chart != undefined) {
      chart.dispose();
    }
    chart = window.echarts.init($lineShareChartEl);
    var newdata = dailyList.slice(0, -1);
    var getDefaultOptions = function () {
      return {
        color: [
          utils.getColor("info"),
          utils.rgbaColor(utils.getColors().warning, 1),
          utils.getColor("primary"),
          utils.rgbaColor(utils.getColors().primary, 0.8),
          utils.rgbaColor(utils.getColors().primary, 0.6),
          utils.rgbaColor(utils.getColors().danger, 0.8),
          utils.rgbaColor(utils.getColors().danger, 0.6),
          utils.getColor("success"),
          utils.rgbaColor(utils.getColors().info, 0.6),
          utils.rgbaColor(utils.getColors().success, 0.8),
          utils.rgbaColor(utils.getColors().dark, 0.8),
          utils.rgbaColor(utils.getColors().warning, 0.8),
          utils.rgbaColor(utils.getColors().info, 0.8),
          utils.getColor("danger"),
          utils.rgbaColor(utils.getColors().danger, 0.9),
          utils.rgbaColor(utils.getColors().info, 0.6),
        ],
        legend: {
          top: 0,
          lineStyle: {
            opacity: 0,
          },
          textStyle: {
            color: utils.getGrays()["700"],
          },
        },
        tooltip: {
          trigger: "axis",
          showContent: true,
          axisPointer: {
            animation: true,
          },
          axisPointer: {
            type: "cross",
            label: {
              backgroundColor: "#6a7985",
            },
          },
          triggerOn: "click",
          formatter: function (datas) {
            // 当数据改变时，打印数据
            if (datas[0].axisValue != tempData) {
              // console.log(datas);
              tempData = datas[0].axisValue;
              // 加载新闻列表
              // 初始化参数
              rangeStar = moment().year() + "-" + tempData;
              rangeOff = moment(rangeStar)
                .add(1, "days")
                .format("YYYY-MM-DD HH:mm");
              page = 1;
              dataNewsList(
                token,
                rangeStar,
                rangeOff,
                emotion,
                media,
                page,
                newsNum
              );
            }
            // 数据格式
            var res = datas[0].name + "<br/>"; //时间
            var mediaList = [];
            for (var i = 0, length = datas.length - 1; i < length; i++) {
              var platformIndex = datas[i].dimensionNames.indexOf(
                datas[i].seriesName
              );
              var marker = datas[i].marker.replace(
                "#fff",
                datas[i].borderColor
              );
              res +=
                marker +
                datas[i].seriesName +
                "：" +
                datas[i].data[platformIndex] +
                "<br/>";
              mediaList[i] = datas[i].seriesName;
            }
            return res;
          },
        },
        toolbox: {
          show: true,
          feature: {
            dataView: { readOnly: false },
            saveAsImage: {},
          },
          top: 20,
        },

        dataset: {
          source: newdata,
        },
        xAxis: {
          type: "category",
          axisLine: {
            lineStyle: {
              color: utils.getGrays()["300"],
            },
          },
          axisLabel: {
            color: utils.getGrays()["600"],
          },
          axisPointer: {
            lineStyle: {
              color: utils.getGrays()["300"],
            },
          },
        },
        yAxis: {
          gridIndex: 0,
          axisLabel: {
            color: utils.getGrays()["600"],
          },
          splitLine: {
            lineStyle: {
              color: utils.getGrays()["200"],
            },
          },
        },
        series: [
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.getColor("info"),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().warning, 1),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.getColor("primary"),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().primary, 0.8),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().primary, 0.6),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().danger, 0.8),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().danger, 0.6),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.getColor("success"),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().info, 0.6),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().success, 0.8),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().dark, 0.8),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().warning, 0.8),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().info, 0.8),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.getColor("danger"),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().danger, 0.9),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            lineStyle: {
              width: 0.8,
              color: utils.rgbaColor(utils.getColors().info, 0.6),
            },
            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            symbol: "none",
          },
          {
            type: "line",
            smooth: true,
            seriesLayoutBy: "row",
            emphasis: {
              focus: "series",
            },

            symbol: "none",
          },
          // 饼图
          {
            type: "pie",
            id: "pie",
            radius: ["20%", "40%"],
            center: ["50%", "36%"],

            emphasis: {
              focus: "data",
            },
            data: getTotalCount(newdata),
            label: {
              formatter: function (param) {
                if (param.percent == 0) {
                  return `{b|${param.name} ${param.data.value} ${param.percent}%}`;
                }
                return `{a|${param.name}} {d|${param.data.value}} {c|${param.percent}%}`;
              },
              rich: {
                a: {
                  fontSize: 12,
                  color: utils.getGrays()["600"],
                },
                b: {
                  fontSize: 8,
                  color: utils.getGrays()["400"],
                },
                c: {
                  height: 16,
                  padding: 2,
                  fontSize: 12,
                  fontWeight: "bold",
                  color: utils.getGrays()["700"],
                  backgroundColor: utils.rgbaColor(utils.getColors().info, 0.2),
                  borderRadius: 2,
                },
                d: {
                  padding: 1,
                  fontSize: 12,
                  fontWeight: "bold",
                },
              },
            },
            labelLine: {},
          },
        ],
        grid: {
          right: 10,
          left: 5,
          bottom: 5,
          top: "55%",
          containLabel: true,
        },
      };
    };
    echartSetOption(chart, userOptions, getDefaultOptions); // 将两个options进行合并
    chart.on("updateAxisPointer", function (event) {
      var xAxisInfo = event.axesInfo[0];

      if (xAxisInfo) {
        var dimension = xAxisInfo.value + 1;

        var dataexall = [];
        for (var i = 1; i < dailyList.length - 1; i++) {
          var itemdata = {};
          itemdata.value = dailyList[i][dimension];
          itemdata.data = dailyList[0][dimension];
          itemdata.name = dailyList[i][0];
          itemdata.itemStyle = {
            normal: {
              label: {
                show: true,
              },
              labelLine: {
                show: true,
              },
            },
          };
          dataexall.push(itemdata);
        }
        // console.log(dataexall)

        var option = {
          series: {
            id: "pie",
            // data:newdata,
            data: getTotalCount(newdata),
            label: {
              formatter: function (param) {
                if (param.percent == 0) {
                  return `{b|${param.name} ${param.data.value} ${param.percent}%}`;
                }
                return `{a|${param.name}} {d|${param.data.value}} {c|${param.percent}%}`;
              },
              // "{aa|{b}: {@[".concat(dimension, "]}  {d}%}"),
              rich: {
                a: {
                  fontSize: 12,
                  color: utils.getGrays()["600"],
                },
                b: {
                  fontSize: 8,
                  color: utils.getGrays()["400"],
                },
                c: {
                  height: 16,
                  padding: 2,
                  fontSize: 12,
                  fontWeight: "bold",
                  color: utils.getGrays()["700"],
                  backgroundColor: utils.rgbaColor(utils.getColors().info, 0.2),
                  borderRadius: 2,
                },
                d: {
                  padding: 1,
                  fontSize: 12,
                  fontWeight: "bold",
                },
              },
            },
            encode: {
              value: dimension,
              tooltip: dimension,
            },
          },
        };

        chart.setOption(option);
      }
    });
    // var todayChartOverview = echarts.init(document.getElementById('TodayEcharts'));

    chart.on("click", function (param) {
      if (param.percent == 0) {
        param.labelLine.show = false;
      }
      page = 1;
      media = param.name;
      rangeStar = moment().year() + "-" + dailyList[0][param.encode.value[0]];
      rangeOff = moment(rangeStar)
        .add(timeSpanNumber, timeRangeType)
        .format("YYYY-MM-DD HH:mm");
      if (media != "所有") {
        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
      }
      // console.log(param)
      // console.log(rangeOff)
      // console.log(rangeStar)
      // console.log(dailyList[0][param.encode.value[0]])
      // console.log(moment().year())
    });
  }
};

// 导出饼图中用于计算的数据每一个平台总的数据量
function getTotalCount(newdata) {
  const totalData = [];
  const len = newdata.length;
  const columns = newdata[1].length;
  for (let i = 1; i < len; i++) {
    const item = {};
    let sum = 0;
    for (let j = 1; j < columns; j++) {
      sum += new Number(newdata[i][j]);
    }
    item.name = newdata[i][0];
    item.value = sum;
    totalData.push(item);
  }
  return totalData;
}

// docReady(echartsLineShareDailyChartInit)
// docReady(echartsLineShareAnydayChartInit)
