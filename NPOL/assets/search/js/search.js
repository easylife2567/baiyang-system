// 初始化开始时间和结束时间，默认一周
rangeStar = moment().subtract(7, "days").format("YYYY/MM/DD HH:mm");
rangeOff = moment().format("YYYY/MM/DD HH:mm");
var multiSearchParameters = {
  token: token,
  keywords1: "",
  keywords2: "",
  searchType: 2,
  startTime: rangeStar,
  endTime: rangeOff,
  mediaList: "",
  mod: 2,
  domain: "",
  page: 1,
  newsNum: 10,
};

page = 1;

// 搜索模块初始化
$("#search_mod").load(
  (src = "./pages/mult_page/news_list/search_mod.html"),
  () => {
    $(".flatpickr-calendar").remove();
    var outscript3 =
      '<script src="assets/js/theme.js"></script><script src="assets/js/flatpickr.js"></script>';
    $("#search_mod_title").html("舆情搜索");
    $("#outScript3").html(outscript3);

    search_mod_datetimePickrInit(); // 时间选择器的初始化
  }
);

// 话题搜索模块初始化
$("#topic_search_mod").load(
  (src = "./pages/mult_page/news_list/search_mod.html"),
  () => {
    $(".flatpickr-calendar").remove();
    var outscript3 =
      '<script src="assets/js/theme.js"></script><script src="assets/js/flatpickr.js"></script>';
    $("#search_mod_title").html("话题搜索");
    $("#outScript3").html(outscript3);

    search_mod_datetimePickrInit(); // 时间选择器的初始化
  }
);

// 查询下载模块初始化
$("#search_download_mod").load(
  (src = "./pages/mult_page/news_list/search_mod.html"),
  () => {
    $(".flatpickr-calendar").remove();
    var outscript3 =
      '<script src="assets/js/theme.js"></script><script src="assets/js/flatpickr.js"></script>';
    $("#search_mod_title").html("查询下载");
    $("#outScript3").html(outscript3);

    search_mod_datetimePickrInit(); // 时间选择器的初始化

    // 更改搜索按钮附近组件，在搜索按钮后添加下载按钮
    $("#searchButton").parent("div").removeClass("d-grid");
    $("#searchButton").parent("div").addClass("d-flex");
    $("#searchButton").addClass("flex-fill");
    $("#searchButton").after(
      '<button id="downloadButton" class="btn btn-primary me-1 mb-1 flex-fill" type="button" disabled="disabled">下载</button>'
    );
  }
);

// 知识图谱搜索模块初始化
$("#kmap_search_mod").load(
  (src = "./pages/mult_page/news_list/search_mod.html"),
  () => {
    $(".flatpickr-calendar").remove();
    var outscript3 =
      '<script src="assets/js/theme.js"></script><script src="assets/js/flatpickr.js"></script>';
    $("#search_mod_title").html("知识图谱");
    $("#outScript3").html(outscript3);
    $("#searchButton").attr('id','kmapSearchButton');
    search_mod_datetimePickrInit(); // 时间选择器的初始化
  }
);

function search_mod_datetimePickrInit() {
  // 设置时间选择器
  document.getElementById("searchStartDateTime").flatpickr({
    enableTime: true,
    disableMobile: true,
    defaultDate: multiSearchParameters.startTime,
    maxDate: moment().format("YYYY/MM/DD HH:mm"),
    // 当时间选择器关闭时加载数据
    onClose: function (dateObj, dateStr, instance) {
      multiSearchParameters.startTime = dateStr;
    },
  });

  document.getElementById("searchEndDateTime").flatpickr({
    enableTime: true,
    disableMobile: true,
    defaultDate: multiSearchParameters.endTime,
    // minDate: multiSearchParameters.startTime,
    maxDate: moment().format("YYYY/MM/DD HH:mm"),
    onOpen: [
      (selectedDates, dateStr, instance) => {
        (instance.config.minDate = multiSearchParameters.startTime),
          console.log("结束时间被打开");
      },
    ],
    // 当时间选择器关闭时加载数据
    onClose: function (dateObj, dateStr, instance) {
      multiSearchParameters.endTime = dateStr;
    },
  });
}

