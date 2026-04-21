// 获取某天各媒体报道新闻的数量
function getOnedayMediaAndSortByTime() {
    $.ajax({
        url: url + 'getMediaOnedayAndSortByTime', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "startTime": oneday,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数
            genMediaList(data.data);

            


            // docReady(echartsPieChartInitMedia(mediaName));
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}

// 生成媒体报道数量列表
function genMediaList(data) {
    $("#media_count_list").html("");
    var mediaNum = 0;
    var mediaName = [];
    var mediaData = [];
    // var othermediaNum = 0;//其他媒体报道总数
    var j = 0; 
    for (let i = 0; i < data.length; i++) {
        // console.log(data[i])
        if(j < 12){
            if(data[i].Key == "空"){
                // mediaName.push("未知媒体");
                // mediaData.push(data[i].Value);
                
            }else{
                mediaName.push(data[i].Key);
                mediaData.push(data[i].Value);
                j++;
            }
        }else{
            // othermediaNum += data[i].Value;
        }

        mediaNum += 1;
        var nameOfMedia=data[i].Key;
        if(data[i].Key == "空"){
            nameOfMedia="未知媒体";
        }
        var item = "<div class=\"d-flex flex-between-center rounded-3 bg-light p-3 mb-2\"><a class=\"mediaName\" href=\"#!\"><h6 class=\"mb-0\"><span class=\"fas fa-circle fs--1 me-3 text-primary\"></span>" + nameOfMedia + "</h6></a><a class=\"fs--2 text-900 mb-0\" href=\"#!\">" + data[i].Value + "</a></div>";
        $("#media_count_list").append(item);
    }

    // mediaName.push("其他媒体");
    // mediaData.push(othermediaNum);
    console.log(mediaName)
    console.log(mediaData)
    docReady(echartsHorizontalBarChartInit(mediaName,mediaData))
    $("#mediaNum").html(mediaNum+"家媒体")
}

// 列表操作
// var options = {
//     valueNames: ["news", "count", "platform"],

// }

// var hackerList = new List('hacker-list', options);

// hackerList.clear();

// hackerList.clear()

// 监听点击
$(document).on('click',".mediaName",function(){
    console.log($(this).text())
    $("#mediaChoice").html($(this).text())
    getMediaList($(this).text())
})


function getMediaList(mediaName){

    if(mediaName == "未知媒体"){
        mediaName = "空";
    }
    $.ajax({
        url: url + 'getMediaList', //请求地址
        type: 'POST', //请求的格式
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        data: {
            "token": token,
            "mediaName": mediaName,
        }, //请求的数据
        dataType: "json", //返回的数据格式
        success: function (data) { //成功的回调函数
            $(".list").html("")
            var reportList = data.data;
            var url;
            var reportClassNum = 0;
            for(let i = 0; i< reportList.length; i++){
                reportClassNum += 1;
                if(reportList[i][3] == "今日头条检索"){
                    url = "https://so.toutiao.com" + reportList[i][2];
                }else{
                    url = reportList[i][2];
                }

                $(".list").append(" <tr><td class=\"news\"><a target=\"_blank\" href=\""+url+"\">"+reportList[i][0]+"</a></td><td class=\"count\">"+reportList[i][1]+"</td><td class=\"platform\">"+reportList[i][3]+"</td></tr>")

                // hackerList.add({news:reportList[i][0],count:reportList[i][1],platform:reportList[i][3]})
            }

            $("#reportClassNum").html(reportClassNum + "篇报道")
            // console.log(hackerList.size())
            // hackerList.update();
            // hackerList.reIndex();
        }, error: function (e) { //失败的回调函数
            console.log(e);
        }
    });
}





/* -------------------------------------------------------------------------- */

/*                            各媒体数量分布                                   */

/* -------------------------------------------------------------------------- */

// var echartsPieChartInit1 = 
function echartsPieChartInitMedia(data) {
    var $pieChartEl = document.querySelector('.echart-pie-chart-example-medianum');

    if ($pieChartEl) {
        // Get options from data attribute
        var userOptions = utils.getData($pieChartEl, 'options');
        var chart = window.echarts.init($pieChartEl);

        var getDefaultOptions = function getDefaultOptions() {
            return {
                legend: {

                    left: 'center',
                    data: ['微博', '知乎', '百度全网', '百度新闻', '百家号', '百度贴吧', '微信', '豆瓣', '抖音', '快手', '今日头条', 'B站']

                },
                toolbox: {
                    show: true,
                    feature: {

                      dataView: { readOnly: false },
                      saveAsImage: {},
                    },
                    top : 20
                  },
                title: {
                    text: '各媒体分布占比',
                    left: 'center',
                    top: 'bottom',
                },
                series: [{
                    type: 'pie',
                    radius: window.innerWidth < 530 ? '35%' : '55%',
                    label: {
                        color: utils.getGrays()['700']
                    },
                    center: ['50%', '50%'],
                    data: [{
                        value: data['快手'],
                        name: '快手',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().warning, 1)
                        }
                    }, {
                        value: data['百度全网'],
                        name: '百度全网',
                        itemStyle: {
                            color: utils.getColor('primary')
                        }
                    }, {
                        value: data['百度新闻'],
                        name: '百度新闻',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().primary, 0.8)
                        }
                    }, {
                        value: data['百家号'],
                        name: '百家号',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().primary, 0.6)
                        }
                    }, {
                        value: data['贴吧'],
                        name: '贴吧',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().info, 0.6)
                        }
                    }, {
                        value: data['微博'],
                        name: '微博',
                        itemStyle: {
                            color: utils.getColor('danger'),
                        }
                    }, {
                        value: data['今日头条'],
                        name: '今日头条',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().danger, 0.8),
                        }
                    }, {
                        value: data['B站'],
                        name: 'B站',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().danger, 0.6),
                        }
                    }, {
                        value: data['微信'],
                        name: '微信',
                        itemStyle: {
                            color: utils.getColor('success'),
                        }
                    }, {
                        value: data['豆瓣'],
                        name: '豆瓣',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().success, 0.8),
                        }
                    }, {
                        value: data['抖音'],
                        name: '抖音',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().dark, 0.8),
                        }
                    }, {
                        value: data['谷歌全网'],
                        name: '谷歌全网',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().warning, 0.8),
                        }
                    }, {
                        value: data['谷歌新闻'],
                        name: '谷歌新闻',
                        itemStyle: {
                            color: utils.rgbaColor(utils.getColors().info, 0.8),
                        }
                    }],

                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: utils.rgbaColor(utils.getGrays()['600'], 0.5)
                        }
                    }
                }],
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)',
                    padding: [7, 10],
                    backgroundColor: utils.getGrays()['100'],
                    borderColor: utils.getGrays()['300'],
                    textStyle: {
                        color: utils.getColors().dark
                    },
                    borderWidth: 1,
                    transitionDuration: 0,
                    axisPointer: {
                        type: 'none'
                    }
                }
            };
        };

        echartSetOption(chart, userOptions, getDefaultOptions); //- set chart radius on window resize

        utils.resize(function () {
            if (window.innerWidth < 530) {
                chart.setOption({
                    series: [{
                        radius: '45%'
                    }]
                });
            } else {
                chart.setOption({
                    series: [{
                        radius: '60%'
                    }]
                });
            }
        });
    }
};
/* -------------------------------------------------------------------------- */

