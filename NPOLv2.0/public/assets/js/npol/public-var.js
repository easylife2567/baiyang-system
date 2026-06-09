"use strict";

// 今日舆情参数
var token = "";
var url_1 = "";
var dateSetPub = "";
var url_2 = "/yuqing-Toolkits-New/jsonNew.asmx/";
var url = url_2;
window.NPOL_ASSET_BASE = "../assets/";
window.NPOL_PAGE_MODE = "standalone";

// 用户信息
var userData;
//用户名
var userName = "";
// 单位名
var unitName = "";
var defaultUnit = "";
//单位列表
var unitLists = [];

// 初始化页面和每页新闻数量
var page = 1; //当前页面，初始为1
var newsNum = 10; //每页条数，初始为10
var nowListMaxlength; //当前页面最大列表长度
var media = ""; //默认为不选择特定媒体
var totalNews = 0; //新闻数量
//# sourceMappingURL=public-var.js.map
