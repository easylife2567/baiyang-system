"use strict";

function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return exports; }; var exports = {}, Op = Object.prototype, hasOwn = Op.hasOwnProperty, defineProperty = Object.defineProperty || function (obj, key, desc) { obj[key] = desc.value; }, $Symbol = "function" == typeof Symbol ? Symbol : {}, iteratorSymbol = $Symbol.iterator || "@@iterator", asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator", toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag"; function define(obj, key, value) { return Object.defineProperty(obj, key, { value: value, enumerable: !0, configurable: !0, writable: !0 }), obj[key]; } try { define({}, ""); } catch (err) { define = function define(obj, key, value) { return obj[key] = value; }; } function wrap(innerFn, outerFn, self, tryLocsList) { var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator, generator = Object.create(protoGenerator.prototype), context = new Context(tryLocsList || []); return defineProperty(generator, "_invoke", { value: makeInvokeMethod(innerFn, self, context) }), generator; } function tryCatch(fn, obj, arg) { try { return { type: "normal", arg: fn.call(obj, arg) }; } catch (err) { return { type: "throw", arg: err }; } } exports.wrap = wrap; var ContinueSentinel = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var IteratorPrototype = {}; define(IteratorPrototype, iteratorSymbol, function () { return this; }); var getProto = Object.getPrototypeOf, NativeIteratorPrototype = getProto && getProto(getProto(values([]))); NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol) && (IteratorPrototype = NativeIteratorPrototype); var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype); function defineIteratorMethods(prototype) { ["next", "throw", "return"].forEach(function (method) { define(prototype, method, function (arg) { return this._invoke(method, arg); }); }); } function AsyncIterator(generator, PromiseImpl) { function invoke(method, arg, resolve, reject) { var record = tryCatch(generator[method], generator, arg); if ("throw" !== record.type) { var result = record.arg, value = result.value; return value && "object" == _typeof(value) && hasOwn.call(value, "__await") ? PromiseImpl.resolve(value.__await).then(function (value) { invoke("next", value, resolve, reject); }, function (err) { invoke("throw", err, resolve, reject); }) : PromiseImpl.resolve(value).then(function (unwrapped) { result.value = unwrapped, resolve(result); }, function (error) { return invoke("throw", error, resolve, reject); }); } reject(record.arg); } var previousPromise; defineProperty(this, "_invoke", { value: function value(method, arg) { function callInvokeWithMethodAndArg() { return new PromiseImpl(function (resolve, reject) { invoke(method, arg, resolve, reject); }); } return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(innerFn, self, context) { var state = "suspendedStart"; return function (method, arg) { if ("executing" === state) throw new Error("Generator is already running"); if ("completed" === state) { if ("throw" === method) throw arg; return doneResult(); } for (context.method = method, context.arg = arg;;) { var delegate = context.delegate; if (delegate) { var delegateResult = maybeInvokeDelegate(delegate, context); if (delegateResult) { if (delegateResult === ContinueSentinel) continue; return delegateResult; } } if ("next" === context.method) context.sent = context._sent = context.arg;else if ("throw" === context.method) { if ("suspendedStart" === state) throw state = "completed", context.arg; context.dispatchException(context.arg); } else "return" === context.method && context.abrupt("return", context.arg); state = "executing"; var record = tryCatch(innerFn, self, context); if ("normal" === record.type) { if (state = context.done ? "completed" : "suspendedYield", record.arg === ContinueSentinel) continue; return { value: record.arg, done: context.done }; } "throw" === record.type && (state = "completed", context.method = "throw", context.arg = record.arg); } }; } function maybeInvokeDelegate(delegate, context) { var methodName = context.method, method = delegate.iterator[methodName]; if (undefined === method) return context.delegate = null, "throw" === methodName && delegate.iterator["return"] && (context.method = "return", context.arg = undefined, maybeInvokeDelegate(delegate, context), "throw" === context.method) || "return" !== methodName && (context.method = "throw", context.arg = new TypeError("The iterator does not provide a '" + methodName + "' method")), ContinueSentinel; var record = tryCatch(method, delegate.iterator, context.arg); if ("throw" === record.type) return context.method = "throw", context.arg = record.arg, context.delegate = null, ContinueSentinel; var info = record.arg; return info ? info.done ? (context[delegate.resultName] = info.value, context.next = delegate.nextLoc, "return" !== context.method && (context.method = "next", context.arg = undefined), context.delegate = null, ContinueSentinel) : info : (context.method = "throw", context.arg = new TypeError("iterator result is not an object"), context.delegate = null, ContinueSentinel); } function pushTryEntry(locs) { var entry = { tryLoc: locs[0] }; 1 in locs && (entry.catchLoc = locs[1]), 2 in locs && (entry.finallyLoc = locs[2], entry.afterLoc = locs[3]), this.tryEntries.push(entry); } function resetTryEntry(entry) { var record = entry.completion || {}; record.type = "normal", delete record.arg, entry.completion = record; } function Context(tryLocsList) { this.tryEntries = [{ tryLoc: "root" }], tryLocsList.forEach(pushTryEntry, this), this.reset(!0); } function values(iterable) { if (iterable) { var iteratorMethod = iterable[iteratorSymbol]; if (iteratorMethod) return iteratorMethod.call(iterable); if ("function" == typeof iterable.next) return iterable; if (!isNaN(iterable.length)) { var i = -1, next = function next() { for (; ++i < iterable.length;) if (hasOwn.call(iterable, i)) return next.value = iterable[i], next.done = !1, next; return next.value = undefined, next.done = !0, next; }; return next.next = next; } } return { next: doneResult }; } function doneResult() { return { value: undefined, done: !0 }; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, defineProperty(Gp, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), defineProperty(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, toStringTagSymbol, "GeneratorFunction"), exports.isGeneratorFunction = function (genFun) { var ctor = "function" == typeof genFun && genFun.constructor; return !!ctor && (ctor === GeneratorFunction || "GeneratorFunction" === (ctor.displayName || ctor.name)); }, exports.mark = function (genFun) { return Object.setPrototypeOf ? Object.setPrototypeOf(genFun, GeneratorFunctionPrototype) : (genFun.__proto__ = GeneratorFunctionPrototype, define(genFun, toStringTagSymbol, "GeneratorFunction")), genFun.prototype = Object.create(Gp), genFun; }, exports.awrap = function (arg) { return { __await: arg }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, asyncIteratorSymbol, function () { return this; }), exports.AsyncIterator = AsyncIterator, exports.async = function (innerFn, outerFn, self, tryLocsList, PromiseImpl) { void 0 === PromiseImpl && (PromiseImpl = Promise); var iter = new AsyncIterator(wrap(innerFn, outerFn, self, tryLocsList), PromiseImpl); return exports.isGeneratorFunction(outerFn) ? iter : iter.next().then(function (result) { return result.done ? result.value : iter.next(); }); }, defineIteratorMethods(Gp), define(Gp, toStringTagSymbol, "Generator"), define(Gp, iteratorSymbol, function () { return this; }), define(Gp, "toString", function () { return "[object Generator]"; }), exports.keys = function (val) { var object = Object(val), keys = []; for (var key in object) keys.push(key); return keys.reverse(), function next() { for (; keys.length;) { var key = keys.pop(); if (key in object) return next.value = key, next.done = !1, next; } return next.done = !0, next; }; }, exports.values = values, Context.prototype = { constructor: Context, reset: function reset(skipTempReset) { if (this.prev = 0, this.next = 0, this.sent = this._sent = undefined, this.done = !1, this.delegate = null, this.method = "next", this.arg = undefined, this.tryEntries.forEach(resetTryEntry), !skipTempReset) for (var name in this) "t" === name.charAt(0) && hasOwn.call(this, name) && !isNaN(+name.slice(1)) && (this[name] = undefined); }, stop: function stop() { this.done = !0; var rootRecord = this.tryEntries[0].completion; if ("throw" === rootRecord.type) throw rootRecord.arg; return this.rval; }, dispatchException: function dispatchException(exception) { if (this.done) throw exception; var context = this; function handle(loc, caught) { return record.type = "throw", record.arg = exception, context.next = loc, caught && (context.method = "next", context.arg = undefined), !!caught; } for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i], record = entry.completion; if ("root" === entry.tryLoc) return handle("end"); if (entry.tryLoc <= this.prev) { var hasCatch = hasOwn.call(entry, "catchLoc"), hasFinally = hasOwn.call(entry, "finallyLoc"); if (hasCatch && hasFinally) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } else if (hasCatch) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); } else { if (!hasFinally) throw new Error("try statement without catch or finally"); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } } } }, abrupt: function abrupt(type, arg) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) { var finallyEntry = entry; break; } } finallyEntry && ("break" === type || "continue" === type) && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc && (finallyEntry = null); var record = finallyEntry ? finallyEntry.completion : {}; return record.type = type, record.arg = arg, finallyEntry ? (this.method = "next", this.next = finallyEntry.finallyLoc, ContinueSentinel) : this.complete(record); }, complete: function complete(record, afterLoc) { if ("throw" === record.type) throw record.arg; return "break" === record.type || "continue" === record.type ? this.next = record.arg : "return" === record.type ? (this.rval = this.arg = record.arg, this.method = "return", this.next = "end") : "normal" === record.type && afterLoc && (this.next = afterLoc), ContinueSentinel; }, finish: function finish(finallyLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.finallyLoc === finallyLoc) return this.complete(entry.completion, entry.afterLoc), resetTryEntry(entry), ContinueSentinel; } }, "catch": function _catch(tryLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc === tryLoc) { var record = entry.completion; if ("throw" === record.type) { var thrown = record.arg; resetTryEntry(entry); } return thrown; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(iterable, resultName, nextLoc) { return this.delegate = { iterator: values(iterable), resultName: resultName, nextLoc: nextLoc }, "next" === this.method && (this.arg = undefined), ContinueSentinel; } }, exports; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
(function attachOverviewPage(global) {
  var KPI_ICON_MAP = {
    'today-total': 'fas fa-phone',
    'week-total': 'fas fa-user',
    'warning-total': 'fas fa-bolt',
    'heat-ratio': 'fas fa-check'
  };
  var PANEL_ICON_MAP = {
    warning: 'far fa-bell',
    trend: 'fas fa-chart-line',
    platform: 'far fa-clock',
    topic: 'fas fa-chart-line',
    live: 'far fa-list-alt',
    sentiment: 'fas fa-heart',
    media: 'far fa-list-alt'
  };
  var STATUS_TONE_MAP = {
    Unavailable: 'danger',
    'Early beta': 'warning',
    Available: 'success'
  };
  var SOURCE_COLOR_MAP = {
    '谷歌全网': '#edf4ff',
    '谷歌新闻': '#ddf7e8',
    Youtube: '#f8dbe2',
    Twitter: '#edf4ff'
  };
  var chartInstances = [];
  var resizeBound = false;
  var escapeHtml = function escapeHtml(value) {
    return String(value !== null && value !== void 0 ? value : '').replace(/[&<>"']/g, function (character) {
      var entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      };
      return entities[character];
    });
  };
  var normalizeNumberList = function normalizeNumberList(items) {
    return Array.isArray(items) ? items.map(function (item) {
      return Number(item) || 0;
    }) : [];
  };
  var bindResize = function bindResize() {
    if (resizeBound || typeof window === 'undefined') {
      return;
    }
    window.addEventListener('resize', function () {
      chartInstances.forEach(function (chart) {
        return chart.resize();
      });
    });
    resizeBound = true;
  };
  var setChartOption = function setChartOption(element, option) {
    if (!element || !global.echarts) {
      return null;
    }
    var instance = global.echarts.getInstanceByDom(element) || global.echarts.init(element);
    instance.setOption(option);
    if (!chartInstances.includes(instance)) {
      chartInstances.push(instance);
    }
    bindResize();
    return instance;
  };
  var getKpiIconMarkup = function getKpiIconMarkup(id) {
    return "<span class=\"npol-kpi-tile__icon\"><i class=\"".concat(escapeHtml(KPI_ICON_MAP[id] || 'far fa-circle'), "\"></i></span>");
  };
  var getPanelIconMarkup = function getPanelIconMarkup(id) {
    return "<span class=\"npol-panel-card__icon-badge\"><i class=\"".concat(escapeHtml(PANEL_ICON_MAP[id] || 'far fa-circle'), "\"></i></span>");
  };
  var buildWarningItemMarkup = function buildWarningItemMarkup(item) {
    return "\n    <div class=\"npol-warning-list__item\">\n      <div class=\"npol-warning-list__meta\">\n        <span class=\"npol-dot npol-dot--".concat(escapeHtml(item.accent || 'info'), "\"></span>\n        <span class=\"npol-warning-list__label\">").concat(escapeHtml(item.label), "</span>\n        <span class=\"npol-warning-list__pending\">").concat(escapeHtml(item.pendingLabel), "</span>\n      </div>\n      <strong class=\"npol-warning-list__total\">").concat(escapeHtml(item.total), "</strong>\n    </div>\n  ");
  };
  var buildPlatformLegendItemMarkup = function buildPlatformLegendItemMarkup(item) {
    return "\n    <div class=\"npol-platform-legend__item\">\n      <div class=\"npol-platform-legend__label\">\n        <span class=\"npol-platform-legend__dot\" style=\"background:".concat(escapeHtml(item.color || '#2a7be4'), "\"></span>\n        <span>").concat(escapeHtml(item.label), "</span>\n      </div>\n      <strong>").concat(escapeHtml(item.valueText || item.value), "</strong>\n    </div>\n  ");
  };
  var buildTopicTagMarkup = function buildTopicTagMarkup(label, active) {
    return "\n    <button class=\"npol-topic-tag".concat(active ? ' is-active' : '', "\" type=\"button\">\n      ").concat(escapeHtml(label), "\n    </button>\n  ");
  };
  var buildLiveFeedItemMarkup = function buildLiveFeedItemMarkup(item) {
    return "\n    <article class=\"npol-live-feed__item\">\n      <div class=\"npol-live-feed__meta\">\n        <div class=\"npol-live-feed__source\">\n          <span class=\"npol-live-feed__avatar\" style=\"background:".concat(escapeHtml(SOURCE_COLOR_MAP[item.source] || '#edf4ff'), "\"></span>\n          <strong>").concat(escapeHtml(item.source), "</strong>\n        </div>\n        <span class=\"npol-live-feed__timestamp\">").concat(escapeHtml(item.timestamp), "</span>\n      </div>\n      <p class=\"npol-live-feed__title\">").concat(escapeHtml(item.title), "</p>\n    </article>\n  ");
  };
  var buildMapTableRowMarkup = function buildMapTableRowMarkup(row) {
    var tone = STATUS_TONE_MAP[row.status] || 'secondary';
    return "\n      <tr>\n        <td><a href=\"#!\">".concat(escapeHtml(row.country), "</a></td>\n        <td>").concat(escapeHtml(row.users), "</td>\n        <td>").concat(escapeHtml(row.revenue), "</td>\n        <td><span class=\"badge npol-status-pill is-").concat(escapeHtml(tone), "\">").concat(escapeHtml(row.status), "</span></td>\n      </tr>\n    ");
  };
  var buildSentimentRowMarkup = function buildSentimentRowMarkup(item) {
    return "\n    <div class=\"npol-sentiment-list__item\">\n      <div class=\"npol-sentiment-list__label\">".concat(escapeHtml(item.label), "</div>\n      <div class=\"npol-sentiment-list__bar\">\n        <span class=\"npol-sentiment-list__segment is-negative\" style=\"width:").concat(escapeHtml(item.negative), "%\"></span>\n        <span class=\"npol-sentiment-list__segment is-neutral\" style=\"width:").concat(escapeHtml(item.neutral), "%\"></span>\n        <span class=\"npol-sentiment-list__segment is-positive\" style=\"width:").concat(escapeHtml(item.positive), "%\"></span>\n      </div>\n    </div>\n  ");
  };
  var buildMediaCategoryItemMarkup = function buildMediaCategoryItemMarkup(item) {
    return "\n    <div class=\"npol-media-category__item\">\n      <div class=\"npol-media-category__label\">\n        <span class=\"npol-platform-legend__dot\" style=\"background:".concat(escapeHtml(item.color || '#2a7be4'), "\"></span>\n        <span>").concat(escapeHtml(item.label), "</span>\n      </div>\n      <strong>").concat(escapeHtml(item.valueText || item.value), "</strong>\n    </div>\n  ");
  };
  var buildSparklineOption = function buildSparklineOption(points, color) {
    return {
      animation: false,
      grid: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        show: false,
        data: points.map(function (_, index) {
          return "".concat(index + 1);
        })
      },
      yAxis: {
        type: 'value',
        show: false
      },
      series: [{
        type: 'line',
        smooth: false,
        symbol: 'none',
        data: points,
        lineStyle: {
          width: 2.5,
          color: color
        }
      }]
    };
  };
  var buildLineChartBase = function buildLineChartBase(labels, points, color, extra) {
    return _objectSpread({
      animation: false,
      grid: {
        top: 10,
        right: 0,
        bottom: 0,
        left: 0
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: labels,
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          show: false
        }
      },
      yAxis: {
        type: 'value',
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          show: false
        },
        splitLine: {
          lineStyle: {
            color: '#d8e2ee',
            type: 'dashed'
          }
        }
      },
      series: [{
        type: 'line',
        smooth: false,
        symbol: 'circle',
        symbolSize: 8,
        data: points,
        lineStyle: {
          width: 3,
          color: color
        },
        itemStyle: {
          color: color,
          borderColor: '#fff',
          borderWidth: 2
        }
      }]
    }, extra);
  };
  var renderPanelIcons = function renderPanelIcons(root) {
    root.querySelectorAll('[data-panel-icon]').forEach(function (element) {
      element.innerHTML = getPanelIconMarkup(element.dataset.panelIcon);
    });
  };
  var renderKpis = function renderKpis(root, items) {
    items.forEach(function (item) {
      var tile = root.querySelector("[data-kpi-card=\"".concat(item.id, "\"]"));
      if (!tile) {
        return;
      }
      tile.dataset.accent = item.accent || 'primary';
      var icon = tile.querySelector("[data-kpi-icon=\"".concat(item.id, "\"]"));
      var title = tile.querySelector("[data-kpi-title=\"".concat(item.id, "\"]"));
      var metric = tile.querySelector("[data-kpi-metric=\"".concat(item.id, "\"]"));
      var helper = tile.querySelector("[data-kpi-helper=\"".concat(item.id, "\"]"));
      var spark = tile.querySelector("[data-kpi-spark=\"".concat(item.id, "\"]"));
      if (icon) {
        icon.innerHTML = getKpiIconMarkup(item.id);
      }
      if (title) {
        title.textContent = item.title;
      }
      if (metric) {
        metric.textContent = item.metricText;
      }
      if (helper) {
        helper.textContent = item.helper;
      }
      if (spark) {
        setChartOption(spark, buildSparklineOption(normalizeNumberList(item.sparkline), item.color));
      }
    });
  };
  var renderWarnings = function renderWarnings(root, items) {
    var container = root.querySelector('[data-overview-warnings="true"]');
    if (container) {
      container.innerHTML = items.map(buildWarningItemMarkup).join('');
    }
  };
  var renderTrend = function renderTrend(root, trend) {
    var today = root.querySelector('[data-trend-today="true"]');
    var yesterday = root.querySelector('[data-trend-yesterday="true"]');
    var chart = root.querySelector('[data-chart="trend"]');
    if (today) {
      today.textContent = "\u4ECA\u65E5\u5F53\u524D\u6570\u636E:".concat(trend.today);
    }
    if (yesterday) {
      yesterday.textContent = "\u6628\u65E5\u6570\u636E\u91CF:".concat(trend.yesterday);
    }
    if (chart) {
      setChartOption(chart, _objectSpread(_objectSpread({}, buildLineChartBase(trend.labels, normalizeNumberList(trend.points), '#2a7be4')), {}, {
        series: [{
          type: 'line',
          smooth: false,
          symbol: 'circle',
          symbolSize: 8,
          data: normalizeNumberList(trend.points),
          lineStyle: {
            width: 3,
            color: '#2a7be4'
          },
          itemStyle: {
            color: '#2a7be4',
            borderColor: '#fff',
            borderWidth: 2
          }
        }, {
          type: 'line',
          smooth: false,
          symbol: 'none',
          data: normalizeNumberList(trend.comparisonPoints),
          lineStyle: {
            width: 2,
            color: '#f7aa80'
          }
        }]
      }));
    }
  };
  var renderPlatformShare = function renderPlatformShare(root, items) {
    var legend = root.querySelector('[data-platform-legend="true"]');
    var chart = root.querySelector('[data-chart="platform-share"]');
    if (legend) {
      legend.innerHTML = items.map(buildPlatformLegendItemMarkup).join('');
    }
    if (chart) {
      setChartOption(chart, {
        animation: false,
        tooltip: {
          trigger: 'item'
        },
        color: items.map(function (item) {
          return item.color;
        }),
        series: [{
          type: 'pie',
          radius: ['56%', '82%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: false
          },
          labelLine: {
            show: false
          },
          itemStyle: {
            borderColor: '#fff',
            borderWidth: 6
          },
          data: items.map(function (item) {
            return {
              name: item.label,
              value: item.value
            };
          })
        }]
      });
    }
  };
  var renderTopicTrend = function renderTopicTrend(root, topicTrend) {
    var tags = root.querySelector('[data-topic-tags="true"]');
    var chart = root.querySelector('[data-chart="topic-trend"]');
    if (tags) {
      tags.innerHTML = topicTrend.tags.map(function (tag) {
        return buildTopicTagMarkup(tag, tag === topicTrend.activeTag);
      }).join('');
    }
    if (chart) {
      setChartOption(chart, buildLineChartBase(topicTrend.labels, normalizeNumberList(topicTrend.points), '#2a7be4'));
    }
  };
  var renderLiveFeed = function renderLiveFeed(root, items) {
    var container = root.querySelector('[data-live-feed="true"]');
    if (container) {
      container.innerHTML = items.map(buildLiveFeedItemMarkup).join('');
    }
  };
  var bindMapControls = function bindMapControls(root, chart) {
    if (!chart) {
      return;
    }
    root.querySelectorAll('[data-map-zoom]').forEach(function (button) {
      button.addEventListener('click', function () {
        var currentZoom = Number(chart.__npolZoom || 1.08);
        var nextZoom = button.dataset.mapZoom === 'in' ? Math.min(currentZoom + 0.12, 2) : Math.max(currentZoom - 0.12, 0.7);
        chart.__npolZoom = nextZoom;
        chart.setOption({
          series: [{
            zoom: nextZoom
          }]
        });
      });
    });
  };
  var renderMap = function renderMap(root, mapDistribution) {
    var map = root.querySelector('[data-overview-map="true"]');
    var table = root.querySelector('[data-map-table="true"]');
    if (table) {
      table.innerHTML = mapDistribution.tableRows.map(buildMapTableRowMarkup).join('');
    }
    if (!map) {
      return;
    }
    var chart = setChartOption(map, {
      animation: false,
      tooltip: {
        trigger: 'item'
      },
      visualMap: {
        min: 0,
        max: mapDistribution.choroplethMax,
        show: false,
        inRange: {
          color: ['#d6e7ff', '#9bc3ff', '#2a7be4']
        }
      },
      series: [{
        type: 'map',
        map: 'world',
        roam: false,
        zoom: 1.08,
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        itemStyle: {
          borderColor: '#ffffff',
          borderWidth: 1,
          areaColor: '#dce8f8'
        },
        emphasis: {
          label: {
            show: false
          },
          itemStyle: {
            areaColor: '#5bc0ff'
          }
        },
        data: mapDistribution.series
      }]
    });
    if (chart && !map.dataset.controlsBound) {
      chart.__npolZoom = 1.08;
      bindMapControls(root, chart);
      map.dataset.controlsBound = 'true';
    }
  };
  var renderSentiment = function renderSentiment(root, items) {
    var container = root.querySelector('[data-sentiment-list="true"]');
    if (container) {
      container.innerHTML = items.map(buildSentimentRowMarkup).join('');
    }
  };
  var renderMediaCategory = function renderMediaCategory(root, items) {
    var container = root.querySelector('[data-media-category="true"]');
    if (container) {
      container.innerHTML = items.map(buildMediaCategoryItemMarkup).join('');
    }
  };
  var renderOverviewPage = function renderOverviewPage(root, payload) {
    renderPanelIcons(root);
    renderKpis(root, payload.kpis);
    renderWarnings(root, payload.warnings);
    renderTrend(root, payload.trend);
    renderPlatformShare(root, payload.platformShare);
    renderTopicTrend(root, payload.topicTrend);
    renderLiveFeed(root, payload.liveFeed);
    renderMap(root, payload.mapDistribution);
    renderSentiment(root, payload.sentiment);
    renderMediaCategory(root, payload.mediaCategory);
  };
  var initOverviewPage = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var root, raw, payload;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (!(typeof document === 'undefined')) {
              _context.next = 2;
              break;
            }
            return _context.abrupt("return");
          case 2:
            root = document.querySelector('[data-npol-overview="true"]');
            if (!(!root || root.dataset.ready === 'true')) {
              _context.next = 5;
              break;
            }
            return _context.abrupt("return");
          case 5:
            root.dataset.ready = 'true';
            _context.prev = 6;
            _context.next = 9;
            return global.npolOverviewData.fetchOverviewData();
          case 9:
            raw = _context.sent;
            payload = global.npolOverviewAdapter.adaptOverviewData(raw);
            renderOverviewPage(root, payload);
            _context.next = 18;
            break;
          case 14:
            _context.prev = 14;
            _context.t0 = _context["catch"](6);
            root.dataset.ready = 'error';
            console.error('Failed to initialize NPOL overview page', _context.t0);
          case 18:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[6, 14]]);
    }));
    return function initOverviewPage() {
      return _ref.apply(this, arguments);
    };
  }();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      escapeHtml: escapeHtml,
      buildWarningItemMarkup: buildWarningItemMarkup,
      buildLiveFeedItemMarkup: buildLiveFeedItemMarkup,
      buildMapTableRowMarkup: buildMapTableRowMarkup
    };
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initOverviewPage);
    } else {
      initOverviewPage();
    }
  }
  global.npolOverviewPage = {
    buildWarningItemMarkup: buildWarningItemMarkup,
    buildLiveFeedItemMarkup: buildLiveFeedItemMarkup,
    buildMapTableRowMarkup: buildMapTableRowMarkup,
    initOverviewPage: initOverviewPage
  };
})(typeof window !== 'undefined' ? window : globalThis);
//# sourceMappingURL=overview-page.js.map