$(document).on("click", "#timeRange24h", function () {
  console.log($("#timeRange24h"));
  timeSet(24, "hours");
});
$(document).on("click", "#timeRange7d", function () {
  timeSet(7, "days");
});
$(document).on("click", "#timeRange15d", function () {
  timeSet(15, "days");
});
$(document).on("click", "#timeRange30d", function () {
  timeSet(30, "days");
});

//点击搜索按钮
$(document).on("click", "#searchButton", function () {
  // $("#searchButtonIcon1").removeClass("fas fa-check me-1");
  // $("#searchButtonIcon1").class("spinner-border spinner-border-sm");
  // $("#searchButtonIcon2").css("display","inline-block");
  $("#searchButton").html(
    '<span class="fas fa-spinner fa-spin"></span>&nbsp&nbsp&nbsp搜索'
  );
  $("#searchResultTotalNumber").html(
    '<span class="fas fa-spinner fa-spin"></span>'
  );
  // $("#searchButton").text("   加载中...");
  $("#search-result-card").css("display", "block");
  multiSearchParameters.page = 1;
  searchClick(false);
});

// 知识图谱模块点击搜索按钮
$(document).on("click", "#kmapSearchButton", function () {
  $("#kmapSearchButton").html(
    '<span class="fas fa-spinner fa-spin"></span>&nbsp&nbsp&nbsp搜索'
  );

  kmapSearchClick();
});

// 查询下载模块点击下载按钮
$(document).on("click", "#downloadButton", function () {
  $("#downloadButton").html(
    '<span class="fas fa-spinner fa-spin"></span>&nbsp&nbsp&nbsp下载'
  );

  DownloadDataAfterSearchCSV(token);
});

// 新闻列表容器初始化
newsListInit_diy(function () {
  // 上一页
  $("#previousPage").click(() => {
    if (multiSearchParameters.page > 1) {
      multiSearchParameters.page = multiSearchParameters.page - 1;
      if (multiSearchParameters.page == 1) {
        $("#previousPage").attr("disabled", "disabled");
      }
      searchClick(true);
    }
  });
  // 下一页
  $("#nextPage").click(() => {
    if ((multiSearchParameters.page + 1) * newsNum <= totalNews + newsNum) {
      multiSearchParameters.page = multiSearchParameters.page + 1;
      if (multiSearchParameters.page * newsNum >= totalNews) {
        $("#nextPage").attr("disabled", "disabled");
      }
    }
    $("#previousPage").removeAttr("disabled");
    searchClick(true);
  });

  // 刷新
  $("#reloadnewlists").click(() => {
    searchClick(true);
  });
});

// // 新闻列表容器初始化
// newsSearchListInit();

// // 新闻列表容器初始化函数
// function newsSearchListInit() {
//   $("#newsList").load(
//     (src = "./pages/mult_page/news_list/news_list.html"),
//     () => {
//       // 翻页
//       // 上一页
//       $("#previousPage").click(() => {
//         if (multiSearchParameters.page > 1) {
//           multiSearchParameters.page = multiSearchParameters.page - 1;
//           searchClick(true);
//         }
//       });

//       // 下一页
//       $("#nextPage").click(() => {
//         multiSearchParameters.page = multiSearchParameters.page + 1;
//         $("#previousPage").removeAttr("disabled");

//         searchClick(true);
//         if (nowListMaxlength == 0) {
//           // 自动返回上一页
//           multiSearchParameters.page = multiSearchParameters.page - 1;
//           // 判断当前显示的内容的类型，按时间段还是按媒体
//           searchClick(true);
//           $("#nextPage").attr("disabled", "disabled");
//         }
//       });

