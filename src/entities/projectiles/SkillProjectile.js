// ============================================================
// 技能弹道实体：御剑术发射的飞剑
// 碰到敌人造成伤害，飞行超时后自动销毁
// ============================================================
var Game = window.Game = window.Game || {};

class SkillProjectile extends Phaser.Physics.Arcade.Image {
  constructor(scene, x, y, texture, skill, angle) {
    super(scene, x, y, texture);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.skill = skill;
    this.lifetime = skill.projectileLifetime;
    this.setDepth(Game.LayerDepth.PROJECTILE);
    this.body.setAllowGravity(false);

    // 按角度设置飞行速度
    scene.physics.velocityFromRotation(angle, skill.projectileSpeed, this.body.velocity);
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    this.lifetime -= delta;
    if (this.lifetime <= 0) {
      this.destroy();
    }
  }
}

Game.entities = Game.entities || {};
Game.entities.SkillProjectile = SkillProjectile;
