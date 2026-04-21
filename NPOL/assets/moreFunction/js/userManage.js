var nowListMaxlength; //当前页面最大列表长度
var dataUserList;
var danwei = "";
var danweiValues = [];
var userList = [];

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
console.log("unitLists-*-*-");
console.log(unitLists);
// 获取全部单位列表
function getDanWeiList1() {
  let user = JSON.parse(localStorage.getItem("user"));
  let userName = user.UserName;
  let token = user.token;
  $.ajax({
    type: "POST",
    url: url + "getDanweiList",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      userName: userName,
    }, //请求的数据
    error: function (e) {
      console.log("加载失败:", e);
    },
    success: function (data) {
      console.log("返回所有单位");
      userList = data.data.danwei;
    },
  });
}
getDanWeiList1();
//获取用户信息
function getAllUser(token, url, number, page) {
  $.ajax({
    type: "POST",
    url: url + "viewAllUser",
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
      console.log(url + "viewAllUser");
    },
    success: function (data) {
      dataUserList = data.data.records;
      danwei = dataUserList[dataUserList.length - 1].danwei;
      console.log("viewAllUser-danwei", dataUserList[0]);
      viewAllUser(dataUserList);
      console.log("viewAllUser加载成功");
    },
  });
}

//显示用户信息
function viewAllUser(dataUserList) {
  $("#usertable").empty();
  // 显示的最大长度
  nowListMaxlength = newsNum;
  // 和现有的条目数比较，更新显示的最大长度
  // 翻页按钮控制
  if (dataUserList.length < nowListMaxlength) {
    nowListMaxlength = dataUserList.length;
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
      '<th data-field="id">用户名 </th>' +
      '<th class="text-start" data-field="name">真实姓名 </th>' +
      '<th class="text-start" data-field="danwei">单位 </th>' +
      '<th class="text-start" data-field="phone">电话</th>' +
      '<th class="text-center" data-field="permission">权限</th>' +
      '<th class="text-end" data-field="set">设置</th></tr></thead>'
  );
  $("#usertable").append($head);
  for (var i = 0; i < dataUserList.length; i++) {
    var item = dataUserList[i];
    var $items = $(
      '<tbody><tr id="' +
        item.id +
        '"><td><div class="link-primary d-block fs--1 mb-0"id="username">' +
        item.UserName +
        "</div></td>" +
        '<td class="text-start text-900" id="realname">' +
        item.realName +
        "</td>" +
        '<td class="text-start text-900" id="danwei">' +
        item.danwei +
        "</td>" +
        '<td class="text-start text-900" id="phone">' +
        item.phone +
        "</td>" +
        '<td class="text-center" style="width:5%;" id="permission" ><span class="badge fs--1 w-100 badge-soft-success" style="width:30%">' +
        item.authority +
        "</span></td>" +
        '<td class="text-end" id="set' +
        item.id +
        '" ><button class="btn btns btn-link dropdown-toggle btn-reveal" type="button" data-bs-toggle="dropdown" data-boundary="viewport"  aria-haspopup="true" aria-expanded="false" data-bs-auto-close="true"><p class="material-icons text-primary fs-1 p-0 m-0">settings</p></button><div class="dropdown-menu dropdown-menu-end border py-2" aria-labelledby="crm-recent-leads-0"><a id="modifyPermission' +
        item.id +
        '" class="dropdown-item" href="#setting-modal1" data-bs-toggle="modal">设置权限</a><a class="dropdown-item" href="#setting-modal2" data-bs-toggle="modal">重置密码</a><a id="modifyInfo' +
        item.id +
        '" class="dropdown-item" href="#setting-modal3" data-bs-toggle="modal">修改信息</a><a id="delUser' +
        item.id +
        '" class="dropdown-item" href="#setting-modal4" data-bs-toggle="modal">删除用户</a></div></td></tr></tbody>'
    );
    $("#usertable").append($items);
  }
  var outscript2 = '<script src="assets/moreFunction/js/user_function.js">';
  $("#outScript2").html(outscript2);
}

//翻页
function fanye() {
  // 上一页
  $("#previousPage").click(() => {
    if (page > 1) {
      page = page - 1;
      getAllUser(token, url, newsNum, page);
    }
  });

  // 下一页
  $("#nextPage").click(() => {
    page = page + 1;
    $("#previousPage").removeAttr("disabled");

    getAllUser(token, url, newsNum, page);

    if (nowListMaxlength == 0) {
      // 自动返回上一页
      page = page - 1;
      // 判断当前显示的内容的类型，按时间段还是按媒体
      getAllUser(token, url, newsNum, page);
      $("#nextPage").attr("disabled", "disabled");
    }
  });
}

