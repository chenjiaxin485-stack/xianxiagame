// ============================================================
// 玩家数据模型：记录等级、经验、攻击等属性
// 模型只存数据，不负责显示
// ============================================================
var Game = window.Game = window.Game || {};

class PlayerModel {
  constructor(config) {
    this.level = 1;
    this.exp = 0;
    this.attack = config.attack;
    this.speed = config.speed;
  }
}

Game.models = Game.models || {};
Game.models.PlayerModel = PlayerModel;
