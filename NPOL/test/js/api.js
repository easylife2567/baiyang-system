var url = '/yuqing-Toolkits/jsonNew.asmx/';

function timeComp(leftTime) {
    var m, s, ms;
    var time;
    m = Math.floor((leftTime / 1000 / 60) % 60);
    s = Math.floor((leftTime / 1000) % 60);
    ms = Math.floor(leftTime % 1000);

    if (m > 0) {
        time = m + 'm ' + s + 's ' + ms + 'ms ';
    } else if (s > 0) {
        time = s + 's ' + ms + 'ms ';
    } else {
        time = ms + 'ms ';
    }

    return time;
}

function loading(a) {
    $('.' + a + ' button').html('<div class="spinner-border" role="status"></div>');
    $('.' + a + ' button').css('pointer-events', 'none');
    $('.' + a + ' h3 span').html(
        '<div class="spinner-border" style="width: 1.5rem; height: 1.5rem;" role="status">'
    );
}

function compLoading(a) {
    $('.' + a + ' button').html('调用');
    $('.' + a + ' button').css('pointer-events', 'all');
}

// 初始化
jQuery(document).ready(function () {
    $('#UserName').val($.cookie('userName'));
    $('#PassWord').val($.cookie('PassWord'));
    $('.token').val(JSON.parse(localStorage.getItem('user')).token);
    var today = moment().format('YYYY-MM-DD');
    var startday = moment().subtract(7, 'days').format('YYYY-MM-DD');
    $('.oneday').val(today);
    $('.day').val(today);
    $('.endTime').val(today);
    $('.startTime').val(startday);
    $('.endDay').val(today);
    $('.startDay').val(startday);
    $('.MinuteHourDayMonth').val(2);
    $('.SpanNumber').val(1);
    $('.page').val(1);
    $('.number').val(5);
    $('.mediaList').val('微博,百度全网,百度新闻,百家号,知乎,今日头条,微信,抖音,快手,贴吧,豆瓣');
    $('.searchType').val(2);
    $('.mod').val(2);
    $('.keywords1').val('思政');
});

//login
function saveUserInfo() {
    var userName = $('#UserName').val();
    var PassWord = $('#PassWord').val();
    $.cookie('userName', userName, {
        expires: 7,
    }); // 存储一个带7天期限的 cookie
    $.cookie('PassWord', PassWord, {
        expires: 7,
    }); // 存储一个带7天期限的 cookie
}

$('.login button').click(() => {
    loading('login');
    var start = new Date().getTime();

    $.ajax({
        url: url + 'login', //提交登录的链接,contextpath=/yuqing-Toolkits
        type: 'post', //有post，get，put，delete等几种方式
        dataType: 'json',
        data: {
            UserName: $('#UserName').val(),
            PassWord: $('#PassWord').val(),
        },
        success: function (data) {
            //成功执行的方法
            var end = new Date().getTime();
            var leftTime = end - start;
            $('.login .time').html(timeComp(leftTime));
            if (data.code !== 0) {
                alert(data.message);
                $('.login p').html(data.message);
                return;
            }
            saveUserInfo(); //将登录信息放入 cookie
            // window.location.href = './register.html';//调转值主页面
            data.data.token = data.token;
            localStorage.setItem('user', JSON.stringify(data.data)); //把登录信息存入localStorage中
            console.log(data);
            $('.login p').html('登录成功');
            $('.login p').append(JSON.stringify(data));
            $('.token').val(JSON.parse(localStorage.getItem('user')).token);
            compLoading('login');
        }, //localStorage.getItem('user')取出用户信息
        error: function () {
            var end = new Date().getTime();
            var leftTime = end - start;
            $('.login .time').html(timeComp(leftTime) + '请求失败');
            alert('登录失败，请刷新重试！');
            compLoading('login');
        },
    });
});

// checkToken
$('.checkToken button').click(() => {
    var start = new Date().getTime();
    $.ajax({
        url: url + 'checkToken', //获取验证码,
        type: 'post',
        dataType: 'json',
        data: {
            token: $('.checkToken .token').val(),
        },
        success: function (data) {
            //成功执行的方法
            var end = new Date().getTime();
            var leftTime = end - start;
            $('.checkToken .time').html(timeComp(leftTime));

            $('.checkToken p').html('');
            if (data.data.code != 0) {
                $('.checkToken p').html('请重新登录');
                console.log('请重新登录1111111111111');
                alert('请重新登录');
            } else {
                $('.checkToken p').html('token验证成功<br>');
            }
            $('.checkToken p').append(JSON.stringify(data));
            console.log(data);
        },
        error: function () {
            var end = new Date().getTime();
            var leftTime = end - start;
            $('.checkToken .time').html(timeComp(leftTime) + '请求失败');
            console.log('请重新登录');
        },
    });
});

