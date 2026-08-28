// ============================================================
// 攻击组件：玩家和敌人都能用
// 负责攻击力、攻击范围、冷却时间
// ============================================================
var Game = window.Game = window.Game || {};

class AttackComponent extends Game.ComponentBase {
  constructor(owner, config) {
    super(owner);
    this.attack = config.attack;
    this.range = config.range;
    this.cooldownMs = config.cooldownMs;
    this.remainingMs = 0;
  }

  // 冷却是否结束
  canAttack() {
    return this.remainingMs <= 0;
  }

  // 尝试攻击目标：必须在范围内且冷却完毕
  tryAttack(target) {
    if (!this.canAttack()) return false;
    if (!target || !target.active || !target.health || target.health.dead) return false;

    var dist = Game.MathUtils.distance(
      this.owner.x, this.owner.y,
      target.x, target.y
    );
    if (dist > this.range) return false;

    this.remainingMs = this.cooldownMs;
    Game.systems.CombatSystem.dealDamage(target, this.attack, this.owner);

    // 如果实体定义了 onAttack 回调，攻击成功后调用
    if (typeof this.owner.onAttack === 'function') {
      this.owner.onAttack(target);
    }
    return true;
  }

  update(time, delta) {
    if (this.remainingMs > 0) {
      this.remainingMs = Math.max(0, this.remainingMs - delta);
    }
  }
}

Game.components = Game.components || {};
Game.components.AttackComponent = AttackComponent;
