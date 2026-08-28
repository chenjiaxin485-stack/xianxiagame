// ============================================================
// 数学工具：距离、限制范围、插值等
// ============================================================
var Game = window.Game = window.Game || {};

Game.MathUtils = {
  // 计算两点之间的距离
  distance: function (ax, ay, bx, by) {
    return Math.hypot(bx - ax, by - ay);
  },

  // 把 value 限制在 min 和 max 之间
  clamp: function (value, min, max) {
    return Math.max(min, Math.min(max, value));
  },

  // 线性插值：t=0 返回 a，t=1 返回 b
  lerp: function (a, b, t) {
    return a + (b - a) * t;
  }
};
