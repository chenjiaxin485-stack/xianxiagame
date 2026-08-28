// ============================================================
// 暂停场景：覆盖在游戏上，处理继续/重开/返回
// ============================================================
var Game = window.Game = window.Game || {};

class PauseScene extends Game.SceneBase {
  constructor() {
    super(Game.SceneKeys.PAUSE);
  }

  create() {
    this.screen = new Game.screens.PauseScreen(this, {
      onResume: function () {
        this.resumeGame();
      }.bind(this),
      onRestart: function () {
        this.restartLevel();
      }.bind(this),
      onMenu: function () {
        this.exitToMenu();
      }.bind(this)
    });
  }

  resumeGame() {
    this.scene.stop(Game.SceneKeys.PAUSE);
    this.scene.resume(Game.SceneKeys.GAME);
    this.scene.resume(Game.SceneKeys.UI);
  }

  restartLevel() {
    this.scene.stop(Game.SceneKeys.PAUSE);
    this.scene.stop(Game.SceneKeys.GAME);
    this.scene.stop(Game.SceneKeys.UI);
    this.scene.start(Game.SceneKeys.GAME, {
      levelId: Game.state.currentLevelId
    });
  }

  exitToMenu() {
    this.scene.stop(Game.SceneKeys.PAUSE);
    this.scene.stop(Game.SceneKeys.GAME);
    this.scene.stop(Game.SceneKeys.UI);
    this.scene.start(Game.SceneKeys.MAIN_MENU);
  }
}

Game.scenes = Game.scenes || {};
Game.scenes.PauseScene = PauseScene;
