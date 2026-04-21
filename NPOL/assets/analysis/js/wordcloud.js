var rangeStar = moment().subtract(7, "days").format("YYYY/MM/DD");
var rangeOff = moment().format("YYYY/MM/DD");
var wordcloudListGlobal = [];
var multiSearchParameters = {
    token: token,
    keywords1: "",
    keywords2: "",
    searchType: 2,
    startTime: rangeStar,
    endTime: rangeOff,
    mediaList: "",
    mod: 2,
    domain: "",
    page: 1,
    newsNum: 10,
};
var dataOption = {
    wordcloudList: [],
    gridSize: 0,
    sizeRange: [],
    rotationRange: [],
    colorRGB: [],
    shakeRGB: [],
    fontFamily: "",
    fontWeight: "",
    wordcloudShape: "",
};

// 搜索模块初始化

// // 搜索初始化
$("#search_mod").load(
    (src = "./pages/mult_page/news_list/search_mod.html"),
    () => {
        $(".flatpickr-calendar").remove();
        var outscript3 =
            '<script src="assets/js/theme.js"></script><script src="assets/js/flatpickr.js"></script>';
        $("#search_mod_title").html("关键词词云");
        $("#outScript3").html(outscript3);

        // 设置时间选择器
        search_mod_datetimePickrInit(); // 时间选择器的初始化
        // document.getElementById("SearchDateRange").flatpickr({
        //   mode: "range",
        //   disableMobile: true,
        //   defaultDate: [
        //     multiSearchParameters.startTime,
        //     multiSearchParameters.endTime,
        //   ],
        //   // 当时间选择器关闭时加载数据
        //   onClose: function (dateObj, dateStr, instance) {
        //     multiSearchParameters.startTime = dateStr.slice(0, 10);
        //     multiSearchParameters.endTime = dateStr.slice(13);
        //     console.log(
        //       "multiSearchParameters.startTime" + multiSearchParameters.startTime
        //     );
        //     console.log(
        //       "multiSearchParameters.endTime" + multiSearchParameters.endTime
        //     );
        //   },
        // });
    }
);
// 设置时间选择器

function search_mod_datetimePickrInit() {
    // 设置时间选择器
    document.getElementById("searchStartDateTime").flatpickr({
        enableTime: true,
        disableMobile: true,
        defaultDate: multiSearchParameters.startTime,
        maxDate: moment().format("YYYY/MM/DD HH:mm"),
        // 当时间选择器关闭时加载数据
        onClose: function (dateObj, dateStr, instance) {
            multiSearchParameters.startTime = dateStr;
        },
    });

    document.getElementById("searchEndDateTime").flatpickr({
        enableTime: true,
        disableMobile: true,
        defaultDate: multiSearchParameters.endTime,
        // minDate: multiSearchParameters.startTime,
        maxDate: moment().format("YYYY/MM/DD HH:mm"),
        onOpen: [
            (selectedDates, dateStr, instance) => {
                (instance.config.minDate = multiSearchParameters.startTime),
                    console.log("结束时间被打开");
            },
        ],
        // 当时间选择器关闭时加载数据
        onClose: function (dateObj, dateStr, instance) {
            multiSearchParameters.endTime = dateStr;
        },
    });
}

//点击搜索按钮
$(document).on("click", "#searchButton", function () {
    $("#wordCloud-card").css("display", "block");
    $("#wordcloud-loading").css("display", "inline-block");
    searchClick();
});

$("#timeRange24h").click(() => {
    timeSet(24, "hours");
});
$("#timeRange7d").click(() => {
    timeSet(7, "days");
});
$("#timeRange15d").click(() => {
    timeSet(15, "days");
});
$("#timeRange30d").click(() => {
    timeSet(30, "days");
});

