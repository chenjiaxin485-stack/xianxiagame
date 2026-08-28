// ============================================================
// Phaser 游戏配置：窗口尺寸、物理引擎、缩放方式
// 场景列表在 src/main.js 里统一注册
// ============================================================
var Game = window.Game = window.Game || {};

Game.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 960,
  height: 540,
  backgroundColor: '#0b120e',
  // 自动等比缩放并居中，适配不同浏览器窗口
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false
    }
  }
};
