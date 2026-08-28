// ============================================================
// 成长系统：经验、升级、属性成长
// ============================================================
var Game = window.Game = window.Game || {};

class ProgressionSystem {
  // 计算升到下一级需要多少经验
  static getExpNeeded(level) {
    var cfg = Game.configs.player.levelUp;
    return cfg.baseExp + (level - 1) * cfg.expGrowth;
  }

  // 给玩家加经验，可能连续触发多次升级
  static addExp(player, amount) {
    var model = player.model;
    model.exp += amount;

    var needed = this.getExpNeeded(model.level);
    while (model.exp >= needed) {
      model.exp -= needed;
      model.level += 1;

      var cfg = Game.configs.player.levelUp;
      model.attack += cfg.attackGrowth;
      player.health.setMaxHp(player.health.maxHp + cfg.hpGrowth);
      player.health.heal(cfg.hpGrowth);

      Game.bus.emit(Game.EventNames.PLAYER_LEVEL_UP, { level: model.level });
      needed = this.getExpNeeded(model.level);
    }

    Game.bus.emit(Game.EventNames.PLAYER_EXP_CHANGED, {
      exp: model.exp,
      needed: needed,
      level: model.level
    });
    Game.bus.emit(Game.EventNames.PLAYER_STATS_CHANGED, {
      attack: model.attack
    });
  }
}

Game.systems = Game.systems || {};
Game.systems.ProgressionSystem = ProgressionSystem;