function searchClick() {
    //关键词
    multiSearchParameters.keywords1 = $("#keywordsOne").val();
    multiSearchParameters.keywords2 = $("#keywordsTwo").val();
    //检索内容 标题文本
    multiSearchParameters.searchType = $(
        "input[name=searchTypeRadioOptions]:checked"
    ).val();
    switch (multiSearchParameters.searchType) {
        case "option1":
            multiSearchParameters.searchType = 0;
            break;
        case "option2":
            multiSearchParameters.searchType = 1;
            break;
        case "option3":
            multiSearchParameters.searchType = 2;
            break;
        default:
            multiSearchParameters.searchType = 2;
    }
    //选择媒体
    var mediaListEle = new Choices(document.getElementById("organizerMultiple"));
    multiSearchParameters.mediaList = "";
    for (let key in mediaListEle._presetChoices) {
        multiSearchParameters.mediaList =
            multiSearchParameters.mediaList +
            mediaListEle._presetChoices[key]["value"] +
            ",";
    }
    multiSearchParameters.mediaList = multiSearchParameters.mediaList.substr(
        0,
        multiSearchParameters.mediaList.length - 1
    );
    //情感选择
    multiSearchParameters.mod = $("input[name=emoRadioOptions]:checked").val();
    switch (multiSearchParameters.mod) {
        case "option1":
            multiSearchParameters.mod = 1;
            break;
        case "option2":
            multiSearchParameters.mod = 0;
            break;
        case "option3":
            multiSearchParameters.mod = -1;
            break;
        case "option3":
            multiSearchParameters.mod = 2;
            break;
        default:
            multiSearchParameters.mod = 2;
    }
    //URl
    multiSearchParameters.domain = $("#searchUrl").val();
    //每页条数
    multiSearchParameters.newsNum = Number($("input[id=PageNewsNum]").val());
    console.log("multiSearch参数:", multiSearchParameters);
    // var datax = {
    // 	token: token,
    // 	keywords1: "思政",
    // 	keywords2: "",
    // 	searchType: 2,
    // 	startTime: "2022-06-22",
    // 	endTime: "2022-06-29",
    // 	mediaList: "微博,百度全网,百度新闻,百家号,知乎,今日头条,微信,抖音,快手,贴吧,豆瓣",
    // 	mod: 2,
    // 	domain: "",
    // 	page: 1,
    // 	number: 5,
    // }
    // console.log("multiSearch测试参数:",datax);
    muitiSearch(
        multiSearchParameters.token,
        multiSearchParameters.keywords1,
        multiSearchParameters.keywords2,
        multiSearchParameters.searchType,
        multiSearchParameters.startTime,
        multiSearchParameters.endTime,
        multiSearchParameters.mediaList,
        multiSearchParameters.mod,
        multiSearchParameters.domain,
        multiSearchParameters.page,
        multiSearchParameters.newsNum
    );
    // muitiSearch(datax,datax.page,isTurnPage)
}
function timeSet(dayNums, dayType) {
    if (dayType == "hours") {
        multiSearchParameters.startTime = moment()
            .subtract(dayNums, dayType)
            .format("YYYY/MM/DD HH:mm");
        multiSearchParameters.endTime = moment().format("YYYY/MM/DD HH:mm");
    } else {
        multiSearchParameters.startTime = moment()
            .subtract(dayNums, dayType)
            .format("YYYY/MM/DD");
        multiSearchParameters.endTime = moment().format("YYYY/MM/DD");
    }
    document.getElementById("SearchDateRange").flatpickr({
        mode: "range",
        disableMobile: true,
        defaultDate: [
            multiSearchParameters.startTime,
            multiSearchParameters.endTime,
        ],
    });
}

