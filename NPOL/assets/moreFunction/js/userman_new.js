//初始化
$("#defaultDanwei").attr("placeholder", unitName);
console.log(userData);
if (userData.realName != "") {
  $("#yourRealUserName").html(userData.realName + " - ");
}
$("#yourUserName").html(userName);
if (userData.permission == 1) {
  $("#yourPermission").html("权限已开启");
} else {
  $("#yourPermission").html("权限未开启");
}

if (userData.authority != "") {
  $("#Youruthority").html(userData.authority);
} else {
  $("#Youruthority").html("0");
}
$("#yourDanwei").html(defaultUnit);

$("#yourUnitLists").html("");
for (var i = 0; i < unitLists.length; i++) {
  $("#yourUnitLists").append(
    '<span class="badge bg-primary ms-1">' + unitLists[i] + "</span>"
  );
}

// ------------------function---------------------
getAddUser();
changePassById()
getDanweiList()

// ***************bootstrapTable setting*****************

// 参数

var danwei = "";
var dataList;
var displayPagination = false; //默认全部显示
var flag = true;

//初始化数据
function loadUsers(token, url) {
  $.ajax({
    type: "POST",
    url: url + "viewTotalUser",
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
      $("#userTable").bootstrapTable("destroy");
      dataList = data.data.records;
      displayPagination = false;
      initTable();
      // var outscript2 =
      //   '<script src="assets/moreFunction/js/bigEvent_function.js">';
      // $("#outScript2").html(outscript2);
    },
  });
}

currentId = "";
currentUserName = "";
currentrealName = "";
currentMail = "";
currentphone = "";
currentdanwei = "";
currentdanweiList = "";

function getUserInfo(token, id) {
  $.ajax({
    type: "POST",
    url: url + "getUserInfo",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      id: id,
    }, //请求的数据
    error: function (e) {
      console.log("获取信息失败:", e);
    },
    success: function (e) {
      userinfo = e.data;
      console.log("-----------------", userinfo);
      currentId = userinfo[0];
      currentUserName = userinfo[1];
      currentrealName = userinfo[2];
      currentMail = userinfo[3];
      currentphone = userinfo[4];
      currentdanwei = userinfo[5];
      currentdanweiList = userinfo[6];
      console.log("获取信息成功:", e);
    },
  });
}

