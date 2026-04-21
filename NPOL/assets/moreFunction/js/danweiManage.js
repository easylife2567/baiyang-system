var nowListMaxlength; //当前页面最大列表长度
var dataDanweiList;
var danwei = "";
var danweiValues = [];
var userList = [];
//获取单位信息
function getAllDanwei(token, url, number, page) {
  $.ajax({
    type: "POST",
    url: url + "viewAllDanwei",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      page: page,
      number: number,
    }, //请求的数据
    error: function (e) {
      console.log("加载失败:", e);
    },
    success: function (data) {
      dataDanweiList = data.data.records;
      viewAllUser(dataDanweiList);
      console.log("dataDanweiList", dataDanweiList);
      console.log("加载成功");
    },
  });
}

//显示单位信息
function viewAllUser(dataDanweiList) {
  $("#usertable").empty();
  // 显示的最大长度
  nowListMaxlength = newsNum;
  // 和现有的条目数比较，更新显示的最大长度
  // 翻页按钮控制
  if (dataDanweiList.length < nowListMaxlength) {
    nowListMaxlength = dataDanweiList.length;
    $("#nextPage").attr("disabled", "disabled"); //不能点击下一页
  } else {
    $("#nextPage").removeAttr("disabled");
  }

  if (page == 1) {
    $("#previousPage").attr("disabled", "disabled");
  }
  $("#nowPageRange").html(
    "当前第" +
      ((page - 1) * newsNum + 1) +
      "-" +
      ((page - 1) * newsNum + nowListMaxlength) +
      "条"
  );
  var $head = $(
    '<thead class="bg-light text-nowrap align-middle">' +
      "<tr>" +
      '<th data-field="id">id </th>' +
      '<th class="text-start" data-field="name">单位 </th>' +
      '<th class="text-start" data-field="danwei">服务器IP </th>' +
      '<th class="text-start" data-field="phone">数据库名称</th>' +
      '<th class="text-start" data-field="set">设置</th>'
  );
  $("#usertable").append($head);
  for (var i = 0; i < dataDanweiList.length; i++) {
    var item = dataDanweiList[i];
    var $items = $(
      '<tbody><tr id="' +
        item.id +
        '"><td><div class="link-primary d-block fs--1 mb-0"id="username">' +
        item.id +
        "</div></td>" +
        '<td class="text-start text-900" id="realname">' +
        item.danwei +
        "</td>" +
        '<td class="text-start text-900" id="danwei">' +
        item.serverIP +
        "</td>" +
        '<td class="text-start text-900" id="phone">' +
        item.corpus +
        "</td>" +
        '<td class="text-start" id="set' +
        item.id +
        '" ><button class="btn btn-link dropdown-toggle btn-reveal" type="button" data-bs-toggle="dropdown" data-boundary="viewport"  aria-haspopup="true" aria-expanded="false" data-bs-auto-close="true"><p class="material-icons text-primary fs-1 p-0 m-0">settings</p></button><div class="dropdown-menu dropdown-menu-end border py-2" aria-labelledby="crm-recent-leads-0"><a id="modifyDanwei' +
        item.id +
        '" class="dropdown-item" href="#setting-modal1" data-bs-toggle="modal">修改单位</a><a class="dropdown-item" href="#setting-modal2" data-bs-toggle="modal">删除单位</a></div></td></tr></tbody>'
    );
    $("#usertable").append($items);
  }
  var outscript2 = '<script src="assets/moreFunction/js/danwei_function.js">';
  $("#outScript2").html(outscript2);
}

//翻页
function fanye() {
  // 上一页
  $("#previousPage").click(() => {
    if (page > 1) {
      page = page - 1;

      getAllDanwei(token, url, newsNum, page);
    }
  });

  // 下一页
  $("#nextPage").click(() => {
    page = page + 1;
    $("#previousPage").removeAttr("disabled");

    getAllDanwei(token, url, newsNum, page);

    if (nowListMaxlength == 0) {
      // 自动返回上一页
      page = page - 1;
      // 判断当前显示的内容的类型，按时间段还是按媒体
      getAllDanwei(token, url, newsNum, page);
      $("#nextPage").attr("disabled", "disabled");
    }
  });
}

