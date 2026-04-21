dateSet = "";
// 设置时间选择器
document.getElementById("datepicker2").flatpickr({
  mode: "single",
  disableMobile: true,

  // 当时间选择器关闭时加载数据
  onClose: function (dateObj, dateStr, instance) {
    dateSet = dateStr;
  },
});
timerSElector = flatpickr("#datepicker2", {
  mode: "single",
  disableMobile: true,

  // 当时间选择器关闭时加载数据
  onClose: function (dateObj, dateStr, instance) {
    dateSet = dateStr;
  },
});

function TopicView(token, page, number) {
  $.ajax({
    url: url + "TopicView", //请求地址
    type: "POST", //请求的格式
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      page: page,
      number: number,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数

      // 生成话题列表
      generTopicList(data.data.listNews);
      console.log("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
      $("#totalNums").html("共计" + data.data.total + "条，");
      $("#nowPageRange").html(
        "当前第" +
          ((page - 1) * number + 1) +
          "-" +
          ((page - 1) * number + nowListMaxlength) +
          "条"
      );
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

function generTopicList(listNews) {
  // console.log(listNews)
  // 清空现有列表
  $("#table-orders-body").empty();

  // 显示的最大长度
  nowListMaxlength = number;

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
    var topicItem =
      '<td class="order py-2 align-middle white-space-nowrap"><a class="topicName" id="topicNmae" name="">议题名称181</a><br></td>  <td class="address py-2 align-middle white-space-nowrap" id="keywordsOne">这是关键词  </td>  <td class="address py-2 align-middle white-space-nowrap" id="keywordsTwo">这是关键词  </td>  <td class="address py-2 align-middle white-space-nowrap" id="delKeywWords">这是关键词  </td>  <td class="amount py-2 align-middle  white-space-nowrap" id="nums"> 99</td>  <td class="date py-2 align-middle  text-center" id="addTime">20/04/2019  </td>  <td class="date py-2 align-middle text-center " id="startTime">20/04/2019  </td>  <td class="py-2 align-middle white-space-nowrap text-end"><div class="dropdown font-sans-serif position-static">  <button class="btn btn-link text-600 btn-sm dropdown-toggle btn-reveal" type="button"id="order-dropdown-0" data-bs-toggle="dropdown" data-boundary="viewport" aria-haspopup="true"aria-expanded="false"><span class="fas fa-ellipsis-h fs--1"></span></button>  <div class="dropdown-menu dropdown-menu-end border py-0" aria-labelledby="order-dropdown-0"><div class="bg-white py-2"><a class="dropdown-item mod" href="#authentication-modal-adit"data-bs-toggle="modal" aria-expanded="false">编辑</a>  <div class="dropdown-divider"></div><a class="dropdown-item text-danger del" topicname="" href="#!">删除</a></div>  </div></div>  </td>';

    var div_id = "topic-" + i;
    var topicItem_box =
      '<tr class="btn-reveal-trigger" id="' + div_id + '"></tr>';

    $("#table-orders-body").append(topicItem_box);
    $("#" + div_id).append(topicItem);

    // 议题名称
    $("#" + div_id + " #topicNmae").html(listNews[i][5]);
    $("#" + div_id + " #topicNmae").attr("name", listNews[i][5]);

    // 关键词1
    $("#" + div_id + " #keywordsOne").html(listNews[i][2]);

    // 关键词2
    $("#" + div_id + " #keywordsTwo").html(listNews[i][3]);

    // 关键词3
    $("#" + div_id + " #delKeywWords").html(listNews[i][4]);

    // 	信息数量

    // 创建时间
    $("#" + div_id + " #addTime").html(listNews[i][6].split(" ")[0]);

    // 起始时间
    $("#" + div_id + " #startTime").html(listNews[i][7].split(" ")[0]);

    // 添加标记
    $("#" + div_id + " .del").attr("topicname", listNews[i][5]);
    $("#" + div_id + " .mod").attr("topicname", listNews[i][5]);
  }
}

function TopicAdd() {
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
  if (dateSet == "") {
    $("#timewarning").html("请选择时间");
    flag = false;
  }
  if (flag) {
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
        startTime: dateSet,
      }, //请求的数据
      dataType: "json", //返回的数据格式
      success: function (data) {
        //成功的回调函数
        if (data.data == "成功。") {
          ReTip();
          TopicView(token, page, number);
        } else {
          $(".warningTip").html("失败：数据库已经有该条记录！");
        }
      },
      error: function (e) {
        //失败的回调函数
        console.log(e);
      },
    });
  }
}

