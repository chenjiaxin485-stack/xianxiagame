// ============================================================
// 全局状态：当前关卡、金币、击杀数等运行时数据
// 类似“公共记事本”，谁需要谁就来读/写
// ============================================================
var Game = window.Game = window.Game || {};

class GameState {
  constructor() {
    this.currentLevelId = 1;
    this.player = null;
    this.killCount = 0;
    this.gold = 0;
    this.items = [];
  }

  // 每一局开始时重置临时数据
  resetRun() {
    this.killCount = 0;
    this.gold = 0;
    this.items = [];
  }
}

Game.GameState = GameState;
Game.state = new GameState();
