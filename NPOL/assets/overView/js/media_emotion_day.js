var dailyList; //传入图表的数据
var legendData;

// 初始化开始时间和结束时间，默认一周
var rangeStar = moment().subtract(1, "days").format("YYYY-MM-DD");
var rangeOff = moment().format("YYYY-MM-DD");

// 记录时间初始化，用于reload功能
var startRecord = rangeStar;
var endRecord = rangeOff;

//
var emotion = 2; //情感默认为全部，3
var media = ""; //媒体默认为全部，“”

// 设置时间选择器
document.getElementById("CRMDateRange").flatpickr({
  mode: "range",
  disableMobile: true,
  defaultDate: [rangeStar, rangeOff],
  // 当时间选择器关闭时加载数据
  onClose: function (dateObj, dateStr, instance) {
    // 修改时间
    var a = dateStr.slice(0, 10);
    var b = dateStr.slice(13);
    if (rangeStar != a && rangeOff != b) {
      rangeStar = a;
      rangeOff = b;

      console.log("time change!!!");

      // // 更新时间记录器，用于reload新闻数据
      // startRecord = rangeStar;
      // endRecord = rangeOff;
      $("#newsplace").removeClass("d-none");
      $("#newslists").addClass("d-none");
      page = 1;
      dataNewsList(token, a, b, emotion, media, page, newsNum);
      getEachMediaNumber(token, a, b, function () {
        navControl();
      });
    }
  },
});

//初始化媒体导肮
getEachMediaNumber(token, rangeStar, rangeOff, function () {
  navControl();
});

// 新闻列表容器初始化
newsListInit();
// 生成新闻列表
dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

// 媒体选择
function navControl() {
  $(function () {
    $(".media-nav")
      .children("a")
      .click(function () {
        $("#newsplace").removeClass("d-none");
        $("#newslists").addClass("d-none");

        let now_active = $(this);
        let id_list = $(".media-nav").children("a");
        console.log($(this));
        // 当前高亮显示

        for (var i = 0; i < id_list.length; i++) {
          let nav = $(id_list[i]);
          // console.log(nav.attr('id') )
          nav.removeClass("active");
        }
        now_active.addClass("active");
        media = now_active.children(".media-tag").text();
        page = 1;
        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
      });
  });
}

//情感选择
$(function () {
  $(".emotion-nav")
    .children("a")
    .click(function () {
      let now_active = $(this);
      let id_list = $(".emotion-nav").children("a");
      console.log($(this));
      // 当前高亮显示

      for (var i = 0; i < id_list.length; i++) {
        let nav = $(id_list[i]);
        // console.log(nav.attr('id') )
        nav.removeClass("active");
      }
      now_active.addClass("active");
      switch (now_active.attr("id")) {
        case "e-all":
          emotion = 2;
          break;
        case "e-p":
          emotion = 1;
          break;
        case "e-m":
          emotion = 0;
          break;
        case "e-n":
          emotion = -1;
          break;
        default:
          break;
      }
      page = 1;
      dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
      console.log(emotion);
    });
});