// ****************************************************

//修改权限
modifyUserID = "";
modifyPermission = "";
modifyDanwei = "";
modifyAuthority = "";

function getModifyPermission() {
  $(".btns").bind("click", function (e) {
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

    $("#modifyPermission" + id)
      .unbind("click")
      .bind("click", function () {
        //将用户的权限显示
        var authority = document
          .getElementById(id)
          .getElementsByTagName("td")
          .item(4)
          .getElementsByTagName("span")
          .item(0).innerHTML;
        document.getElementById("setPermission").value = authority;
        if (authority == "0") {
          $("#inlineRadio2").prop("checked", "true");
        }
        if (authority == "1" || authority == "2" || authority == "3") {
          $("#inlineRadio1").prop("checked", "true");
        }
        //单位
        let selectedList = [];
        for (let i = 0; i < dataUserList.length; i++) {
          if (id === dataUserList[i].id) {
            let data = dataUserList[i].danweiList;
            selectedList = data.split("，");
          }
        }

        //权限中的单位
        var userDanwei = document.getElementById("userDanwei");
        $("#userDanwei").empty();
        //添加下拉框
        for (let list = 0; list < userList.length; list++) {
          let $radios = $(
            `<div class="custom-control custom-checkbox danwei">
            <input class="custom-control-input" id="customCheck${list}" type="checkbox">
            <label class="custom-control-label" id="index${list}" for="customCheck${list}">${userList[list]}</label>
          </div>`
          );
          $("#userDanwei").append($radios);
        }
        console.log("selectedList+++", selectedList);

        // 设置默认单位
        defunitLists = unitLists;
        console.log("unitLists", defunitLists);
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

        var defDanwei = document.getElementById("changedef").value;
        console.log(defDanwei);
        // 完成设置默认单位-------------

        // 检测多选框是否有变化
        for (let j = 0; j < selectedList.length; j++) {
          let index = userList.indexOf(selectedList[j]);
          $(`#customCheck${index}`).attr("checked", true);
        }

        $("#settingSave")
          .unbind("click")
          .unbind("click")
          .bind("click", function () {
            var html = document.getElementById(id);
            var td = html.getElementsByTagName("td");
            var permissionContent =
              document.getElementById("setPermission").value;
            var defDanwei = document.getElementById("changedef").value;
            // var danweiContent = document.getElementById("userDanwei").value;
            var danweiContent = defDanwei;
            var danweiListContent = danweiValues;

            let values = [];
            for (let i = 0; i < userList.length; i++) {
              if ($(`#customCheck${i}`).is(":checked") === true) {
                values.push($(`#index${i}`).text());
              }
            }
            danweiValues = values.join("，");
            console.log("danweiValues", danweiValues);

            if (permissionContent == "0") {
              td.item(4).getElementsByTagName("span").item(0).innerHTML =
                permissionContent;
              modifyUserID = id;
              modifyPermission = "0";
              modifyDanwei = "";
              danweilist = "";
              modifyAuthority = "0";
            } else {
              td.item(4).getElementsByTagName("span").item(0).innerHTML =
                permissionContent;
              td.item(2).innerHTML = danweiContent;
              modifyUserID = id;
              modifyPermission = "1";
              modifyDanwei = defDanwei;
              danweilist = danweiValues;
              modifyAuthority = permissionContent;
            }
            console.log("modifyDanwei", modifyDanwei);
            console.log("defdanwei", defDanwei);
            // 调用api
            modifyToPermission(
              token,
              modifyUserID,
              modifyPermission,
              modifyDanwei,
              modifyAuthority,
              danweilist
            );
            console.log("post-info");
            console.log(
              modifyUserID,
              modifyPermission,
              modifyDanwei,
              modifyAuthority,
              danweilist
            );
            $("#setting-modal1").modal("hide");
          });
      });
  });
}
function modifyToPermission(
  token,
  userId,
  permission,
  danwei,
  authority,
  danweilist
) {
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
      console.log(danwei);
      console.log(danweilist);
      console.log("修改权限失败:", e);
    },
    success: function (e) {
      getAllUser(token, url, newsNum, page);
      fanye();
      console.log("修改权限成功:", e);
    },
  });
}

