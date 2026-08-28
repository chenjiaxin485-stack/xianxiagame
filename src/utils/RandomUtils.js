// ============================================================
// 随机工具：随机整数、概率、随机选一个
// ============================================================
var Game = window.Game = window.Game || {};

Game.RandomUtils = {
  // 返回 min 到 max 之间的随机整数（包含两端）
  rangeInt: function (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  // percent 是 0-100 的百分比，返回是否命中
  chance: function (percent) {
    return Math.random() * 100 < percent;
  },

  // 从数组里随机取一个元素
  pick: function (array) {
    return array[Math.floor(Math.random() * array.length)];
  }
};
