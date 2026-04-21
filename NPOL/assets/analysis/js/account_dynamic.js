//初始化
var TimeSpan = 3;
page = 1;
newsNum =10;
// 生成用户表

test(token);
getActiveUserInfo(TimeSpan);

// 用户列表点击
$(document).on("click", ".accountClick", function () { //执行操作 
    var Id = $(this).attr("tag");
    getActiveUserInfoById(Id);
});

// 新闻列表容器初始化
accountInfoInit();

// test(token, 4, 1, 10);

getActiveAllUserInfoByTimeSpan(token, TimeSpan, page, newsNum);
//时间选择
$("#timeSpanSelect").click(()=>{
    if(TimeSpan != $("#timeSpanSelect  option:selected").val()){
        TimeSpan = $("#timeSpanSelect  option:selected").val();
        getActiveUserInfo(TimeSpan);
        page = 1;
        getActiveAllUserInfoByTimeSpan(token, TimeSpan, page, newsNum);
    }
})