//       // 刷新
//       $("#reloadnewlists").click(() => {
//         searchClick(true);
//       });
//     }
//   );
// }

function searchClick(isTurnPage) {
  //关键词
  multiSearchParameters.keywords1 = $("#keywordsOne").val();
  multiSearchParameters.keywords2 = $("#keywordsTwo").val();
  //检索内容 标题文本
  multiSearchParameters.searchType = $(
    "input[name=searchTypeRadioOptions]:checked"
  ).val();
  switch (multiSearchParameters.searchType) {
    case "option1":
      multiSearchParameters.searchType = 0;
      break;
    case "option2":
      multiSearchParameters.searchType = 1;
      break;
    case "option3":
      multiSearchParameters.searchType = 2;
      break;
    default:
      multiSearchParameters.searchType = 2;
  }
  //选择媒体
  var mediaListEle = new Choices(document.getElementById("organizerMultiple"));
  multiSearchParameters.mediaList = "";
  for (let key in mediaListEle._presetChoices) {
    multiSearchParameters.mediaList =
      multiSearchParameters.mediaList +
      mediaListEle._presetChoices[key]["value"] +
      ",";
  }
  multiSearchParameters.mediaList = multiSearchParameters.mediaList.substr(
    0,
    multiSearchParameters.mediaList.length - 1
  );
  //情感选择
  multiSearchParameters.mod = $("input[name=emoRadioOptions]:checked").val();
  switch (multiSearchParameters.mod) {
    case "option1":
      multiSearchParameters.mod = 1;
      break;
    case "option2":
      multiSearchParameters.mod = 0;
      break;
    case "option3":
      multiSearchParameters.mod = -1;
      break;
    case "option3":
      multiSearchParameters.mod = 2;
      break;
    default:
      multiSearchParameters.mod = 2;
  }
  //URl
  multiSearchParameters.domain = $("#searchUrl").val();
  //每页条数
  multiSearchParameters.newsNum = Number($("input[id=PageNewsNum]").val());
  console.log("multiSearch参数:", multiSearchParameters);
  // var datax = {
  // 	token: token,
  // 	keywords1: "思政",
  // 	keywords2: "",
  // 	searchType: 2,
  // 	startTime: "2022-06-22",
  // 	endTime: "2022-06-29",
  // 	mediaList: "微博,百度全网,百度新闻,百家号,知乎,今日头条,微信,抖音,快手,贴吧,豆瓣",
  // 	mod: 2,
  // 	domain: "",
  // 	page: 1,
  // 	number: 5,
  // }
  // console.log("multiSearch测试参数:",datax);
  muitiSearch(
    multiSearchParameters.token,
    multiSearchParameters.keywords1,
    multiSearchParameters.keywords2,
    multiSearchParameters.searchType,
    multiSearchParameters.startTime,
    multiSearchParameters.endTime,
    multiSearchParameters.mediaList,
    multiSearchParameters.mod,
    multiSearchParameters.domain,
    multiSearchParameters.page,
    multiSearchParameters.newsNum,
    isTurnPage
  );
  // muitiSearch(datax,datax.page,isTurnPage)
}

function timeSet(dayNums, dayType) {
  if (dayType == "hours") {
    multiSearchParameters.startTime = moment()
      .subtract(dayNums, dayType)
      .format("YYYY/MM/DD HH:mm");
    multiSearchParameters.endTime = moment().format("YYYY/MM/DD HH:mm");
  } else {
    multiSearchParameters.startTime = moment()
      .subtract(dayNums, dayType)
      .format("YYYY/MM/DD HH:mm");
    multiSearchParameters.endTime = moment().format("YYYY/MM/DD HH:mm");
  }
  search_mod_datetimePickrSet();
}

