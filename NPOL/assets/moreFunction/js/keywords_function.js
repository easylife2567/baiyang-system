console.log("keywords_function.js被调用了......");
// 参数
var url = "/yuqing-Toolkits-New/jsonNew.asmx/";
// console.log("---获取成功：" + $("#danweilist option:selected").val());
var danwei = $("#danweilist option:selected").val();
var dataList;
var pageIndex = 1;
var flag = true; //用来取当前分页表格的页数
var first = true; //是否初次加载页面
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
      console.log(data)
      //$("#bigEventTable").bootstrapTable("destroy");
      dataList = data.data;
      console.log(dataList);
      // danwei = dataList[0].Belongto;
      danwei = $("#danweilist option:selected").val();
      // displayPagination=true;
      initTable();
      RankKeywordsInit(data.data);
      if (first) {
        $(".form-control").addClass("me-3");
        var outscript2 =
          '<script src="assets/moreFunction/js/topKeyword_function.js">';
        $("#outScript2").html(outscript2);
        first = false;
      }
    },
  });
}

function initTable() {
  if (flag) {
    $("#bigEventTable").bootstrapTable("destroy");
    $("#bigEventTable").bootstrapTable({
      method: "get",
      cache: false, //不缓存
      classes: "table table-striped overflow-hidden mb-0 fs--1 border-200",
      pagination: displayPagination, //是否分页显示
      pageSize: 10, //每页的数据行数
      pageNumber: pageIndex,
      sidePagination: "client", //server:服务器端分页，client前端分页
      search: true, //是否显示表格搜索，此搜索是客户端搜索不会进入服务端
      showRefresh: false, //是否显示刷新按钮
      sortable: false, //禁用所有列的排序功能
      clickToSelect: false, //是否启用点击选中行
      toolbar: "#toolbar",
      columns: [
        { field: "id", visible: false },
        {
          field: "KeyWords",
          title: "关键词",
          cellStyle: function (value, row, index) {
            return {
              classes: "KeyWords text-truncate text-primary fs--1 mb-0",
              css: {
                "max-width": "150px",
              },
            };
          },
          formatter: paramsMatter,
        },
        {
          field: "Belongto",
          title: "所属单位",
          cellStyle: function (value, row, index) {
            return {
              classes: "text-nowrap text-900",
            };
          },
        },
        {
          field: "includeKeyWords",
          title: "包含关键词",
          cellStyle: function (value, row, index) {
            return {
              classes: "col-sm-3 text-truncate text-900",
              css: {
                "max-width": "120px",
              },
            };
          },
          formatter: paramsMatter,
        },
        {
          field: "delKeyWords",
          title: "排除关键词",
          cellStyle: function (value, row, index) {
            return {
              classes: "col-sm-3 text-truncate text-900",
              css: {
                "max-width": "120px",
              },
            };
          },
          formatter: paramsMatter,
        },
        {
          field: "operate",
          title: "管理",
          formatter: function (value, row, index) {
            return [
              '<a class="modify" id="update' +
                row.id +
                '" href="#mymodal-link1" data-bs-toggle="modal">修改</a>',
              " | ",
              '<a class="delete" href="#mymodal-link2" data-bs-toggle="modal">删除</a>',
            ].join("");
          },
          events: operateEvents,
        },
      ],
      rowStyle: function (row) {
        return {
          classes: "align-middle rowid" + row.id,
        };
      },
      data: dataList,
    });
    $(".fixed-table-pagination").addClass("p-3");

    $(".fixed-table-toolbar").addClass("bg-100");
    $(".search-input").addClass("mt-3 mb-3");
    $("thead").addClass("bg-100 border-top");
  }

  pageIndex = $("#bigEventTable").bootstrapTable("getOptions").pageNumber;
}
window.operateEvents = {
  "click .modify": function (e, value, row, index) {
    // console.log(row);
    var tr = document.getElementsByClassName("rowid" + row.id)[0];
    var tds = tr.getElementsByTagName("td");
    console.log(tds);
    // console.log('heiheiehi');
    // console.log('heiheiehi');
    var keywordContent = document.getElementById("updateKeyword");
    //关键词
    // keywordContent.value = tds[0].innerHTML;
    keywordContent.value = tds[0].children[0].innerText;
    //所属单位
    var unitContent = document.getElementById("updateUnit");
    $("#updateUnit").empty();
    //添加下拉框
    var opt = document.createElement("option");
    opt.innerHTML = tds[1].innerHTML;
    unitContent.appendChild(opt);
    unitContent.value = tds[1].innerText;
    //包含关键词
    var includeKeywordsContent = document.getElementById(
      "updateIncludeKeywords"
    );
    includeKeywordsContent.value = tds[2].children[0].innerText;
    //排除关键词
    var excludeKeywordsContent = document.getElementById(
      "updateExcludeKeywords"
    );
    excludeKeywordsContent.value = tds[3].children[0].innerText;
    $("#updateSave")
      .unbind("click")
      .unbind("click")
      .bind("click", function () {
        //修改内容
        modifyKeywordID = row.id;
        modifyKeywords = document.getElementById("updateKeyword").value;
        // console.log(modifyKeywords);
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
          modifyKeywords.toString() == row.KeyWords &&
          modifyBelongto.toString() == row.Belongto &&
          modifyIncludeKeyWords.toString() == row.includeKeyWords &&
          modifyDelKeyWords.toString() == row.delKeyWords
        ) {
          alert("修改内容无变化，修改失败。");
          return false;
        }
        tds[0].innerHTML = document.getElementById("updateKeyword").value;
        tds[1].innerHTML = document.getElementById("updateUnit").value;
        tds[2].innerHTML = document.getElementById(
          "updateIncludeKeywords"
        ).value;
        tds[3].innerHTML = document.getElementById(
          "updateExcludeKeywords"
        ).value;
        console.log(
          modifyKeywordID,
          modifyBelongto,
          modifyKeywords,
          modifyDelKeyWords,
          modifyIncludeKeyWords
        );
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
        $(".modal-backdrop.fade").hide();
      });
  },
  "click .delete": function (e, value, row, index) {
    deleteKeywordID = row.id;
    $("#deleteKeyword")
      .unbind("click")
      .bind("click", function () {
        deleteToKeywords(token, deleteKeywordID, rank);

        $("#mymodal-link2").modal("hide");
        $(".modal-backdrop.fade").hide();
        // loadKeywords(token, url, rank);
      });
  },
};
//鼠标悬停显示全部内容
function paramsMatter(value, row, index) {
  var span = document.createElement("span");
  span.setAttribute("title", value);
  span.innerHTML = value;
  return span.outerHTML;
}

