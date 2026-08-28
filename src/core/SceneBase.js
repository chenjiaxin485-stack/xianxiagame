// ============================================================
// 场景基类：所有场景都继承它
// 目前提供统一的日志输出，以后可扩展公共初始化/清理
// ============================================================
var Game = window.Game = window.Game || {};

class SceneBase extends Phaser.Scene {
  constructor(key) {
    super(key);
  }

  // 带场景名的日志，方便排查是哪个场景打印的
  log(...args) {
    console.log('[' + this.scene.key + ']', ...args);
  }
}

Game.SceneBase = SceneBase;
