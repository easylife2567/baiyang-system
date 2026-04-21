// 初始化开始时间和结束时间，默认一周
var rangeStar = moment().subtract(7, "days").format("YYYY-MM-DD");
var rangeOff = moment().format("YYYY-MM-DD");


console.log("收藏收藏收藏收藏收藏收藏收藏")
// 设置时间选择器
document.getElementById("CRMDateRange").flatpickr({
    mode: "range",
    disableMobile: true,
    defaultDate: [rangeStar, rangeOff],
    // 当时间选择器关闭时加载数据
    onClose: function (dateObj, dateStr, instance) {
        var rangeStar = dateStr.slice(0, 10);
        var rangeOff = dateStr.slice(13,);
        // // 更新时间记录器，用于reload新闻数据
        // startRecord = rangeStar;
        // endRecord = rangeOff;
        page = 1;
        CollectedList(token, rangeStar, rangeOff, page, newsNum);
    },
})


// 新闻列表容器初始化
newsListInit_diy(
    function () {
        // 上一页
        $("#previousPage").click(() => {
            if (page > 1) {
                page = page - 1;
                if (page == 1) {
                    $("#previousPage").attr("disabled", "disabled");
                }
                CollectedList(token, rangeStar, rangeOff, page, newsNum);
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
            console.log(page);
            CollectedList(token, rangeStar, rangeOff, page, newsNum);

            // 刷新
            $("#reloadnewlists").click(() => {
                CollectedList(token, rangeStar, rangeOff, page, newsNum);
            })
        })

    }
);

CollectedList(token, rangeStar, rangeOff, page, newsNum)