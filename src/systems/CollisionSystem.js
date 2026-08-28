// ============================================================
// 碰撞系统：统一注册物理碰撞和重叠
// 玩家拾取道具、技能命中敌人都在这里接线
// ============================================================
var Game = window.Game = window.Game || {};

class CollisionSystem {
  static setup(scene, levelConfig) {
    // 地图边界
    scene.physics.world.setBounds(0, 0, levelConfig.worldWidth, levelConfig.worldHeight);
    scene.cameras.main.setBounds(0, 0, levelConfig.worldWidth, levelConfig.worldHeight);

    // 敌人之间互相碰撞，避免叠成一团
    scene.physics.add.collider(scene.enemyGroup, scene.enemyGroup);

    // 玩家碰到掉落物 -> 拾取
    scene.physics.add.overlap(
      scene.player,
      scene.dropGroup,
      this.onPlayerPickup,
      null,
      scene
    );

    // 技能弹道碰到敌人 -> 造成伤害
    scene.physics.add.overlap(
      scene.skillGroup,
      scene.enemyGroup,
      this.onSkillHit,
      null,
      scene
    );
  }

  static onPlayerPickup(player, drop) {
    Game.systems.RewardSystem.pickup(player, drop);
    drop.destroy();
  }

  static onSkillHit(projectile, enemy) {
    var player = Game.state.player;
    if (!player || !enemy.active || enemy.health.dead) return;

    var skill = projectile.skill || {};
    var damage = player.attack.attack * (skill.damageMultiplier || 1.5);
    Game.systems.CombatSystem.dealDamage(enemy, damage, player);
    projectile.destroy();
  }
}

Game.systems = Game.systems || {};
Game.systems.CollisionSystem = CollisionSystem;
