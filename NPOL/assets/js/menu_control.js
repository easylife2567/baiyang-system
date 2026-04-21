// name: "板块名称",
// type: 1,0：分栏，1：一级菜单，2：二级菜单
// icon: "fa-home",
// path: "overview",
// authority: 0,
// expanded:是否初始展开，默认true
// active: 是否初始高亮
const options = {
  menus: [
    // 舆情速览
    {
      name: "舆情速览",
      type: 0,
      children: [
        {
          name: "舆情总览",
          type: 1,
          icon: "fas fa-home",
          path: "overview",
          authority: 0,
        },
        // 每日舆情
        {
          name: "每日舆情",
          type: 1,
          icon: "fas fa-home",
          expanded: true,
          authority: 0,
          children: [
            {
              name: "正负面舆情",
              active: true,
              path: "media-emotion-day",
              type: 2,
              authority: 0,
            },
            {
              name: "每日舆情",
              path: "today",
              type: 2,
              authority: 0,
            },
            {
              name: "趋势与占比",
              path: "anyday",
              type: 2,
              authority: 0,
            },
          ],
        },
        // 情感倾向
        {
          name: "情感倾向",
          type: 1,
          icon: "fas fa-grin",
          authority: 0,
          children: [
            {
              name: "今日情感分析",
              path: "e-today",
              type: 2,
              authority: 0,
            },
            {
              name: "任意时间段情感分析",
              path: "e-anyday",
              type: 2,
              authority: 0,
            },
          ],
        },
      ],
    },
    // 分类查询
    {
      name: "分类查询",
      type: 0,
      children: [
        {
          name: "舆情搜索",
          type: 1,
          icon: "fas fa-search",
          path: "search",
          authority: 0,
        },
        {
          name: "媒体分类",
          type: 1,
          icon: "fas fa-file-alt",
          path: "media",
          authority: 0,
        },
        {
          name: "地区分布",
          type: 1,
          icon: "fas fa-globe-asia",
          path: "region",
          authority: 0,
        },
      ],
    },
    // 舆情分析
    {
      name: "舆情分析",
      type: 0,
      children: [
        // 媒体分析
        {
          name: "媒体分析",
          type: 1,
          icon: "fas fa-calendar-day",
          authority: 0,
          children: [
            {
              name: "媒体报道量",
              type: 2,
              path: "report-count",
              authority: 0,
            },
            {
              name: "重点媒体报道",
              type: 2,
              path: "report-rank",
              authority: 0,
            },
          ],
        },
        //话题分析
        {
          name: "话题分析",
          type: 1,
          icon: "fas fa-list-alt",
          authority: 0,
          children: [
            {
              name: "关键词词云",
              type: 2,
              path: "wordcloud",
              authority: 0,
            },
            {
              name: "话题抽取",
              type: 2,
              path: "topic-link",
              authority: 0,
            },
            {
              name: "话题列表",
              type: 2,
              path: "issue-list",
              authority: 0,
            },
            {
              name: "话题设置",
              type: 2,
              path: "issue",
              authority: 0,
            },
            {
              name: "话题搜索",
              type: 2,
              path: "topic-search",
              authority: 0,
            },
          ],
        },

        //态势感知
        {
          name: "态势感知",
          type: 1,
          icon: "fas fa-chart-line",
          authority: 0,
          children: [
            {
              name: "总体趋势分析",
              type: 2,
              path: "all-trend",
              authority: 0,
            },
            {
              name: "关键词趋势分析",
              type: 2,
              path: "keywords-trend",
              authority: 0,
            },
          ],
        },

        //知识图谱
        {
          name: "知识图谱",
          type: 1,
          icon: "fab fa-cloudsmith",
          path: "kmap",
          authority: 0,
          children: [
            {
              name: "关系环图",
              type: 2,
              path: "relation-circular",
              authority: 0,
            },
          ],
        },

        //账号分析
        {
          name: "账号分析",
          type: 1,
          icon: "fas fa-user-circle",
          authority: 0,
          children: [
            {
              name: "账号动态",
              type: 2,
              path: "account-dynamic",
              authority: 0,
            },
            {
              name: "账号关联",
              type: 2,
              path: "account-link",
              authority: 0,
            },
            {
              name: "账号画像",
              type: 2,
              path: "account-portrait",
              authority: 0,
            },
          ],
        },

        //重大舆情
        {
          name: "重大舆情",
          type: 1,
          icon: "fas fa-fire",
          path: "big-events",
          authority: 0,
        },

        //舆情预警
        {
          name: "舆情预警",
          type: 1,
          icon: "fas fa-bell",
          authority: 0,
          children: [
            {
              name: "短信报警",
              type: 2,
              path: "message-warning",
              authority: 0,
            },
            {
              name: "常态预警",
              type: 2,
              path: "normal-warning",
              authority: 0,
            },
            {
              name: "专项预警",
              type: 2,
              path: "special-warning",
              authority: 0,
            },
          ],
        },
      ],
    },

    //更多功能
    {
      name: "更多功能",
      type: 0,
      children: [
        // 数据下载
        {
          name: "数据下载",
          type: 1,
          icon: "fas fa-cloud-download-alt",
          authority: 0,
          children: [
            {
              name: "按日期下载",
              type: 2,
              path: "date-download",
              authority: 0,
            },
            {
              name: "查询下载",
              type: 2,
              path: "search-download",
              authority: 0,
            },
            {
              name: "舆情报表",
              type: 2,
              path: "report",
              authority: 0,
            },
          ],
        },
        // 追踪收藏
        {
          name: "追踪收藏",
          type: 1,
          icon: "fas fa-star",
          authority: 0,
          children: [
            {
              name: "关键词收藏",
              type: 2,
              path: "cpllection",
              authority: 0,
            },
            {
              name: "信息跟踪",
              type: 2,
              path: "trace",
              authority: 0,
            },
          ],
        },
        //关键词维护
        {
          name: "关键词维护",
          type: 1,
          icon: "fas fa-edit",
          authority: 0,
          children: [
            {
              name: "一级关键词",
              type: 2,
              path: "top-keyword",
              authority: 0,
            },
            {
              name: "预警关键词",
              type: 2,
              path: "warning-keyword",
              authority: 0,
            },
            {
              name: "重大舆情事件关键词",
              type: 2,
              path: "big-event-keyword",
              authority: 0,
            },
          ],
        },
        //管理
        {
          name: "管理",
          type: 1,
          icon: "fas fa-cog",
          authority: 0,
          children: [
            {
              name: "用户管理",
              type: 2,
              path: "user-manage",
              authority: 0,
            },
            {
              name: "单位管理",
              type: 2,
              path: "danwei-manage",
              authority: 0,
            },
          ],
        },
      ],
    },
    // 下方占位
    {
      type: 3,
      height: 3,
    },
  ],
};

