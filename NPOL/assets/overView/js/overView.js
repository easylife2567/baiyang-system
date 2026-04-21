var day = new Date();
console.log("测试" + day.valueOf()); // 毫秒数

// 数据预警
// 今日数据时间
var todayDate = moment().add(1, "days").format("YYYY-MM-DD");
var yesterdayDate = moment().format("YYYY-MM-DD");

console.log(yesterdayDate);
console.log(todayDate);

// 本周数据时间
var thisWeekDate = moment().format("YYYY-MM-DD");
var pastWeekDate = moment().subtract(7, "days").format("YYYY-MM-DD");

console.log(todayDate);

// 时间区间
var rangeOff = todayDate;
var rangeStar = yesterdayDate;

// 设置时间选择器
document.getElementById("SearchDateRange").flatpickr({
  mode: "range",
  disableMobile: true,
  defaultDate: [rangeStar, rangeOff],
  // 当时间选择器关闭时加载数据
  onClose: function (dateObj, dateStr, instance) {
    rangeStar = dateStr.slice(0, 10);
    rangeOff = dateStr.slice(13);
    rangeStarMoment = moment(rangeStar);
    rangeOffMoment = moment(rangeOff);
    $(".form-check-input").removeAttr("checked");
    var duration = rangeOffMoment.diff(rangeStarMoment, "days");

    meidaClassify(token, rangeStar, rangeOff, 2, duration);
    getModMediaNumberByTime(token, rangeStar, rangeOff);

    if (duration > 6) {
      var span = Math.floor(duration / 15);
      getTrendByKeywords(token, rangeStar, rangeOff, 2, span, "");
    } else {
      var span = Math.floor(duration / 12);
      getTrendByKeywords(token, rangeStar, rangeOff, 1, span, "");
    }
  },
});

$("#timeRange24h").click(() => {
  timeSet(24, "hours");
  meidaClassify(token, rangeStar, rangeOff);
  getTrendByKeywords(token, rangeStar, rangeOff, 1, 2, "");
});
$("#timeRange7d").click(() => {
  timeSet(7, "days");
  meidaClassify(token, rangeStar, rangeOff);
  getModMediaNumberByTime(token, rangeStar, rangeOff);
  getTrendByKeywords(token, rangeStar, rangeOff, 2, 1, "");
});
$("#timeRange15d").click(() => {
  timeSet(15, "days");
  meidaClassify(token, rangeStar, rangeOff);
  getModMediaNumberByTime(token, rangeStar, rangeOff);
  getTrendByKeywords(token, rangeStar, rangeOff, 2, 1, "");
});
$("#timeRange30d").click(() => {
  timeSet(30, "days");
  meidaClassify(token, rangeStar, rangeOff);
  getModMediaNumberByTime(token, rangeStar, rangeOff);
  getTrendByKeywords(token, rangeStar, rangeOff, 2, 2, "");
});

// 板块跳转

$("#normal-warning-going").click(() => {
  $("#pagebody").load(
    (src = "./pages/3analysis/warning/normal_warning.html"),
    () => {
      $("#outScript1").html("");
      $(".outscript1").appendTo("#outScript1");
    }
  );
});

$("#special-warning-going").click(() => {
  $("#pagebody").load(
    (src = "./pages/3analysis/warning/special_warning.html"),
    () => {
      $("#outScript1").html("");
      $(".outscript1").appendTo("#outScript1");
    }
  );
});

$("#mesg-warning-going").click(() => {
  $("#pagebody").load(
    (src = "./pages/3analysis/warning/message_warning.html"),
    () => {
      $("#outScript1").html("");
      $(".outscript1").appendTo("#outScript1");
    }
  );
});

// // 今日舆情总量
todayDataTotal(token, yesterdayDate);

// // 一周舆情总量
weekDataTotal(token);

// // // // 数据预警
getOneDayData(token, yesterdayDate);

// 短信预警
getMesgList(token, "2022/7/20", "2022/7/29");
//舆情预警
getYujing(token, yesterdayDate, todayDate);
//专项预警
getYujingZhongda(token, yesterdayDate, todayDate);

setTimeout(function () {
  // //实时数据
  getSpanTimeTop10MediaInfo(token, yesterdayDate, todayDate);

  // // // 媒体分类 默认按小时，间隔24
  meidaClassify(token, rangeStar, rangeOff);
}, 5000);

setTimeout(function () {
  // // // 数据趋势
  getTrendByTodayAndYestoday(token, 1, 3);
  // 话题趋势
  getTrendByKeywords(token, rangeStar, rangeOff, 1, 2, "");
  // // // 情感分析
  getModMediaNumberByTime(token, rangeStar, rangeOff);
}, 13000);
