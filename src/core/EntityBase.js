// ============================================================
// 实体基类：玩家、敌人都继承它
// 负责“挂载组件”和“每帧驱动组件更新”
// ============================================================
var Game = window.Game = window.Game || {};

class EntityBase extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, texture) {
    super(scene, x, y, texture);

    // 把自己加入场景显示列表和物理世界
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.components = [];
  }

  // 给实体安装一个组件
  addComponent(component) {
    this.components.push(component);
    return component;
  }

  // 每帧更新所有组件
  update(time, delta) {
    for (var i = 0; i < this.components.length; i++) {
      var component = this.components[i];
      if (component.enabled) {
        component.update(time, delta);
      }
    }
  }

  destroy(fromScene) {
    // 先销毁组件，再销毁实体本身
    for (var i = this.components.length - 1; i >= 0; i--) {
      this.components[i].destroy();
    }
    this.components.length = 0;
    super.destroy(fromScene);
  }
}

Game.EntityBase = EntityBase;
