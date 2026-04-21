

var dailyList;//传入图表的数据
var legendData;

// 初始化开始时间和结束时间，默认12小时
var rangeStar = moment().subtract(12, "hours").format("YYYY-MM-DD HH:mm");
var rangeOff = moment().format("YYYY-MM-DD HH:mm");
// 记录时间初始化，用于reload功能
var startRecord = rangeStar;
var endRecord = rangeOff;


//获取新闻列表的数据
emotion = 2;//默认为2，全部
media = "";//默认为空，全部

// 初始化变量,默认12小时，时间间隔为1小时
var timeRangeType = 1;
var timeSpanNumber = "hours";
//==============================
// 页面初始化
//==============================

// 新闻列表容器初始化
newsListInit();


//// 图表和新闻列表初始化,默认12小时数据监测
getTimeToday(token, 12, "hours", 1, 1);
// getTimeToday(token, 24, "day", 2, 2);//测试用例
dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);


// 时间选择
// getTimeToday(token, 6);
$("#inlineRadio1").click(function () {
    chartAndListsGen(token, 6, "hours", 0, 30);
})
$("#inlineRadio2").click(function () {
    chartAndListsGen(token, 12, "hours", 1, 1);
})
$("#inlineRadio3").click(function () {
    chartAndListsGen(token, 24, "hours", 1, 2);
    // console.log("正使用更大时间尺度测试中")
    // chartAndListsGen(token, 24, "days", 2, 2);//测试用例
})

// 今日舆情模块图表数据下载
$("#today-data-download").click(() => {
    console.log("out");
    todayDownloadFromLocal();
});
  
//====================================
// END
//====================================
