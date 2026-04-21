// 参数
var url = "/yuqing-Toolkits-New/jsonNew.asmx/";
var rank = 1;
var danwei = "";
// 登录函数

//初始化数据
function loadKeywords(token, url, rank) {
  $.ajax({
    type: "POST",
    url: url + "viewKeyWords",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      rank: rank,
    }, //请求的数据
    error: function (e) {
      console.log("加载失败:", e);
    },
    success: function (data) {
      console.log("加载成功");
      $("#bigEventTable").empty();
      var dataList = data.data;
      danwei = dataList[0].Belongto;
      var $head = $(
        '<thead class="bg-light text-nowrap align-middle">' +
          '<tr><th class="col sort" data-sort="keyword">关键词</th>' +
          '<th class="col">所属单位</th>' +
          '<th class="col-sm-3">包含关键词</th>' +
          '<th class="col-sm-3">排除关键词</th>' +
          '<th class="col text-end">管理</th></tr></thead>'
      );
      $("#bigEventTable").append($head);
      for (var i = 0; i < dataList.length; i++) {
        var item = dataList[i];
        var $items = $(
          '<tbody><tr class="align-middle" id="' +
            item.id +
            '">  <td id="KeyWords" class="KeyWords text-truncate text-primary fs--1 mb-0" style="max-width: 150px;">' +
            item.KeyWords +
            "</td>" +
            '<td id="Belongto" class="text-nowrap text-900">' +
            item.Belongto +
            "</td>" +
            '<td id="includeKeyWords" class="col-sm-3 text-truncate text-900" style="max-width: 120px;">' +
            item.includeKeyWords +
            "</td>" +
            '<td id="delKeyWords" class="col-sm-3 text-truncate text-900" style="max-width: 120px;">' +
            item.delKeyWords +
            "</td>" +
            '<td class="text-end" id="edit' +
            item.id +
            '" ><button class="btn btn-link dropdown-toggle btn-reveal font-sans-serif m-0 p-0" type="button"  data-bs-toggle="dropdown" data-boundary="viewport" aria-haspopup="true" aria-expanded="false" data-bs-auto-close="true"><p  class="far fa-edit fs-1 p-0 m-0"></p></button><div class="dropdown-menu dropdown-menu-end border py-2" aria-labelledby="crm-recent-leads-0"><a id="update' +
            item.id +
            '" class="dropdown-item" href="#mymodal-link1" data-bs-toggle="modal">修改</a><a class="dropdown-item text-danger" href="#mymodal-link2" data-bs-toggle="modal">删除</a></div></td></tr></tbody>'
        );
        $("#bigEventTable").append($items);
      }
      var outscript2 =
        '<script src="assets/moreFunction/js/keywords_function.js">';
      $("#outScript2").html(outscript2);
    },
  });
}

//新增关键词
var addKeyWords = "";
var addBelongto = "";
var addIncludeKeyWords = "";
var addDelKeyWords = "";
function getAddKeywords() {
  $("#addButton").click(function () {
    document.getElementById("keywordText").value = "";
    document.getElementById("includekeywordText").value = "";
    document.getElementById("excludekeywordText").value = "";
    //所属单位
    var unitContent = document.getElementById("unitText");
    $("#unitText").empty();
    //添加下拉框
    var opt = document.createElement("option");
    opt.innerHTML = danwei;
    unitContent.appendChild(opt);
    unitContent.value = danwei;
  });
  $("#addKeyword").click(function () {
    var addKeyWords = document.getElementById("keywordText").value;
    var addBelongto = document.getElementById("unitText").value;
    var addIncludeKeyWords =
      document.getElementById("includekeywordText").value;
    var addDelKeyWords = document.getElementById("excludekeywordText").value;
    if (addKeyWords == null) {
      alert("关键词不能为空，请输入关键词。");
      return false;
    }
    addToKeywords(
      token,
      addBelongto,
      addKeyWords,
      rank,
      addDelKeyWords,
      addIncludeKeyWords
    );
    loadKeywords(token, url, rank);
    $("#add-modal").modal("hide");
  });
}
function addToKeywords(
  token,
  Belongto,
  KeyWords,
  rank,
  delKeyWords,
  includeKeyWords
) {
  $.ajax({
    type: "POST",
    url: url + "addKeyWords",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      Belongto: Belongto,
      KeyWords: KeyWords,
      rank: rank,
      delKeyWords: delKeyWords,
      includeKeyWords: includeKeyWords,
    }, //请求的数据
    error: function (e) {
      console.log("添加失败:", e);
    },
    success: function (e) {
      console.log("添加成功:", e);
    },
  });
}

