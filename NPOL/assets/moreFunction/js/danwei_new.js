// ------------------function---------------------
getAddDanwei();

// ***************bootstrapTable setting*****************

// 参数

var danwei = "";
var dataList;
var displayPagination = false; //默认全部显示
var flag = true;

//初始化数据
function loadDanwei(token, url) {
  $.ajax({
    type: "POST",
    url: url + "viewTotalDanwei",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
    }, //请求的数据
    error: function (e) {
      console.log("加载失败:", e);
    },
    success: function (data) {
      $("#loading_danwei").addClass("d-none");
      console.log("我应该消失了");
      $("#danweiTable").bootstrapTable("destroy");
      dataList = data.data.records;
      displayPagination = false;
      initTable();
      // var outscript2 =
      //   '<script src="assets/moreFunction/js/bigEvent_function.js">';
      // $("#outScript2").html(outscript2);
    },
  });
}


function initTable() {
  if (flag) {
    $("#danweiTable").bootstrapTable("destroy");
    $("#danweiTable").bootstrapTable({
      // method: "POST",
      cache: false, //不缓存
      classes: "table table-striped overflow-hidden mb-0 fs--1 border-200",
      pagination: displayPagination, //是否分页显示
      pageSize: 10, //每页的数据行数
      pageNumber: 1, //初始化加载第一页，默认第一页
      pageList: [10, 20, 50, 100, 200, 500], //可供选择的每页的行数
      sidePagination: "client", //server:服务器端分页，client前端分页
      search: true, //是否显示表格搜索，此搜索是客户端搜索不会进入服务端
      showRefresh: false, //是否显示刷新按钮
      sortable: false, //禁用所有列的排序功能
      clickToSelect: false, //是否启用点击选中行
      data: dataList, //设置数据
      toolbar: "#toolbar",
      // toolbarAlign:"right",

      // cardView: true,
      clickToSelect: false,

      columns: [
        {
          field: "id",
          title: "id",
          formatter: function (value, row, index) {
            return (
              `<div class="link-primary d-block fs--1 mb-0" id="username">
            ` +
              row.id +
              `
          </div>`
            );
          },
        },
        {
          field: "danwei",
          title: "单位",
          cellStyle: function (value, row, index) {
            return {
              classes: "text-start text-900",
            };
          },
        },
        {
          field: "serverIP",
          title: "服务器IP",
          cellStyle: function (value, row, index) {
            return {
              classes: "text-start text-900",
            };
          },
        },
        {
          field: "corpus",
          title: "数据库名称",
          cellStyle: function (value, row, index) {
            return {
              classes: "text-start text-900",
            };
          },
        },
        {
          field: "set",
          title: "设置",
          align: "center",
          valign: "middle",
          cellStyle: function (value, row, index) {
            return {
              classes: "text-center text-500 set" + row.id,
            };
          },
          formatter: function (value, row, index) {
            return `<button id="danweibtn" class="userbtn btn btns btn-link dropdown-toggle btn-reveal" type="button" data-bs-toggle="dropdown"
            data-boundary="viewport" aria-haspopup="true" aria-expanded="false" data-bs-auto-close="true">
            <p class="material-icons text-primary fs-1 p-0 m-0">settings</p>
          </button>
          <div class="dropdown-menu dropdown-menu-end border py-2" aria-labelledby="crm-recent-leads-0">
            <a id="modifyDanweiInfo" class="dropdown-item" href="#modifydanwei-modal" data-bs-toggle="modal">修改单位</a>
            <a id="deldanwei" class="dropdown-item" href="#deldanwei-modal" data-bs-toggle="modal">删除单位</a>
          </div>`;
          },
          events: operateEvents,
        },
      ],
      rowStyle: function (row) {
        return {
          classes: "align-middle " + row.id,
        };
      },
    });
  }
  pageIndex = $("#danweiTable").bootstrapTable("getOptions").pageNumber;
  $(".fixed-table-pagination").addClass("p-3");
  $(".form-control").addClass("me-3");
  $(".fixed-table-toolbar").addClass("bg-100");
  $(".search-input").addClass("mt-3 mb-3");
  $("thead").addClass("bg-100 border-top");
}