function apiTest(apiNmae, data) {
    loading(apiNmae);
    var start = new Date().getTime();
    $.ajax({
        url: url + apiNmae, //获取验证码,
        type: 'post',
        // async:false,
        dataType: 'json',
        data: data,
        success: function (data) {
            //成功执行的方法
            var end = new Date().getTime();
            var leftTime = end - start;
            $('.' + apiNmae + ' .time').html(timeComp(leftTime));
            $('.' + apiNmae + ' p').html(JSON.stringify(data));
            console.log(data);
            compLoading(apiNmae);
        },
        error: function () {
            var end = new Date().getTime();
            var leftTime = end - start;
            $('.' + apiNmae + ' .time').html(timeComp(leftTime) + '请求失败');
            console.log('请重新登录');
            compLoading(apiNmae);
        },
    });
}

// getWeekNumber
$('.getWeekNumber button').click(() => {
    var data = {
        token: $('.getWeekNumber .token').val(),
    };
    apiTest('getWeekNumber', data);
});

// getDayNumber
$('.getDayNumber button').click(() => {
    var data = {
        token: $('.getDayNumber .token').val(),
        day: $('.getDayNumber .day').val(),
    };
    apiTest('getDayNumber', data);
});

// getEachMediaNumber
$('.getEachMediaNumber button').click(() => {
    var data = {
        token: $('.getEachMediaNumber .token').val(),
        startTime: $('.getEachMediaNumber .startTime').val(),
        endTime: $('.getEachMediaNumber .endTime').val(),
    };
    apiTest('getEachMediaNumber', data);
});

// getOneDayAllInfoNumber
$('.getOneDayAllInfoNumber button').click(() => {
    var data = {
        token: $('.getOneDayAllInfoNumber .token').val(),
        oneday: $('.getOneDayAllInfoNumber .oneday').val(),
    };
    apiTest('getOneDayAllInfoNumber', data);
});

// getTodayAllInfoNumber
$('.getTodayAllInfoNumber button').click(() => {
    var data = {
        token: $('.getTodayAllInfoNumber .token').val(),
    };
    apiTest('getTodayAllInfoNumber', data);
});

// getTrendByTodayAndYestoday
$('.getTrendByTodayAndYestoday button').click(() => {
    var data = {
        token: $('.getTrendByTodayAndYestoday .token').val(),
        MinuteHourDayMonth: $('.getTrendByKeywords .MinuteHourDayMonth').val(),
        SpanNumber: $('.getTrendByKeywords .SpanNumber').val(),
    };
    apiTest('getTrendByTodayAndYestoday', data);
});

// getTrendByKeywords
$('.getTrendByKeywords button').click(() => {
    var data = {
        token: $('.getTrendByKeywords .token').val(),
        startTime: $('.getTrendByKeywords .startTime').val(),
        endTime: $('.getTrendByKeywords .endTime').val(),
        MinuteHourDayMonth: $('.getTrendByKeywords .MinuteHourDayMonth').val(),
        SpanNumber: $('.getTrendByKeywords .SpanNumber').val(),
        keywords: $('.getTrendByKeywords .keywords').val(),
    };
    apiTest('getTrendByKeywords', data);
});

// getTrendByTime
$('.getTrendByTime button').click(() => {
    var data = {
        token: $('.getTrendByTime .token').val(),
        startTime: $('.getTrendByTime .startTime').val(),
        endTime: $('.getTrendByTime .endTime').val(),
        MinuteHourDayMonth: $('.getTrendByTime .MinuteHourDayMonth').val(),
        SpanNumber: $('.getTrendByTime .SpanNumber').val(),
    };
    apiTest('getTrendByTime', data);
});

// getModMediaNumberByTime
$('.getModMediaNumberByTime button').click(() => {
    var data = {
        token: $('.getModMediaNumberByTime .token').val(),
        startTime: $('.getModMediaNumberByTime .startTime').val(),
        endTime: $('.getModMediaNumberByTime .endTime').val(),
        MinuteHourDayMonth: $('.getModMediaNumberByTime .MinuteHourDayMonth').val(),
        SpanNumber: $('.getModMediaNumberByTime .SpanNumber').val(),
    };
    apiTest('getModMediaNumberByTime', data);
});

