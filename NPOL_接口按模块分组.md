# NPOL 接口按模块分组

生成依据：
- 接口总表：[NPOL_接口梳理.xlsx](/Users/easylife/Project/白杨舆情系统/NPOL_接口梳理.xlsx)
- 扫描范围：`NPOL` 项目中的业务 `js/html`
- 说明：以下按业务模块整理，接口名保留代码中的实际调用路径；个别下载类接口为运行时返回 URL，已单独标注

## 1. 登录与注册

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/login.html`
- `/Users/easylife/Project/白杨舆情系统/NPOL/register.html`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/js/public.js`

接口：
- `GET /yuqing-Toolkits-New/jsonnew.asmx/getImageCode?token=12`
- `POST /yuqing-Toolkits-New/jsonnew.asmx/getImageCode`
- `POST /yuqing-Toolkits-New/jsonnew.asmx/login`
- `POST /yuqing-Toolkits-New/jsonnew.asmx/phoneLogin`
- `POST /yuqing-Toolkits-New/jsonnew.asmx/registerUser`
- `POST /yuqing-Toolkits-New/jsonnew.asmx/sendSMS`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/login`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/checkToken`

## 2. 总览 Overview

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/overView/js/overView_function.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/overView/js/daily_function.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/overView/js/emotion.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/overView/js/emotion_function.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getDayNumber`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getWeekNumber`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getOneDayAllInfoNumber`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getEachMediaNumber`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getSpanTimeTop10MediaInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getTrendByKeywords`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getTrendByTodayAndYestoday`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getMesgList`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getYujing`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getYujingZhongda`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getSpanTimeMediaInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getTrendByTime`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getModMediaNumberByTime`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getModTrendByTime`

## 3. 分析 Analysis

### 3.1 账号分析

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/analysis/js/account_function.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getActiveUserInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getActiveAllUserInfoByTimeSpan`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getActiveUserInfoById`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getActiveUserPaperInfoById`

### 3.2 媒体分析

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/analysis/js/report_count_function.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/analysis/js/report_function.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getMediaList`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getMediaOnedayAndSortByTime`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getMediaAndSortByPageRank`

### 3.3 话题分析

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/analysis/js/topic_function.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/analysis/js/topic_list_function.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/analysis/js/wordcloud.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicAdd`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicDelete`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicModify`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicView`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicViewByName`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicViewBytopicName`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicViewPaperInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/SearchAndGenWordsCloud`

### 3.4 趋势分析

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/allTrend/js/allTrend_function.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getTaishigangzhiTotalMediaTrendBytime`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getTaishigangzhiEachMediaTrendBytime`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getTaishigangzhiTotalModTrendByTime`

## 4. 预警 Warning

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/analysis/js/warning_function.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/analysis/js/wordcloud.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/overView/js/overView_function.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getYujing`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getYujingNextPage`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getYujingZhongda`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getYujingZhongdaNextPage`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getMesgList`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/sendSMSList`

## 5. 搜索 Search

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/search/js/search.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/multiSearch`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/searchKnowledgeMapData`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/DownloadDataAfterSearchCSV`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicAddAllSearchPaperToTopic`

## 6. 关键词维护

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/keywords_function.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/keywords_maintenance.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getCurrentDanwei`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/viewKeyWords`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/addKeyWords`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/delKeyWords`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/modifyKeyWords`

## 7. 用户管理

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/userManage.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/userman_new.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/adjustUserInfo.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/关键词维护修改/moreFunction/js/userManage.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/addUser`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/delUserById`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getUserInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getUserInfoByUserName`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/viewAllUser`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/viewTotalUser`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/updateUserInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/modifyPermission`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/modifyPwd`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/reSetPwd`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/registerUser`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getDanweiList`

## 8. 单位管理

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/danweiManage.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/danwei_new.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/js/public.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/addDanwei`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/deleteDanweiById`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/modifyDanweiByID`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/viewAllDanwei`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/viewTotalDanwei`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getDanweiList`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/changeDanwei`

## 9. 追踪与收藏

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/trace_collection_function.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/js/public.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getTraceInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getCollectionInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TraceInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/CollectionInfo`

## 10. 公共数据与文章详情

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/js/public.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getMediaInfoById`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getEachdaySpanTimeMediaInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/getSpanTimeSelectMediaInfo`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicViewAllName`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicAddMultiPaperToTopic`
- `POST /yuqing-Toolkits-New/jsonNew.asmx/TopicAddOnePaperToTopic`

## 11. 下载与导出

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/date_download.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/moreFunction/js/search_download.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/assets/search/js/search.js`

接口：
- `POST /yuqing-Toolkits-New/jsonNew.asmx/DownloadDataAfterSearchCSV`
- `POST data.data.downloadUrlDownloadDataByCSV`

说明：
- `data.data.downloadUrlDownloadDataByCSV` 不是固定接口名，而是后端返回的运行时下载地址，代码中再二次发起下载请求

## 12. 历史目录：关键词维护修改

来源文件：
- `/Users/easylife/Project/白杨舆情系统/NPOL/关键词维护修改/moreFunction/js/bigEventKewords.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/关键词维护修改/moreFunction/js/topKeyword.js`
- `/Users/easylife/Project/白杨舆情系统/NPOL/关键词维护修改/moreFunction/js/warningKeyword.js`

接口：
- `POST /yuqing-toolkits/jsonnew.asmx/addKeyWords`
- `POST /yuqing-toolkits/jsonnew.asmx/delKeyWords`
- `POST /yuqing-toolkits/jsonnew.asmx/modifyKeyWords`
- `POST /yuqing-toolkits/jsonnew.asmx/viewKeyWords`

说明：
- 这部分属于旧目录下的关键词维护实现
- 基础路径是 `/yuqing-toolkits/jsonnew.asmx/`，与主项目当前 `/yuqing-Toolkits-New/jsonNew.asmx/` 不同，后续如继续维护建议统一

## 13. 总结

按当前代码扫描结果，`NPOL` 的接口可以大致归成：
- 登录与注册
- 总览
- 分析
- 预警
- 搜索
- 关键词维护
- 用户管理
- 单位管理
- 追踪与收藏
- 公共数据与详情
- 下载与导出
- 历史旧目录接口

如果后续你要继续升级到 `NPOLv2.0`，最值得优先整理的是这几组：
- 登录与注册
- 总览
- 分析
- 预警
- 搜索
- 关键词维护

它们最直接影响核心业务页面迁移。