function TopicDelete(topicName) {
  $.ajax({
    url: url + "TopicDelete", //请求地址
    type: "POST", //请求的格式
    dataType: "json",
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
      TopicView(token, page, number);
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

function TopicViewByName(topicName) {
  $.ajax({
    url: url + "TopicViewByName", //请求地址
    type: "POST", //请求的格式
    dataType: "json",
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
      console.log(data);
      $("#OldTopicName_mod").val(data.data[0][5]);
      $("#keywordsOne_mod").val(data.data[0][2]);
      $("#keywordsTwo_mod").val(data.data[0][3]);
      $("#delKeywWords_mod").val(data.data[0][4]);
      timerSElector.setDate(data.data[0][7].split(" ")[0], true, "Y/m/d");
    },
    error: function (e) {
      //失败的回调函数
      console.log(e);
    },
  });
}

function TopicModify() {
  var flag = true;
  var OldTopicName = $("#OldTopicName_mod").val();
  var NewTopicName = $("#NewTopicName_mod").val();
  var keywordsOne = $("#keywordsOne_mod").val();
  var keywordsTwo = $("#keywordsTwo_mod").val();
  var delKeywWords = $("#delKeywWords_mod").val();
  if (NewTopicName == null || NewTopicName == "") {
    $("#namewarning2").html("话题名称不能为空");
    flag = false;
  }
  if (NewTopicName == OldTopicName) {
    $("#namewarning2").html("新话题名称不能与原有名称相同");
    flag = false;
  }
  if (keywordsOne == null || keywordsOne == "") {
    $("#keywordwarning2").html("关键词1不能为空");
    flag = false;
  }
  $.ajax({
    url: url + "TopicModify", //请求地址
    type: "POST", //请求的格式
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      OldTopicName: OldTopicName,
      NewTopicName: NewTopicName,
      keywordsOne: keywordsOne,
      keywordsTwo: keywordsTwo,
      delKeywWords: delKeywWords,
      startTime: dateSet,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      //成功的回调函数
      if (data.data == "成功。") {
        ReTip();
        TopicView(token, page, number);
      } else {
        $(".warningTip").html("失败：数据库已经有该条记录！");
      }
    },
    error: function (e) {
      //失败的回调函数

      console.log(e);
    },
  });
}

function ReTip() {
  $(".warningTip").html("");
  $("#namewarning").html("");
  $("#keywordwarning").html("");
  $("#timewarning").html("");
  $("#namewarning2").html("");
  $("#keywordwarning2").html("");
}

function TopicViewPaperInfo(topicName) {
  $.ajax({
    url: url + "TopicViewPaperInfo", //请求地址
    type: "POST", //请求的格式
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      topicName: topicName,
      page: news_page,
      number: newsNum,
    }, //请求的数据
    dataType: "json", //返回的数据格式
    success: function (data) {
      console.log("获取信息成功：", data);
      totalNews = data.data.total;
      console.log(totalNews);
      dataInit(data.data.listNews, totalNews);
      console.log("yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy");
      $("#totalNums").html("共计" + totalNews + "条，");
      $("#nowPageRange").html(
        "当前第" +
          ((page - 1) * number + 1) +
          "-" +
          ((page - 1) * number + nowListMaxlength) +
          "条"
      );
    },
    error: function (e) {
      //失败的回调函数

      console.log(e);
    },
  });
}
