function CollectedList(token, starttime, endtime, page, newsNum){
    $.ajax({
        url: url + 'getCollectionInfo', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startDay": starttime,
            "endDay": endtime,
            "page": page,
            "number": newsNum
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数
            console.log("获取信息成功：", data);
            totalNews = data.data.total;
            dataInit(data.data.listNews, totalNews);

        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    })
}

function getTraceInfo(token, starttime, endtime, page, newsNum){
    $.ajax({
        url: url + 'getTraceInfo', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startDay": starttime,
            "endDay": endtime,
            "page": page,
            "number": newsNum
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数
            console.log("获取信息成功：", data);
            totalNews = data.data.total;
            dataInit(data.data.listNews, totalNews);

        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    })
}