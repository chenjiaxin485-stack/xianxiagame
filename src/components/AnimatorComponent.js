// ============================================================
// 动画组件：目前只做“左右翻转”
// 以后换成真实角色动画时，在这里统一管理
// ============================================================
var Game = window.Game = window.Game || {};

class AnimatorComponent extends Game.ComponentBase {
  constructor(owner) {
    super(owner);
  }

  update() {
    var body = this.owner.body;
    if (!body) return;
    var vx = body.velocity.x;
    if (Math.abs(vx) > 10) {
      this.owner.setFlipX(vx < 0);
    }
  }
}

Game.components = Game.components || {};
Game.components.AnimatorComponent = AnimatorComponent;
