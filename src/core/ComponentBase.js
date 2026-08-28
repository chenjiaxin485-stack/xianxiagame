// ============================================================
// 组件基类：血量、移动、攻击等都是“可插拔能力”
// 玩家和敌人可以共用同一套组件，这就是复用
// ============================================================
var Game = window.Game = window.Game || {};

class ComponentBase {
  constructor(owner) {
    this.owner = owner;   // 组件属于哪个实体
    this.enabled = true;  // 是否启用
  }

  // 每帧更新，子类按需重写
  update(time, delta) {}

  // 销毁时清理，子类按需重写
  destroy() {}
}

Game.ComponentBase = ComponentBase;