//重置密码
resetUsername = "";
function getResetPassword() {
  $(".btns").bind("click", function (e) {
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
    $("#resetPassword")
      .unbind("click")
      .bind("click", function () {
        var html = document.getElementById(id);
        var td = html.getElementsByTagName("td");
        resetUsername = td
          .item(0)
          .getElementsByTagName("div")
          .item(0).innerHTML;

        console.log(resetUsername);
        resetToPassword(token, resetUsername);
        $("#setting-modal2").modal("hide");
      });
  });
}
function resetToPassword(token, userName) {
  $.ajax({
    type: "POST",
    url: url + "reSetPwd",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      userName: userName,
    }, //请求的数据
    error: function (e) {
      console.log("重置密码失败:", e);
    },
    success: function (e) {
      console.log("重置密码成功:", e);
    },
  });
}

//修改信息
modifyInfoId = "";
modifyInfoUserName = "";
modifyInforealName = "";
modifyInfoMail = "";
modifyInfophone = "";
function getModifyInfo() {
  $(".btns").bind("click", function (e) {
    var editId = $(e.target).attr("id");
    if (editId == null || editId == "undefined") {
      e = e.target.parentNode;
      editId = $(e).attr("id");
      if (editId == null || editId == "undefined") {
        e = e.parentNode;
        editId = $(e).attr("id");
      }
    }
    var id = $(e.parentNode).attr("id");
    getUserInfo(token, id);
    $("#modifyInfo" + id)
      .unbind("click")
      .bind("click", function () {
        //显示用户名
        var userName = document.getElementById("modifyUserName");
        userName.value = modifyInfoUserName;
        //显示真实姓名
        var realName = document.getElementById("modifyrealName");
        realName.value = modifyInforealName;
        //显示邮箱
        var mail = document.getElementById("modifyMail");
        mail.value = modifyInfoMail;
        //显示手机号
        var phone = document.getElementById("modifyphone");
        phone.value = modifyInfophone;

        $("#modifyInfoSave")
          .unbind("click")
          .unbind("click")
          .bind("click", function () {
            //修改内容
            UserName = document.getElementById("modifyUserName").value;
            realName = document.getElementById("modifyrealName").value;
            Mail = document.getElementById("modifyMail").value;
            phone = document.getElementById("modifyphone").value;
            //写入手机号
            var html = document.getElementById(id);
            var td = html.getElementsByTagName("td");
            td.item(3).innerHTML = phone;
            modifyToInfo(id, UserName, realName, Mail, phone);
            $("#setting-modal3").modal("hide");
          });
      });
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
      console.log("修改信息成功:", e);
    },
  });
}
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
      console.log(userinfo);
      modifyInfoId = userinfo[0];
      modifyInfoUserName = userinfo[1];
      modifyInforealName = userinfo[2];
      modifyInfoMail = userinfo[3];
      modifyInfophone = userinfo[4];
      console.log("获取修改信息成功:", e);
    },
  });
}

// 修改密码
var userID = "";
var oldPwd = "";
var newPwd = "";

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
      console.log("修改成功:", e);
    },
  });
}
$("#changePasswords").click(() => {
  oldPwd = document.getElementById("oldpass").value = "";
  newPwd = document.getElementById("newpass").value = "";
});
$("#changePass").click(() => {
  userID = userData.id;
  oldPwd = document.getElementById("oldpass").value;
  newPwd = document.getElementById("newpass").value;

  modifyPwd(userID, oldPwd, newPwd);
});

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
    // viewAllUser(dataUserList);
    getAllUser(token, url, newsNum, page);
    fanye();

    $("#add-modalUser").modal("hide");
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
      console.log("添加用户成功:", e);
      getDanWeiList();
    },
  });
}

// 删除用户
function getDelInfo() {
  $(".btns").bind("click", function (e) {
    var editId = $(e.target).attr("id");
    if (editId == null || editId == "undefined") {
      e = e.target.parentNode;
      editId = $(e).attr("id");
      if (editId == null || editId == "undefined") {
        e = e.parentNode;
        editId = $(e).attr("id");
      }
    }
    var id = $(e.parentNode).attr("id");
    getUserInfo(token, id);
    console.log("id:" + id);
    console.log("modifyInfoUserName   :" + modifyInfoUserName);
    $("#delUser" + id)
      .unbind("click")
      .bind("click", function () {
        //显示用户名
        var userName = document.getElementById("delUserName");
        userName.value = modifyInfoUserName;
        //显示真实姓名
        var realName = document.getElementById("delrealName");
        realName.value = modifyInforealName;

        $("#delUserBtn")
          .unbind("click")
          .unbind("click")
          .bind("click", function () {
            console.log(
              "我要删除你了" + id + " : " + modifyInforealName + "QAQ WWWW"
            );
            delUser(token, id);
            console.log(
              "我把你删完了嘻嘻嘻" +
                id +
                " : " +
                modifyInforealName +
                "QAQ WWWW"
            );
            $("#setting-modal4").modal("hide");
            // viewAllUser()
          });
      });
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
      getAllUser(token, url, newsNum, page);
      fanye();
      console.log("删除信息成功:", e);
    },
  });
}