// 给时间选择器设置指定的值
function search_mod_datetimePickrSet() {
  document.getElementById("searchStartDateTime").flatpickr({
    disableMobile: true,
    enableTime: true,
    maxDate: moment().format("YYYY/MM/DD HH:mm"),
    defaultDate: multiSearchParameters.startTime,
  });
  document.getElementById("searchEndDateTime").flatpickr({
    disableMobile: true,
    enableTime: true,
    minDate: multiSearchParameters.startTime,
    maxDate: moment().format("YYYY/MM/DD HH:mm"),
    defaultDate: multiSearchParameters.endTime,
  });
}

function kmapSearchClick(){
  //关键词
  multiSearchParameters.keywords1 = $("#keywordsOne").val();
  multiSearchParameters.keywords2 = $("#keywordsTwo").val();
  //检索内容 标题文本
  multiSearchParameters.searchType = $(
    "input[name=searchTypeRadioOptions]:checked"
  ).val();
  switch (multiSearchParameters.searchType) {
    case "option1":
      multiSearchParameters.searchType = 0;
      break;
    case "option2":
      multiSearchParameters.searchType = 1;
      break;
    case "option3":
      multiSearchParameters.searchType = 2;
      break;
    default:
      multiSearchParameters.searchType = 2;
  }
  //选择媒体
  var mediaListEle = new Choices(document.getElementById("organizerMultiple"));
  multiSearchParameters.mediaList = "";
  for (let key in mediaListEle._presetChoices) {
    multiSearchParameters.mediaList =
      multiSearchParameters.mediaList +
      mediaListEle._presetChoices[key]["value"] +
      ",";
  }
  multiSearchParameters.mediaList = multiSearchParameters.mediaList.substr(
    0,
    multiSearchParameters.mediaList.length - 1
  );
  //情感选择
  multiSearchParameters.mod = $("input[name=emoRadioOptions]:checked").val();
  switch (multiSearchParameters.mod) {
    case "option1":
      multiSearchParameters.mod = 1;
      break;
    case "option2":
      multiSearchParameters.mod = 0;
      break;
    case "option3":
      multiSearchParameters.mod = -1;
      break;
    case "option3":
      multiSearchParameters.mod = 2;
      break;
    default:
      multiSearchParameters.mod = 2;
  }
  //URl
  multiSearchParameters.domain = $("#searchUrl").val();
  //每页条数
  multiSearchParameters.newsNum = Number($("input[id=PageNewsNum]").val());
  console.log("multiSearch参数:", multiSearchParameters);

  searchKnowledgeMapData(
    multiSearchParameters.token,
    multiSearchParameters.keywords1,
    multiSearchParameters.keywords2,
    multiSearchParameters.searchType,
    multiSearchParameters.startTime,
    multiSearchParameters.endTime,
    multiSearchParameters.mediaList,
    multiSearchParameters.mod,
    multiSearchParameters.domain
  );
}

function searchKnowledgeMapData(
  token,
  keywords1,
  keywords2,
  searchType,
  startTime,
  endTime,
  mediaList,
  mod,
  domain
){
  $.ajax({
    url: url + "searchKnowledgeMapData", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data:{
      token: token,
      keywords1: keywords1,
      keywords2: keywords2,
      searchType: searchType,
      startTime: startTime,
      endTime: endTime,
      mediaList: mediaList,
      mod: mod,
      domain: domain,
    },
    dataType:"json",
    success: function (data){
      $("#kmapSearchButton").text("搜索");
      $("#knowledgegraphpart").removeClass("d-none");
      console.log("multiSearch返回数据:", data);
      docReady(echartsRelationCircularInit(data));
    },
    error: function (e) {
      //失败的回调函数
      $("#kmapSearchButton").text("搜索");
    }
  })
}