/*                       Echarts Horizontal Bar Chart                         */

/* -------------------------------------------------------------------------- */


function echartsHorizontalBarChartInit(mediaName,MeidaData) {
    var $horizontalBarChartEl = document.querySelector('.echart-horizontal-bar-chart-example');
  
    if ($horizontalBarChartEl) {
      // Get options from data attribute
      var userOptions = utils.getData($horizontalBarChartEl, 'options');
      var chart = window.echarts.init($horizontalBarChartEl);
      var months = mediaName;
      var data = MeidaData;
  
      var getDefaultOptions = function getDefaultOptions() {
        return {
          tooltip: {
            trigger: 'axis',
            padding: [7, 10],
            backgroundColor: utils.getGrays()['100'],
            borderColor: utils.getGrays()['300'],
            textStyle: {
              color: utils.getColors().dark
            },
            borderWidth: 1,
            formatter: tooltipFormatter,
            transitionDuration: 0,
            axisPointer: {
              type: 'none'
            }
          },
          xAxis: {
            type: 'value',
            boundaryGap: false,
            axisLine: {
              show: true,
              lineStyle: {
                color: utils.getGrays()['300']
              }
            },
            axisTick: {
              show: true
            },
            axisLabel: {
              color: utils.getGrays()['500']
            },
            splitLine: {
              show: false
            },
            min: 0
          },
          yAxis: {
            type: 'category',
            data: months,
            inverse:true,
            boundaryGap: true,
            axisLabel: {
                
              show: true,
              color: utils.getGrays()['500'],
              showMaxLabel:true,
              margin: 10,

              
            },
            splitLine: {
              show: true,
              lineStyle: {
                color: utils.getGrays()['200']
              }
            },
            axisTick: {
              show: false
            },
            axisLine: {
              lineStyle: {
                color: utils.getGrays()['300']
              }
            }
          },
          series: [{
            type: 'bar',
            name: 'Total',
            data: data,
            lineStyle: {
              color: utils.getColor('primary')
            },
            itemStyle: {
              color: utils.getColor('primary'),
              barBorderRadius: [0, 3, 3, 0]
            },
            label:{
                show:true,
            },
            showSymbol: false,
            symbol: 'circle',
            smooth: false,
            hoverAnimation: true
          }],
          grid: {
            right: '3%',
            left: '10%',
            bottom: '10%',
            top: '5%'
          }
        };
      };
  
      echartSetOption(chart, userOptions, getDefaultOptions);
    }
  };