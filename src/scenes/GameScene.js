// ============================================================
// 游戏主场景：搭建地图、生成敌人、处理输入与战斗流程
// ============================================================
var Game = window.Game = window.Game || {};

class GameScene extends Game.SceneBase {
  constructor() {
    super(Game.SceneKeys.GAME);
  }

  init(data) {
    data = data || {};
    this.levelId = data.levelId || Game.state.currentLevelId || 1;
  }

  create() {
    this.levelConfig = Game.LevelLoader.get(this.levelId);
    var level = this.levelConfig;

    Game.state.currentLevelId = this.levelId;
    Game.state.resetRun();

    this.finished = false;
    this.enemiesRemaining = level.spawns.length;

    // 地图边界和相机
    this.cameras.main.setBackgroundColor(level.background || '#16231a');
    this.cameras.main.setBounds(0, 0, level.worldWidth, level.worldHeight);
    this.physics.world.setBounds(0, 0, level.worldWidth, level.worldHeight);

    // 地面：用 64x64 的占位贴图平铺整张地图
    this.add.tileSprite(0, 0, level.worldWidth, level.worldHeight, 'ground')
      .setOrigin(0)
      .setDepth(Game.LayerDepth.GROUND);

    // 装饰物（树/石头），按 y 坐标决定绘制顺序，更有 2.5D 感
    for (var i = 0; i < level.decor.length; i++) {
      var decor = level.decor[i];
      var key = decor.type === 'tree' ? 'tree' : 'rock';
      this.add.image(decor.x, decor.y, key).setDepth(decor.y);
    }

    // 创建玩家
    this.player = new Game.entities.Player(this, level.playerStart.x, level.playerStart.y);
    Game.state.player = this.player;

    // 掉落物组和技能弹道组
    this.dropGroup = this.physics.add.group({ classType: Game.entities.DropItem });
    this.skillGroup = this.physics.add.group({ classType: Game.entities.SkillProjectile });

    // 刷怪与碰撞
    Game.systems.SpawnSystem.spawnLevel(this, level);
    Game.systems.CollisionSystem.setup(this, level);

    // 键盘输入
    this.cursors = this.input.keyboard.addKeys('W,A,S,D,UP,LEFT,DOWN,RIGHT');
    this.skillKeys = this.input.keyboard.addKeys('ONE,TWO,THREE');
    this.pauseKey = this.input.keyboard.addKey('ESC');
    this.pKey = this.input.keyboard.addKey('P');

    // 鼠标点击攻击
    this.input.on('pointerdown', this.onPointerDown, this);

    // 伤害飘字对象池
    this.damagePool = new Game.ObjectPool(
      function () {
        return this.add.text(0, 0, '', {
          fontFamily: 'sans-serif',
          fontSize: '18px',
          color: '#ffffff',
          stroke: '#000000',
          strokeThickness: 3
        }).setOrigin(0.5).setDepth(Game.LayerDepth.EFFECT);
      }.bind(this),
      function (text, args) {
        text.setText(args[0]);
        text.setColor(args[1]);
        text.setPosition(args[2], args[3]);
        text.setAlpha(1);
      }
    );

    this.bindEvents();

    // 相机跟随玩家
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);

