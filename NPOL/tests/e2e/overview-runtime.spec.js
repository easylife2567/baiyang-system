const { test, expect } = require("@playwright/test");

const fakeUser = {
  token: "playwright-token",
  UserName: "playwright-user",
  danwei: "中国传媒大学",
  danweilist: "中国传媒大学，国家舆情实验室",
};

const buildMockResponse = (action) => {
  const byAction = {
    checkToken: { data: { code: 0 } },
    getOneDayAllInfoNumber: {
      data: {
        微博: 12,
        微信: 0,
        抖音: 4,
        头条: 7,
      },
    },
    getDayNumber: {
      data: {
        timeData: ["00:00", "06:00", "12:00", "18:00", "24:00"],
        dayNumber: [2, 8, 12, 7, 3],
      },
    },
    getWeekNumber: {
      data: {
        timeData: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
        WeekdayNumber: [20, 32, 28, 36, 44, 30, 22],
        totalNumbe: 212,
      },
    },
    getTrendByKeywords: {
      data: {
        todayChartData: ["08:00", "10:00", "12:00", "14:00", "16:00"],
        eachMediaNumber: [
          ["微博", 4, 6, 8, 10, 12, 16],
          ["微信", 3, 4, 6, 8, 10, 14],
          ["抖音", 1, 2, 4, 5, 6, 8],
        ],
      },
    },
    getTrendByTodayAndYestoday: {
      data: {
        todayChartData: ["08:00", "10:00", "12:00", "14:00", "16:00"],
        eachMediaNumber: [
          ["今日", 3, 6, 9, 12, 18],
          ["昨日", 2, 4, 7, 10, 15],
        ],
      },
    },
    getModMediaNumberByTime: {
      data: [
        ["微博", 5, 4, 6, 2, 1],
        ["微信", 4, 5, 7, 1, 1],
        ["抖音", 3, 2, 4, 2, 1],
      ],
    },
    getEachMediaNumber: {
      data: {
        微博: 45,
        微信: 30,
        抖音: 15,
        头条: 10,
      },
    },
    getSpanTimeTop10MediaInfo: {
      data: [
        {
          platform: "微博",
          pubTime: "10:15",
          title: "测试实时信息标题一",
          text: "测试实时信息内容一",
        },
        {
          platform: "微信",
          pubTime: "10:32",
          title: "",
          text: "测试实时信息内容二",
        },
      ],
    },
    getYujing: {
      data: {
        total: 3,
        wordFreq: {
          舆情波动: 2,
          传播升温: 1,
        },
      },
    },
    getYujingZhongda: {
      data: {
        total: 2,
        wordFreq: {
          重大舆情: 1,
          风险事件: 1,
        },
      },
    },
    getMesgList: {
      data: {
        total: 2,
        msgInfo: [{ title: "短信预警一" }, { title: "短信预警二" }],
      },
    },
    getTrendByTime: {
      data: {
        todayChartData: ["08:00", "12:00", "16:00"],
        eachMediaNumber: [
          ["微博", 1, 2, 3],
          ["微信", 2, 2, 2],
        ],
      },
    },
    getSpanTimeMediaInfo: {
      data: [
        { title: "占位新闻", text: "占位新闻", platform: "微博", id: "1" },
      ],
    },
  };

  return byAction[action] || { code: 0, data: {} };
};

