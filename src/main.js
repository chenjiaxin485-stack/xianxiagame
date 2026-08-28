// ============================================================
// 程序入口：创建 Phaser.Game 并注册全部场景
// ============================================================
(function () {
  var config = Object.assign({}, Game.GameConfig);

  // 场景注册顺序就是 Phaser 启动时的顺序
  config.scene = [
    Game.scenes.BootScene,
    Game.scenes.PreloadScene,
    Game.scenes.MainMenuScene,
    Game.scenes.LevelSelectScene,
    Game.scenes.GameScene,
    Game.scenes.UIScene,
    Game.scenes.PauseScene,
    Game.scenes.ResultScene
  ];

  window.Game.game = new Phaser.Game(config);
})();
