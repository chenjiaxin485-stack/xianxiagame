// ============================================================
// 玩家实体：由“模型 + 组件”组合而成
// 负责手动移动、点击目标自动攻击、释放技能
// ============================================================
var Game = window.Game = window.Game || {};

class Player extends Game.EntityBase {
  constructor(scene, x, y) {
    super(scene, x, y, 'player');

    this.setCollideWorldBounds(true);
    this.setDepth(Game.LayerDepth.ENTITY);

    // 从配置表生成玩家属性
    var cfg = Game.configs.player.base;
    this.model = new Game.models.PlayerModel(cfg);

    // 组装组件
    this.health = new Game.components.HealthComponent(this, cfg.maxHp);
    this.movement = new Game.components.MovementComponent(this, cfg.speed);
    this.attack = new Game.components.AttackComponent(this, {
      attack: cfg.attack,
      range: Game.GameConst.PLAYER_ATTACK_RANGE,
      cooldownMs: Game.GameConst.PLAYER_ATTACK_COOLDOWN
    });

    this.addComponent(this.health);
    this.addComponent(this.movement);
    this.addComponent(this.attack);
    this.addComponent(new Game.components.AnimatorComponent(this));

    // 技能冷却表：skillId -> 冷却结束时间戳
    this.skillCooldowns = {};
    // 当前鼠标点击选中的攻击目标
    this.targetEnemy = null;
  }

  // 获得经验（具体成长逻辑在 ProgressionSystem）
  addExp(amount) {
    Game.systems.ProgressionSystem.addExp(this, amount);
  }

  // 释放技能：向 aimX/aimY 方向发射
  castSkill(skillId, aimX, aimY) {
    var skill = Game.configs.skills[skillId];
    if (!skill) {
      Game.bus.emit(Game.EventNames.UI_TOAST, '技能未开放');
      return;
    }

    var now = this.scene.time.now;
    var ready = !this.skillCooldowns[skillId] || now >= this.skillCooldowns[skillId];
    if (!ready) {
      Game.bus.emit(Game.EventNames.UI_TOAST, skill.name + ' 冷却中');
      return;
    }

    this.skillCooldowns[skillId] = now + skill.cooldown;
    Game.systems.CombatSystem.castSkill(this, skill, aimX, aimY);
    Game.bus.emit(Game.EventNames.SKILL_CAST, {
      skill: skill,
      cooldownEnd: now + skill.cooldown
    });
  }

  update(time, delta) {
    super.update(time, delta);

    // 目标已死亡或消失时，清空目标
    if (this.targetEnemy && (!this.targetEnemy.active || this.targetEnemy.health.dead)) {
      this.targetEnemy = null;
    }

    // 有目标时：够近就攻击，不够近就自动走过去
    if (this.targetEnemy) {
      var dist = Game.MathUtils.distance(this.x, this.y, this.targetEnemy.x, this.targetEnemy.y);
      if (dist <= this.attack.range) {
        this.movement.stop();
        this.attack.tryAttack(this.targetEnemy);
      } else {
        this.movement.moveTo(this.targetEnemy.x, this.targetEnemy.y);
      }
    }

    // 2.5D 效果：越靠下越先绘制
    this.setDepth(this.y);
  }
}

Game.entities = Game.entities || {};
Game.entities.Player = Player;
