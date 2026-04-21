// login();
checktoken();
// checktoken2();

//登录
function login() {
  $.ajax({
    url: url + "login", //获取验证码,
    type: "post",
    async: false,
    dataType: "json",
    data: {
      UserName: "zhaokai",
      PassWord: "247367452",
    },
    success: function (data) {
      //成功执行的方法

      // console.log("能不能登录啊")
      console.log(data);
      resData1 = data.code;
      // console.log(resData1);
      if (data.code !== 0) {
        $("#loginForm").data("bootstrapValidator").resetForm(false);
        $("#imgCode").attr(
          "src",
          contextpath + "/validateNum.aspx?v=" + Math.random()
        );
        $("#PassWord").val("");
        alert(data.message);
        return;
      }
      // saveUserInfo();//将登录信息放入 cookie
      // window.location.href = './register.html';//调转值主页面
      data.data.token = data.token;
      localStorage.setItem("user", JSON.stringify(data.data)); //把登录信息存入localStorage中
      token = JSON.parse(localStorage.getItem("user")).token;
      console.log("登录成功");

      // danwei();

      console.log(unitName);
      console.log(unitLists);
    },
    error: function () {
      console.log("登录失败");
    },
  });
}

//登录检测，退回登录页面
function checktoken() {
  if (localStorage.getItem("user") == null) {
    alert("请登录");
    window.location.replace("login.html");
  } else {
    userData = JSON.parse(localStorage.getItem("user"));
    token = userData.token;
    userName = userData.UserName;
    unitName = userData.danwei;
    defaultUnit = unitName;
    unitLists = userData.danweilist.split("，");
    $.ajax({
      url: url + "checkToken", //获取验证码,
      type: "post",
      // async: false,
      dataType: "json",
      data: {
        token: token,
      },
      success: function (data) {
        //成功执行的方法
        console.log("检测登录");
        console.log(data);
        // console.log(resData1);
        if (data.data.code != 0) {
          console.log("请重新登录22222222222");
          alert("请重新登录");
          window.location.replace("login.html");
        }
      },
      error: function () {
        console.log("请重新登录");
        window.location.replace("login.html");
      },
    });
  }
}
function checktoken2() {
  token = JSON.parse(localStorage.getItem("user")).token;

  $.ajax({
    url: url + "checkToken", //获取验证码,
    type: "post",
    // async: false,
    dataType: "json",
    data: {
      token: token,
    },
    success: function (data) {
      //成功执行的方法
      console.log(data);
      console.log("能不能登录");
      // console.log(resData1);
      if (data.data.code != 0) {
        login();
      }
    },
    error: function () {
      console.log("请重新登录");
      window.location.replace("login.html");
    },
  });
}

//切换单位

//系统名称初始化
danwei();
function danwei() {
  $(".systemName").html(unitName);
}

// getDanweiList弃用，请用getDanweiListNew
function getDanweiList() {
  $.ajax({
    url: url + "getDanweiList", //获取验证码,
    type: "post",
    // async: false,
    dataType: "json",
    data: {
      token: token,
      UserName: userName,
    },
    success: function (data) {
      unitLists = data.data.danwei;
      console.log(unitLists);
      $("#danweilist").html("");
      for (i = 0; i < unitLists.length; i++) {
        if (unitLists[i] == unitName) {
          $("#danweilist").append(
            '<option value="' +
              unitLists[i] +
              '" selected="">' +
              unitLists[i] +
              "</option>"
          );
        } else {
          $("#danweilist").append(
            '<option value="' + unitLists[i] + '">' + unitLists[i] + "</option>"
          );
        }
      }
    },
    error: function () {},
  });
}
//点击单位清空提示信息,获取最新的单位列表
$(".systemName").click(() => {
  $("#changeDanweiTip").html("");
  getDanweiListNew();
});

function getDanweiListNew() {
  $("#danweilist").html("");
  for (i = 0; i < unitLists.length; i++) {
    if (unitLists[i] == unitName) {
      $("#danweilist").append(
        '<option value="' +
          unitLists[i] +
          '" selected="">' +
          unitLists[i] +
          "</option>"
      );
    } else {
      $("#danweilist").append(
        '<option value="' + unitLists[i] + '">' + unitLists[i] + "</option>"
      );
    }
  }
}

//点击切换
$("#changeDanweiButton").click(() => {
  $("#changeDanweiTip").html("");
  var newdanwei = $("#danweilist option:selected").val();
  if (newdanwei == unitName) {
    $("#changeDanweiTip").html("已在该单位，请选择其他单位");
    $("#changeDanweiTip").removeClass("text-success");
    $("#changeDanweiTip").addClass("text-danger");
  } else {
    console.log("切换" + newdanwei);
    changeDanwei(newdanwei);
  }
});

function changeDanwei(newdanwei) {
  $.ajax({
    url: url + "changeDanwei", //获取验证码,
    type: "post",
    // async: false,
    dataType: "json",
    data: {
      token: token,
      danwei: newdanwei,
    },
    success: function (data) {
      console.log("newdanwei:" + newdanwei);
      //   location.reload();
      $("#changeDanweiTip").html("切换成功");
      $("#changeDanweiTip").removeClass("text-danger");
      $("#changeDanweiTip").addClass("text-success");

      unitName = newdanwei;

      let user = JSON.parse(localStorage.getItem("user"));
      user.danwei = unitName;
      localStorage.setItem("user", JSON.stringify(user));
      $(".systemName").html(unitName);

      $.refresh();
      $("#change_danwei-bt_close").click();
    },
    error: function () {},
  });
}

// json转excel，单sheet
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

