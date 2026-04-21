//初始化
page = 1;
number = 10;

// 
var todayDate = moment().add(1, "days").format("YYYY-MM-DD");
var yesterdayDate = moment().format("YYYY-MM-DD");
console.log("-------------------------------------")
console.log(moment(yesterdayDate).year())

// 新闻列表容器初始化
newsListInit_diy(
function(){
            // 上一页
            $("#previousPage").click(() => {
                if (page > 1) {
                    page = page - 1;
                    if (page == 1) {
                        $("#previousPage").attr("disabled", "disabled");
                    }
                    getYujingZhongdaNextPage();
                }
            })
                    // 下一页
                    $("#nextPage").click(() => {
                        if ((page + 1) * newsNum <= totalNews+newsNum) {
                            page = page + 1;
                            if (page * newsNum >= totalNews) {
                                $("#nextPage").attr("disabled", "disabled");
                            }
                        }
                        $("#previousPage").removeAttr("disabled");
                        getYujingZhongdaNextPage();
                
                        // 刷新
                        $("#reloadnewlists").click(() => {
                            getYujingZhongdaNextPage();
                        })
                    })
    
}
);


// 设置时间选择器
document.getElementById("CRMDateRange").flatpickr({
    mode: "range",
    disableMobile: true,
    defaultDate: [yesterdayDate, todayDate],
    // 当时间选择器关闭时加载数据
    onClose: function (dateObj, dateStr, instance) {
        var rangeStar = dateStr.slice(0, 10);
        var rangeOff = dateStr.slice(13,);
        // // 更新时间记录器，用于reload新闻数据
        // startRecord = rangeStar;
        // endRecord = rangeOff;

        //舆情预警
        page = 1;
        getYujingZhongda(token, rangeStar, rangeOff,getYujingZhongdaNextPage());

    },
})


//舆情预警
getYujingZhongda(token, yesterdayDate, todayDate,getYujingZhongdaNextPage());