//修改关键词
modifyKeywordID = "";
modifyKeywords = "";
modifyBelongto = "";
modifyDelKeyWords = "";
modifyIncludeKeyWords = "";
function getModifyKeywords() {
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
    $("#update" + id)
      .unbind("click")
      .bind("click", function () {
        //获取列表
        var keywordContent = document.getElementById("updateKeyword");
        //获取每一行的数据
        var html = document.getElementById(id);
        var td = html.getElementsByTagName("td");
        //关键词
        keywordContent.value = td.item(0).innerHTML;
        //所属单位
        var unitContent = document.getElementById("updateUnit");
        $("#updateUnit").empty();
        //添加下拉框
        var opt = document.createElement("option");
        opt.innerHTML = td.item(1).innerHTML;
        unitContent.appendChild(opt);
        unitContent.value = td.item(1).innerHTML;
        //包含关键词
        var includeKeywordsContent = document.getElementById(
          "updateIncludeKeywords"
        );
        includeKeywordsContent.value = td.item(2).innerHTML;
        //排除关键词
        var excludeKeywordsContent = document.getElementById(
          "updateExcludeKeywords"
        );
        excludeKeywordsContent.value = td.item(3).innerHTML;
        $("#updateSave")
          .unbind("click")
          .unbind("click")
          .bind("click", function () {
            var html = document.getElementById(id);
            td = html.getElementsByTagName("td");
            //修改内容
            modifyKeywordID = id;
            modifyKeywords = document.getElementById("updateKeyword").value;
            modifyBelongto = document.getElementById("updateUnit").value;
            modifyDelKeyWords = document.getElementById(
              "updateExcludeKeywords"
            ).value;
            modifyIncludeKeyWords = document.getElementById(
              "updateIncludeKeywords"
            ).value;
            if (modifyKeywords == null) {
              alert("关键词不能为空，请输入关键词。");
              return false;
            }
            if (
              modifyKeywords.toString() == td.item(0).innerHTML.toString() &&
              modifyBelongto.toString() == td.item(1).innerHTML.toString() &&
              modifyIncludeKeyWords.toString() ==
                td.item(2).innerHTML.toString() &&
              modifyIncludeKeyWords.toString() ==
                td.item(3).innerHTML.toString()
            ) {
              alert("修改内容无变化，修改失败。");
              return false;
            }
            //写入关键词
            td.item(0).innerHTML =
              document.getElementById("updateKeyword").value;
            //写入所属单位
            td.item(1).innerHTML = document.getElementById("updateUnit").value;
            //写入包含关键词
            td.item(2).innerHTML = document.getElementById(
              "updateIncludeKeywords"
            ).value;
            //写入排除关键词
            td.item(3).innerHTML = document.getElementById(
              "updateExcludeKeywords"
            ).value;
            modifyToKeywords(
              token,
              modifyKeywordID,
              modifyBelongto,
              modifyKeywords,
              rank,
              modifyDelKeyWords,
              modifyIncludeKeyWords
            );
            $("#mymodal-link1").modal("hide");
          });
      });
  });
}

function modifyToKeywords(
  token,
  keywordID,
  Belongto,
  KeyWords,
  rank,
  delKeyWords,
  includeKeyWords
) {
  $.ajax({
    type: "POST",
    url: url + "modifyKeyWords",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      keywordID: keywordID,
      Belongto: Belongto,
      KeyWords: KeyWords,
      rank: rank,
      delKeyWords: delKeyWords,
      includeKeyWords: includeKeyWords,
    }, //请求的数据
    error: function (e) {
      console.log("修改失败:", e);
    },
    success: function (e) {
      console.log("修改成功:", e);
    },
  });
}

//删除关键词
deleteKeywordID = "";
function getDeleteKeywords() {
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
    $("#deleteKeyword")
      .unbind("click")
      .bind("click", function () {
        document.getElementById(editId).parentNode.remove("tr");
        deleteKeywordID = $(e.parentNode).attr("id");
        deleteToKeywords(token, deleteKeywordID, rank);
        $("#mymodal-link2").modal("hide");
      });
  });
}
function deleteToKeywords(token, keywordID, rank) {
  $.ajax({
    type: "POST",
    url: url + "delKeyWords",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      keywordID: keywordID,
      rank: rank,
    }, //请求的数据
    error: function (e) {
      console.log("删除失败:", e);
    },
    success: function (e) {
      console.log("删除成功:", e);
    },
  });
}

//不能动

loadKeywords(token, url, rank);
