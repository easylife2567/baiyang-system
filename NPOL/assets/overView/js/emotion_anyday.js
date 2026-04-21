// 初始化开始时间和结束时间，默认一周
var rangeStar = moment().subtract(7, "days").format("YYYY-MM-DD");
var rangeOff = moment().format("YYYY-MM-DD");
var dayOrAnyday = 0;


//获取新闻列表的数据
emotion = 2;//默认为2，全部
media = "";//默认为空，全部


getModMediaNumberByTime(token,rangeStar,rangeOff);
getModTrendByTime(token,rangeStar,rangeOff,2,1);

// 新闻列表容器初始化
newsListInit();
dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);

// 设置时间选择器
document.getElementById("CRMDateRange").flatpickr({
    mode: "range",
    disableMobile: true,
    defaultDate: [rangeStar, rangeOff],
    // 当时间选择器关闭时加载数据
    onClose: function (dateObj, dateStr, instance) {
        var rangeStar = dateStr.slice(0, 10);
        var rangeOff = dateStr.slice(13,);
        // 更新时间记录器，用于reload新闻数据
        startRecord = rangeStar;
        endRecord = rangeOff;
        page = 1;
        getModMediaNumberByTime(token,rangeStar,rangeOff);
        getModTrendByTime(token,rangeStar,rangeOff,2,1);
        dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
    },
})