// getModOneMediaNumberByTime
$('.getModOneMediaNumberByTime button').click(() => {
    var data = {
        token: $('.getModOneMediaNumberByTime .token').val(),
        startTime: $('.getModOneMediaNumberByTime .startTime').val(),
        endTime: $('.getModOneMediaNumberByTime .endTime').val(),
        emotion: $('.getModOneMediaNumberByTime .emotion').val(),
    };
    apiTest('getModOneMediaNumberByTime', data);
});

// getModSpanTimeMediaInfo
$('.getModSpanTimeMediaInfo button').click(() => {
    var data = {
        token: $('.getModSpanTimeMediaInfo .token').val(),
        startTime: $('.getModSpanTimeMediaInfo .startTime').val(),
        endTime: $('.getModSpanTimeMediaInfo .endTime').val(),
        emotion: $('.getModSpanTimeMediaInfo .emotion').val(),
        media: $('.getModSpanTimeMediaInfo .media').val(),
        page: $('.getModSpanTimeMediaInfo .page').val(),
        number: $('.getModSpanTimeMediaInfo .number').val(),
    };
    apiTest('getModSpanTimeMediaInfo', data);
});

// getModTrendByTime
$('.getModTrendByTime button').click(() => {
    var data = {
        token: $('.getModTrendByTime .token').val(),
        startTime: $('.getModTrendByTime .startTime').val(),
        endTime: $('.getModTrendByTime .endTime').val(),
        MinuteHourDayMonth: $('.getModTrendByTime .MinuteHourDayMonth').val(),
        SpanNumber: $('.getModTrendByTime .SpanNumber').val(),
    };
    apiTest('getModTrendByTime', data);
});

// getSpanTimeMediaInfo
$('.getSpanTimeMediaInfo button').click(() => {
    var data = {
        token: $('.getSpanTimeMediaInfo .token').val(),
        startDay: $('.getSpanTimeMediaInfo .startDay').val(),
        endDay: $('.getSpanTimeMediaInfo .endDay').val(),
        page: $('.getSpanTimeMediaInfo .page').val(),
        number: $('.getSpanTimeMediaInfo .number').val(),
    };
    apiTest('getSpanTimeMediaInfo', data);
});

// getSpanTimeSelectMediaInfo
$('.getSpanTimeSelectMediaInfo button').click(() => {
    var data = {
        token: $('.getSpanTimeSelectMediaInfo .token').val(),
        startDay: $('.getSpanTimeSelectMediaInfo .startDay').val(),
        endDay: $('.getSpanTimeSelectMediaInfo .endDay').val(),
        page: $('.getSpanTimeSelectMediaInfo .page').val(),
        number: $('.getSpanTimeSelectMediaInfo .number').val(),
        media: $('.getSpanTimeSelectMediaInfo .media').val(),
    };
    apiTest('getSpanTimeSelectMediaInfo', data);
});

// getSpanTimeSelectMediaInfo
$('.getSpanTimeTodayAllInfoNumber button').click(() => {
    var data = {
        token: $('.getSpanTimeTodayAllInfoNumber .token').val(),
        startTime: $('.getSpanTimeTodayAllInfoNumber .startTime').val(),
        endTime: $('.getSpanTimeTodayAllInfoNumber .endTime').val(),
    };
    apiTest('getSpanTimeTodayAllInfoNumber', data);
});

// getSpanTimeTop10MediaInfo
$('.getSpanTimeTop10MediaInfo button').click(() => {
    var data = {
        token: $('.getSpanTimeTop10MediaInfo .token').val(),
        startTime: $('.getSpanTimeTop10MediaInfo .startTime').val(),
        endTime: $('.getSpanTimeTop10MediaInfo .endTime').val(),
    };
    apiTest('getSpanTimeTop10MediaInfo', data);
});

// getSpanTimeTop10MediaInfo
$('.multiSearch button').click(() => {
    var data = {
        token: $('.multiSearch .token').val(),
        keywords1: $('.multiSearch .keywords1').val(),
        keywords2: $('.multiSearch .keywords2').val(),
        searchType: $('.multiSearch .searchType').val(),
        startTime: $('.multiSearch .startTime').val(),
        endTime: $('.multiSearch .endTime').val(),
        mediaList: $('.multiSearch .mediaList').val(),
        mod: $('.multiSearch .mod').val(),
        domain: $('.multiSearch .domain').val(),
        page: $('.multiSearch .page').val(),
        number: $('.multiSearch .number').val(),
    };
    console.log(data);
    apiTest('multiSearch', data);
});