    // 启动 HUD 场景
    this.scene.launch(Game.SceneKeys.UI);
  }

  bindEvents() {
    this.events.on('shutdown', this.onShutdown, this);
    Game.bus.on(Game.EventNames.ENEMY_KILLED, this.onEnemyKilled, this);
    Game.bus.on(Game.EventNames.PLAYER_DIED, this.onPlayerDied, this);
    Game.bus.on(Game.EventNames.PAUSE_REQUESTED, this.onPauseRequested, this);
    Game.bus.on(Game.EventNames.DAMAGE_NUMBER, this.onDamageNumber, this);
  }

  onShutdown() {
    Game.bus.off(Game.EventNames.ENEMY_KILLED, this.onEnemyKilled, this);
    Game.bus.off(Game.EventNames.PLAYER_DIED, this.onPlayerDied, this);
    Game.bus.off(Game.EventNames.PAUSE_REQUESTED, this.onPauseRequested, this);
    Game.bus.off(Game.EventNames.DAMAGE_NUMBER, this.onDamageNumber, this);

    if (this.scene.isActive(Game.SceneKeys.UI) || this.scene.isPaused(Game.SceneKeys.UI)) {
      this.scene.stop(Game.SceneKeys.UI);
    }
  }

  onEnemyKilled(data) {
    var enemy = data.enemy;
    if (!enemy || !enemy.active) return;

    Game.systems.RewardSystem.handleEnemyKilled(enemy);
    enemy.destroy();

    this.enemiesRemaining -= 1;
    if (this.enemiesRemaining <= 0) {
      this.finishLevel(true);
    }
  }

  onPlayerDied() {
    this.finishLevel(false);
  }

  finishLevel(victory) {
    if (this.finished) return;
    this.finished = true;

    if (this.player && this.player.movement) {
      this.player.movement.stop();
    }

    this.scene.launch(Game.SceneKeys.RESULT, {
      victory: victory,
      killCount: Game.state.killCount,
      gold: Game.state.gold,
      playerLevel: this.player ? this.player.model.level : 1,
      levelId: this.levelId
    });
    this.scene.pause(Game.SceneKeys.GAME);
    this.scene.pause(Game.SceneKeys.UI);
  }

  onPauseRequested() {
    if (this.finished) return;
    if (this.scene.isActive(Game.SceneKeys.PAUSE)) return;

    this.scene.launch(Game.SceneKeys.PAUSE);
    this.scene.pause(Game.SceneKeys.GAME);
    this.scene.pause(Game.SceneKeys.UI);
  }

  onDamageNumber(data) {
    var text = this.damagePool.get(data.text, data.color, data.x, data.y);
    this.tweens.add({
      targets: text,
      y: data.y - 36,
      alpha: 0,
      duration: Game.GameConst.DAMAGE_TEXT_DURATION,
      onComplete: function () {
        this.damagePool.release(text);
      }.bind(this)
    });
  }

  update(time, delta) {
    if (!this.player || !this.player.active || this.player.health.dead) return;

    // WASD/方向键移动
    var vx = 0;
    var vy = 0;
    if (this.cursors.W.isDown || this.cursors.UP.isDown) vy -= 1;
    if (this.cursors.S.isDown || this.cursors.DOWN.isDown) vy += 1;
    if (this.cursors.A.isDown || this.cursors.LEFT.isDown) vx -= 1;
    if (this.cursors.D.isDown || this.cursors.RIGHT.isDown) vx += 1;
    if (vx !== 0 || vy !== 0) {
      this.player.targetEnemy = null;
    }
    this.player.movement.moveByVector(vx, vy);

    // 鼠标指向的世界坐标，作为技能瞄准方向
    var pointer = this.input.activePointer;
    var worldPoint = this.cameras.main.getWorldPoint(pointer.x, pointer.y);

    // 技能键
    if (Phaser.Input.Keyboard.JustDown(this.skillKeys.ONE)) {
      this.player.castSkill('sword_flight', worldPoint.x, worldPoint.y);
    }
    if (Phaser.Input.Keyboard.JustDown(this.skillKeys.TWO)) {
      Game.bus.emit(Game.EventNames.UI_TOAST, '技能 2 未开放');
    }
    if (Phaser.Input.Keyboard.JustDown(this.skillKeys.THREE)) {
      Game.bus.emit(Game.EventNames.UI_TOAST, '技能 3 未开放');
    }

    // 暂停
    if (Phaser.Input.Keyboard.JustDown(this.pauseKey) || Phaser.Input.Keyboard.JustDown(this.pKey)) {
      this.onPauseRequested();
    }

    // 更新敌人 AI
    var enemies = this.enemyGroup.getChildren();
    for (var i = 0; i < enemies.length; i++) {
      if (enemies[i].active) {
        enemies[i].update(time, delta);
      }
    }

    // 更新玩家（追击/攻击逻辑）
    this.player.update(time, delta);
  }

  // 鼠标点击：选中敌人作为普攻目标
  onPointerDown(pointer) {
    if (!this.player || this.player.health.dead) return;
    var world = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
    var enemy = this.findEnemyAt(world.x, world.y);
    if (enemy) {
      this.player.targetEnemy = enemy;
    }
  }

  findEnemyAt(x, y) {
    var enemies = this.enemyGroup.getChildren();
    var best = null;
    var bestDist = Infinity;

    for (var i = 0; i < enemies.length; i++) {
      var enemy = enemies[i];
      if (!enemy.active || enemy.health.dead) continue;

      var dist = Math.hypot(enemy.x - x, enemy.y - y);
      var hitRadius = Math.max(enemy.width, enemy.height) * 0.55 + 8;
      if (dist <= hitRadius && dist < bestDist) {
        best = enemy;
        bestDist = dist;
      }
    }
    return best;
  }
}

Game.scenes = Game.scenes || {};
Game.scenes.GameScene = GameScene;