function initTable() {
  if (flag) {
    $("#userTable").bootstrapTable("destroy");
    $("#userTable").bootstrapTable({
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
      sortable: true, //禁用所有列的排序功能
      clickToSelect: false, //是否启用点击选中行
      data: dataList, //设置数据
      toolbar:'#toolbar',
      // toolbarAlign:"right",

      // cardView: true,
      clickToSelect: false,

      columns: [
        // {
        //   checkbox: true,
        //   visible: true                  //是否显示复选框  
        // },
        { field: "id", visible: false },
        {
          field: "UserName",
          title: "用户名",
          formatter: function (value, row, index) {
            return (
              `<div class="link-primary d-block fs--1 mb-0" id="username">
            ` +
              row.UserName +
              `
          </div>`
            );
          },
        },
        {
          field: "realName",
          title: "真实姓名",
          cellStyle: function (value, row, index) {
            return {
              classes: "text-start text-900",
            };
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
          field: "phone",
          title: "电话",
          cellStyle: function (value, row, index) {
            return {
              classes: "text-start text-900",
            };
          },
        },
        {
          field: "authority",
          title: "权限",
          cellStyle: function (value, row, index) {
            return {
              classes: "text-center",
              css: {
                width: "5%",
              },
            };
          },
          formatter: function (value, row, index) {
            return (
              `<span class="badge fs--1 w-100 badge-soft-success" style="width: 30%">` +
              row.authority +
              `</span>`
            );
          },
        },
        {
          field: "set",
          title: "设置",
          align:"center",
          valign:"middle",
          cellStyle: function (value, row, index) {
            return {
              classes: "text-center text-500 set" + row.id,
            };
          },
          formatter: function (value, row, index) {
            return `<button id="userbtn" class="userbtn btn btns btn-link dropdown-toggle btn-reveal" type="button" data-bs-toggle="dropdown"
            data-boundary="viewport" aria-haspopup="true" aria-expanded="false" data-bs-auto-close="true">
            <p class="material-icons text-primary fs-1 p-0 m-0">settings</p>
          </button>
          <div class="dropdown-menu dropdown-menu-end border py-2" aria-labelledby="crm-recent-leads-0">
            <a id="modifyPermission" class="dropdown-item" href="#setting-modal1" data-bs-toggle="modal">设置权限</a>
            <a id="resetPass" class="dropdown-item" href="#setting-modal2" data-bs-toggle="modal">重置密码</a>
            <a id="modifyInfo" class="dropdown-item" href="#setting-modal3" data-bs-toggle="modal">修改信息</a>
            <a id="delUser" class="dropdown-item" href="#setting-modal4" data-bs-toggle="modal">删除用户</a>
          </div>`;
          },
          events: operateEvents,
        },
      ],
      rowStyle: function (row) {
        return {
          classes: row.id,
        };
      },
    });
  }
  pageIndex = $("#userTable").bootstrapTable("getOptions").pageNumber;
}

// *-*-*-*-*-*--*----*-*-*-*-*-*-*-*-*-*-*-*-
window.operateEvents = {
  "click #userbtn": function (e, value, row, index) {
    getUserInfo(token, row.id);
  },
  "click #modifyPermission": function (e, value, row, index) {
    var id = row.id
    //权限
    var authority = row.authority;
    if (authority == "0") {
      $("#inlineRadio2").prop("checked", "true");
    }
    if (authority == "1" || authority == "2" || authority == "3") {
      $("#inlineRadio1").prop("checked", "true");
    }
    //选择默认单位
    defunitLists = unitLists;
    $("#changedef").html("");
    for (i = 0; i < defunitLists.length; i++) {
      if (unitLists[i] == unitName) {
        $("#changedef").append(
          '<option value="' +
          defunitLists[i] +
          '" selected="">' +
          defunitLists[i] +
          "</option>"
        );
      } else {
        $("#changedef").append(
          '<option value="' +
          defunitLists[i] +
          '">' +
          defunitLists[i] +
          "</option>"
        );
      }
    }
    //设置多选框
    var selectedList = currentdanweiList.split("，");
    $("#userDanwei").empty();
    for (let list = 0; list < unitLists.length; list++) {
      let $radios = $(
        `<div class="custom-control custom-checkbox danwei">
        <input class="custom-control-input" id="customCheck${list}" type="checkbox">
        <label class="custom-control-label" id="index${list}" for="customCheck${list}">${unitLists[list]}</label>
      </div>`
      );
      $("#userDanwei").append($radios);
    }
    for (let j = 0; j < selectedList.length; j++) {
      let index = unitLists.indexOf(selectedList[j]);
      $(`#customCheck${index}`).attr("checked", true);
    }

    $("#setPermission").val(row.authority)

    $("#settingSave")
      .unbind("click")
      .unbind("click")
      .bind("click", function () {

        var permissionContent = document.getElementById("setPermission").value;
        var defDanwei = document.getElementById("changedef").value;
        var danweiContent = defDanwei;
        var danweiValues;

        let values = [];
        for (let i = 0; i < unitLists.length; i++) {
          if ($(`#customCheck${i}`).is(":checked") === true) {
            values.push($(`#index${i}`).text());
          }
        }
        danweiValues = values.join("，");

        if (permissionContent == "0") {
          modifyUserID = id;
          modifyPermission = "0";
          modifyDanwei = "";
          danweilist = "";
          modifyAuthority = "0";
        } else {
          modifyUserID = id;
          modifyPermission = "1";
          modifyDanwei = defDanwei;
          danweilist = danweiValues;
          modifyAuthority = permissionContent;
        }
        // 调用api
        modifyToPermission(
          token,
          modifyUserID,
          modifyPermission,
          modifyDanwei,
          modifyAuthority,
          danweilist
        );
        $("#setting-modal1").modal("hide");
      });
  },
  "click #resetPass": function (e, value, row, index) {
    var id = row.id
    $("#oldpass").val("")
    $("#newpass").val("")
    $("#changePass").click(() => {
      userID = id;
      oldPwd = $("#oldpass").val()
      newPwd = $("#newpass").val()

      console(userID, oldPwd, newPwd)
      // modifyPwd(userID, oldPwd, newPwd);
    });
  },
  "click #modifyInfo": function (e, value, row, index) {
    var id = row.id
    //显示用户名
    $("#modifyUserName").val(currentUserName)
    //显示真实姓名
    $("#modifyrealName").val(currentrealName)
    //显示邮箱
    $("#modifyMail").val(currentMail)
    //显示手机号
    $("#modifyphone").val(currentphone)

    $("#modifyInfoSave")
      .unbind("click")
      .unbind("click")
      .bind("click", function () {
        //修改内容
        UserName = $("#modifyUserName").val()
        realName = $("#modifyrealName").val()
        Mail = $("#modifyMail").val()
        phone = $("#modifyphone").val()
        modifyToInfo(id, UserName, realName, Mail, phone);
        $("#setting-modal3").modal("hide");
      });
  },
  "click #delUser": function (e, value, row, index) {
    var id = row.id
    //显示用户名
    $("#delUserName").val(currentUserName)
    //显示真实姓名
    $("#delrealName").val(currentrealName)
    $("#delUserBtn")
      .unbind("click")
      .unbind("click")
      .bind("click", function () {
        delUser(token, id);
        $("#setting-modal4").modal("hide");
      });
  },
};

function modifyToPermission(token, userId, permission, danwei, authority, danweilist) {
  $.ajax({
    type: "POST",
    url: url + "modifyPermission",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      userID: userId,
      permission: permission,
      danwei: danwei,
      authority: authority,
      danweilist: danweilist,
    }, //请求的数据
    error: function (e) {
      console.log("修改权限失败:", e);
    },
    success: function (e) {
      loadUsers(token, url)
      console.log("修改权限成功:", e);
    },
  });
}
function modifyPwd(userID, oldPwd, newPwd) {
  $.ajax({
    type: "POST",
    url: url + "modifyPwd",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      userID: userID,
      oldPwd: oldPwd,
      newPwd: newPwd,
    }, //请求的数据
    error: function (e) {
      console.log("修改失败:", e);
    },
    success: function (e) {
      if (e.message != "success") {
        alert("修改失败");
      } else {
        alert("修改成功");
        $("#closeChangPassword").click();
      }
      loadUsers(token, url)
      console.log("修改成功:", e);
    },
  });
}
function modifyToInfo(id, UserName, realName, Mail, phone) {
  $.ajax({
    type: "POST",
    url: url + "updateUserInfo",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      id: id,
      UserName: UserName,
      realName: realName,
      Mail: Mail,
      phone: phone,
    }, //请求的数据
    error: function (e) {
      console.log("修改信息失败:", e);
    },
    success: function (e) {
      loadUsers(token, url)
      console.log("修改信息成功:", e);
    },
  });
}
function delUser(token, id) {
  $.ajax({
    type: "POST",
    url: url + "delUserById",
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
      loadUsers(token, url)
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

//新增用户
var addUsername = "";
var addTruename = "";
var addPassword = "";
var addPasswordConfirm = "";
var addMail = "";
var addPhone = "";
var addCode = "";
function getAddUser() {
  $("#addUserButton").click(function () {
    document.getElementById("addUsername").value = "";
    document.getElementById("addTruename").value = "";
    // document.getElementById("addPassword").value = "";
    // document.getElementById("addPasswordConfirm").value = "";
    document.getElementById("addMail").value = "";
    document.getElementById("addPhone").value = "";
    getAllUser(token)
  });
  $("#addUsersave").click(function () {
    var addUsername = document.getElementById("addUsername").value;
    var addTruename = document.getElementById("addTruename").value;
    var addMail = document.getElementById("addMail").value;
    var addPhone = document.getElementById("addPhone").value;
    // var addPassword = document.getElementById("addPassword").value;
    // var addPasswordConfirm =
    //   document.getElementById("addPasswordConfirm").value;
    for (var i = 0; i < dataUserList.length; i++) {
      var item = dataUserList[i];
      if (addUsername == item.UserName) {
        alert("用户名已存在，请重新输入！");
        return false;
      }
    }
    if (addUsername == "") {
      alert("用户名不能为空，请输入！");
      return false;
    }
    if (addTruename == "") {
      alert("真实姓名不能为空，请输入！");
      return false;
    }
    // if (addPassword == "") {
    //   alert("密码不能为空，请输入！");
    //   return false;
    // }
    // if (addPasswordConfirm == "") {
    //   alert("确认密码不能为空，请输入！");
    //   return false;
    // }
    // if (addPassword != addPasswordConfirm) {
    //   alert("两次输入密码不一致，请重新输入！");
    //   return false;
    // }
    addToUser(addUsername, addTruename, addMail, addPhone);
    $("#add-modalUser").modal("hide");
  });
}


//获取用户信息
dataUserList = ""
function getAllUser(token) {
  $.ajax({
    type: "POST",
    url: url + "viewTotalUser",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
    }, //请求的数据
    error: function (e) {
      console.log("加载失败:", e);
      console.log(url + "viewAllUser");
    },
    success: function (data) {
      dataUserList = data.data.records;
      danwei = dataUserList[dataUserList.length - 1].danwei;
      console.log("viewAllUser-danwei", dataUserList[0])
      viewAllUser(dataUserList);
      console.log("viewAllUser加载成功");
    },
  });
}
function addToUser(UserName, realName, Mail, phone) {
  // 不要用registerUser了，不安全的，用addUser
  $.ajax({
    type: "POST",
    url: url + "addUser",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      UserName: UserName,
      realName: realName,
      // PassWord: PassWord,
      // confirmPassword: confirmPassword,
      Mail: Mail,
      danwei: "社科工作热点",
      // code: code,
      phone: phone,
    }, //请求的数据
    error: function (e) {
      console.log("添加用户失败:", e);
    },
    success: function (e) {
      loadUsers(token, url)
      console.log("添加用户成功:", e);
    },
  });
}

//修改密码
var userID = "";
var oldPwd = "";
var newPwd = "";
function changePassById() {
  $("#changePasswords").click(() => {
    $("#oldpass").val("")
    $("#newpass").val("")
  });
  $("#changePass").click(() => {
    userID = userData.id;
    oldPwd = $("#oldpass").val()
    newPwd = $("#newpass").val()

    modifyPwd(userID, oldPwd, newPwd);
  });
}
unitLists = []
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
    },
    error: function () {},
  });
}

//不能动
loadUsers(token, url);