// 搜索用户
searchList = [];
function searchUsers() {
  $("#searchbtn").on("click", function () {
    var target = $("#searchinput").val();
    if (target != "") {
      console.log("我在搜索了" + target);
      getall(target);
      console.log("我搜索完了");
    } else {
      getAllUser(token, url, newsNum, page);
    }
  });
}
function getall(target) {
  $.ajax({
    type: "POST",
    // url: url + "viewTotalUser",
    // url: url + "getUserInfoByUserName",
    url: url + "getUserListInfoByUserName",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      username: target,
    }, //请求的数据
    error: function (e) {
      console.log("修改信息失败:", e);
    },
    success: function (data) {
      console.log("我还在搜索" + target);
      // allUsers = data.data.records;
      // console.log(allUsers)
      searchList = data.data;
      viewSearchUser(searchList);
      console.log("我获取到数据了" + target);
    },
  });
}
function viewSearchUser(searchList) {
  console.log("我是搜索数据");
  console.log(searchList);
  $("#usertable").empty();
  // 显示的最大长度
  nowListMaxlength = newsNum;
  // 和现有的条目数比较，更新显示的最大长度
  // 翻页按钮控制
  if (searchList.length < nowListMaxlength) {
    nowListMaxlength = searchList.length;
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
      '<th data-field="id">用户名 </th>' +
      '<th class="text-start" data-field="name">真实姓名 </th>' +
      '<th class="text-start" data-field="danwei">单位 </th>' +
      '<th class="text-start" data-field="phone">电话</th>' +
      '<th class="text-center" data-field="permission">权限</th>' +
      '<th class="text-end" data-field="set">设置</th></tr></thead>'
  );
  $("#usertable").append($head);
  for (var i = 0; i < searchList.length; i++) {
    var item = searchList[i];
    console.log(item);
    var $items = $(
      '<tbody><tr id="' +
        item.id +
        '"><td><div class="link-primary d-block fs--1 mb-0"id="username">' +
        item.UserName +
        "</div></td>" +
        '<td class="text-start text-900" id="realname">' +
        item.realName +
        "</td>" +
        '<td class="text-start text-900" id="danwei">' +
        item.danwei +
        "</td>" +
        '<td class="text-start text-900" id="phone">' +
        item.phone +
        "</td>" +
        '<td class="text-center" style="width:5%;" id="permission" ><span class="badge fs--1 w-100 badge-soft-success" style="width:30%">' +
        item.authority +
        "</span></td>" +
        '<td class="text-end" id="set' +
        item.id +
        '" ><button class="btn btns btn-link dropdown-toggle btn-reveal" type="button" data-bs-toggle="dropdown" data-boundary="viewport"  aria-haspopup="true" aria-expanded="false" data-bs-auto-close="true"><p class="material-icons text-primary fs-1 p-0 m-0">settings</p></button><div class="dropdown-menu dropdown-menu-end border py-2" aria-labelledby="crm-recent-leads-0"><a id="modifyPermission' +
        item.id +
        '" class="dropdown-item" href="#setting-modal1" data-bs-toggle="modal">设置权限</a><a class="dropdown-item" href="#setting-modal2" data-bs-toggle="modal">重置密码</a><a id="modifyInfo' +
        item.id +
        '" class="dropdown-item" href="#setting-modal3" data-bs-toggle="modal">修改信息</a><a id="delUser' +
        item.id +
        '" class="dropdown-item" href="#setting-modal4" data-bs-toggle="modal">删除用户</a></div></td></tr></tbody>'
    );
    $("#usertable").append($items);
  }
  var outscript2 = '<script src="assets/moreFunction/js/user_function.js">';
  $("#outScript2").html(outscript2);
}

//不要动
getAllUser(token, url, newsNum, page);
fanye();