//分页显示或全部显示
$("#changeButton").click(function () {
  if (displayPagination) {
    displayPagination = false;
    this.innerHTML = "分页显示";
  } else {
    displayPagination = true;
    this.innerHTML = "全部显示";
  }
  initTable();
});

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
    console.log("清空值")
    unitContent.value = unitName;
    //添加下拉框
    var opt = document.createElement("option");
    unitContent.appendChild(opt);
    opt.innerHTML = unitName;
    
  
  });
  $("#addKeyword").click(function () {
    var addKeyWords = document.getElementById("keywordText").value;
    var addBelongto = document.getElementById("unitText").value;
    var addIncludeKeyWords =
      document.getElementById("includekeywordText").value;
    var addDelKeyWords = document.getElementById("excludekeywordText").value;
    if (addKeyWords == "") {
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
    // loadKeywords(token, url, rank);
    //pageIndex=$('#bigEventTable').bootStrapTable('getOptions').pageNumber;
    $("#add-modal").modal("hide");
    $(".modal-backdrop.fade").hide();
  });
}

//获得当前单位和其他用户信息
function getCurrentDanwei(token) {
  return new Promise(function(resolve, reject) {
    $.ajax({
      type: "POST",
      url: url + "getCurrentDanwei",
      dataType: "json",
      // async: false,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: {
        token: token,
      }, //请求的数据
      success: function(e) {
        // 请求成功，使用resolve返回结果
        console.log("------------------");
        console.log("获取成功:", e);
        console.log("+++++++++++++++++++");
        resolve( 
          // 'testtesttest'
          e
          );
      },
      error: function(xhr, status, e) {
        // 请求失败，使用reject返回错误信息
        console.log("添加失败:", e);
        reject(e);
      }
    });
  })
}
//   var result;
//   $.ajax({
//     type: "POST",
//     url: url + "getCurrentDanwei",
//     dataType: "json",
//     async: false,
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded",
//     },
//     data: {
//       token: token,
//     }, //请求的数据
//     error: function (e) {
//       console.log("添加失败:", e);
//     },
//     success: function (e) {
//       console.log("获取成功:", e);
//       result = e.data.danwei;
//     },
//   });
//   console.log("result:", result);
//   return result;


//新增关键词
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
      flag = false;
      initTable();
      flag = true;
      loadKeywords(token, url, rank);
    },
  });
}

//修改关键词
modifyKeywordID = "";
modifyKeywords = "";
modifyBelongto = "";
modifyDelKeyWords = "";
modifyIncludeKeyWords = "";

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
      flag = false;
      initTable();
      flag = true;
      // console.log(displayPagination);
      loadKeywords(token, url, rank);
    },
  });
}

// console.log('最先执行的我.......');
//不能动
loadKeywords(token, url, rank);

