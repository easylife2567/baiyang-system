/* -------------------------------------------------------------------------- */

/*                                  关系环图                                   */

/* -------------------------------------------------------------------------- */
function echartsRelationCircularInit(graph) {
    var $echartsRelationCircularChart = document.querySelector('#guanxihuantu');
    if ($echartsRelationCircularChart){
        var RelationCircularOption = utils.getData($echartsRelationCircularChart, 'options');
        var chart = window.echarts.init($echartsRelationCircularChart);
        
        chart.hideLoading();
        nodes = graph.data[0];
        links = graph.data[1];
        categories = graph.data[2];

        var getDefaultOptions = function getDefaultOptions(){
            return{
                title: {},
                tooltip: {},
                legend: [{
                    data: categories.map(function (a) {
                        return a.name;
                    })
                }],
                animationDurationUpdate: 1500,
                animationEasingUpdate: 'quinticInOut',
                series: [{
                    color:[ '#f89588',
                        '#76da91',
                        '#f8cb7f',
                        '#63b2ee',
                        '#7cd6cf',
                        '#7898e1',
                    ],
                    name: '关键词',
                    type: 'graph',
                    layout: 'circular',
                    circular: {
                        rotateLabel: true
                    },
                    data: nodes,
                    links: links,
                    categories: categories,
                    roam: true,
                    label: {
                        show: true,
                        position: 'right',
                        formatter: '{b}'
                    },
                    lineStyle: {
                        color: 'source',
                        curveness: 0.3
                    }
                }]
            }
        };
        echartSetOption(chart, RelationCircularOption, getDefaultOptions); //- set chart radius on window resize

        // utils.resize(function () {
        //     if (window.innerWidth < 530) {
        //         chart.setOption({
        //             series: [{
        //                 radius: '45%'
        //             }]
        //         });
        //     } else {
        //         chart.setOption({
        //             series: [{
        //                 radius: '60%'
        //             }]
        //         });
        //     }
        // });
    }
}

