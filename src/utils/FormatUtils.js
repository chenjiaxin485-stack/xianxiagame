// ============================================================
// 格式化工具：把数字显示成更友好的样子
// ============================================================
var Game = window.Game = window.Game || {};

Game.FormatUtils = {
  // 简单格式化整数，例如 12345 -> 12,345
  formatNumber: function (value) {
    return Math.floor(value).toLocaleString('zh-CN');
  },

  // 把毫秒格式化成秒，例如 3500 -> 3.5s
  formatSeconds: function (ms) {
    return (ms / 1000).toFixed(1) + 's';
  }
};