function muitiSearch(
  token,
  keywords1,
  keywords2,
  searchType,
  startTime,
  endTime,
  mediaList,
  mod,
  domain,
  page,
  number,
  isTurnPage
) {
  // function muitiSearch(data,page,isTurnPage) {

  $.ajax({
    url: url + "multiSearch", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    // data:data,
    data: {
      token: token,
      keywords1: keywords1,
      keywords2: keywords2,
      searchType: searchType,
      startTime: startTime,
      endTime: endTime,
      mediaList: mediaList,
      mod: mod,
      domain: domain,
      page: page,
      number: number,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      $("#searchButton").text("搜索");
      $("#downloadButton").removeAttr("disabled");
      // $("#searchButtonIcon1").css("display","inline-block");
      console.log("multiSearch返回数据:", data);
      if (!isTurnPage) {
        //显示数量趋势
        var searchResultList = data.data["time"];
        var searchResultTotalNumber = 0;
        var arrLabel = [];
        var arrNum = [];
        for (let key in searchResultList) {
          searchResultTotalNumber =
            searchResultTotalNumber + searchResultList[key];
          arrLabel.push(key.split(" ")[0]);
          arrNum.push(searchResultList[key]);
        }
        $("#searchResultTotalNumber").text(searchResultTotalNumber);
        // console.log(searchResultList);
        // console.log(arrLabel);
        // console.log(arrNum);
        docReady(echartsSearchDataLineInit(arrLabel, arrNum));
        //显示媒体数量
        docReady(
          echartsSearchMediaSourceChartInit(data.data["mediaAndNumber"])
        );
        //显示情感分析
        var emoArray = data.data["eachMediaEmotionNumber"][0].map(function (
          col,
          i
        ) {
          return data.data["eachMediaEmotionNumber"].map(function (row) {
            return row[i];
          });
        });
        // console.log(emoArray);
        docReady(echartsSearchEmoChartInit(emoArray));
        //存到localstorage
        var DataLine_data = {};
        DataLine_data.arrLabel = arrLabel;
        DataLine_data.arrNum = arrNum;
        // var MediaSource_data = {};
        // MediaSource_data.data1 = data.data["mediaAndNumber"];
        var MediaSource_data = data.data["mediaAndNumber"];
        // var Emo_data = {};
        // Emo_data.data = emoArray;
        var Emo_data = emoArray;
        window.localStorage.removeItem("DataLine_data");
        window.localStorage.removeItem("MediaSource_data");
        window.localStorage.removeItem("Emo_data");
        localStorage.setItem("DataLine_data", JSON.stringify(DataLine_data));
        localStorage.setItem(
          "MediaSource_data",
          JSON.stringify(MediaSource_data)
        );
        localStorage.setItem("Emo_data", JSON.stringify(Emo_data));
      }

      //显示新闻
      listNews = data.data["news"];
      // 生成新闻列表
      generNewsList(listNews);
      $("#nowPageRange").html(
        "当前第" +
          ((page - 1) * newsNum + 1) +
          "-" +
          ((page - 1) * newsNum + parseInt(nowListMaxlength)) +
          "条"
      );
    },
    error: function (e) {
      //失败的回调函数
      $("#searchButton").text("搜索");
      // $("#searchButtonIcon1").css("display","inline-block");
      $("#search-result-card").css("display", "none");
      $("#search-error-card").css("display", "block");
      var Parameters = "";
      for (let key in data) {
        Parameters = Parameters + key + ":" + data[key] + "\t";
      }
      $("#search-error-text").text(Parameters);
      $("#search-error-readyState").text(e.readyState);
      $("#search-error-responseText").text(e.responseText);
      console.log(e);
    },
  });
}

