// ============================================================
// 血量组件：玩家和敌人都能用
// 负责当前生命、受伤、治疗、是否死亡
// ============================================================
var Game = window.Game = window.Game || {};

class HealthComponent extends Game.ComponentBase {
  constructor(owner, maxHp) {
    super(owner);
    this.maxHp = maxHp;
    this.hp = maxHp;
    this.dead = false;
  }

  // 受到伤害，返回实际造成的伤害值
  takeDamage(amount) {
    if (this.dead || amount <= 0) return 0;
    this.hp = Math.max(0, this.hp - amount);
    if (this.hp <= 0) {
      this.hp = 0;
      this.dead = true;
    }
    return amount;
  }

  // 治疗：不能超过生命上限
  heal(amount) {
    if (this.dead) return;
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  // 当前生命比例，用于血条显示
  getRatio() {
    return this.maxHp <= 0 ? 0 : this.hp / this.maxHp;
  }

  // 修改生命上限（升级时用）
  setMaxHp(maxHp) {
    this.maxHp = Math.max(1, maxHp);
    this.hp = Math.min(this.hp, this.maxHp);
  }
}

Game.components = Game.components || {};
Game.components.HealthComponent = HealthComponent;
