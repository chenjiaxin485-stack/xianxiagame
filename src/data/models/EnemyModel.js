// ============================================================
// 敌人数据模型：从配置表生成敌人属性
// ============================================================
var Game = window.Game = window.Game || {};

class EnemyModel {
  constructor(cfg) {
    this.name = cfg.name;
    this.maxHp = cfg.maxHp;
    this.attack = cfg.attack;
    this.speed = cfg.speed;
    this.attackRange = cfg.attackRange;
    this.attackCooldown = cfg.attackCooldown;
    this.aggroRange = cfg.aggroRange;
    this.expReward = cfg.expReward;
    this.goldReward = cfg.goldReward;
    this.dropTable = cfg.dropTable || [];
  }
}

Game.models = Game.models || {};
Game.models.EnemyModel = EnemyModel;
