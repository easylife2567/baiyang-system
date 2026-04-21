var TempData = {};

// 获取某天各媒体报道新闻的数量
function getOnedayMediaAndSortByTime() {
  $.ajax({
    url: url + "getMediaOnedayAndSortByTime", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      startTime: oneday,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      genMediaList(data.data);
      // docReady(echartsPieChartInitMedia(mediaName));
      // 清空localStorage中TempData数据
      window.localStorage.removeItem("TempData");
      // 将数据存储在浏览器本地
      TempData.data1 = data.data;
      localStorage.setItem("TempData", JSON.stringify(TempData));
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

// 将json转化为excel函数（当日媒体报道量）
function downloadFromLocal() {
  var data1 = JSON.parse(localStorage.getItem("TempData")).data1;
  let sheetheader = [],
    sheetdata = [];
  // 设置表格头
  //sheetheader = data1.todayChartData;
  sheetheader.unshift("媒体");
  sheetheader.push("新闻数量");
  for (var item of data1) {
    let obj = {};
    // obj['1'] = item.Key;
    // obj['2'] = item.Value;
    let i = 1;
    for (let key in item) {
      obj[i++] = item[key];
    }
    sheetdata.push(obj);
  }

  console.log(sheetdata);
  console.log(sheetheader);
  let name = `当日媒体报道量_${oneday}`;
  // 格式必须完全正确
  getExcel(name, sheetheader, sheetdata);
}

// 将json转化为excel函数（当日媒体报道量新闻列表）
function downloadFromLocal_newsList() {
  var newsList = JSON.parse(localStorage.getItem("TempData")).newsList;
  let sheetheader = [],
    sheetdata = [];
  // 设置表格头;
  //sheetheader = data1.todayChartData;
  sheetheader.push("标题");
  sheetheader.push("数量");
  sheetheader.push("url");
  sheetheader.push("来源");
  for (var item of newsList) {
    let obj = {};
    // obj['1'] = item.Key;
    // obj['2'] = item.Value;
    for (let i = 0; i < item.length; i++) {
      obj[i + 1] = item[i];
    }
    sheetdata.push(obj);
  }

  console.log(sheetdata);
  console.log(sheetheader);
  let name = `${
    JSON.parse(localStorage.TempData).mediaName
  }_新闻列表_${oneday}`;
  // 格式必须完全正确
  getExcel(name, sheetheader, sheetdata);
}

// 重点媒体专用函数 将json转化为excel函数
function downloadFromLocal_rank() {
  var data1 = JSON.parse(localStorage.getItem("TempData")).data1;
  let sheetheader = [],
    sheetdata = [];
  // 设置表格头
  //sheetheader = data1.todayChartData;
  sheetheader.push("url");
  sheetheader.push("媒体名");
  sheetheader.push("标题");
  for (var item of data1) {
    let obj = {};
    // obj['1'] = item.Key;
    // obj['2'] = item.Value;
    let i = 1;
    for (let key in item) {
      obj[i++] = item[key];
    }
    sheetdata.push(obj);
  }

  console.log(sheetdata);
  console.log(sheetheader);
  let name = `重点媒体报道量_${JSON.parse(localStorage.TempData).time[0]}_to_${
    JSON.parse(localStorage.TempData).time[1]
  }`;
  // 格式必须完全正确
  getExcel(name, sheetheader, sheetdata);
}

// 重点媒体专用函数 将json转化为excel函数
function downloadFromLocal_list() {
  var newsList = JSON.parse(localStorage.getItem("TempData")).newsList;
  let sheetheader = [],
    sheetdata = [];
  // 设置表格头
  //sheetheader = data1.todayChartData;
  sheetheader.push("媒体名");
  sheetheader.push("标题");
  sheetheader.push("url");
  // for (var item of data1) {
  //   let obj = {};
  //   // obj['1'] = item.Key;
  //   // obj['2'] = item.Value;
  //   let i = 1;
  //   for (let key in item) {
  //     obj[i++] = item[key];
  //   }
  //}
  sheetdata = newsList;

  console.log(sheetdata);
  console.log(sheetheader);
  let name = `${
    JSON.parse(localStorage.getItem("TempData")).newsList[0]["1"]
  }_新闻列表_${JSON.parse(localStorage.TempData).time[0]}_to_${
    JSON.parse(localStorage.TempData).time[1]
  }`;
  // 格式必须完全正确
  getExcel(name, sheetheader, sheetdata);
}

// 点击事件：当日媒体报道量下载
document.querySelectorAll("#report_count_download").forEach((item) => {
  item.onclick = () => {
    console.log("report_count_download");
    downloadFromLocal();
  };
});

// 点击事件：当日媒体新闻列表下载
document.getElementById("report_count_list").onclick = () => {
  console.log("report_count_list");
  downloadFromLocal_newsList();
};

// 重点媒体专用函数
document.querySelectorAll("#report_rank_download").forEach((item) => {
  item.onclick = () => {
    console.log("report_rank_download");
    downloadFromLocal_rank();
  };
});

// json转excel
function getExcel(fileName, sheetheader, sheetdata) {
  if (sheetheader.length == Object.keys(sheetdata[0]).length) {
    var option = {};
    option.fileName = fileName;
    option.datas = [
      {
        sheetName: "sheet1", //excle表默认标签
        sheetData: sheetdata, //表格数据
        sheetHeader: sheetheader, //表头
      },
    ];
    var toExcel = new ExportJsonExcel(option);
    toExcel.saveExcel();
  } else {
    alert("数据格式异常，请检查相关函数");
  }
}

// 生成媒体报道数量列表
function genMediaList(data, type) {
  $("#media_count_list").html("");
  var mediaNum = 0;
  // 前12的媒体的名字和数据
  var mediaName = [];
  var mediaData = [];
  var className;
  if (type == 1) {
    className = "mediaName1";
  } else {
    className = "mediaName";
  }
  // var othermediaNum = 0;//其他媒体报道总数
  var j = 0;
  for (let i = 0; i < data.length; i++) {
    // console.log(data[i])
    // 将前12的非空媒体记录下来
    if (j < 12) {
      if (data[i].Key == "空") {
        // mediaName.push("未知媒体");
        // mediaData.push(data[i].Value);
      } else {
        mediaName.push(data[i].Key);
        mediaData.push(data[i].Value);
        j++;
      }
    } else {
      // othermediaNum += data[i].Value;
    }

    mediaNum += 1;
    var nameOfMedia = data[i].Key;
    if (data[i].Key == "空") {
      nameOfMedia = "未知媒体";
    }
    // var item = "<div class=\"d-flex flex-between-center rounded-3 bg-light p-3 mb-2\"><a class=\"" + className + "\" href=\"#!\"><h6 class=\"mb-0\"><span class=\"fas fa-circle fs--1 me-3 text-primary\"></span>" + nameOfMedia + "</h6></a><a class=\"fs--2 text-900 mb-0\" href=\"#!\">" + data[i].Value + "</a></div>";
    var item = `<div class="d-flex flex-between-center rounded-3 bg-light p-3 mb-2 ${className}" style="cursor:pointer">
        <a href="#!" class = "value">
          <h6 class=\"mb-0\">
            <span class=\"fas fa-circle fs--1 me-3 text-primary\"></span>
            ${nameOfMedia}
          </h6>
        </a>
        <a class=\"fs--2 text-900 mb-0\" style="text-decoration="none" href=\"#!\" ">
          ${data[i].Value}
        </a>
      </div>`;
    $("#media_count_list").append(item);
  }

  // mediaName.push("其他媒体");
  // mediaData.push(othermediaNum);
  console.log(mediaData);
  $(".echart-horizontal-bar-chart-example").removeClass("d-none");
  $("#mediaLoading").addClass("d-none");
  docReady(echartsHorizontalBarChartInit(mediaName, mediaData, className));
  $("#mediaNum").html(mediaNum + "家媒体");
}

// 列表操作
// var options = {
//     valueNames: ["news", "count", "platform"],

// }

// var hackerList = new List('hacker-list', options);

// hackerList.clear();

// hackerList.clear()

// 监听《媒体报道量》点击事件
$("#newsplace").addClass("d-none");
$(document).on("click", ".mediaName", function () {
  $("#newsplace").removeClass("d-none");
  $(".list").removeClass("d-none");
  // console.log($(this).text())
  beforeText = $(this).text().trim();
  afterText = "";
  for (let index = 0; index < beforeText.length; index++) {
    if (beforeText[index] != " ") {
      afterText += beforeText[index];
    } else {
      break;
    }
  }
  $("#mediaChoice").html(afterText.trim());

  getMediaList(afterText.trim());
});

// 获取下方详细新闻数据
function getMediaList(mediaName) {
  if (mediaName == "未知媒体") {
    mediaName = "空";
  }
  $.ajax({
    url: url + "getMediaList", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      mediaName: mediaName,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      $(".list").html("");
      var reportList = data.data;
      var url;
      var reportClassNum = 0;
      for (let i = 0; i < reportList.length; i++) {
        reportClassNum += 1;
        if (reportList[i][3] == "今日头条检索") {
          url = "https://so.toutiao.com" + reportList[i][2];
          reportList[i][2] = url;
        } else {
          url = reportList[i][2];
        }

        $(".list").append(
          ' <tr><td class="news"><a target="_blank" href="' +
            url +
            '">' +
            reportList[i][0] +
            '</a></td><td class="count">' +
            reportList[i][1] +
            '</td><td class="platform">' +
            reportList[i][3] +
            "</td></tr>"
        );
        $("#newsplace").addClass("d-none");

        // hackerList.add({news:reportList[i][0],count:reportList[i][1],platform:reportList[i][3]})
        // 将数据存储到浏览器本地
        TempData.newsList = reportList;
        TempData.mediaName = mediaName;
        localStorage.setItem("TempData", JSON.stringify(TempData));
      }

      $("#reportClassNum").html(reportClassNum + "篇报道");
      // console.log(hackerList.size())
      // hackerList.update();
      // hackerList.reIndex();
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

function getMediaAndSortByPageRank(startTime, endTime) {
  $.ajax({
    url: url + "getMediaAndSortByPageRank", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      startTime: startTime,
      endTime: endTime,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      console.log(data, "denghao123");
      TempData.data1 = data.data;
      TempData.time = [startTime, endTime];
      window.localStorage.removeItem("TempData");
      window.localStorage.setItem("TempData", JSON.stringify(TempData));

      $(".list").html("");
      var reportList = data.data;
      var url;
      var MediaList = [];
      var reportTitleList = {};
      var NewsList = [];
      var mediaName = "";
      var reportNum = 0;
      var totalNum = 0;
      let newsList = [];
      for (let i = 0; i < reportList.length; i++) {
        if (reportList[i].mediaName != mediaName) {
          if (mediaName != "" && mediaName != undefined) {
            MediaList.push({ Key: mediaName, Value: reportNum });
            reportTitleList[mediaName] = NewsList;
            // 将reportTitleList变成全局变量
            window.reportTitleList = reportTitleList;
            reportNum = 0;
            NewsList = [];
            console.log(mediaName);
          }

          mediaName = reportList[i].mediaName;
        }

        if (reportList[i].url == "") {
          url =
            "https://www.baidu.com/s?tn=news&rtt=1&bsst=1&wd=" +
            reportList[i].title;
        } else {
          url = reportList[i].url;
        }

        reportNum += 1;
        totalNum += 1;
        NewsList.push([reportList[i].title, url]);

        $(".list").append(
          ' <tr><td class="newsMedia">' +
            reportList[i].mediaName +
            '</td><td class="newsTitle"><a class="d-inline-block text-truncate" style="max-width: 600px;" target="_blank" href="' +
            url +
            '">' +
            reportList[i].title +
            "</a></td></tr>"
        );
        // 对数据处理方便存储在本地
        let item = {};
        item["1"] = reportList[i].mediaName;
        item["2"] = reportList[i].title;
        item["3"] = url;
        newsList.push(item);
        // hackerList.add({news:reportList[i][0],count:reportList[i][1],platform:reportList[i][3]})
      }
      // 存储在本地
      TempData.newsList = newsList;
      window.localStorage.setItem("TempData", JSON.stringify(TempData));

      $("#reportClassNum").html("共计" + totalNum + "篇报道");
      genMediaList(MediaList, 1);
      // 监听《重点媒体报道》点击事件
      $(document).on("click", ".mediaName1", function () {
        // 对字符串处理
        beforeText = $(this).text().trim();
        afterText = "";
        for (let index = 0; index < beforeText.length; index++) {
          if (beforeText[index] != " ") {
            afterText += beforeText[index];
          } else {
            break;
          }
        }
        $("#mediaChoice").html(afterText.trim());
        for (let i = 0; i < MediaList.length; i++) {
          if (MediaList[i].Key == afterText.trim()) {
            $("#reportClassNum").html(MediaList[i].Value + "篇报道");
          }
        }

        getMediaList_rank(reportTitleList[afterText.trim()], afterText.trim());
      });
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

//点击上方列表生成下方详细列表，重点媒体报道专用函数
function getMediaList_rank(reportTitleList, media) {
  media_rank_num = 0;
  $(".list").html("");
  // 定义临时变量记录数据
  let newsList = [];
  for (let i = 0; i < reportTitleList.length; i++) {
    $(".list").append(
      ' <tr><td class="newsMedia">' +
        media +
        '</td><td class="newsTitle"><a class="d-inline-block text-truncate" style="max-width: 600px;" target="_blank" href="' +
        reportTitleList[i][1] +
        '">' +
        reportTitleList[i][0] +
        "</a></td></tr>"
    );
    media_rank_num++;
    // 存储到localstorage
    let item = {};
    item["1"] = media;
    item["2"] = reportTitleList[i][0];
    item["3"] = reportTitleList[i][1];
    newsList.push(item);
  }
  TempData.newsList = newsList;
  window.localStorage.setItem("TempData", JSON.stringify(TempData));

  $("#reportClassNum").html(media_rank_num + "篇报道");
}

/* -------------------------------------------------------------------------- */

/*                            各媒体数量分布                                   */

/* -------------------------------------------------------------------------- */

// var echartsPieChartInit1 =
function echartsPieChartInitMedia(data) {
  var $pieChartEl = document.querySelector(
    ".echart-pie-chart-example-medianum"
  );

  if ($pieChartEl) {
    // Get options from data attribute
    var userOptions = utils.getData($pieChartEl, "options");
    var chart = window.echarts.init($pieChartEl);

    var getDefaultOptions = function getDefaultOptions() {
      return {
        legend: {
          left: "center",
          data: [
            "微博",
            "知乎",
            "百度全网",
            "百度新闻",
            "百家号",
            "百度贴吧",
            "微信",
            "豆瓣",
            "抖音",
            "快手",
            "今日头条",
            "B站",
          ],
        },
        toolbox: {
          show: true,
          feature: {
            dataView: { readOnly: false },
            saveAsImage: {},
          },
          top: 20,
        },
        title: {
          text: "各媒体分布占比",
          left: "center",
          top: "bottom",
        },
        series: [
          {
            type: "pie",
            radius: window.innerWidth < 530 ? "35%" : "55%",
            label: {
              color: utils.getGrays()["700"],
            },
            center: ["50%", "50%"],
            data: [
              {
                value: data["快手"],
                name: "快手",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().warning, 1),
                },
              },
              {
                value: data["百度全网"],
                name: "百度全网",
                itemStyle: {
                  color: utils.getColor("primary"),
                },
              },
              {
                value: data["百度新闻"],
                name: "百度新闻",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().primary, 0.8),
                },
              },
              {
                value: data["百家号"],
                name: "百家号",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().primary, 0.6),
                },
              },
              {
                value: data["贴吧"],
                name: "贴吧",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().info, 0.6),
                },
              },
              {
                value: data["微博"],
                name: "微博",
                itemStyle: {
                  color: utils.getColor("danger"),
                },
              },
              {
                value: data["今日头条"],
                name: "今日头条",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().danger, 0.8),
                },
              },
              {
                value: data["B站"],
                name: "B站",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().danger, 0.6),
                },
              },
              {
                value: data["微信"],
                name: "微信",
                itemStyle: {
                  color: utils.getColor("success"),
                },
              },
              {
                value: data["豆瓣"],
                name: "豆瓣",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().success, 0.8),
                },
              },
              {
                value: data["抖音"],
                name: "抖音",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().dark, 0.8),
                },
              },
              {
                value: data["谷歌全网"],
                name: "谷歌全网",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().warning, 0.8),
                },
              },
              {
                value: data["谷歌新闻"],
                name: "谷歌新闻",
                itemStyle: {
                  color: utils.rgbaColor(utils.getColors().info, 0.8),
                },
              },
            ],

            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: utils.rgbaColor(utils.getGrays()["600"], 0.5),
              },
            },
          },
        ],
        tooltip: {
          trigger: "item",
          formatter: "{b} : {c} ({d}%)",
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

/*                       Echarts Horizontal Bar Chart                         */

/* -------------------------------------------------------------------------- */
function echartsHorizontalBarChartInit(mediaName, MeidaData, className) {
  var $horizontalBarChartEl = document.querySelector(
    ".echart-horizontal-bar-chart-example"
  );

  if ($horizontalBarChartEl) {
    // Get options from data attribute
    var userOptions = utils.getData($horizontalBarChartEl, "options");
    var myChart = window.echarts.init($horizontalBarChartEl);
    console.log(myChart, "123");
    var months = mediaName;
    var data = MeidaData;

    var getDefaultOptions = function getDefaultOptions() {
      return {
        tooltip: {
          trigger: "axis",
          padding: [7, 10],
          backgroundColor: utils.getGrays()["100"],
          borderColor: utils.getGrays()["300"],
          textStyle: {
            color: utils.getColors().dark,
          },
          borderWidth: 1,
          formatter: tooltipFormatter,
          transitionDuration: 0,
          axisPointer: {
            type: "none",
          },
        },
        xAxis: {
          type: "value",
          boundaryGap: false,
          axisLine: {
            show: true,
            lineStyle: {
              color: utils.getGrays()["300"],
            },
          },
          axisTick: {
            show: true,
          },
          axisLabel: {
            color: utils.getGrays()["500"],
          },
          splitLine: {
            show: false,
          },
          min: 0,
        },
        yAxis: {
          type: "category",
          data: months,
          inverse: true,
          boundaryGap: true,
          axisLabel: {
            show: true,
            color: utils.getGrays()["500"],
            showMaxLabel: true,
            margin: 10,
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: utils.getGrays()["200"],
            },
          },
          axisTick: {
            show: false,
          },
          axisLine: {
            lineStyle: {
              color: utils.getGrays()["300"],
            },
          },
        },
        series: [
          {
            type: "bar",
            name: "Total",
            data: data,
            lineStyle: {
              color: utils.getColor("primary"),
            },
            itemStyle: {
              color: utils.getColor("primary"),
              barBorderRadius: [0, 3, 3, 0],
            },
            label: {
              show: true,
            },
            showSymbol: false,
            symbol: "circle",
            smooth: false,
            hoverAnimation: true,
          },
        ],
        grid: {
          right: "3%",
          left: "10%",
          bottom: "10%",
          top: "5%",
        },
      };
    };
    echartSetOption(myChart, userOptions, getDefaultOptions);
    // 监听图表事件
    myChart.on("click", (params) => {
      $("#mediaChoice").html(params.name);
      if (className === "mediaName1") {
        getMediaList_rank(window.reportTitleList[params.name], params.name);
      } else {
        getMediaList(params.name);
      }
    });
  }
}
