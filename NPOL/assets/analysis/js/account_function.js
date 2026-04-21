// getActiveUserInfo 获取最近几天的活跃用户
function getActiveUserInfo(TimeSpan) {
  $.ajax({
    url: url + "getActiveUserInfo", //请求地址
    type: "POST", //请求的格式
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      dayspan: TimeSpan,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      // console.log(data);
      genAccountList(data.data);
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

function genAccountList(data) {
  $("#accountTbody").html("");
  for (var i = 0; i < data.length; i++) {
    var tr =
      '<tr id="account-' +
      i +
      '" class="border-bottom border-200 accountClick" data-bs-toggle="modal" data-bs-target="#accountDetail-kanban" tag=""></tr>';
    $("#table").append(tr);
    var td =
      '<td><div class="d-flex align-items-center position-relative"><div class="avatar avatar-2xl status-online"><img id="facepng" class="rounded-circle" src="assets/img/team/avatar.png" alt="" /></div><div class="flex-1 ms-3"><div class="d-flex position-relative"><div class="avatar avatar-s "><img id="media" class="rounded-soft" src="assets/img/ico/微博.svg" alt=""></div><div class="flex-1 ms-2"><a id="userName" class="fw-semi-bold stretched-link text-900" href="#">李莉</a></div></div><p class="text-500 fs--2 mb-0"><span id="registerReson">台关联认证 </span> <span id="userClass"> 新闻 ,资讯文化</span></p></div></div></td><td class="align-items-center text-center"><h6 id="realName" class="mt-1 mb-0 fw-semi-bold">李莉</h6><p id="registerInfo" class="text-500 fs--2 mb-0"></p></td><td class="align-items-center text-center"><small id="fansNumber" class="badge fw-semi-bold rounded-pill badge-soft-success"></small></td><td class="align-items-center"><div class="row g-2 justify-content-end"><div class="col-auto"><small id="updateTimePerYear"class="badge fw-semi-bold rounded-pill badge-soft-success"></small></div></div></td><td class="align-items-center text-center"><small id="infoNum" class="badge fw-semi-bold rounded-pill badge-soft-success"></small><p id="lastPubTime" class="fs--2 mb-0">2022年3月22日</p></td>';
    $("#account-" + i).html(td);

    $("#account-" + i).attr("tag", data[i].id);
    // 账户信息
    $("#account-" + i + " #facepng").attr(
      "src",
      "assets/img/allFacePng/" + data[i].facePng
    );

    $("#account-" + i + " #userName").html(data[i].userName);
    $("#account-" + i + " #registerReson").html(data[i].registerReson);
    $("#account-" + i + " #userClass").html(data[i].userClass);
    $("#account-" + i + " #media").attr(
      "src",
      "assets/img/ico/" + data[i].mediaName + ".svg"
    );

    //账户所属
    $("#account-" + i + " #realName").html(data[i].realName);
    $("#account-" + i + " #registerInfo").html(data[i].registerInfo);

    //粉丝
    $("#account-" + i + " #fansNumber").html(data[i].fansNumber);

    //年均活跃度
    $("#account-" + i + " #updateTimePerYear").html(data[i].updateTimePerYear);

    //账户动态
    $("#account-" + i + " #infoNum").html(data[i].infoNum);
    $("#account-" + i + " #lastPubTime").html(data[i].lastPubTime);
  }
}

// 用户发文列表容器初始化函数
function accountInfoInit() {
  console.log("accountInfoInit");
  $("#newsList").load(
    (src = "./pages/mult_page/news_list/accountInfo_list.html"),
    () => {
      // 翻页
      // 上一页
      $("#previousPage").click(() => {
        if (page > 1) {
          page = page - 1;
          if (page == 1) {
            $("#previousPage").attr("disabled", "disabled");
          }
          getActiveAllUserInfoByTimeSpan(token, TimeSpan, page, newsNum);
          // dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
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
        getActiveAllUserInfoByTimeSpan(token, TimeSpan, page, newsNum);
        // dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

        // 刷新
        $("#reloadnewlists").click(() => {
          getActiveAllUserInfoByTimeSpan(token, TimeSpan, page, newsNum);
          // dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
        });
      });
    }
  );

  $(document).on("click", ".xtitleClick", function () {
    //执行操作
    var titleId = $(this).attr("tag");
    console.log(titleId);
    getActiveUserPaperInfoById(titleId);
  });
}

// 获取发文列表
function test(token) {
  $.ajax({
    url: url + "getActiveAllUserInfoByTimeSpan", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      dayspan: 3,
      page: 1,
      number: 10,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      // dayNews = data;
      console.log("测试");
      console.log("获取信息成功：", data);
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

// 获取发文列表
function getActiveAllUserInfoByTimeSpan(token, TimeSpan, page, newsNum) {
  console.log(TimeSpan + "  " + typeof TimeSpan);
  console.log(page + "  " + typeof page);
  console.log(newsNum + "  " + typeof newsNum);
  TimeSpan = TimeSpan.toString();
  console.log(TimeSpan + "  " + typeof TimeSpan);
  $.ajax({
    url: url + "getActiveAllUserInfoByTimeSpan", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      dayspan: TimeSpan,
      page: page,
      number: newsNum,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      // dayNews = data;
      console.log("获取信息成功：", data);

      totalNews = data.data.total;
      console.log(data.data.listNews.length);

      InfoInit(data.data.listNews, totalNews);
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

function InfoInit(listNews, totalNews) {
  // 生成新闻列表
  genAccountInfoList(listNews);
  $("#totalNums").html("共计" + totalNews + "条，");
  $("#nowPageRange").html(
    "当前第" +
      ((page - 1) * newsNum + 1) +
      "-" +
      ((page - 1) * newsNum + nowListMaxlength) +
      "条"
  );
}

function genAccountInfoList(listNews) {
  $("#newslists").empty();

  // 显示的最大长度
  nowListMaxlength = newsNum;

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
    var infoitem =
      '<div class=" border-bottom-0 notification rounded-0 border-x-0 border-300" href="#!"><div class="col-auto notification-avatar"><div class="avatar avatar-xl me-3"><!-- 头像 --><img class="rounded-circle" src="assets/img/team/avatar.png" alt="" /></div></div><div class="col-11 notification-body"><!-- 账户名 时间 正负面 --><div class="row flex-between-center"><div class="col-auto"><img id="mediaName" class="rounded-soft me-1" style="width: 18px;" src="assets/img/ico/快手.svg" alt=""><span id="userName" class="fw-semi-bold text-900 me-3">北京话匣子</span><small id="realName" class="badge fw-semi-bold rounded-pill badge-soft-success"></small></div><div class="col-auto d-flex"><span id="PubTime" class="badge badge-soft-light badge-pillms-0 me-0">2022.03.24</span><small id="Polar" class="badge fw-semi-bold rounded-pill badge-soft-success">正面</small></div></div><div id="infoId" class="xtitleClick" data-bs-toggle="modal" data-bs-target="#newsDetail-kanban" tag=""><p id="title" class="fw-semi-bold text-900 mt-1 mb-1">北京最神秘古寺：五百年从不开放，院里还有碉堡 #涨知识 #旅游 #北京 </p><p id="ShortText" class="mb-1">北京最神秘古寺：五百年从不开放，院里还有碉堡 #涨知识 #旅游 #北京 </p><p id="LongText" class="mb-1"> </p></div><div id="pic" class="col mt-1 mb-1"></div><div class="row"><div class="col-auto"><span class="fas fa-heart text-500 me-2"></span><span id="likeNumber" class="text-500">-</span></div><div class="col-auto"><span class="fas fa-comment-alt text-500 me-2"></span><span id="reviewNumber" class="text-500">-</span></div><div class="col-auto"><span class="fas fa-share text-500 me-2"></span><span id="ForwardingNumber" class="text-500">-</span></div></div></div></div>';

    //新建盒子
    var div_id = "info-" + i;
    var infoitme_box = '<div id="' + div_id + '"></div>';
    // console.log(newsitme_box);

    $("#newslists").append(infoitme_box);
    $("#" + div_id).append(infoitem);

    // 头像
    $("#" + div_id + " .rounded-circle").attr(
      "src",
      "assets/img/allFacePng/" + listNews[i].facePng
    );

    //账户信息

    $("#" + div_id + " #mediaName").attr(
      "src",
      "assets/img/ico/" + listNews[i].rulerName.slice(0, -2) + ".svg"
    );
    $("#" + div_id + " #userName").html(listNews[i].userName);
    $("#" + div_id + " #realName").html(listNews[i].realName);

    //发布时间
    $("#" + div_id + " #PubTime").html(listNews[i].PubTime);
    //情感
    switch (listNews[i].Polar) {
      case "正面":
        $("#" + div_id + " #Polar").html("正面");
        $("#" + div_id + " #Polar").addClass("badge-soft-info");
        break;
      case "中立":
        $("#" + div_id + " #Polar").html("中立");
        $("#" + div_id + " #Polar").addClass("badge-soft-success");

        break;
      case "负面":
        $("#" + div_id + " #Polar").html("负面");
        $("#" + div_id + " #Polar").addClass("badge-soft-danger");
        break;
    }

    //信息
    $("#" + div_id + " #infoId").attr("tag", listNews[i].id);

    $("#" + div_id + " #title").html(listNews[i].title);
    $("#" + div_id + " #ShortText").html(listNews[i].ShortText);
    $("#" + div_id + " #LongText").html(listNews[i].LongText);
    $("#" + div_id + " #LongText").append(
      '<a href="' + listNews[i].Url + '" target="view_window">阅读原文&gt;</a>'
    );

    // 图片
    if (
      listNews[i].picUrls != "" &&
      listNews[i].picUrls.slice(0, 4) == "http"
    ) {
      var fig =
        '<figure class="figure"><img class="figure-img img-fluid rounded" src="' +
        listNews[i].picUrls +
        '" style="max-height:150px" /></figure>';
      $("#" + div_id + " #pic").append(fig);
    }

    // <p id="text" class="mb-1 newsDetail titleClick" data-bs-toggle=\"modal\" data-bs-target=\"#newsDetail-kanban\" tag="213604">

    // 点赞、评论、转发
    if (listNews[i].likeNumber != "")
      $("#" + div_id + " #likeNumber").html(listNews[i].likeNumber);

    if (listNews[i].reviewNumber != "")
      $("#" + div_id + " #reviewNumber").html(listNews[i].reviewNumber);

    if (listNews[i].ForwardingNumber != "")
      $("#" + div_id + " #ForwardingNumber").html(listNews[i].ForwardingNumber);
  }
}

function getActiveUserPaperInfoById(titleId) {
  $.ajax({
    url: url + "getActiveUserPaperInfoById", //请求地址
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
      //头像
      $("#titlefacepng").attr(
        "src",
        "assets/img/allFacePng/" + newsInfo.facePng
      );
      $("#titleMedia").attr(
        "src",
        "assets/img/ico/" + newsInfo.rulerName.slice(0, -2) + ".svg"
      );
      $("#titleUserName").html(newsInfo.userName);

      // 标题
      $("#kanban-modal-label-1").html(newsInfo.title);
      // 摘要
      $("#newsInfoText").html(newsInfo.ShortText);
      $("#newsInfoTextLong").html(newsInfo.LongText);
      // url
      $("#newsInfoUrl").html(newsInfo.Url);
      $("#newsInfoUrl").attr("href", newsInfo.Url);
      $("#sourceUrl").attr("href", newsInfo.Url);

      // 信息
      // 平台
      $("#newsInfoPlatform").html(newsInfo.rulerName);
      // 图标

      $("#newsInfoPlatformLogo").attr(
        "src",
        "assets/img/ico/" + newsInfo.rulerName.slice(0, -2) + ".svg"
      );

      // 账号
      $("#newsInfoAccount").html(newsInfo.userName);

      // 发布时间
      $("#newsInfoTime").html(newsInfo.PubTime);

      // 账号归属
      $("#newsInfoRealName").html(newsInfo.realName);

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

      // 图片
      $("#newsInfoPic").html("");
      $("#newsInfoVed").html("");
      if (newsInfo.videoUrls != "" && newsInfo.videoUrls != "空") {
        var vedioUrl = newsInfo.videoUrls;
        if (
          vedioUrl.slice(0, 8) != "https://" &&
          vedioUrl.slice(0, 7) != "http://"
        ) {
          vedioUrl = "https://" + vedioUrl;
        }
        vedioUrl.replace("，", ",");
        if (
          newsInfo.rulerName.slice(0, -2) == "百度新闻" ||
          newsInfo.rulerName.slice(0, -2) == "百家号" ||
          newsInfo.rulerName.slice(0, -2) == "百度全网"
        ) {
          var reg = new RegExp(
            /https:\/\/t\d{1,2}.baidu.com\/it\/.*?fm=\d{1,3}/
          );
          vedioUrl = reg.exec(vedioUrl);
        }
        $("#newsInfoVed").append('<iframe  src="' + vedioUrl + '" alt="" />');
      }
      if (newsInfo.picUrls != "" && newsInfo.picUrls != "空") {
        var picUrl = newsInfo.picUrls;
        if (
          picUrl.slice(0, 8) != "https://" &&
          picUrl.slice(0, 7) != "http://"
        ) {
          picUrl = "https://" + picUrl;
        }
        picUrl = picUrl.replace("，", ",");
        if (
          newsInfo.rulerName.slice(0, -2) == "百度新闻" ||
          newsInfo.rulerName.slice(0, -2) == "百家号" ||
          newsInfo.rulerName.slice(0, -2) == "百度全网"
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
      $("#outScript2").append(outscript2);
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

function getActiveUserInfoById(Id) {
  $.ajax({
    url: url + "getActiveUserInfoById", //请求地址
    type: "POST", //请求的格式
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      id: Id,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数

      console.log(data);
      var newsInfo = data.data;
      //头像
      $("#accountDetail #titlefacepng").attr(
        "src",
        "assets/img/allFacePng/" + newsInfo.facePng
      );
      $("#accountDetail #titleMedia").attr(
        "src",
        "assets/img/ico/" + newsInfo.rulerName.slice(0, -2) + ".svg"
      );
      $("#accountDetail #titleUserName").html(newsInfo.userName);
      $("#accountDetail #titleregisterInfo").html(newsInfo.registerInfo);

      // 信息

      // 平台
      $("#accountDetail #newsInfoPlatform").html(newsInfo.mediaName);
      // 图标
      $("#accountDetail #newsInfoPlatformLogo").attr(
        "src",
        "assets/img/ico/" + newsInfo.mediaName + ".svg"
      );
      // 账号
      $("#accountDetail #newsInfoAccount").html(newsInfo.userName);
      // 账号归属
      $("#accountDetail #newsInfoRealName").html(newsInfo.realName);
      // 注册时间
      $("#accountDetail #registerTime").html(newsInfo.PubTime);
      // 单位
      $("#accountDetail #company").html(newsInfo.company);
      //粉丝数
      $("#accountDetail #fansNumber").html(newsInfo.fansNumber);
      // 年均发文数
      $("#accountDetail #updateTimePerYear").html(newsInfo.updateTimePerYear);
      // 账号分类
      $("#accountDetail #userClass").html(newsInfo.userClass);
      // 注册信息
      $("#accountDetail #registerInfo").html(newsInfo.registerInfo);
      // 关联信息
      $("#accountDetail #registerReson").html(newsInfo.registerReson);

      var lastNews = newsInfo.lastInfo;
      // 摘要
      $("#accountDetail #lastInfoPubTime").html(lastNews.PubTime);
      $("#accountDetail #titleText").html(lastNews.title);
      $("#accountDetail #newsInfoText").html(lastNews.ShortText);
      $("#accountDetail #newsInfoTextLong").html(lastNews.LongText);

      // url
      $("#accountDetail #newsInfoUrl").html(lastNews.Url);
      $("#accountDetail #newsInfoUrl").attr("href", lastNews.Url);

      //主页
      $("#accountDetail #siteUrl").attr("href", newsInfo.siteUrl);
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}
