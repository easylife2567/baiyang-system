// 初始化数据
let userInfo; //用户信息

let username = JSON.parse(window.localStorage.getItem("user")).UserName;
getUserInfoByUserName(username);

// 初始化登录信息
function initUserInfo(userInfo) {
  if (userInfo.realName != "")
    $("#userinfo_realname").html(userInfo.realName + "_");
  $("#userinfo_username").html(userInfo.UserName);
  $("#userinfo_authority").html(userInfo.authority);
  $("#userinfo_danwei").html(userInfo.danwei);

  // 用户基础信息
  $("#userinfo_base").html("");
  if (userInfo.phone != "")
    $("#userinfo_base").append(
      `<h6>电话:<span class="ms-2"> ${userInfo.phone}</span></h6>`
    );
  if (userInfo.Mail != "")
    $("#userinfo_base").append(
      `<h6>邮箱: <span class="ms-2"> ${userInfo.Mail}</span></h6>`
    );

  let userinfo_danweilist = userInfo.danweiList.split("，");
  $("#userinfo_danweilist").html("");
  userinfo_danweilist.forEach((item) => {
    $("#userinfo_danweilist").append(
      `<span class="badge badge-soft-info badge-pill m-1">${item}</span>`
    );
  });
}

// 监听点击事件
$("#adjustUserInfo").click(() => {
  console.log(123);
  let username = JSON.parse(window.localStorage.getItem("user")).UserName;
  // 获取用户信息
  // getUserInfoByUserName(username);
});

//获取用户信息
function getUserInfoByUserName(username) {
  $.ajax({
    type: "POST",
    url: url + "getUserInfoByUserName",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token,
      username,
    }, //请求的数据
    error: function (e) {
      console.log("加载失败:", e);
      console.log(url + "getUserInfoByUserName");
    },
    success: function (data) {
      console.log(data, "123112313");
      userInfo = data.data;
      initForm(userInfo);
      initUserInfo(userInfo);
    },
  });
}

let danweiList;
// 根据userInfo给form加载数据
function initForm(userInfo) {
  $("#modifyUserName").val(userInfo.UserName);
  $("#modifyAuthority").val(userInfo.authority);
  $("#modifyMail").val(userInfo.Mail);
  $("#modifyPhone").val(userInfo.phone);
  // $('#modifyPassword').val(userInfo.PassWord);
  $("#modifyTrueName").val(userInfo.realName);

  danweiList = userInfo.danweiList.split("，");
  // console.log(danweiList,'denghao13232');
  // 清空单位列表
  $("#danweiListSelect").html("");
  // 初始化单位列表
  danweiList.forEach((element) => {
    if (element == userInfo.danwei) {
      $("#danweiListSelect").append(`<option selected>${element}</option>`);
    } else {
      $("#danweiListSelect").append(`<option>${element}</option>`);
    }
  });
}

// 修改用户信息点击事件
$("#modifyUserInfoSave").click(() => {
  // console.log(userInfo);
  let id = userInfo.id;
  let realName = userInfo.realName;
  let Mail = $("#modifyMail").val() || "";
  let phone = $("#modifyPhone").val() || "";
  let danwei = $("#danweiListSelect").val();
  let permission = userInfo.permission;
  let authority = userInfo.authority;
  let danweiList = userInfo.danweiList;
  // let {id,realName,permission,authority,danweiList} = userInfo;  //解构赋值拿到对象的数据
  // 更改用户信息
  console.log(danwei);
  modifyToInfo(id, username, realName, Mail, phone);
  adjustUserInfo_modifyPermission(
    id,
    permission,
    danwei,
    authority,
    danweiList
  );
  // 更改单位
  // 关闭modal框
  $("#adjust_modal").modal("hide");
});

// 修改用户信息
function modifyToInfo(id, UserName, realName, Mail, phone) {
  $.ajax({
    type: "POST",
    url: url + "updateUserInfo",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token,
      id,
      UserName,
      realName,
      Mail,
      phone,
    }, //请求的数据
    error: function (e) {
      console.log("修改信息失败:", e);
    },
    success: function (e) {
      console.log("修改信息成功:", e);
    },
  });
}

// 改变单位
function adjustUserInfo_modifyPermission(
  userID,
  permission,
  danwei,
  authority,
  danweilist
) {
  //console.log(userID,permission,danwei,authority,danweilist);
  $.ajax({
    type: "POST",
    url: url + "modifyPermission",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token,
      userID,
      permission,
      danwei,
      authority,
      danweilist,
    }, //请求的数据
    error: function (e) {
      console.log("修改单位失败:", e);
    },
    success: function (e) {
      console.log("修改单位成功:", e);
    },
  });
}

// 修改密码点击事件
$("#changePasswordButton").click(() => {
  // console.log(1233);
  var userID = userInfo.id;
  var oldPwd = $("#modifyOldPassword").val();
  var newPwd = $("#modifyNewPassword").val();
  modifyPwd(userID, oldPwd, newPwd);
  $("#passwodr_modal").modal("hide");
  // 点击以后清空input框
  $("#modifyOldPassword").val("");
  $("#modifyNewPassword").val("");
});

// 修改密码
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

// 退出登陆
$("#logout").click(() => {
  //清空缓存
  window.localStorage.clear();
});
