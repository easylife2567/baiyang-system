var startTime = moment().subtract(7, "days").format("YYYY-MM-DD");
var endTime = moment().format("YYYY-MM-DD");

getMediaAndSortByPageRank(startTime, endTime);
// 设置时间选择器
document.getElementById("CRMDateRange").flatpickr({
  mode: "range",
  disableMobile: true,
  defaultDate: [startTime, endTime],
  // 当时间选择器关闭时加载数据
  onClose: function (dateObj, dateStr, instance) {
    startTime = dateStr.slice(0, 10);
    endTime = dateStr.slice(13);
    getMediaAndSortByPageRank(startTime, endTime);
  },
});

// 刷新
$(document).on("click", "#reloadnewlists", function () {
  getMediaAndSortByPageRank(startTime, endTime);
});

// 下载
document.getElementById("report_rank_list").onclick = () => {
  console.log("report_rank_list");
  downloadFromLocal_list();
};