const supportedViewports = [
  { name: "924x995", width: 924, height: 995 },
  { name: "960x900", width: 960, height: 900 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1680x1050", width: 1680, height: 1050 },
  { name: "1920x1080", width: 1920, height: 1080 },
];

test.describe("overview runtime validation", () => {
  for (const viewport of supportedViewports) {
    test(`loads the overview dashboard inside nav shell and keeps critical sections stable at ${viewport.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });

      const consoleErrors = [];
      const pageErrors = [];

      const ignoreRequestFailurePatterns = [
        "ERR_ABORTED",
        "Failed to load resource",
      ];

      page.on("console", (message) => {
        if (message.type() === "error") {
          consoleErrors.push(message.text());
        }
      });

      page.on("pageerror", (error) => {
        pageErrors.push(String(error));
      });

      await page.addInitScript((user) => {
        localStorage.setItem("user", JSON.stringify(user));

        const nativeSetTimeout = window.setTimeout.bind(window);
        window.setTimeout = (callback, delay, ...args) =>
          nativeSetTimeout(callback, Math.min(Number(delay) || 0, 50), ...args);
      }, fakeUser);

      await page.route("**/yuqing-Toolkits-New/jsonNew.asmx/*", async (route) => {
        const action = new URL(route.request().url()).pathname.split("/").pop();
        await route.fulfill({
          status: 200,
          contentType: "application/json; charset=utf-8",
          body: JSON.stringify(buildMockResponse(action)),
        });
      });

      await page.route(
        "**/pages/1overview/daily/media_emotion_day.html",
        async (route) => {
          await route.fulfill({
            status: 200,
            contentType: "text/html; charset=utf-8",
            body: `
              <div class="p-3" data-testid="stub-media-emotion-day">
                <div class="text-muted">Playwright stubbed default landing page.</div>
              </div>
            `,
          });
        }
      );

      page.on("requestfailed", (request) => {
        const failure = request.failure();
        const message =
          failure && failure.errorText ? failure.errorText : "unknown failure";
        if (
          !ignoreRequestFailurePatterns.some((pattern) =>
            message.includes(pattern)
          )
        ) {
          consoleErrors.push(`requestfailed: ${request.url()} => ${message}`);
        }
      });

      await page.goto("/nav.html");
      await page.waitForLoadState("domcontentloaded");
      await page.waitForSelector("#pagebody [data-testid='stub-media-emotion-day']");

      consoleErrors.length = 0;
      pageErrors.length = 0;

      await page.evaluate(() => {
        window.loadMenu("/pages/1overview/overview.html", "#nav-overview");
      });

      await page.waitForSelector("#pagebody .overview-dashboard");
      await page.waitForTimeout(400);

      await expect(page.locator("#pagebody #todayDataTotal")).toBeVisible();
      await expect(page.locator("#pagebody #weekDataTotal")).toBeVisible();
      await expect(page.locator("#pagebody #dataWarning")).toBeVisible();
      await expect(page.locator("#pagebody #timeNews10")).toBeVisible();
      await expect(
        page.locator("#pagebody .echart-overview-today-public-opinion-chart")
      ).toBeVisible();
      await expect(
        page.locator("#pagebody .echart-overview-today-topic-chart-example")
      ).toBeVisible();
      await expect(
        page.locator("#pagebody .echart-overview-data-line")
      ).toBeVisible();
      await expect(page.locator("#pagebody #overviewMap")).toBeVisible();
      await expect(page.locator("#pagebody #mediaClassify")).toBeVisible();
      await expect(page.locator("#pagebody #mesg-warning-going")).toBeVisible();

      await expect(page.locator("#pagebody #todayDataTotal")).not.toContainText(
        "Loading"
      );
      await expect(page.locator("#pagebody #weekDataTotal")).not.toContainText(
        "Loading"
      );

      const overflowIssues = await page.evaluate(() => {
        const targets = [
          "#pagebody .overview-dashboard .metric-value",
          "#pagebody .overview-dashboard .card-header h6",
          "#pagebody .overview-dashboard #timeRangeRadioOptions",
          "#pagebody .overview-dashboard .overview-warning-summary",
          "#pagebody .overview-dashboard #timeNews10",
          "#pagebody .overview-dashboard #mediaClassify",
        ];

        return targets.flatMap((selector) =>
          Array.from(document.querySelectorAll(selector))
            .map((element, index) => ({
              selector: `${selector}[${index}]`,
              scrollWidth: element.scrollWidth,
              clientWidth: element.clientWidth,
            }))
            .filter((entry) => entry.scrollWidth - entry.clientWidth > 2)
        );
      });

      expect(overflowIssues).toEqual([]);
      expect(pageErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);

      await page.screenshot({
        path: `tests/e2e/artifacts/overview-runtime-${viewport.name}.png`,
        fullPage: true,
      });
    });
  }
});