var addPointer = $("#menu_list"); //元素插入指针（大概是这个意思）
var pointerIndex = 0;
function menu_gen(options) {
  options.forEach((item, index, self) => {
    // item.type
    // 0：菜单分栏
    // 1：一级菜单
    // 2：二级菜单
    if (item.type == 0) {
      a = ` <div class="row navbar-vertical-label-wrapper mt-3 mb-2">
      <div class="col-auto navbar-vertical-label">${item.name}
      </div>
      <div class="col ps-0">
          <hr class="mb-0 navbar-vertical-divider" />
      </div>
      </div>`;
      console.log(`分栏生成： type:${item.type} name:${item.name}`);
      addPointer.append(a);
      if (item.children != undefined) {
        menu_gen(item.children);
      }
    } else if (item.type == 1) {
      if (item.children == undefined) {
        //一级菜单，无二级子菜单
        b = `  <a class="nav-link" id="nav-${
          item.path
        }" href="#${item.path.replace(
          "-",
          "_"
        )}" role="button" data-bs-toggle=""
        aria-expanded="false" οnclick="return false">
        <div class="d-flex align-items-center"><span class="nav-link-icon"><span
        class="${item.icon}"></span></span><span
        class="nav-link-text ps-1">${item.name}</span>
        </div>
        </a>`;
        addPointer.append(b);
        console.log(`一级菜单： type:${item.type} name:${item.name}`);
      } else {
        pointerIndex++;
        //一级菜单，有二级子菜单
        b = `<a class="nav-link dropdown-indicator" href="#events${pointerIndex}" role="button"
        data-bs-toggle="collapse" aria-expanded="${
          item.expanded ? true : false
        }" aria-controls="daily">
        <div class="d-flex align-items-center"><span class="nav-link-icon"><span
        class="${item.icon}"></span></span><span
        class="nav-link-text ps-1">${item.name}</span>
        </div>
        </a>
        <ul class="nav collapse ${
          item.expanded ? "show" : ""
        }" id="events${pointerIndex}"></ul>`;
        addPointer.append(b);
        console.log(`一级菜单折叠： type:${item.type} name:${item.name}`);
        addPointer = $(`#events${pointerIndex}`);
        menu_gen(item.children);
        addPointer = $("#menu_list");
      }
    } else if (item.type == 2) {
      //二级子菜单
      c = `<li class="nav-item"><a class="nav-link 
      ${item.active ? "active" : ""}" id="nav-${
        item.path
      }" href="#${item.path}"
      data-bs-toggle="" aria-expanded="false">
      <div class="d-flex align-items-center"><span
      class="nav-link-text ps-1">${item.name}</span>
      </div>
      </a>
      </li>`;
      addPointer.append(c);
    } else if (item.type == 3) {
      for (var i = 0; i < item.height; i++) {
        d = `<br>`;
        addPointer.append(d);
      }
    }
  });
}

menu_gen(options.menus);