// 生成排序列表
function RankKeywordsInit(data) {
  $("#rankbox").html("");
  let sortData = data.sort((a, b) => {
    return a.rank - b.rank;
  });
  console.log(sortData);
  // let arr = new Array();
  // // 遍历，按rnk生成排序数组
  // data.forEach((element) => {
  //   arr[element.rank - 1] = element.KeyWords;
  // });

  // 按顺序生成排序列表
  sortData.forEach((element, index) => {
    let KeyWords = element.KeyWords;
    $("#rankbox").append(`
    <div class="card mb-3 kanban-item shadow-sm dark__bg-1100 rankCard" name="${KeyWords}" rank="${
      index + 1
    }">
    <div class="card-body d-flex">
    
    <p class="fs--1 fw-medium font-sans-serif mb-0 mt-2"><span class="nowRankNum badge badge-soft-success me-3" >${
      index + 1
    }</span>${KeyWords}  
    <span class="ms-3 d-none rankup"><span class="fas fa-angle-up text-success me-2"></span><span class="upnum"></span></span>
    <span class="ms-3  d-none rankdown"><span class="fas fa-angle-down text-danger me-2"></span><span class="downnum"></span></span></p>
    
    <div class="ms-auto">
    <button class="btn btn-link rankUpBtn"><span class="fas fa-chevron-up "></span></button>
    <button class="btn btn-link rankDownBtn"><span class="fas fa-chevron-down "></span></button></div>
    </div>
    </div>`);
  });
}

// 按钮排序
$(document).on("click", ".rankUpBtn", function () {
  let parent = $(this).parents(".rankCard");
  console.log(parent);
  let prev = parent.prev();
  parent.insertBefore(prev);
});

$(document).on("click", ".rankDownBtn", function () {
  let parent = $(this).parents(".rankCard");
  console.log(parent);
  let next = parent.next();
  parent.insertAfter(next);
});

// 拖拽排序，松开时，重新计算序号
$(document).on("mouseup", ".kanban-item", function () {
  console.log("ok");
  setTimeout(() => {
    // 遍历孩子
    let currentElement = document.querySelector("#rankbox").firstElementChild;
    let i = 1;
    while (currentElement) {
      // rankList.push(currentElement.attributes.name.nodeValue);
      let currentspan = currentElement.getElementsByClassName("nowRankNum")[0];
      if (currentElement.attributes.rank.nodeValue != i) {
        currentspan.innerHTML = i;
        currentspan.classList.remove("badge-soft-success");
        currentspan.classList.add("badge-soft-warning");
        if (i > currentElement.attributes.rank.nodeValue) {
          currentElement
            .getElementsByClassName("rankdown")[0]
            .classList.remove("d-none");
          currentElement
            .getElementsByClassName("rankup")[0]
            .classList.add("d-none");
          currentElement.getElementsByClassName("downnum")[0].innerHTML =
            i - currentElement.attributes.rank.nodeValue;
        } else {
          currentElement
            .getElementsByClassName("rankup")[0]
            .classList.remove("d-none");
          currentElement
            .getElementsByClassName("rankdown")[0]
            .classList.add("d-none");
          currentElement.getElementsByClassName("upnum")[0].innerHTML =
            currentElement.attributes.rank.nodeValue - i;
        }
      } else {
        currentspan.innerHTML = i;
        currentspan.classList.add("badge-soft-success");
        currentspan.classList.remove("badge-soft-warning");
        currentElement
          .getElementsByClassName("rankdown")[0]
          .classList.add("d-none");
        currentElement
          .getElementsByClassName("rankup")[0]
          .classList.add("d-none");
      }
      // 获取下一个元素
      currentElement = currentElement.nextElementSibling;
      i++;
    }
  }, 100);
});

function upKeyWordsRank(rankStr) {
  $.ajax({
    type: "POST",
    url: url + "upKeyWordsRank",
    dataType: "json",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: {
      token: token,
      keywordsList: rankStr,
    }, //请求的数据
    error: function (e) {
      console.log("失败:", e);
    },
    success: function (e) {
      console.log("重现排序成功:", e);

      loadKeywords(token, url, rank);
    },
  });
}

// 优先级调整
$("#changeRankButton").click(() => {
  $("#tablebox").addClass("d-none");
  $("#changeRank").removeClass("d-none");
});

$("#backToList").click(() => {
  $("#tablebox").removeClass("d-none");
  $("#changeRank").addClass("d-none");
});

// 获取关键词顺序列表
$("#saveChangeRank").click(() => {
  // 获取第一个元素

  let currentElement = document.querySelector("#rankbox").firstElementChild;
  let rankList = [];
  // 遍历子元素

  while (currentElement) {
    rankList.push(currentElement.attributes.name.nodeValue);
    // 获取下一个元素

    currentElement = currentElement.nextElementSibling;
  }

  let rankStr = rankList.join("，");
  console.log(rankStr);
  upKeyWordsRank(rankStr);
});
