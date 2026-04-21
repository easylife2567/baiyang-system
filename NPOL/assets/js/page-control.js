$(function () {
  var a = document.querySelector("#navButton");

  $(".nav-item")
    .children("a")
    .click(function () {
      checktoken();

      let now_active = $(this);
      let id_list = $(".nav-item").children("a");
      // console.log($(this))
      // 当前高亮显示
      if (!now_active.hasClass("dropdown-indicator")) {
        now_active.addClass("active");
        for (var i = 0; i < id_list.length; i++) {
          let nav = $(id_list[i]);
          // console.log(nav.attr('id') )
          if (
            nav.attr("id") != now_active.attr("id") &&
            nav.hasClass("active")
          ) {
            nav.removeClass("active");
            // a.click();
            // setTimeout(() => {
            //   a.click();
            // }, 300);
          }
        }
      }

      // 消除其他高亮
      // return false;
    });

  function load(url, data) {
    //alert($(url).attr("href"));
    $.ajaxSetup({ cache: false });
    // $("#content").load(
    //   $(url).attr("href") + " #outscript1 ",
    //   data,
    //   function (result) {
    //     //alert(result);
    //     //将被加载页的JavaScript加载到本页执行
    //     $result = $(result);
    //     $result.find("script").appendTo("#outScript1");
    //   }
    // );
  }

  // 页面选择控制
  // 默认打开舆情总览

  function overView() {
    loadMenu(
      "/pages/1overview/daily/media_emotion_day.html",
      "#media_emotion_day"
    );
    // loadMenu("/pages/3analysis/topic/wordcloud.html", $(this).attr("href"));

    // loadMenu(
    //   "/pages/4more_function/keywords_maintenance/top_keyword.html",
    //   $(this).attr("href")
    // );

    // loadMenu(
    //   "/pages/4more_function/login_manage/user_manage.html",
    //   $(this).attr("href")
    // );
    popstateFlag = false;
    // loadMenu("/pages/3analysis/topic/issue.html", $(this).attr("href"));
    // loadMenu("/a.html", "#test");
  }

  overView();

  // 舆情总览
  $("#nav-overview").click(function () {
    // overView();
    loadMenu("/pages/1overview/overview.html", $(this).attr("href"));
  });

  // 媒体正负面舆情
  $("#nav-media-emotion-day").click(function () {
    loadMenu(
      "/pages/1overview/daily/media_emotion_day.html",
      $(this).attr("href")
    );
  });

  // 每日舆情
  $("#nav-today").click(function () {
    loadMenu("/pages/1overview/daily/today.html", $(this).attr("href"));
  });

  // 任意时间舆情
  $("#nav-anyday").click(function () {
    loadMenu("/pages/1overview/daily/anyday.html", $(this).attr("href"));
  });

  // 今日情感分析
  $("#nav-e-today").click(function () {
    loadMenu("/pages/1overview/emotion/e_today.html", $(this).attr("href"));
  });

  // 任意时间段情感分析
  $("#nav-e-anyday").click(function () {
    loadMenu("/pages/1overview/emotion/e_anyday.html", $(this).attr("href"));
  });

  // 舆情搜索
  $("#nav-search").click(function () {
    loadMenu("/pages/2classify_search/search.html", $(this).attr("href"));
  });

  // 媒体分类
  $("#nav-media").click(function () {
    loadMenu(
      "/pages/2classify_search/media_classify.html",
      $(this).attr("href")
    );
  });

  // 地区分布
  $("#nav-region").click(function () {
    loadMenu("/pages/2classify_search/region.html", $(this).attr("href"));
  });

  // 媒体报道量
  $("#nav-report-count").click(function () {
    loadMenu("/pages/3analysis/media/report_count.html", $(this).attr("href"));
  });

  // 重点媒体报道
  $("#nav-report-rank").click(function () {
    loadMenu("/pages/3analysis/media/report_rank.html", $(this).attr("href"));
  });

  // 关键词词云
  $("#nav-wordcloud").click(function () {
    loadMenu("/pages/3analysis/topic/wordcloud.html", $(this).attr("href"));
  });

  // 话题抽取
  $("#nav-topic-link").click(function () {
    loadMenu("/pages/3analysis/topic/topic_link.html", $(this).attr("href"));
  });
  // 话题列表
  $("#nav-issue-list").click(function () {
    loadMenu("/pages/3analysis/topic/issue_list.html", $(this).attr("href"));
  });
  // 话题设置
  $("#nav-topic-set").click(function () {
    loadMenu("/pages/3analysis/topic/topic_set.html", $(this).attr("href"));
  });

  // 议题
  $("#nav-issue").click(function () {
    loadMenu("/pages/3analysis/topic/issue.html", $(this).attr("href"));
  });

  // 话题搜索
  $("#nav-topic-search").click(function () {
    loadMenu("/pages/3analysis/topic/topic_search.html", $(this).attr("href"));
  });

  // 总体趋势分析
  $("#nav-all-trend").click(function () {
    loadMenu("/pages/3analysis/trend/all_trend.html", $(this).attr("href"));
  });

  // 关键词趋势分析
  $("#nav-keywords-trend").click(function () {
    loadMenu(
      "/pages/3analysis/trend/keywords_trend.html",
      $(this).attr("href")
    );
  });

  // 关系环图
  $("#nav-relation-circular").click(function () {
    loadMenu("/pages/3analysis/kmap/relation_circular.html", $(this).attr("href"));
  });

  // 账号分析
  $("#nav-account-dynamic").click(function () {
    loadMenu(
      "/pages/3analysis/account/account_dynamic.html",
      $(this).attr("href")
    );
  });

  // 账号关联
  $("#nav-account-link").click(function () {
    loadMenu(
      "/pages/3analysis/account/account_link.html",
      $(this).attr("href")
    );
  });

  // 账号画像
  $("#nav-account-portrait").click(function () {
    loadMenu(
      "/pages/3analysis/account/account_portrait.html",
      $(this).attr("href")
    );
  });

  // 重大舆情
  $("#nav-big-events").click(function () {
    loadMenu("/pages/3analysis/big_events.html", $(this).attr("href"));
  });

  // 短信报警
  $("#nav-message-warning").click(function () {
    loadMenu(
      "/pages/3analysis/warning/message_warning.html",
      $(this).attr("href")
    );
  });

  // 常态预警
  $("#nav-normal-warning").click(function () {
    loadMenu(
      "/pages/3analysis/warning/normal_warning.html",
      $(this).attr("href")
    );
  });

  // 专项预警
  $("#nav-special-warning").click(function () {
    loadMenu(
      "/pages/3analysis/warning/special_warning.html",
      $(this).attr("href")
    );
  });

  // 按日期下载
  $("#nav-date-download").click(function () {
    loadMenu(
      "/pages/4more_function/data_download/date_download.html",
      $(this).attr("href")
    );
  });

  // 查询下载
  $("#nav-search-download").click(function () {
    loadMenu(
      "/pages/4more_function/data_download/search_download.html",
      $(this).attr("href")
    );
  });

  // 舆情报表
  $("#nav-report").click(function () {
    loadMenu(
      "/pages/4more_function/data_download/report.html",
      $(this).attr("href")
    );
  });

  // 关键词收藏
  $("#nav-collection").click(function () {
    loadMenu(
      "/pages/4more_function/trace_collection/collection.html",
      $(this).attr("href")
    );
  });

  // 信息跟踪
  $("#nav-trace").click(function () {
    loadMenu(
      "/pages/4more_function/trace_collection/trace.html",
      $(this).attr("href")
    );
  });

  // 一级关键词
  $("#nav-top-keyword").click(function () {
    loadMenu(
      "/pages/4more_function/keywords_maintenance/top_keyword.html",
      $(this).attr("href")
    );
  });

  // 预警关键词
  $("#nav-warning-keyword").click(function () {
    loadMenu(
      "/pages/4more_function/keywords_maintenance/warning_keyword.html",
      $(this).attr("href")
    );
  });

  // 重大舆情事件关键词
  $("#nav-big-event-keyword").click(function () {
    loadMenu(
      "/pages/4more_function/keywords_maintenance/big_event_keyword.html",
      $(this).attr("href")
    );
  });

  // 用户管理
  $("#nav-user-manage").click(function () {
    loadMenu(
      "/pages/4more_function/login_manage/newuser.html",
      $(this).attr("href")
    );
  });

  // 单位管理
  $("#nav-danwei-manage").click(function () {
    loadMenu(
      "/pages/4more_function/login_manage/newdanwei.html",
      $(this).attr("href")
    );
  });
});