// *-*-*-*-*-*--*----*-*-*-*-*-*-*-*-*-*-*-*-
window.operateEvents = {
  "click #modifyDanweiInfo": function (e, value, row, index) {
    var id = row.id;
    $("#modifyDanweiName").val(row.danwei);
    $("#modifyServerIP").val(row.serverIP);
    $("#modifyCorpus").val(row.corpus);
    $("#modifyDBUsername").val(row.userName);
    $("#modifyDBPsw").val(row.pwd);

    $("#danweiInfoSave")
      .unbind("click")
      .unbind("click")
      .bind("click", function () {
        //修改内容
        id = row.id;
        danwei = $("#modifyDanweiName").val();
        serverIP = $("#modifyServerIP").val();
        corpus = $("#modifyCorpus").val();
        userName = $("#modifyDBUsername").val();
        pwd = $("#modifyDBPsw").val();
        for (var i = 0; i < dataList.length; i++) {
          var item = dataList[i];
          if (danwei == item.danwei) {
            alert("单位名已存在，请重新输入！");
            return false;
          }
        }
        if (danwei == "") {
          alert("单位名不能为空，请输入！");
          return false;
        }
        if (serverIP == "") {
          alert("服务器ip不能为空，请输入！");
          return false;
        }
        if (corpus == "") {
          alert("数据库名不能为空，请输入！");
          return false;
        }
        if (userName == "") {
          alert("数据库账号不能为空，请输入！");
          return false;
        }
        if (pwd == "") {
          alert("数据库密码不能为空，请输入！");
          return false;
        }
        modifyToDanwei(token,id,danwei, serverIP, corpus, userName , pwd);
        $("#modifydanwei-modal").modal("hide");
      });
  },
  "click #deldanwei": function (e, value, row, index) {
    var id = row.id;
    //显示用户名
    $("#delDanwei").val(row.danwei);
    //显示真实姓名
    $("#delCorpus").val(row.corpus);
    $("#delDanweiBtn")
      .unbind("click")
      .unbind("click")
      .bind("click", function () {
        delDanwei(token, row.id);
        $("#deldanwei-modal").modal("hide");
      });
  },
};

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
      loadDanwei(token,url)
      console.log("修改权限成功:", e);
    },
  });
}

function delDanwei(token, id) {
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
      console.log("删除信息失败:", e);
    },
    success: function (e) {
      loadDanwei(token, url)
      console.log("删除信息成功:", e);
    },
  });
}

// --------------------------------------------------------------------

//分页显示或全部显示
$("#changeUserButton").click(function () {
  if (displayPagination) {
    displayPagination = false;
    this.innerHTML = "分页显示";
  } else {
    displayPagination = true;
    this.innerHTML = "全部显示";
  }
  initTable();
});

// **************function*********************

//新增单位
var addDanweiName = "";
var addServerIP = "";
var addCorpus = "";
var addUserName = "";
var addpsw = "";
function getAddDanwei() {
  $("#addDanweiButton").click(function () {
    console.log("新增单位");
    document.getElementById("addDanweiName").value = "";
    document.getElementById("addServerIP").value = "";
    document.getElementById("addCorpus").value = "";
    document.getElementById("addDanweiUserName").value = "";
    document.getElementById("addDanweiPsw").value = "";
  });
  $("#addDanweisave").click(function () {
    var addDanweiName = document.getElementById("addDanweiName").value;
    var addServerIP = document.getElementById("addServerIP").value;
    var addCorpus = document.getElementById("addCorpus").value;
    var addUserName = document.getElementById("addDanweiUserName").value;
    var addpsw = document.getElementById("addDanweiPsw").value;
    for (var i = 0; i < dataList.length; i++) {
      var item = dataList[i];
      if (addDanweiName == item.danwei) {
        alert("单位名已存在，请重新输入！");
        document.getElementById("addDanweiName").value = "";
        document.getElementById("addServerIP").value = "";
        document.getElementById("addCorpus").value = "";
        document.getElementById("addDanweiUserName").value = "";
        document.getElementById("addDanweiPsw").value = "";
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
      loadDanwei(token, url)
      console.log("添加单位成功:", e);
    },
  });
}

//不能动
loadDanwei(token, url);
