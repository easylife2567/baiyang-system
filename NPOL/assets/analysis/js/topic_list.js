// 初始化变量
page = 1;
topic_page = 1;
news_page = 1;
number = 10;
dateSet = "";

//当前数据状态，0为话题列表，1为新闻列表
flag_state = 0;
now_topicNmae = "";

// 初始化翻页操作
// 翻页
// 上一页
$("#previousPage").click(() => {
  if (flag_state == 0) {
    page = topic_page;
    if (page > 1) {
      page = page - 1;
      if (page == 1) {
        $("#previousPage").attr("disabled", "disabled");
      }
      topic_page = page;
      TopicView(token, page, number);
    }
  } else {
    page = news_page;
    if (page > 1) {
      page = page - 1;
      if (page == 1) {
        $("#previousPage").attr("disabled", "disabled");
      }
      TopicViewPaperInfo(now_topicNmae);
    }
    news_page = page;
  }
});
// 下一页
$("#nextPage").click(() => {
  if (flag_state == 0) {
    page = topic_page;
    if ((page + 1) * newsNum <= totalNews + newsNum) {
      page = page + 1;
      if (page * newsNum >= totalNews) {
        $("#nextPage").attr("disabled", "disabled");
      }
    }
    $("#previousPage").removeAttr("disabled");
    TopicView(token, page, number);
    topic_page = page;
  } else {
    page = news_page;
    if ((page + 1) * newsNum <= totalNews + newsNum) {
      page = page + 1;
      if (page * newsNum >= totalNews) {
        $("#nextPage").attr("disabled", "disabled");
      }
    }
    $("#previousPage").removeAttr("disabled");
    TopicViewPaperInfo(now_topicNmae);
    news_page = page;
  }
});

// 刷新
$("#reload").click(() => {
  if (flag_state == 0) {
    page = topic_page;
    TopicView(token, page, number);
  } else {
    page = news_page;
    TopicViewPaperInfo(now_topicNmae);
  }
});

// 初始化列表
TopicView(token, page, number);

//添加
$(document).on("click", "#submitInfo", function () {
  TopicAdd();
});

//删除
$(document).on("click", ".del", function () {
  var topicName = $(this).attr("topicname");
  TopicDelete(topicName);
});

// 编辑
$(document).on("click", ".mod", function () {
  var topicName = $(this).attr("topicname");
  TopicViewByName(topicName);
});

$(document).on("click", "#submitInfo2", function () {
  TopicModify();
});

// 点击某个话题，生成话题列表
$(document).on("click", ".topicName", function () {
  // 话题列表隐藏，新闻列表显示
  $("#tablebox").addClass("d-none");
  $("#newslistsbox").removeClass("d-none");
  $("#addTopic").addClass("d-none");
  $("#search_content").addClass("d-none");
  //修改状态
  flag_state = 1;
  now_topicNmae = $(this).attr("name");
  $("#topicNewsList").html("/ " + now_topicNmae);
  news_page = 1;
  page = 1;
  TopicViewPaperInfo(now_topicNmae);
});

// 返回话题列表
$(document).on("click", "#backToTopicTable", function () {
  $("#tablebox").removeClass("d-none");
  $("#newslistsbox").addClass("d-none");
  $("#addTopic").removeClass("d-none");
  $("#topicNewsList").html("");
  $("#search_content").removeClass("d-none");
  //修改状态
  flag_state = 0;
});

// 搜索话题事件
$("#issue_search").on(
  "input",
  throttle(function () {
    // console.log($(this).val(),13213,typeof $(this).val());
    if ($(this).val() == "") {
      TopicView(token, page, number);
    }
    issueSearch($(this).val());
  }, 1000)
);
