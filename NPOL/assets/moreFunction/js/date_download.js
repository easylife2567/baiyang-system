// 初始化开始时间和结束时间，默认一周
input_stime = moment().subtract(7, "days").format("YYYY-MM-DD");
input_etime = moment().format("YYYY-MM-DD");

// 用户输入的搜索参数字典，方便以后扩展
var userSearchDownloadParameters = {
    token: token,
    startTime: input_stime,
    endTime: input_etime,
};

// 导出时间列表
var outputList = [];
// 时间范围差
var differenceDays = 0;
// api返回的url列表
var urlList = [];

// 初始化日期选择器
search_download_datetimePickrInit();

//点击导出按钮的操作
$("#outputButton").click(() =>{
    // 输入参数是否合理，1合理，0非法
    let outputFlag = 1;
    // 重置参数
    differenceDays = 0;

    // 日期输入不全
    if (userSearchDownloadParameters.startTime === '' || userSearchDownloadParameters.endTime === '') {
        outputFlag = 0;
        console.log(outputFlag);
        $("#wrongInputParas").modal("show");
        console.log("日期输入非法，起始日期：", userSearchDownloadParameters.startTime, "结束日期：", userSearchDownloadParameters.endTime);
    }

    // 计算日期间隔天数
    if (outputFlag === 1) {
        let s_date = Date.parse(userSearchDownloadParameters.startTime);
        let e_date = Date.parse(userSearchDownloadParameters.endTime);
        differenceDays = (e_date - s_date) / (24* 3600* 1000) + 1
        // console.log(differenceDays)
        // 日期间隔大于60天，非法输入
        if (differenceDays > 60) {
            outputFlag = 0;
            $("#wrongInputTips").text("时间范围需在60天以内！")
            $("#wrongInputParas").modal("show");
            console.log("时间范围过长：", differenceDays, "天")
            differenceDays = 0;
        }
    }
    // 输入没有问题后开始导出
    if (outputFlag === 1) {
        // 重置参数
        outputList = [];
        urlList = [];

        // 按7天一组进行导出
        let looptimes = differenceDays / 7
        let daysleft = differenceDays % 7
        let startendtimeTuple = [userSearchDownloadParameters.startTime];
        // console.log(startendtimeTuple[1]);
        for (let i = 1; i < looptimes; i++){
            if (startendtimeTuple[1] != undefined){
                startendtimeTuple[0] = addDays(startendtimeTuple[1], 1);
            }
            startendtimeTuple[1] = addDays(startendtimeTuple[0], 6);
            outputList.push([startendtimeTuple[0], startendtimeTuple[1]]);
            // console.log(startendtimeTuple[0], startendtimeTuple[1]);
        }
        // 计算最后一组相差不满7天时的日期
        if (daysleft != 0) {
            if (startendtimeTuple[1] != undefined){
                startendtimeTuple[0] = addDays(startendtimeTuple[1], 1);
            }
            startendtimeTuple[1] = addDays(startendtimeTuple[0], daysleft - 1)
            outputList.push([startendtimeTuple[0], startendtimeTuple[1]]);
        }
        console.log(outputList);
        $("#outputStartTime").text(userSearchDownloadParameters.startTime)
        $("#outputEndTime").text(userSearchDownloadParameters.endTime)

        // 生成下载列表 
        generDownloadList(outputList);

    }
})

// var clickCount = 0;
// // 一键下载按钮点击
// $("#downloadAllBtn").click(() =>{
//     let urlListLength = urlList.length;
//     // 全部导出完成后启用
//     if (urlListLength == outputList.length){
//         while(clickCount < urlListLength){
//             clickCount++;
//             console.log(urlList[clickCount-1]);
//             if (clickCount > urlListLength){
//                 clickCount = 0;
//                 break;
//             }
//             $("#downloadAllBtn").attr('href', urlList[clickCount-1]);
//             setTimeout(function(){
//                 $("#downloadAllBtn").click();
//             },2000);
//         }
//     }
// })