function muitiSearch(
    token,
    keywords1,
    keywords2,
    searchType,
    startTime,
    endTime,
    mediaList,
    mod,
    domain
) {
    // function muitiSearch(data,page,isTurnPage) {

    $.ajax({
        url: url + "SearchAndGenWordsCloud", //请求地址
        type: "POST", //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        // data:data,
        data: {
            token: token,
            keywords1: keywords1,
            keywords2: keywords2,
            searchType: searchType,
            startTime: startTime,
            endTime: endTime,
            mediaList: mediaList,
            mod: mod,
            domain: domain,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) {
            //成功的回调函数
            console.log("multiSearch返回数据:", data);
            wordcloudList = [];
            for (let key of Object.keys(data.data)) {
                wordcloudList.push({ name: key, value: data.data[key] });
            }
            if ($("#wordCloud-card") != null) {
                $(".spinnerLoading").css("display", "none");
            }

            //生成词云数据表格
            var tbody = document.querySelector('tbody');
            for (var i = 0; i < wordcloudList.length; i++) {//    根据数据创建行的
                var tr = document.createElement('tr')
                tbody.appendChild(tr);
                var td_num = document.createElement('td');
                td_num.innerHTML = i + 1;
                tr.appendChild(td_num);
                for (var k in wordcloudList[i]) {    //创建列的
                    var td = document.createElement('td');
                    var inp = document.createElement('input');
                    inp.className = 'wordC';//为后面获取新的数据添加统一类名
                    inp.value = wordcloudList[i][k];
                    //td.innerHTML = wordcloudList[i][k];
                    td.appendChild(inp);
                    tr.appendChild(td);
                }
                var td = document.createElement('td');
                td.innerHTML = '<a href="javascript:;">删除</a>';//模态框data-toggle="modal" data-target="#myModal
                tr.appendChild(td);
            }

            $('tr').addClass("text-300");
            //$('td').addClass("sort text-center");
            var a = document.querySelectorAll('a');
            for (var i = 0; i < a.length; i++) {          //所有a循环添加点击事件
                a[i].addEventListener('click', function () {
                    tbody.removeChild(this.parentNode.parentNode);  //a的父亲是td td的父亲才是tr  
                })
            }

            loadDataOption();
            dataOption.wordcloudList = wordcloudList;
            docReady(worldCloudchartsInit(dataOption));
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}

// 16进制颜色转rgb
function set16ToRgb(str) {
    console.log("hello");
    var reg = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
    if (!reg.test(str)) {
        return;
    }
    let newStr = str.toLowerCase().replace(/\#/g, "");
    let len = newStr.length;
    if (len == 3) {
        let t = "";
        for (var i = 0; i < len; i++) {
            t += newStr.slice(i, i + 1).concat(newStr.slice(i, i + 1));
        }
        newStr = t;
    }
    let arr = []; //将字符串分隔，两个两个的分隔
    for (var i = 0; i < 6; i = i + 2) {
        let s = newStr.slice(i, i + 2);
        arr.push(parseInt("0x" + s));
    }
    $("#wordcloud-color-R").val(arr[0]);
    $("#wordcloud-color-G").val(arr[1]);
    $("#wordcloud-color-B").val(arr[2]);
}
// rgb颜色转16进制
function setRgbTo16(r, g, b) {
    var arr = [r, g, b];
    let color = "#";
    for (var i = 0; i < arr.length; i++) {
        var t = Number(arr[i]).toString(16);
        if (t == "0") {
            //如果为“0”的话，需要补0操作,否则只有5位数
            t = t + "0";
        }
        color += t;
    }
    $("#exampleColorInput").val(color);
}

set16ToRgb($("#exampleColorInput").val());
$("#exampleColorInput").on("change", function (event) {
    set16ToRgb($("#exampleColorInput").val());
    console.log($("#exampleColorInput").val());
});
$(".colorset").on("change", function (event) {
    setRgbTo16(
        $("#wordcloud-color-R").val(),
        $("#wordcloud-color-G").val(),
        $("#wordcloud-color-B").val()
    );
    console.log($("#wordcloud-color-R").val());
});

$("#wordcloud-reload").click(() => {
    //重置词频dict
    reload_wordcloudList = [];
    var params = {} //定义json对象
    var resAccount = new Array();//定义数组对象
    var $inputArr = $('.wordC');//获取class为resAccount的input对象
    $inputArr.each(function () {
        resAccount.push($(this).val());//遍历存入数组
    })
    //console.log("congzhelikaishi");
    //console.log(resAccount);
    //params['resAccount']=resAccount; //将数组存入json对象
    //console.log(resAccount);
    for (var i = 0; i < resAccount.length - 2; i += 2) {
        reload_wordcloudList.push({ name: resAccount[i], value: resAccount[i + 1] });
    }
    //console.log(wordCloudList);

    loadDataOption();
    dataOption.wordcloudList = reload_wordcloudList;
    docReady(worldCloudchartsInit(dataOption));
    //待修改
    $(".spinnerLoading").css("display", "none");

});

function loadDataOption() {
    dataOption.gridSize = Number($("#wordcloud-gridSize").val());
    dataOption.sizeRange = [
        Number($("#wordcloud-size-min").val()),
        Number($("#wordcloud-size-max").val()),
    ];
    dataOption.rotationRange = [
        Number($("#wordcloud-rotation-min").val()),
        Number($("#wordcloud-rotation-max").val()),
    ];
    dataOption.colorRGB = [
        Number($("#wordcloud-color-R").val()),
        Number($("#wordcloud-color-G").val()),
        Number($("#wordcloud-color-B").val()),
    ];
    dataOption.shakeRGB = [
        Number($("#wordcloud-colorShake-R").val()),
        Number($("#wordcloud-colorShake-G").val()),
        Number($("#wordcloud-colorShake-B").val()),
    ];
    dataOption.fontFamily = $("#fontFamily option:selected").val();
    dataOption.fontWeight = $("#fontWeight option:selected").val();
    dataOption.wordcloudShape = $("#wordcloudShape option:selected").val();
    console.log(dataOption);
}

getYujing(token, "2022-6-1", "2022-6-10");

// 舆情预警
function getYujing(token, starttime, endtime) {
    $.ajax({
        url: url + "getYujing", //请求地址
        type: "POST", //请求的格式
        dataType: "json",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            token: token,
            startTime: starttime,
            endTime: endtime,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) {
            //成功的回调函数

            console.log("预警");
            console.log(data);
        },
        error: function (e) {
            //失败的回调函数
            console.log(e);
        },
    });
}

$('#pill-myTab a').click(function (e) {
    e.preventDefault();
    $(this).tab('show');
    //其他操作
    showNews();
});

/* -------------------------------------------------------------------------- */

/*                               词云                                    */

/* -------------------------------------------------------------------------- */

function worldCloudchartsInit(dataOption) {
    var worldCloudcharts = echarts.init(document.getElementById("wordCloud"));
    var worldCloudoption = {
        title: {
            text: "",
            x: "center",
            textStyle: {
                fontSize: 23,
                color: "#FFFFFF",
            },
        },
        tooltip: {
            show: true,
        },
        toolbox: {
            show: true,
            feature: {
                dataView: { readOnly: false },
                saveAsImage: {},
            },
            top: 20,
        },
        series: [
            {
                name: "",
                type: "wordCloud",
                left: "center",
                top: "center",
                width: "100%",
                height: "700px",
                gridSize: dataOption.gridSize,
                sizeRange: dataOption.sizeRange,
                rotationRange: dataOption.rotationRange,

                shape: dataOption.wordcloudShape,

                autoSize: {
                    enable: true,
                    minSize: 6,
                },
                textStyle: {
                    fontFamily: dataOption.fontFamily,
                    fontWeight: dataOption.fontWeight,

                    color: function () {
                        var rgb =
                            "rgb(" +
                            [
                                Math.round(Math.random() * 2 * dataOption.shakeRGB[0]) -
                                dataOption.shakeRGB[0] +
                                dataOption.colorRGB[0],
                                Math.round(Math.random() * 2 * dataOption.shakeRGB[1]) -
                                dataOption.shakeRGB[1] +
                                dataOption.colorRGB[1],
                                Math.round(Math.random() * 2 * dataOption.shakeRGB[2]) -
                                dataOption.shakeRGB[2] +
                                dataOption.colorRGB[2],
                                // Math.round(Math.random() * 160) + 50,
                                // Math.round(Math.random() * 160),
                                // Math.round(Math.random() * 160) + 50
                            ].join(",") +
                            ")";
                        console.log(rgb);
                        return rgb;
                    },
                    emphasis: {
                        shadowBlur: 10,
                        shadowColor: "#333",
                    },
                },
                right: null,
                bottom: null,
                data: dataOption.wordcloudList,
            },
        ],
    };


    window.onresize = function () {
        worldCloudcharts.resize();
    };

    worldCloudcharts.setOption(worldCloudoption);
}