//修改单位
var modifyDanwei = "";
var modifyServerIP = "";
var modifyCorpus = "";
var modifyUsername = "";
var modifyPsw = "";
function getModifyDanwei() {
  $(".btn").bind("click", function (e) {
    var setId = $(e.target).attr("id");
    if (setId == null || setId == "undefined") {
      e = e.target.parentNode;
      setId = $(e).attr("id");
      if (setId == null || setId == "undefined") {
        e = e.parentNode;
        setId = $(e).attr("id");
      }
      if (setId == null || setId == "undefined") {
        e = e.parentNode;
        setId = $(e).attr("id");
      }
    }
    var id = $(e.parentNode).attr("id");

    $("#modifyDanwei" + id)
      .unbind("click")
      .bind("click", function () {
        //将用户的权限显示
        var danweiID = id;
        var modifyDanwei = document
          .getElementById(id)
          .getElementsByTagName("td")
          .item(1).innerHTML;
        var modifyServerIP = document
          .getElementById(id)
          .getElementsByTagName("td")
          .item(2).innerHTML;
        var modifyCorpus = document
          .getElementById(id)
          .getElementsByTagName("td")
          .item(3).innerHTML;
        console.log("danweiID", danweiID);
        console.log("modifyDanwei", modifyDanwei);
        console.log("modifyServerIP", modifyServerIP);
        console.log("modifyCorpus", modifyCorpus);
        document.getElementById("modifyDanweiName").value = modifyDanwei;
        document.getElementById("modifyServerIP").value = modifyServerIP;
        document.getElementById("modifyCorpus").value = modifyCorpus;
        document.getElementById("modifyUsername").value = "";
        document.getElementById("modifyPsw").value = "";
        $("#settingSave")
          .unbind("click")
          .unbind("click")
          .bind("click", function () {
            modifyDanwei = document.getElementById("modifyDanweiName").value;
            modifyServerIP = document.getElementById("modifyServerIP").value;
            modifyCorpus = document.getElementById("modifyCorpus").value;
            modifyUsername = document.getElementById("modifyUsername").value;
            modifyPsw = document.getElementById("modifyPsw").value;

            for (var i = 0; i < userList.length; i++) {
              var item = userList[i];
              if (modifyDanwei == item) {
                alert("单位名已存在，请重新输入！");
                return false;
              }
            }
            if (modifyDanwei == "") {
              alert("单位名不能为空，请输入！");
              return false;
            }
            if (modifyServerIP == "") {
              alert("服务器ip不能为空，请输入！");
              return false;
            }
            if (modifyCorpus == "") {
              alert("数据库名不能为空，请输入！");
              return false;
            }
            if (modifyUsername == "") {
              alert("数据库账号不能为空，请输入！");
              return false;
            }
            if (modifyPsw == "") {
              alert("数据库密码不能为空，请输入！");
              return false;
            }
            modifyToDanwei(
              token,
              danweiID,
              modifyDanwei,
              modifyServerIP,
              modifyCorpus,
              modifyUsername,
              modifyPsw
            );
            $("#setting-modal1").modal("hide");
          });
      });
  });
}

function modifyToDanwei(token, id, danwei, serverIP, corpus, userName, pwd) {
  $.ajax({
    type: "POST",
    url: url + "modifyDanweiByID",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      id: id,
      serverIP: serverIP,
      danwei: danwei,
      corpus: corpus,
      userName: userName,
      pwd: pwd,
    }, //请求的数据
    error: function (e) {
      console.log("修改权限失败:", e);
    },
    success: function (e) {
      getAllDanwei(token, url, newsNum, page);
      fanye();
      console.log("修改权限成功:", e);
    },
  });
}

//删除单位
function getResetPassword() {
  $(".btn").bind("click", function (e) {
    var editId = $(e.target).attr("id");
    if (editId == null || editId == "undefined") {
      e = e.target.parentNode;
      editId = $(e).attr("id");
      if (editId == null || editId == "undefined") {
        e = e.parentNode;
        editId = $(e).attr("id");
      }
      if (editId == null || editId == "undefined") {
        e = e.parentNode;
        editId = $(e).attr("id");
      }
    }
    var id = $(e.parentNode).attr("id");
    $("#deleteToDanwei")
      .unbind("click")
      .bind("click", function () {
        console.log(id);
        deleteToDanwei(token, id);
        $("#setting-modal2").modal("hide");
      });
  });
}

function deleteToDanwei(token, id) {
  $.ajax({
    type: "POST",
    url: url + "deleteDanweiById",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      id: id,
    }, //请求的数据
    error: function (e) {
      console.log("删除单位失败:", e);
    },
    success: function (e) {
      getAllDanwei(token, url, newsNum, page);
      fanye();
      console.log("删除单位成功:", e);
    },
  });
}
//新增单位
var addDanweiName = "";
var addServerIP = "";
var addCorpus = "";
var addUserName = "";
var addpsw = "";
function getAddDanwei() {
  $("#addDanweiButton").click(function () {
    document.getElementById("addDanweiName").value = "";
    document.getElementById("addServerIP").value = "";
    document.getElementById("addCorpus").value = "";
    document.getElementById("addUserName").value = "";
    document.getElementById("addpsw").value = "";
  });
  $("#addDanweisave").click(function () {
    var addDanweiName = document.getElementById("addDanweiName").value;
    var addServerIP = document.getElementById("addServerIP").value;
    var addCorpus = document.getElementById("addCorpus").value;
    var addUserName = document.getElementById("addUserName").value;
    var addpsw = document.getElementById("addpsw").value;
    for (var i = 0; i < userList.length; i++) {
      var item = userList[i];
      if (addDanweiName == item) {
        alert("单位名已存在，请重新输入！");
        return false;
      }
    }
    if (addDanweiName == "") {
      alert("单位名不能为空，请输入！");
      return false;
    }
    if (addServerIP == "") {
      alert("服务器ip不能为空，请输入！");
      return false;
    }
    if (addCorpus == "") {
      alert("数据库名不能为空，请输入！");
      return false;
    }
    if (addUserName == "") {
      alert("数据库账号不能为空，请输入！");
      return false;
    }
    if (addpsw == "") {
      alert("数据库密码不能为空，请输入！");
      return false;
    }
    console.log("添加单位");
    addToDanwei(addDanweiName, addServerIP, addCorpus, addUserName, addpsw);
    viewAllUser(dataDanweiList);
    $("#add-modalDanwei").modal("hide");
  });
}
function addToDanwei(
  addDanweiName,
  addServerIP,
  addCorpus,
  addUserName,
  addpsw
) {
  $.ajax({
    type: "POST",
    url: url + "addDanwei",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      danwei: addDanweiName,
      serverIP: addServerIP,
      corpus: addCorpus,
      userName: addUserName,
      pwd: addpsw,
    }, //请求的数据
    error: function (e) {
      console.log("添加单位失败:", e);
    },
    success: function (e) {
      console.log("添加单位成功:", e);
    },
  });
}

//不要动
getAllDanwei(token, url, newsNum, page);
fanye();
