// 初始化开始时间和结束时间，默认12小时
var rangeStar = moment().subtract(12, "hours").format("YYYY-MM-DD HH:mm");
var rangeOff = moment().format("YYYY-MM-DD HH:mm");
var emotionTimeClick = 12
var dayOrAnyday = 1;

//获取新闻列表的数据
page = 1;
emotion = 2;//默认为2，全部
media = "";//默认为空，全部

// 初始化图像
getModMediaNumberByTime(token,rangeStar,rangeOff);
// getModTrendByTimeToday(token,rangeStar,rangeOff,1,1);
getModTrendByTimeToday(token, 12, "hours", 1, 1);

// 新闻列表容器初始化
newsListInit();

dataNewsList(token, rangeStar, rangeOff, emotion, media, page, newsNum);
// 时间选择
$("#inlineRadio1").click(function () {
    getModTrendByTimeToday(token, 6, "hours", 0, 30);
    emotionTimeClick=6
})
$("#inlineRadio2").click(function () {
    getModTrendByTimeToday(token, 12, "hours", 1, 1);
    emotionTimeClick=12
})
$("#inlineRadio3").click(function () {
    getModTrendByTimeToday(token, 24, "hours", 1, 2);
    emotionTimeClick=24
    // console.log("正使用更大时间尺度测试中")
    // chartAndListsGen(token, 24, "days", 2, 2);//测试用例
})