//多sheet，需要自行定义配置对象
function getExcelForCustom(option) {
  var toExcel = new ExportJsonExcel(option);
  toExcel.saveExcel();
}

// 生成话题列表
function TopicViewAllName(token, choicesModle) {
  $.ajax({
    url: url + "TopicViewAllName", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      // page: 1,
      // number: 100,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      console.log(data);
      choicesModle.clearStore();
      // choicesModle.setValue(data.data.listNews);
      //成功的回调函数
      choicesList = [];
      for (var i = 0; i < data.data.listNews.length; i++) {
        if (i == data.data.listNews.length - 1) {
          choicesList.push({ label: data.data.listNews[i], selected: true });
        } else choicesList.push({ label: data.data.listNews[i] });
      }

      choicesModle.setChoices(choicesList, "label", false);
      // $("#organizerSingle").html("<option>选择需要加入的议题...</option>");
      // for (var i = 0; i < data.data.listNews.length; i++) {
      //   $("#organizerSingle").append(
      //     "<option>" + data.data.listNews[i] + "</option>"
      //   );
      // }
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

// 新闻列表容器初始化函数
function newsListInit() {
  $("#newsList").load(
    (src = "./pages/mult_page/news_list/news_list.html"),
    () => {
      // 翻页
      // 上一页
      $("#previousPage").click(() => {
        if (page > 1) {
          page = page - 1;
          if (page == 1) {
            $("#previousPage").attr("disabled", "disabled");
          }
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
      });
      // 下一页
      $("#nextPage").click(() => {
        if ((page + 1) * newsNum <= totalNews + newsNum) {
          page = page + 1;
          if (page * newsNum >= totalNews) {
            $("#nextPage").attr("disabled", "disabled");
          }
        }
        $("#previousPage").removeAttr("disabled");
        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

        // 刷新
        $("#reloadnewlists").click(() => {
          dataNewsList(
            token,
            rangeStar,
            rangeOff,
            emotion,
            media,
            page,
            newsNum
          );
        });
      });
    }
  );

  //点击标题
  $(document).on("click", ".titleClick", function () {
    //执行操作
    var titleId = $(this).attr("tag");
    console.log(titleId);
    getMediaInfoById(titleId);
  });

  $(document).on("click", "#addNewTopic", function () {
    // 设置时间选择器
    document.getElementById("datepickerxxx").flatpickr({
      disableMobile: true,
      // 当时间选择器关闭时加载数据
      onClose: function (dateObj, dateStr, instance) {
        dateSetPub = dateStr;
        console.log(dateSetPub);
      },
    });
  });

  // $(".flatpickr-calendar").remove();

  // $("#outScript3").html('<script src="assets/js/flatpickr.js"></script>');
}

function newsListInit_diy(callback) {
  $("#newsList").load(
    (src = "./pages/mult_page/news_list/news_list.html"),
    () => {
      callback();
    }
  );

  $(document).on("click", ".titleClick", function () {
    //执行操作
    var titleId = $(this).attr("tag");
    console.log(titleId);
    getMediaInfoById(titleId);
  });
}

// 新闻数据初始化函数
var listNews;
//选择议题列表
var choices;
// 新闻列表最大长度
nowListMaxlength = 10;
// 获取新闻列表
function dataNewsList(
  token,
  starttime,
  endtime,
  emotion,
  media,
  page,
  newsNum
) {
  $.ajax({
    url: url + "getEachdaySpanTimeMediaInfo", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      startTime: starttime,
      endTime: endtime,
      emotion: emotion,
      media: media,
      page: page,
      number: newsNum,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      media = "";
      // dayNews = data;
      console.log("获取信息成功：", data);
      totalNews = data.data.total;
      dataInit(data.data.listNews, totalNews);
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

function dataInit(listNews, totalNews) {
  // 生成新闻列表
  generNewsList(listNews);
  $("#totalNums").html("共计" + totalNews + "条，");
  $("#nowPageRange").html(
    "当前第" +
      ((page - 1) * newsNum + 1) +
      "-" +
      ((page - 1) * newsNum + nowListMaxlength) +
      "条"
  );
}

//按媒体生成对应时刻的新闻列表
function getMediaNewsData(token, starttime, endtime, page, media, newsNum) {
  $.ajax({
    url: url + "getSpanTimeSelectMediaInfo", //请求地址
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
      media: media,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数

      // dayNews = data;
      // console.log("获取信息成功：", dayNews);
      dataInit(data.data);
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

// 生成新闻列表函数
// listNews：每条新闻的数据
// maxlength：每页新闻数量
function generNewsList(listNews) {
  // 隱藏占位
  $("#newsplace").addClass("d-none");
  $("#newslists").removeClass("d-none");
  // newslists;
  // console.log(listNews)
  // 清空现有列表
  $("#newslists").empty();

  // 显示的最大长度
  nowListMaxlength = newsNum;

  //by zcm 若新闻数为0 则显示没有更多信息
  if (listNews.length == 0) {
    //alert("暂无更多信息");
    $("#newslists").append(
      '<p style=" wigth: 10px;hight: 10px;margin-top: 10px; margin-left: 50px">当前已无更多信息</p>'
    );
  }
  // 和现有的条目数比较，更新显示的最大长度
  // 翻页按钮控制
  if (listNews.length < nowListMaxlength) {
    nowListMaxlength = listNews.length;
    $("#nextPage").attr("disabled", "disabled"); //不能点击下一页
  } else {
    $("#nextPage").removeAttr("disabled");
  }

  if (page == 1) {
    $("#previousPage").attr("disabled", "disabled");
  }

  for (var i = 0; i < nowListMaxlength; i++) {
    var newsitem =
      '<div class="row border-bottom border-200 hover-actions-trigger hover-shadow py-2 px-1 mx-0 bg-white dark__bg-dark">    <div id="" class="optionBox btn-group btn-group-sm z-index-2 hover-actions end-0 me-3" style="width: 10rem;">      <button id="collectButton" class="collectButton btn btn-light dark__btn-white" type="button" data-bs-toggle="tooltip" data-bs-placement="top" title="" data-bs-original-title="收藏" aria-label="收藏" tag="1">        <span  class="fas fa-star" ></span>      </button>        <button id="issueButton" class="btn btn-light" type="button"   data-bs-placement="top" title="" data-bs-original-title="议题" aria-label="议题" tag="1" data-bs-toggle="modal" data-bs-target="#issue-modal">        <span class="far fa-folder-open" ></span>       </button>      <button id="trackButton" class="btn btn-light" type="button" data-bs-toggle="tooltip" data-bs-placement="top" title="" data-bs-original-title="追踪" aria-label="追踪" tag="1">        <span class="fab fa-hubspot" ></span>      </button>      <button class="btn btn-light" type="button" data-bs-toggle="tooltip" data-bs-placement="top" title="" data-bs-original-title="下载" aria-label="下载">        <span class="fas fa-download"></span>      </button>    </div>      <div class="col-auto d-none d-md-block">      <div class="d-flex bg-white dark__bg-dark">        <div class="form-check mb-0 fs-0">         <!-- 复选框 -->          <input class="form-check-input" type="checkbox" id="checkbox-2" data-bulk-select-row="data-bulk-select-row">        </div><!-- <span class="fas text-warning fa-star ms-1" data-fa-transform="down-4"></span> Font Awesome fontawesome.com -->      </div>    </div>    <div class="col col-md-9 col-xxl-10">      <div class="row">        <div class="col-md-4 col-xl-3 col-xxl-2 ps-md-0 mb-1 mb-md-0">          <div class="d-flex position-relative">            <!-- 媒体 -->            <div class="avatar avatar-s">              <!-- logo -->              <img class="rounded-soft" src="assets/img/ico/bilibili.svg" alt="">            </div>            <!-- 媒体名 -->            <div class="flex-1 ms-2"><a id="platform" class="fw-bold inbox-link " href="">Bilibili</a>              <br class="d-none d-xl-block">              <!-- 标签 -->              <span id="hotValue" class="badge badge-soft-success badge-pill ms-auto" data-bs-toggle="tooltip" data-bs-placement="bottom" title="情感值">123</span>              <span id="emoValue" class="badge badge-pill ms-auto" data-bs-toggle="tooltip" data-bs-placement="bottom" title="情感">正面</span>              <div class="col mt-2 mt-xl-1">                <span id="keyWord" class="badge badge bg-primary badge-pill mt-0 ms-auto text-truncate" style="max-width:100px" data-bs-toggle="tooltip" data-bs-placement="bottom" title="一级关键词">一级关键词</span>                <div id="label">                                                   </div>              </div>            </div>          </div>        </div>          <!-- 中间部分 -->        <div class="col">          <!-- 标题 -->          <a id="" class="d-block inbox-link newsDetail titleClick" href="#" data-bs-toggle="modal"  data-bs-target="#newsDetail-kanban"><span id="title" class="fw-bold">这个是一个新闻的标题</span></a>          <!-- 简介 -->          <p id="text" class="mb-1 newsDetail titleClick" data-bs-toggle="modal" data-bs-target="#newsDetail-kanban"> 总结的来说， 卡耐基在不经意间这样说过，我们若已接受最坏的，就再没有什么损失。我希望诸位也能好好地体会这句话。 既然如此， 既然如何， 我们一般认为，抓住了问题的关键，其他一切则会迎刃而解。</p>        <div id="topicList" class="col mt-2">            <span id="userName" class="badge rounded-pill badge-soft-warning bg-soft-warning ms-auto text-truncate" style="max-width: 50%;" data-bs-toggle="tooltip" data-bs-placement="bottom" title="发布账号">新闻媒体名称</span>                <span id="pubTime" class=" d-md-none ms-auto position-absolute end-0 translate-middle-x badge badge-soft-light">1.21 12:21</span>          </div>            <div id="picAndVedio" class="col" >                      </div>                    </div>      </div>    </div>    <div class="col-auto ms-auto d-flex flex-column justify-content-between d-none d-md-block">      <span id="pubTime" class="badge badge-soft-light badge-pill  ms-0 me-0">1.21  12:21</span>      <div id="" class="status col d-flex flex-column mt-2">  <div id ="collected" style="display:none"><span class="badge badge-soft-warning badge-pill ms-0 me-0 mb-1">已收藏</span></div>  <div id ="tracked" style="display:none"><span class="badge badge-soft-success badge-pill ms-0 me-0 mb-1" >已追踪</span>  </div>            </div>      </div>  </div>';

    if (i > 0) {
      var date = moment(listNews[i - 1]["pubTime"]).format("YYYY-MM-DD");
    }
    // 判断日期,开头或日期不同创建日期栏
    if (i == 0 || date != moment(listNews[i]["pubTime"]).format("YYYY-MM-DD")) {
      var listNewsTime = moment(listNews[i]["pubTime"])
        .format("YYYY-MM-DD")
        .split("-");
      var datenews =
        listNewsTime[0] +
        "年" +
        listNewsTime[1] +
        "月" +
        listNewsTime[2] +
        "日";
      $("#newslists").append(
        '<h5 id="date" class="fs-0 px-3 pt-3 pb-2 mb-0 border-bottom border-200">' +
          datenews +
          "</h5>"
      );
    }

    //新建盒子
    var div_id = "news-" + i;
    var newsitme_box = '<div id="' + div_id + '"></div>';
    // console.log(newsitme_box);

    $("#newslists").append(newsitme_box);
    $("#" + div_id).append(newsitem);
    // console.log(listNews[i])

    // 复选框
    $("#" + div_id + " .form-check-input").attr({
      id: "checkbox-" + i,
      class: "newcheck",
    });

    // logo
    $("#" + div_id + " .rounded-soft").attr(
      "src",
      "assets/img/ico/" + listNews[i]["platform"] + ".svg"
    );
    // 媒体名
    $("#" + div_id + " #platform").html(listNews[i]["platform"]);
    // 媒体详细页面
    // 热度标签
    $("#" + div_id + " #hotValue").html(listNews[i]["emotionValue"]);

    if (listNews[i]["emotionValue"] == 0) {
      $("#" + div_id + " #hotValue").addClass("badge-soft-success");
    } else if (
      listNews[i]["emotionValue"] < 0 &&
      listNews[i]["emotionValue"] >= -0.5
    ) {
      $("#" + div_id + " #hotValue").addClass("badge-soft-warning");
    } else if (listNews[i]["emotionValue"] < -0.5) {
      $("#" + div_id + " #hotValue").addClass("badge-soft-danger");
    } else if (
      listNews[i]["emotionValue"] < 0.5 &&
      listNews[i]["emotionValue"] > 0
    ) {
      $("#" + div_id + " #hotValue").addClass("badge-soft-info");
    } else if (listNews[i]["emotionValue"] >= 0.5) {
      $("#" + div_id + " #hotValue").addClass("badge-soft-primary");
    }

    // 情感标签，1正面，0中立，-1负面
    switch (listNews[i]["pone"]) {
      case "正面":
        $("#" + div_id + " #emoValue").html("正面");
        $("#" + div_id + " #emoValue").addClass("badge-soft-info");
        break;
      case "中立":
        $("#" + div_id + " #emoValue").html("中立");
        $("#" + div_id + " #emoValue").addClass("badge-soft-success");

        break;
      case "负面":
        $("#" + div_id + " #emoValue").html("负面");
        $("#" + div_id + " #emoValue").addClass("badge-soft-danger");
        break;
    }

    // 关键词标签
    $("#" + div_id + " #keyWord").html(listNews[i]["keyWord"]);

    $("#" + div_id + " #keyWord").attr(
      "title",
      "一级关键词：" + listNews[i]["keyWord"]
    );
    // 重大舆情、预警标签，需要判断
    if (listNews[i]["risk"]) {
      $("#" + div_id + " #label").append(
        '<span class="badge bg-danger badge-pill mt-1 ms-auto">存在预警风险</span>'
      );
    }
    if (listNews[i]["bigEvent"]) {
      $("#" + div_id + " #label").append(
        '<span class="badge bg-warning badge-pill mt-1 ms-auto">重大舆情</span>'
      );
    }

    // 新闻详细页url
    // 新闻标题
    $("#" + div_id + " #title")
      .parent()
      .attr("tag", listNews[i]["infoID"]);
    $("#" + div_id + " #title").html(listNews[i]["title"]);

    // 原文url
    var sourceUrl;
    switch (listNews[i]["platform"]) {
      case "今日头条":
        sourceUrl = "https://www.toutiao.com/" + listNews[i]["Url"];
        break;
      case "贴吧":
        sourceUrl = "https://tieba.baidu.com/" + listNews[i]["Url"];
        break;
      case "微博":
        sourceUrl =
          "https://weibo.com/" +
          listNews[i]["userID"] +
          "/" +
          listNews[i]["contentID"];
        break;
      case "抖音":
        sourceUrl = listNews[i]["vedioUrl"];
        break;
      case "B站":
        sourceUrl = "https://" + listNews[i]["Url"];
        break;
      case "微信":
        sourceUrl =
          "https://weixin.sogou.com/weixin?type=2&query=" +
          listNews[i]["title"];
        break;
      case "Twitter":
        sourceUrl = "https://twitter.com/" + listNews[i]["Url"];
        break;
      default:
        sourceUrl = listNews[i]["Url"];
        break;
    }
    console.log(listNews[i]["platform"] + "   lalalalalaal     " + sourceUrl);
    // 新闻文本
    if (listNews[i]["text"] != "" && listNews[i]["text"] != "空") {
      $("#" + div_id + " #text").attr("tag", listNews[i]["infoID"]);
      $("#" + div_id + " #text").html(
        listNews[i]["text"] +
          '<a href="' +
          sourceUrl +
          '" target="view_window">阅读原文></a>  '
      );
    } else {
      $("#" + div_id + " #text").html(
        '<a href="' + sourceUrl + '"  target="view_window">阅读原文></a>  '
      );
    }

    // 报道媒体
    if (listNews[i]["userName"] != "" && listNews[i]["userName"] != "空") {
      $("#" + div_id + " #userName").html("@" + listNews[i]["userName"]);
    } else if (
      listNews[i]["sourceMedia"] != "" &&
      listNews[i]["sourceMedia"] != "空"
    ) {
      $("#" + div_id + " #userName").html("@" + listNews[i]["sourceMedia"]);
    } else {
      $("#" + div_id + " #userName").html("");
    }

    // 话题
    for (var j = 0; j < listNews[i]["topicList"].length; j++) {
      $("#" + div_id + " #topicList").append(
        '<span class="badge rounded-pill badge-soft-light bg-soft-info ms-auto text-truncate" style="max-width: 150px;"data-bs-toggle="tooltip" data-bs-placement="bottom" title="话题:' +
          listNews[i]["topicList"][j] +
          '">' +
          "#" +
          listNews[i]["topicList"][j] +
          "</span>"
      );
    }

    // 视频、图片

    if (listNews[i]["vedioUrl"] != "" && listNews[i]["vedioUrl"] != "空") {
      var vedioUrl = listNews[i]["vedioUrl"];
      if (
        vedioUrl.slice(0, 8) != "https://" &&
        vedioUrl.slice(0, 7) != "http://"
      ) {
        vedioUrl = "https://" + vedioUrl;
      }
      vedioUrl.replace("，", ",");
      if (
        listNews[i]["platform"] == "百度新闻" ||
        listNews[i]["platform"] == "百家号" ||
        listNews[i]["platform"] == "百度全网"
      ) {
        var reg = new RegExp(/https:\/\/t\d{1,2}.baidu.com\/it\/.*?fm=\d{1,3}/);
        vedioUrl = reg.exec(vedioUrl);
      }
      $("#" + div_id + " #picAndVedio").append(
        '<a class="d-inline-flex align-items-center border rounded-pill px-3 py-1 me-2 inbox-link" href="' +
          vedioUrl +
          '" data-gallery="gallery-' +
          i +
          '"><span class="fas fa-video text-primary" data-fa-transform="grow-4"></span><span class="ms-2">视频</span></a>'
      );
    }
    if (listNews[i]["picUrl"] != "" && listNews[i]["picUrl"] != "空") {
      var picUrl = listNews[i]["picUrl"];
      if (picUrl.slice(0, 8) != "https://" && picUrl.slice(0, 7) != "http://") {
        picUrl = "https://" + picUrl;
      }
      picUrl = picUrl.replace("，", ",");
      if (
        listNews[i]["platform"] == "百度新闻" ||
        listNews[i]["platform"] == "百家号" ||
        listNews[i]["platform"] == "百度全网"
      ) {
        var reg = new RegExp(/https:\/\/t\d{1,2}.baidu.com\/it\/.*?fm=\d{1,3}/);
        picUrl = reg.exec(picUrl);
      }

      $("#" + div_id + " #picAndVedio").append(
        '<a class="d-inline-flex align-items-center border rounded-pill px-3 py-1 me-2 inbox-link" href="' +
          picUrl +
          '" data-gallery="gallery-' +
          i +
          '"><span class="fas fa-image text-danger" data-fa-transform="grow-4"></span><span class="ms-2">图片</span></a>'
      );
    }

    // 发布时间
    var pubTime = listNews[i]["pubTime"].slice(5);
    // console.log(pubTime)
    $("#" + div_id + " #pubTime").html(pubTime);

    // 收藏、追踪、议题
    $("#" + div_id + " .optionBox").attr("infoID", listNews[i]["infoID"]);
    $("#" + div_id + " .optionBox").attr(
      "id",
      "optionBox" + listNews[i]["infoID"]
    );
    $("#" + div_id + " .status").attr("id", "status" + listNews[i]["infoID"]);
    if (listNews[i]["isCollected"]) {
      $("#" + div_id + " #collectButton").attr("tag", 0);
      $("#" + div_id + " #collectButton")
        .children()
        .addClass("text-warning");
      // $("#" + div_id + " #collected").append("<span class=\"badge badge-soft-warning badge-pill ms-0 me-0 mb-1\">已收藏</span>");
      $("#" + div_id + " #collected").attr("style", "display:block");
    }

    if (listNews[i]["isJoinIssue"]) {
      $("#" + div_id + " #issueButton").attr("tag", 0);
      $("#" + div_id + " #issueButton")
        .children()
        .addClass("text-info");
      // $("#" + div_id + " #status").append("<span class=\"badge badge-soft-info badge-pill ms-0 me-0 mb-1\" data-bs-toggle=\"tooltip\" data-bs-placement=\"right\" title=\"这是一个议题名\">已加入议题</span>");
    }

    if (listNews[i]["isTrace"]) {
      $("#" + div_id + " #trackButton").attr("tag", 0);
      $("#" + div_id + " #trackButton")
        .children()
        .addClass("text-success");
      $("#" + div_id + " #tracked").attr("style", "display:block");
      // $("#" + div_id + " #status").append("<span class=\"badge badge-soft-success badge-pill ms-0 me-0 mb-1\" data-bs-toggle=\"tooltip\" data-bs-placement=\"right\" title=\"这是一个话题名&lt;br&gt;&lt;span&gt; 已进行：x天xx小时&lt;/span&gt;\" data-bs-html=\"true\">已追踪</span>");
    }
  }

  // //收藏追踪操作
  // $(document).on("click", "#collectButton", function () {
  //   //执行操作
  //   var infoId = $(this).parent().attr("infoID");
  //   var trace = $(this).attr("tag");

  //   CollectionInfo(token, infoId, trace);
  //   if (trace == 1) {
  //     $(this).attr("tag", "0");
  //     $(this).children().addClass("text-warning");
  //     $("#status" + infoId + " #collected").attr("style", "display:block");
  //     // $("#" + infoId + " #collected").append("");
  //   } else {
  //     $(this).attr("tag", "1");
  //     $(this).children().removeClass("text-warning");
  //     $("#status" + infoId + " #collected").attr("style", "display:none");
  //     // $("#" + infoId + " #collected").html("");
  //   }
  // });

  // $(document).on("click", "#trackButton", function () {
  //   //执行操作
  //   var infoId = $(this).parent().attr("infoID");
  //   var trace = $(this).attr("tag");

  //   TraceInfo(token, infoId, trace);
  //   if (trace == 1) {
  //     $(this).attr("tag", "0");
  //     $(this).children().addClass("text-success");
  //     $("#status" + infoId + " #tracked").attr("style", "display:block");
  //     // $("#" + infoId + " #collected").append("");
  //   } else {
  //     $(this).attr("tag", "1");
  //     $(this).children().removeClass("text-success");
  //     $("#status" + infoId + " #tracked").attr("style", "display:none");
  //     // $("#" + infoId + " #collected").html("");
  //   }
  // });

  // 引用图片展示js文件
  var outscript2 =
    '<script src="assets/js/theme.js"></script><script src="vendors/glightbox/glightbox.min.js"></script>';
  $("#outScript2").html("");
  $("#outScript2").append(outscript2);
  // $(".outscript2").append("  <script src=\"assets/js/theme.js\"></script><script src=\"vendors/glightbox/glightbox.min.js\">")
  // $(".outscript2").appendTo('#outScript2');

  //

  choices = new Choices("#organizerSingle");
  // $("#organizerSingle").html("1111111111111111111");
  console.log(choices, 22222222);
  // console.log($("#organizerSingle"))
  TopicViewAllName(token, choices);
  // console.log(choices,22222222)
}

function getMediaInfoById(titleId) {
  $.ajax({
    url: url + "getMediaInfoById", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      id: titleId,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      var newsInfo = data.data;
      // 标题
      $("#kanban-modal-label-1").html(newsInfo.title);
      // 摘要
      $("#newsInfoText").html(newsInfo.text);

      // url
      var sourceUrl;
      switch (newsInfo.platform) {
        case "今日头条":
          sourceUrl = "https://www.toutiao.com/" + newsInfo.Url;
          break;
        case "贴吧":
          sourceUrl = "https://tieba.baidu.com/" + newsInfo.Url;
          break;
        case "微博":
          sourceUrl =
            "https://weibo.com/" + newsInfo.userID + "/" + newsInfo.contentID;
          break;
        case "抖音":
          sourceUrl = newsInfo.vedioUrl;
          break;
        case "B站":
          sourceUrl = "https://" + newsInfo.Url;
          break;
        case "微信":
          sourceUrl =
            "https://weixin.sogou.com/weixin?type=2&query=" + newsInfo.title;
          break;
        case "Twitter":
          sourceUrl = "https://twitter.com/" + newsInfo.Url;
          break;
        default:
          sourceUrl = newsInfo.Url;
          break;
      }

      $("#newsInfoUrl").html(sourceUrl);
      $("#newsInfoUrl").attr("href", sourceUrl);
      $("#sourceUrl").attr("href", sourceUrl);

      // 信息
      // 平台
      $("#newsInfoPlatform").html(newsInfo.platform);
      // 图标
      $("#newsInfoPlatformLogo").attr(
        "src",
        "assets/img/ico/" + newsInfo.platform + ".svg"
      );

      // 账号
      if (newsInfo.userName != "") {
        $("#newsInfoAccount").html(newsInfo.userName);
      } else {
        $("#newsInfoAccount").html(newsInfo.sourceMedia);
      }

      // 发布时间
      $("#newsInfoTime").html(newsInfo.pubTime);

      // 关键词
      $("#newsInfoKeyword").html(newsInfo.keyWord);

      // 情感
      // 情感标签，1正面，0中立，-1负面
      switch (newsInfo.pone) {
        case "正面":
          $("#newsInfoEmotion").html("正面");
          $("#newsInfoEmotion").removeClass();
          $("#newsInfoEmotion").addClass(
            "badge badge-soft-info badge-pill mb-2"
          );
          break;
        case "中立":
          $("#newsInfoEmotion").html("中立");
          $("#newsInfoEmotion").removeClass();
          $("#newsInfoEmotion").addClass(
            "badge badge-soft-success badge-pill mb-2"
          );
          break;
        case "负面":
          $("#newsInfoEmotion").html("负面");
          $("#newsInfoEmotion").removeClass();
          $("#newsInfoEmotion").addClass(
            "badge badge-soft-danger badge-pill mb-2"
          );
          break;
      }

      // 风险

      // 话题
      $("#newsInfoTopic").html("");

      for (var j = 0; j < newsInfo.topicList.length; j++) {
        $("#newsInfoTopic").append(
          '<span class="badge me-1 py-2 badge-soft-light bg-soft-info ">#' +
            newsInfo.topicList[j] +
            "</span>"
        );
      }

      // 图片
      $("#newsInfoPic").html("");
      $("#newsInfoVed").html("");
      if (newsInfo.vedioUrl != "" && newsInfo.vedioUrl != "空") {
        var vedioUrl = newsInfo.vedioUrl;
        if (
          vedioUrl.slice(0, 8) != "https://" &&
          vedioUrl.slice(0, 7) != "http://"
        ) {
          vedioUrl = "https://" + vedioUrl;
        }
        vedioUrl.replace("，", ",");
        if (
          newsInfo.platform == "百度新闻" ||
          newsInfo.platform == "百家号" ||
          newsInfo.platform == "百度全网"
        ) {
          var reg = new RegExp(
            /https:\/\/t\d{1,2}.baidu.com\/it\/.*?fm=\d{1,3}/
          );
          vedioUrl = reg.exec(vedioUrl);
        }
        $("#newsInfoVed").append('<iframe  src="' + vedioUrl + '" alt="" />');
      }
      if (newsInfo.picUrl != "" && newsInfo.picUrl != "空") {
        var picUrl = newsInfo.picUrl;
        if (
          picUrl.slice(0, 8) != "https://" &&
          picUrl.slice(0, 7) != "http://"
        ) {
          picUrl = "https://" + picUrl;
        }
        picUrl = picUrl.replace("，", ",");
        if (
          newsInfo.platform == "百度新闻" ||
          newsInfo.platform == "百家号" ||
          newsInfo.platform == "百度全网"
        ) {
          var reg = new RegExp(
            /https:\/\/t\d{1,2}.baidu.com\/it\/.*?fm=\d{1,3}/
          );
          picUrl = reg.exec(picUrl);
        }
        $("#newsInfoPic").append(
          '<a  class="post1" href="' +
            picUrl +
            '" data-gallery="gallery-100"><img class="img-fluid rounded" src="' +
            picUrl +
            '" alt="" /></a>'
        );
      }

      // 收藏、追踪、议题
      $("#newsDetail-kanban .options").attr("infoID", newsInfo.infoID);

      if (newsInfo.isCollected == true) {
        $("#panel-collect #collected-word").html("已收藏");
        $("#panel-collect").addClass("text-warning");
        $("#panel-collect").attr("tag", "0");
      } else {
        $("#panel-collect #collected-word").html("收藏");
        $("#panel-collect").removeClass("text-warning");
        $("#panel-collect").attr("tag", "1");
      }

      if (newsInfo.isTrace == true) {
        $("#panel-track #track-word").html("已追踪");
        $("#panel-track").addClass("text-success");
        $("#panel-track").attr("tag", "0");
      } else {
        $("#panel-track #track-word").html("追踪");
        $("#panel-track").removeClass("text-success");
        $("#panel-track").attr("tag", "1");
      }

      // 引用图片展示js文件
      var outscript2 =
        '<script src="assets/js/theme.js"></script><script src="vendors/glightbox/glightbox.min.js"></script>';
      $("#outScript2").html("");
      $("#outScript2").append(outscript2);
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

$(function () {
  // 新闻列表
  //收藏追踪操作
  $(document).on("click", "#collectButton", function () {
    //执行操作
    var infoId = $(this).parent().attr("infoID");
    var trace = $(this).attr("tag");

    CollectionInfo(token, infoId, trace);
    if (trace == 1) {
      $(this).attr("tag", "0");
      $(this).children().addClass("text-warning");
      $("#status" + infoId + " #collected").attr("style", "display:block");
      // $("#" + infoId + " #collected").append("");
    } else {
      $(this).attr("tag", "1");
      $(this).children().removeClass("text-warning");
      $("#status" + infoId + " #collected").attr("style", "display:none");
      // $("#" + infoId + " #collected").html("");
    }
  });

  $(document).on("click", "#trackButton", function () {
    //执行操作
    var infoId = $(this).parent().attr("infoID");
    var trace = $(this).attr("tag");

    TraceInfo(token, infoId, trace);
    if (trace == 1) {
      $(this).attr("tag", "0");
      $(this).children().addClass("text-success");
      $("#status" + infoId + " #tracked").attr("style", "display:block");
      // $("#" + infoId + " #collected").append("");
    } else {
      $(this).attr("tag", "1");
      $(this).children().removeClass("text-success");
      $("#status" + infoId + " #tracked").attr("style", "display:none");
      // $("#" + infoId + " #collected").html("");
    }
  });

  //议题

  $(document).on("click", "#issueButton", function () {
    // choices = new Choices("#organizerSingle");
    // console.log(choices,22222222)
    // TopicViewAllName(token, choices);
    var paperId = $(this).parent().attr("infoID");
    $("#issuetips").html("");
    $(document).on("click", "#issueOK", function () {
      var topicName = $("#organizerSingle  option:selected").val();
      if (topicName != null && topicName != "" && topicName != undefined) {
        TopicAddOnePaperToTopic(token, topicName, paperId);
      } else {
        $("#issuetips").html("请选择一个议题");
        $("#issuetips").addClass("text-danger");
        $("#issuetips").removeClass("text-success");
      }
    });

    //添加
    $(document).on("click", "#issueAddSubmit", function () {
      TopicAdd2();
    });
  });

  // 新闻详细信息
  //收藏追踪操作
  $(document).on("click", "#panel-collect", function () {
    //执行操作
    var infoId = $(this).parent().parent().attr("infoID");
    var trace = $(this).attr("tag");

    CollectionInfo(token, infoId, trace);
    if (trace == 1) {
      $(this).attr("tag", "0");
      $("#optionBox" + infoId + " #collectButton")
        .children()
        .addClass("text-warning");
      $(this).addClass("text-warning");
      $(this).children().eq(1).html("已收藏");
      $("#status" + infoId + " #collected").attr("style", "display:block");
      // $("#" + infoId + " #collected").append("");
    } else {
      $(this).attr("tag", "1");
      $("#optionBox" + infoId + " #collectButton")
        .children()
        .removeClass("text-warning");
      $(this).removeClass("text-warning");
      $(this).children().eq(1).html("收藏");
      $("#status" + infoId + " #collected").attr("style", "display:none");
      // $("#" + infoId + " #collected").html("");
    }
  });

  $(document).on("click", "#panel-track", function () {
    //执行操作
    var infoId = $(this).parent().parent().attr("infoID");
    var trace = $(this).attr("tag");

    TraceInfo(token, infoId, trace);
    if (trace == 1) {
      $(this).attr("tag", "0");
      $(this).addClass("text-success");
      $("#optionBox" + infoId + " #trackButton")
        .children()
        .addClass("text-success");
      $(this).children().eq(1).html("已追踪");
      $("#status" + infoId + " #tracked").attr("style", "display:block");
      // $("#" + infoId + " #collected").append("");
    } else {
      $(this).attr("tag", "1");
      $(this).removeClass("text-success");
      $("#optionBox" + infoId + " #trackButton")
        .children()
        .removeClass("text-success");
      $(this).children().eq(1).html("追踪");
      $("#status" + infoId + " #tracked").attr("style", "display:none");
      // $("#" + infoId + " #collected").html("");
    }
  });

  // 收藏
  function CollectionInfo(token, infoID, trace) {
    $.ajax({
      url: url + "CollectionInfo", //请求地址
      type: "POST", //请求的格式
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: {
        token: token,
        infoID: infoID,
        trace: trace,
      }, //请求的数据
      dataType: "json", //返回的数据格式
      success: function (data) {
        //成功的回调函数
        console.log("infoID:" + infoID);
        console.log(trace);
        console.log("收藏操作成功");
      },
      error: function (e) {
        //失败的回调函数
        console.log(e);
      },
    });
  }

  //追踪
  function TraceInfo(token, infoID, trace) {
    $.ajax({
      url: url + "TraceInfo", //请求地址
      type: "POST", //请求的格式
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: {
        token: token,
        infoID: infoID,
        trace: trace,
      }, //请求的数据
      dataType: "json", //返回的数据格式
      success: function (data) {
        //成功的回调函数
        console.log("收藏操作成功");
      },
      error: function (e) {
        //失败的回调函数
        console.log(e);
      },
    });
  }

  //将文章加入某个话题
  function TopicAddOnePaperToTopic(token, topicName, paperId) {
    $.ajax({
      url: url + "TopicAddOnePaperToTopic", //请求地址
      type: "POST", //请求的格式
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: {
        token: token,
        topicName: topicName,
        paperId: paperId,
      }, //请求的数据
      dataType: "json", //返回的数据格式
      success: function (data) {
        //成功的回调函数
        $("#issuetips").html("操作成功");
        $("#issuetips").removeClass("text-danger");
        $("#issuetips").addClass("text-success");
        console.log("议题操作成功");
        console.log(data);
      },
      error: function (e) {
        //失败的回调函数
        console.log(e);
      },
    });
  }

  //在加入话题页面新建话题
  function TopicAdd2() {
    var flag = true;
    var topicName = $("#topicName_set").val();
    var keywordsOne = $("#keywordsOne_set").val();
    var keywordsTwo = $("#keywordsTwo_set").val();
    var delKeywWords = $("#delKeywWords_set").val();
    if (topicName == null || topicName == "") {
      $("#namewarning").html("话题名称不能为空");
      flag = false;
    }
    if (keywordsOne == null || keywordsOne == "") {
      $("#keywordwarning").html("关键词1不能为空");
      flag = false;
    }
    if (dateSetPub == "") {
      $("#timewarning").html("请选择时间");
      flag = false;
    }
    if (flag) {
      console.log("okkkkkkkkkkkkkkkkk");
      $.ajax({
        url: url + "TopicAdd", //请求地址
        type: "POST", //请求的格式
        dataType: "json",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
          token: token,
          topicName: topicName,
          keywordsOne: keywordsOne,
          keywordsTwo: keywordsTwo,
          delKeywWords: delKeywWords,
          startTime: dateSetPub,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) {
          //成功的回调函数
          if (data.data == "成功。") {
            $(".warningTip").html("添加成功");
            $(".warningTip").removeClass("text-danger");
            $(".warningTip").addClass("text-success");
            $("#namewarning").html("");
            $("#keywordwarning").html("");
            $("#timewarning").html("");
            $("#namewarning2").html("");
            $("#keywordwarning2").html("");
            choices.setChoices({ label: topicName, selected: true });
          } else {
            $(".warningTip").addClass("text-danger");
            $(".warningTip").removeClass("text-success");
            $(".warningTip").html("添加失败：数据库已经有该条记录！");
          }
        },
        error: function (e) {
          //失败的回调函数
          console.log(e);
        },
      });
    }
    console.log("over");
  }
});

$(function () {
  // newslist导航栏批量操作
  $(document).on("click", "#multi-issue", function () {
    // 批量添加议题
    var chk_news = []; // 被选中的新闻条目数组
    $('input[class="newcheck"]:checked').each(function () {
      chk_news.push($(this).parent().parent().parent().prev().attr("infoID"));
    });
    paperIdList = chk_news.join(",");
    console.log(paperIdList);

    $("#issuetips").html("");
    $(document).on("click", "#issueOK", function () {
      var topicName = $("#organizerSingle  option:selected").val();
      if (topicName != null && topicName != "" && topicName != undefined) {
        TopicAddMultiPaperToTopic(token, topicName, paperIdList);
      } else {
        $("#issuetips").html("请选择一个议题");
        $("#issuetips").addClass("text-danger");
        $("#issuetips").removeClass("text-success");
      }
    });

    //添加
    $(document).on("click", "#issueAddSubmit", function () {
      TopicAdd2();
    });
  });

  // 批量添加到议题
  function TopicAddMultiPaperToTopic(token, topicName, paperIdList) {
    $.ajax({
      url: url + "TopicAddMultiPaperToTopic", //请求地址
      type: "POST", //请求的格式
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: {
        token: token,
        topicName: topicName,
        paperIdList: paperIdList,
      }, //请求的数据
      dataType: "json", //返回的数据格式
      success: function (data) {
        //成功的回调函数
        $("#issuetips").html("操作成功");
        $("#issuetips").removeClass("text-danger");
        $("#issuetips").addClass("text-success");
        console.log("议题操作成功");
        console.log(data);
      },
      error: function (e) {
        //失败的回调函数
        console.log(e);
      },
    });
  }
});
