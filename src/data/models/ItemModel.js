// ============================================================
// 道具数据模型：包装一条道具配置
// 目前主要给未来背包系统使用
// ============================================================
var Game = window.Game = window.Game || {};

class ItemModel {
  constructor(cfg, count) {
    this.id = cfg.id;
    this.name = cfg.name;
    this.type = cfg.type;
    this.value = cfg.value || 0;
    this.attackBonus = cfg.attackBonus || 0;
    this.count = count || 1;
  }
}

Game.models = Game.models || {};
Game.models.ItemModel = ItemModel;
