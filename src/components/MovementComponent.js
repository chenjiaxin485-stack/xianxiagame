// ============================================================
// 移动组件：支持“按键向量移动”和“自动走向目标点”
// ============================================================
var Game = window.Game = window.Game || {};

class MovementComponent extends Game.ComponentBase {
  constructor(owner, speed) {
    super(owner);
    this.speed = speed;
    this.target = null;
    this.stopDistance = 6; // 距离目标多近就算到达
  }

  // 根据方向向量移动，例如 (1, 0) 表示向右
  moveByVector(vx, vy) {
    this.target = null;
    var length = Math.hypot(vx, vy);
    if (length <= 0.01) {
      this.owner.body.setVelocity(0, 0);
      return;
    }
    var nx = (vx / length) * this.speed;
    var ny = (vy / length) * this.speed;
    this.owner.body.setVelocity(nx, ny);
  }

  // 设置自动走向的目标点
  moveTo(x, y) {
    this.target = { x: x, y: y };
  }

  // 立刻停下
  stop() {
    this.target = null;
    this.owner.body.setVelocity(0, 0);
  }

  update(time, delta) {
    if (!this.target) return;
    var owner = this.owner;
    var dist = Game.MathUtils.distance(owner.x, owner.y, this.target.x, this.target.y);
    if (dist <= this.stopDistance) {
      this.stop();
      return;
    }
    var vx = ((this.target.x - owner.x) / dist) * this.speed;
    var vy = ((this.target.y - owner.y) / dist) * this.speed;
    owner.body.setVelocity(vx, vy);
  }
}

Game.components = Game.components || {};
Game.components.MovementComponent = MovementComponent;
