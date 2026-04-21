// 初始化开始时间和结束时间，默认一周
var rangeStar = moment().subtract(7, "days").format("YYYY-MM-DD");
var rangeOff = moment().format("YYYY-MM-DD");

var sendcode;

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
        getMesgLists(token, rangeStar, rangeOff);
    },
})

getMesgLists(token, rangeStar, rangeOff);


$(document).on("click","#sendButton",function(){
    console.log("aaaaaa");
    var phone = $("#phoneNumber").val();
    if(phone == ""){
        $("#sendState").addClass("text-danger");
        $("#sendState").html("请输入电话号码");
    }else{
        var content = $(this).parent().parent().parent().children("textarea").text();
    
        $(this).parent().children("#sendState").removeClass("text-success");
        $(this).parent().children("#sendState").removeClass("text-danger");
        $(this).parent().children("#sendState").html("发送中");

        sendSMSList(token, content, phone,()=>{
            if(sendcode == 0){
                $(this).parent().children("#sendState").html("发送成功");
                $(this).parent().children("#sendState").addClass("text-success");
            }else{
                $(this).parent().children("#sendState").html("发送失败");
                $(this).parent().children("#sendState").addClass("text-danger");
            }
        });
    }


})