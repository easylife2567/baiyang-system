"use strict";

function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
(function attachOverviewAdapter(global) {
  var cloneList = function cloneList(items) {
    return Array.isArray(items) ? items.map(function (item) {
      return _objectSpread({}, item);
    }) : [];
  };
  var adaptOverviewData = function adaptOverviewData(raw) {
    return {
      kpis: raw.kpis.map(function (item) {
        return _objectSpread(_objectSpread({}, item), {}, {
          metricText: "".concat(item.value).concat(item.unit || ''),
          sparkline: Array.isArray(item.sparkline) ? item.sparkline.slice() : []
        });
      }),
      warnings: cloneList(raw.warnings),
      trend: _objectSpread(_objectSpread({}, raw.trend), {}, {
        labels: Array.isArray(raw.trend.labels) ? raw.trend.labels.slice() : [],
        points: Array.isArray(raw.trend.points) ? raw.trend.points.slice() : [],
        comparisonPoints: Array.isArray(raw.trend.comparisonPoints) ? raw.trend.comparisonPoints.slice() : []
      }),
      platformShare: raw.platformShare.map(function (item) {
        return _objectSpread(_objectSpread({}, item), {}, {
          valueText: "".concat(item.value)
        });
      }),
      topicTrend: _objectSpread(_objectSpread({}, raw.topicTrend), {}, {
        tags: Array.isArray(raw.topicTrend.tags) ? raw.topicTrend.tags.slice() : [],
        labels: Array.isArray(raw.topicTrend.labels) ? raw.topicTrend.labels.slice() : [],
        points: Array.isArray(raw.topicTrend.points) ? raw.topicTrend.points.slice() : []
      }),
      liveFeed: cloneList(raw.liveFeed),
      mapDistribution: _objectSpread(_objectSpread({}, raw.mapDistribution), {}, {
        series: cloneList(raw.mapDistribution.series),
        tableRows: cloneList(raw.mapDistribution.tableRows)
      }),
      sentiment: cloneList(raw.sentiment),
      mediaCategory: raw.mediaCategory.map(function (item) {
        return _objectSpread(_objectSpread({}, item), {}, {
          valueText: "".concat(item.value, " \u6761")
        });
      })
    };
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      adaptOverviewData: adaptOverviewData
    };
  }
  global.npolOverviewAdapter = {
    adaptOverviewData: adaptOverviewData
  };
})(typeof window !== 'undefined' ? window : globalThis);
//# sourceMappingURL=overview-adapter.js.map
