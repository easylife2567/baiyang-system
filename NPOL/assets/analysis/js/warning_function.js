function getYujing(token, starttime, endtime, callback) {
    $.ajax({
        url: url + 'getYujing', //请求地址
        type: 'POST', //请求的格式
        dataType: "json",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startTime": starttime,
            "endTime": endtime,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数

            console.log("预警")
            console.log(data)
            var warningData;
            var warningList = data.data.wordFreq;
            totalNews = data.data.total;
            $("#daily-warning-total").html(data.data.total);
            var chartData = [];
            var listCount = 0;
            var listRow = "";
            $("#daily-warning-list").html("");
            for (let i in warningList) {
                chartData.push({ value: warningList[i], name: i })
                listCount++;
                listRow += "<div class=\"col-4 d-flex flex-between-center p-3 mb-1\"><a href=\"#!\"><h6 class=\"mb-0\"><span class=\"fas fa-circle fs--1 me-3 text-primary\"></span>" + i + "</h6></a><a class=\"fs--2 text-900 mb-0\" href=\"#!\">" + warningList[i] + "</a></div>";
                if (listCount == 3) {
                    $("#daily-warning-list").append("<div class=\"row\">" + listRow + "</div>");
                    listCount = 0;
                    listRow = "";
                }
                // warningData = " <div class=\"d-flex flex-between-center mb-1\"><div class=\"d-flex align-items-center\"><span class=\"dot bg-success\"></span><span class=\"fw-semi-bold\">"+i+"</span></div><div style=\"margin-right: 7px\">"+warningList[i]+"</div></div>"
                // $("#daily-warning").append(warningData)
            }
            if (listRow != "") {
                $("#daily-warning-list").append("<div class=\"row\">" + listRow + "</div>");
                listCount = 0;
                listRow = "";
            }
            console.log(chartData);
            docReady(marketShareInitx(chartData));
            callback();
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}




function getYujingNextPage() {
    $.ajax({
        url: url + 'getYujingNextPage', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "page": page,
            "number": number
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数


            dataInit(data.data.news, totalNews);



            // docReady(echartsPieChartInitMedia(mediaName));
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}





function getYujingZhongda(token, starttime, endtime, callback) {
    $.ajax({
        url: url + 'getYujingZhongda', //请求地址
        type: 'POST', //请求的格式
        dataType: "json",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startTime": starttime,
            "endTime": endtime,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数

            console.log("预警")
            console.log(data)
            var warningData;
            var warningList = data.data.wordFreq;
            totalNews = data.data.total;
            $("#special-warning-total").html(data.data.total);
            var chartData = [];
            var listCount = 0;
            var listRow = "";
            $("#special-warning-list").html("");
            for (let i in warningList) {
                chartData.push({ value: warningList[i], name: i })
                listCount++;
                listRow += "<div class=\"col-4 d-flex flex-between-center p-3 mb-1\"><a href=\"#!\"><h6 class=\"mb-0\"><span class=\"fas fa-circle fs--1 me-3 text-primary\"></span>" + i + "</h6></a><a class=\"fs--2 text-900 mb-0\" href=\"#!\">" + warningList[i] + "</a></div>";
                if (listCount == 3) {
                    $("#special-warning-list").append("<div class=\"row\">" + listRow + "</div>");
                    listCount = 0;
                    listRow = "";
                }
                // warningData = " <div class=\"d-flex flex-between-center mb-1\"><div class=\"d-flex align-items-center\"><span class=\"dot bg-success\"></span><span class=\"fw-semi-bold\">"+i+"</span></div><div style=\"margin-right: 7px\">"+warningList[i]+"</div></div>"
                // $("#daily-warning").append(warningData)
            }
            if (listRow != "") {
                $("#special-warning-list").append("<div class=\"row\">" + listRow + "</div>");
                listCount = 0;
                listRow = "";
            }
            console.log(chartData);
            docReady(marketShareInitx(chartData));
            callback();
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}




function getYujingZhongdaNextPage() {
    $.ajax({
        url: url + 'getYujingZhongdaNextPage', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "page": page,
            "number": number
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数


            dataInit(data.data.news, totalNews);



            // docReady(echartsPieChartInitMedia(mediaName));
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}

// 短信预警
function getMesgLists(token, starttime, endtime) {
    $.ajax({
        url: url + 'getMesgList', //请求地址
        type: 'POST', //请求的格式
        dataType: "json",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startTime": starttime,
            "endTime": endtime,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数

            console.log("短信预警")
            console.log(data)
            $("#info-warning-nums").html(data.data.total);
            MesgListsGen(data.data.msgInfo);


        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}

function MesgListsGen(data) {
    $("#mesgList").html();
    var megitem = "";
    for(var i =0 ; i < data.length; i++){
        console.log(22222);
        megitem = "<div class=\"card-header bg-light\">        <div class=\"row justify-content-between\">            <div class=\"col\">                <div class=\"d-flex\">                    <div class=\"d-flex align-self-center ms-2 h4\">                        <span id=\"meg-num\" class=\"me-3 badge rounded-pill badge-soft-info\">"+(i+1)+"</span>                        <p  class=\"mt-1 mb-1 lh-1\"><a id=\"meg-title\" class=\"d-inline-block text-truncate\" style=\"max-width: 800px;\" href=\"\" target=\"_blank\">标题</a></p>                    </div>                </div>            </div>            <div class=\"col-auto\">                <div class=\"dropdown font-sans-serif\">                    <button class=\"btn btn-falcon-default ms-sm-2 mt-1\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#collapseExample"+i+"\" aria-expanded=\"false\" aria-controls=\"collapseExample\"><span class=\"fas fa-angle-down me-1\"> </span>展开</button>                                    </div>            </div>        </div>    </div>    <div class=\"card-body p-0 \">        <div class=\"collapse m-0\" id=\"collapseExample"+i+"\">                    <div id=\"meg-content\" class=\" p-card rounded ms-2\"></div>          </div>    </div>    <div class=\"card-footer bg-light pt-0\">        <textarea class=\"form-control mt-3 mb-3\" rows=\"4\" id=\"text-body\"></textarea>        <div class=\"row justify-content-between align-items-center\">            <div class=\"col-md d-flex\">              <p id=\"pubtime\" class=\"mb-2 me-3 mb-md-0\">2022-7-22 12:12</p>              <p id=\"source\" class=\"mb-2 me-3 mb-md-0\">百度新闻</p>              <p class=\"mb-2 me-3 mb-md-0\"><a id=\"org\" href=\"\" target=\"_blank\">查看原文</a></p>            </div>            <div class=\"col-auto\"><span id=\"sendState\" class=\"me-3\"></span>              <button id=\"sendButton\" class=\"btn btn-primary rounded-pill\"><span class=\"fas fa-paper-plane me-1\"> </span> </button>            </div>          </div>    </div>"
        console.log(megitem);
        //新建盒子
        var Meg_id = "Meg-" + i;
        var megitme_box = "<div id=\"" + Meg_id + "\" class=\"card h-100 mb-3\"></div>";

    
        $("#mesgList").append(megitme_box);
        // $("#" + Meg_id).html();
        $("#" + Meg_id).html(megitem);

        // 标题
        if(data[i].title != ""){
            $("#" + Meg_id+" #meg-title").html(data[i].title);
        }else{
            $("#" + Meg_id+" #meg-title").html(data[i].content);
        }
        
        //标题链接 
        $("#" + Meg_id+" #meg-title").attr("href",data[i].url);

        // 展开内容
        // //body

        $("#" + Meg_id+" #text-body").html(data[i].body);

        //content
        if(data[i].content == "" || data[i].content == "正文为空……"){
            $("#" + Meg_id+" #meg-content").html("<a href=\""+data[i].url+"\" target=\"_blank\">详细请查看原文</a>");
        }else{
            $("#" + Meg_id+" #meg-content").html(data[i].content);
        }
        

        //时间
        $("#" + Meg_id+" #pubtime").html(data[i].pubtime);
        //来源
        $("#" + Meg_id+" #source").html(data[i].source);
        //原文链接
        $("#" + Meg_id+" #org").attr("href",data[i].url);
    }

    
    var outscript2 = "<script src=\"assets/js/theme.js\"></script>"
    $("#outScript2").append(outscript2);


}



// 发送短信
function sendSMSList(token, content, phone,callback) {
    $.ajax({
        url: url + 'sendSMSList', //请求地址
        type: 'POST', //请求的格式
        dataType: "json",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "content": content,
            "phone": phone,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数
            sendcode = data.code;
            callback();

        }, error: function (e) { //失败的回调函数
            console.log(e);
            $("#sendState").html("发送失败");
            $("#sendState").addClass("text-danger");
        }
    });
}


/* -------------------------------------------------------------------------- */

/*                                常态预警                         */

/* -------------------------------------------------------------------------- */


function marketShareInitx(data) {
    var ECHART_MARKET_SHARE = '.echart-normal-warning';
    var $echartMarketShare = document.querySelector(ECHART_MARKET_SHARE);

    if ($echartMarketShare) {
        var userOptions = utils.getData($echartMarketShare, 'options');
        var chart = window.echarts.init($echartMarketShare);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                color: [utils.getColors().primary, utils.getColors().info, utils.getGrays()[300]],
                tooltip: {
                    trigger: 'item',
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    formatter: function formatter(params) {
                        return "<strong>".concat(params.data.name, ":</strong> ").concat(params.percent, "%");
                    }
                },
                position: function position(pos, params, dom, rect, size) {
                    return getPosition(pos, params, dom, rect, size);
                },
                legend: {
                    show: false
                },
                series: [{
                    type: 'pie',
                    radius: ['100%', '80%'],
                    avoidLabelOverlap: false,
                    hoverAnimation: false,
                    itemStyle: {
                        borderWidth: 2,
                        borderColor: utils.getColor('card-bg')
                    },
                    label: {
                        normal: {
                            show: false,
                            position: 'center',
                            textStyle: {
                                fontSize: '20',
                                fontWeight: '500',
                                color: utils.getGrays()['700']
                            }
                        },
                        emphasis: {
                            show: false
                        }
                    },
                    labelLine: {
                        normal: {
                            show: false
                        }
                    },
                    data: data,
                    color: [utils.getColors().primary, utils.getColors().success, utils.getColors().info, utils.getColors().warning, "#d8e2ef"],
                }]
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions);
    }
};