// $(function () {
//   $.refresh();
// });

var popstateFlag = false;

function loadMenu(path, tag) {
  if (tag == undefined) {
    // tag = "nav.html";
  } else {
    tag = "nav.html" + tag;
  }
  path = localhostPaht + path;
  console.log(path);
  $.pushState(path, tag);
  $.loadPage(path);
}

var curWwwPath = window.document.location.href;

var filesplit = curWwwPath.split("/");
var filename = filesplit[filesplit.length - 1];
console.log(filename);
var pathName = window.document.location.pathname;
var pos = curWwwPath.indexOf(filename);
var localhostPaht = curWwwPath.substring(0, pos);
console.log(localhostPaht);
$.extend({
  loadPage: function (url) {
    console.log("loading url: " + url);
    $("#pagebody").load((src = url), () => {
      setTimeout(() => {
        popstateFlag = true;
      }, 1000);
      // $("#outScript1").html("");
      // $(".outscript1").appendTo("#outScript1");
      // $("#outScript2").html("");
    });
  },
  pushState: function (url, tag) {
    popstateFlag = false;
    console.log("pushing state: " + url);
    history.pushState({ urlStr: url }, "页面标题", tag);
    console.log(history.state);
  },

  popState: function () {
    window.addEventListener("popstate", function () {
      if (popstateFlag) {
        var currentState = history.state;
        console.log(history.state);
        if (currentState != null) {
          var url = currentState.urlStr;
          console.log("poping state: " + url);
          $.loadPage(url);
        }
      }
    });
  },

  refresh: function () {
    var currentState = history.state;
    if (currentState != null) {
      var loadUrl = currentState.urlStr;
      console.log("refreshing state: " + loadUrl);
      $.loadPage(loadUrl);
    } else {
      console.log("refresh");
      var defaultPath = "nav.html#media_emotion_day";
      loadMenu(defaultPath);
    }
  },
});

$.popState();
