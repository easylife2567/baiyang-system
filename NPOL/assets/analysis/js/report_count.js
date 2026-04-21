//初始化时间，默认今天
var oneday = moment().format("YYYY-MM-DD");

// 设置时间选择器
document.getElementById("datepicker").flatpickr({
  disableMobile: true,
  defaultDate: oneday,
  // 当时间选择器关闭时加载数据
  onClose: function (dateObj, dateStr, instance) {
    oneday = dateStr;
    console.log(oneday);
    getOnedayMediaAndSortByTime();
  },
});

getOnedayMediaAndSortByTime();
