// ============================================================
// 奖励系统：击杀结算、掉落、拾取
// ============================================================
var Game = window.Game = window.Game || {};

class RewardSystem {
  // 敌人死亡时调用：给经验、灵石、金币，并随机掉落
  static handleEnemyKilled(enemy) {
    var scene = enemy.scene;
    var player = Game.state.player;
    if (!player) return;

    Game.state.killCount += 1;
    Game.state.gold += enemy.model.goldReward;
    Game.save.addGold(enemy.model.goldReward);
    Game.save.addKill();

    Game.bus.emit(Game.EventNames.KILL_COUNT_CHANGED, {
      killCount: Game.state.killCount
    });

    Game.systems.ProgressionSystem.addExp(player, enemy.model.expReward);

    var dropId = this.rollDrop(enemy);
    if (dropId) {
      var drop = new Game.entities.DropItem(scene, enemy.x, enemy.y, dropId);
      scene.dropGroup.add(drop);
    }
  }

  // 按掉落表逐条掷骰子，返回命中的道具 id
  static rollDrop(enemy) {
    var table = enemy.model.dropTable || [];
    for (var i = 0; i < table.length; i++) {
      if (Game.RandomUtils.chance(table[i].chance)) {
        return table[i].itemId;
      }
    }
    return null;
  }

  // 玩家碰到掉落物时拾取
  static pickup(player, drop) {
    var cfg = drop.cfg;

    if (cfg.type === 'currency') {
      Game.state.gold += cfg.value;
      Game.save.addGold(cfg.value);
      Game.bus.emit(Game.EventNames.ITEM_PICKED, { itemId: drop.itemId });
      Game.bus.emit(Game.EventNames.UI_TOAST, '获得灵石 x' + cfg.value);
    } else if (cfg.type === 'equipment') {
      player.model.attack += cfg.attackBonus;
      Game.state.items.push(drop.itemId);
      Game.save.save();
      Game.bus.emit(Game.EventNames.ITEM_PICKED, { itemId: drop.itemId });
      Game.bus.emit(Game.EventNames.PLAYER_STATS_CHANGED, {
        attack: player.model.attack
      });
      Game.bus.emit(Game.EventNames.UI_TOAST, '获得 ' + cfg.name + '，攻击+' + cfg.attackBonus);
    }
  }
}

Game.systems = Game.systems || {};
Game.systems.RewardSystem = RewardSystem;
