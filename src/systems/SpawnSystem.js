// ============================================================
// 刷怪系统：根据关卡配置生成敌人
// 以后做波次刷怪时，也在这里扩展
// ============================================================
var Game = window.Game = window.Game || {};

class SpawnSystem {
  static spawnLevel(scene, levelConfig) {
    // 创建敌人物理组，统一管理
    scene.enemyGroup = scene.physics.add.group({
      classType: Game.entities.Enemy
    });

    // 遍历关卡配置里的刷新点，逐个生成敌人
    for (var i = 0; i < levelConfig.spawns.length; i++) {
      var spawn = levelConfig.spawns[i];
      var enemy = new Game.entities.Enemy(scene, spawn.x, spawn.y, spawn.enemyId);
      scene.enemyGroup.add(enemy);
    }
  }
}

Game.systems = Game.systems || {};
Game.systems.SpawnSystem = SpawnSystem;