// 搜索结果card操作
$(document).on("click", "#all-to-topic-btn", function () {
  $("#issuetips").html("");
  $(document).on("click", "#issueOK", function () {
    $("#issueOK").html('<span class="fas fa-spinner fa-spin"></span>');
    var topicName = $("#organizerSingle  option:selected").val();
    if (topicName != null && topicName != "" && topicName != undefined) {
      TopicAddAllSearchPaperToTopic(token, topicName);
    } else {
      $("#issuetips").html("请选择一个议题");
      $("#issuetips").addClass("text-danger");
      $("#issuetips").removeClass("text-success");
    }
  });

  // 将全部搜索结果添加到话题
  function TopicAddAllSearchPaperToTopic(token, topicName) {
    $.ajax({
      url: url + "TopicAddAllSearchPaperToTopic", //请求地址
      type: "POST", //请求的格式
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: {
        token: token,
        topicName: topicName,
      }, //请求的数据
      dataType: "json", //返回的数据格式
      success: function (data) {
        //成功的回调函数
        $("#issueOK").text("确定");
        $("#issuetips").html("操作成功");
        $("#issuetips").removeClass("text-danger");
        $("#issuetips").addClass("text-success");
        console.log("议题操作成功");
        console.log(data);
      },
      error: function (e) {
        //失败的回调函数
        $("#issueOK").text("确定");
        console.log(e);
      },
    });
  }
});

// 查询下载模块 获取下载文件地址
function DownloadDataAfterSearchCSV(token) {
  // let downloadwin = window.open();
  $.ajax({
    url: url + "DownloadDataAfterSearchCSV", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    // data:data,
    data: {
      token: token,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      self.location.href = data.data.downloadUrl;
      // downloadwin.location = data.data.downloadUrl;
      console.log(data.data.downloadUrl);
      $("#downloadButton").text("下载");
    },
    error: function (e) {
      //失败的回调函数
      $("#downloadButton").text("下载");
      console.log(e);
    },
  });
}

//舆情搜索总数图表下载
function DataLine_download() {
  var data1 = JSON.parse(localStorage.getItem("DataLine_data"));
  sheetheader = data1.arrLabel;
  sheetheader.unshift("时间");
  sheetdata = [];
  let obj = { 1: "数量" };
  for (var i = 0; i < data1.arrNum.length; i++) {
    obj[i + 2] = data1.arrNum[i]; //key从1开始
  }
  sheetdata.push(obj);
  console.log(sheetdata);
  console.log(sheetheader);
  getExcel(sheetheader, sheetdata, "舆情搜索总数");
}
$("#DataLine_download").click(() => {
  // console.log('下载舆情总数');
  $("#DataLine_download").css("box-shadow", "none");
  DataLine_download();
});

//媒体占比图表下载
function MediaSource_download() {
  var data1 = JSON.parse(localStorage.getItem("MediaSource_data"));
  // console.log(data1);
  sheetheader = ["媒体", "数量"];
  sheetdata = [];
  for (var item in data1) {
    let obj = {};
    obj[1] = item;
    obj[2] = data1[item];
    sheetdata.push(obj);
  }
  console.log(sheetdata);
  console.log(sheetheader);
  getExcel(sheetheader, sheetdata, "媒体占比");
}
$("#MediaSource_download").click(() => {
  // console.log('媒体占比');
  $("#MediaSource_download").css("box-shadow", "none");
  MediaSource_download();
});

//情感分析图表下载
function Emo_download() {
  var data1 = JSON.parse(localStorage.getItem("Emo_data"));
  console.log(data1[0]);
  sheetheader = ["媒体", "正面", "偏正面", "中立", "偏负面", "负面"];
  sheetdata = [];
  for (var j = 0; j < data1[0].length; j++) {
    let obj = {};
    for (var i = 0; i < data1.length; i++) {
      obj[i + 1] = data1[i][j]; //key从1开始
    }
    sheetdata.push(obj);
  }
  getExcel(sheetheader, sheetdata, "情感分析");
}
$("#Emo_download").click(() => {
  // console.log('情感分析');
  Emo_download();
});

// json转excel
function getExcel(sheetheader, sheetdata, fileName) {
  if (sheetheader.length == Object.keys(sheetdata[0]).length) {
    console.log("getExcel");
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
