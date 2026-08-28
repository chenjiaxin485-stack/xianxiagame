// ============================================================
// 敌人实体：自动追踪玩家、接近后攻击
// 不同敌人通过 enemyId 读取不同配置
// ============================================================
var Game = window.Game = window.Game || {};

class Enemy extends Game.EntityBase {
  constructor(scene, x, y, enemyId) {
    var cfg = Game.configs.enemies[enemyId];
    if (!cfg) {
      throw new Error('[Enemy] 未知敌人: ' + enemyId);
    }

    super(scene, x, y, cfg.texture);

    this.enemyId = enemyId;
    this.model = new Game.models.EnemyModel(cfg);

    // 组装组件
    this.health = new Game.components.HealthComponent(this, this.model.maxHp);
    this.movement = new Game.components.MovementComponent(this, this.model.speed);
    this.attack = new Game.components.AttackComponent(this, {
      attack: this.model.attack,
      range: this.model.attackRange,
      cooldownMs: this.model.attackCooldown
    });

    this.addComponent(this.health);
    this.addComponent(this.movement);
    this.addComponent(this.attack);
    this.addComponent(new Game.components.AnimatorComponent(this));

    this.setCollideWorldBounds(true);
    this.setDepth(Game.LayerDepth.ENTITY);
  }

  // 死亡时广播事件，由游戏场景统一处理奖励和移除
  onDeath() {
    Game.bus.emit(Game.EventNames.ENEMY_KILLED, { enemy: this });
  }

  update(time, delta) {
    super.update(time, delta);

    var player = Game.state.player;
    if (!player || !player.active || player.health.dead) {
      this.movement.stop();
      this.setDepth(this.y);
      return;
    }

    var dist = Game.MathUtils.distance(this.x, this.y, player.x, player.y);

    // 玩家进入警戒范围后开始追击
    if (dist <= this.model.aggroRange) {
      if (dist <= this.attack.range) {
        this.movement.stop();
        this.attack.tryAttack(player);
      } else {
        this.movement.moveTo(player.x, player.y);
      }
    } else {
      this.movement.stop();
    }

    this.setDepth(this.y);
  }
}

Game.entities = Game.entities || {};
Game.entities.Enemy = Enemy;