function search_download_datetimePickrInit() {
    // 设置时间选择器
    document.getElementById("inputStartTime").flatpickr({
        disableMobile: true,
        enableTime: false,
        defaultDate: userSearchDownloadParameters.startTime,
        maxDate: moment().format("YYYY-MM-DD"),
        // 当时间选择器关闭时加载数据
        onClose: function (dateObj, dateStr, instance) {
            userSearchDownloadParameters.startTime = dateStr;
            console.log(userSearchDownloadParameters.startTime);
        },
    });
    document.getElementById("inputEndTime").flatpickr({
        disableMobile: true,
        enableTime: false,
        defaultDate: userSearchDownloadParameters.endTime,
        // minDate: multiSearchParameters.startTime,
        maxDate: moment().format("YYYY-MM-DD"),
        onOpen: [
            (selectedDates, dateStr, instance) => {
                (instance.config.minDate = userSearchDownloadParameters.startTime);
            },
        ],
        // 当时间选择器关闭时加载数据
        onClose: function (dateObj, dateStr, instance) {
            userSearchDownloadParameters.endTime = dateStr;
            console.log(userSearchDownloadParameters.endTime);
        },
    });
}


// 计算某日期的几天后的日期，startDay起始日期，days几天后
function addDays(startDay, days){
    startDay = new Date(startDay);
    let endDay = new Date(startDay);
    endDay.setDate(startDay.getDate() + days);
    let endDayStr = endDay.getFullYear() + '-' + (endDay.getMonth() + 1) + '-' + endDay.getDate();

    return endDayStr
}


// 生成下载列表
function generDownloadList(outputList){
    $("#output-result-card").removeClass("d-none");
    $("#outputPlace").addClass("d-none");
    $("#searchDownloadList").empty();

    let splitDateLength = outputList.length;

    for (let i=0; i < splitDateLength; i++){
        let downloaditem =
            '<div class="row border-bottom border-200 hover-actions-trigger hover-shadow py-2 px-1 mx-0 bg-white dark__bg-dark"><div class="col col-md-12 col-xxl-12"><div class="row"><!-- 划分日期部分 --><div class="col-4"><span class="text-dark"><b id="startTimePara">xxxx-xx-xx</b>到<b id="endTimePara">xxxx-xx-xx</b></span></div><!-- 文件名部分 --><div class="col-4"><span class="text-secondary d-none" id="fileNamePara">xxxx-xx-xx_xx-xx-xx.rar</span></div><!-- 下载状态部分 --><div class="col-2"><span class="text-primary" id="downloadStatePara">导出中...</span></div><!-- 下载按钮部分 --><div class="col-2 d-grid"><a href="#" class="btn btn-primary btn-block" id="downloadBtn"><span class="fas fa-spinner fa-spin" id="downloadBtnText"></span></a></div></div></div>'
        // 新建盒子
        let d_id = "down-" + i;
        let down_box = '<div id="' + d_id + '"></div>';
        $("#searchDownloadList").append(down_box);
        $("#" + d_id).append(downloaditem);

        // 获取起止时间
        let splitStartTime = outputList[i][0];
        let splitEndTime = outputList[i][1];

        // 更改列表起止时间
        $("#" + d_id + " #startTimePara").text(splitStartTime);
        $("#" + d_id + " #endTimePara").text(splitEndTime);

        // 调用api，更改文件名部分，给下载按钮a标签插入链接
        DownloadDataByCSV(d_id, splitStartTime, splitEndTime);
    }

    // 显示下载列表
    $("#searchDownloadList").removeClass("d-none");
}


// 调用下载api，获取压缩包网址放入a标签中
function DownloadDataByCSV(div_id, startDay, endDay){
    $.ajax({
        url: url + "DownloadDataByCSV", //请求地址
        type: "POST", //请求的格式
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
          token: token,
          startDay: startDay,
          endDay: endDay,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) {
          //成功的回调函数
          let url = data.data.downloadUrl;
          $("#" + div_id + " #downloadBtn").attr('href', url);
          $("#" + div_id + " #downloadBtn").html('下载');
          $("#" + div_id + " #downloadStatePara").attr("class", "text-success");
          $("#" + div_id + " #downloadStatePara").text("完成");
          let patt = /(?<=download\/).*/;
          let filename = url.match(patt);
        //   console.log(filename);
          $("#" + div_id + " #fileNamePara").text(filename);
          $("#" + div_id + " #fileNamePara").removeClass("d-none");
          console.log(url);
          urlList.push(url);
        },
        error: function (e) {
          //失败的回调函数
          console.log(e);
        },
      });
}
