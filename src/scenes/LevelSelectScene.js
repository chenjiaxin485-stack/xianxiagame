// ============================================================
// 选关场景：列出已配置的关卡
// ============================================================
var Game = window.Game = window.Game || {};

class LevelSelectScene extends Game.SceneBase {
  constructor() {
    super(Game.SceneKeys.LEVEL_SELECT);
  }

  create() {
    this.screen = new Game.screens.LevelSelectScreen(this, {
      onSelect: function (levelId) {
        this.startLevel(levelId);
      }.bind(this),
      onBack: function () {
        this.scene.start(Game.SceneKeys.MAIN_MENU);
      }.bind(this)
    });
  }

  startLevel(levelId) {
    Game.state.currentLevelId = levelId;
    Game.state.resetRun();
    this.scene.start(Game.SceneKeys.GAME, { levelId: levelId });
  }
}

Game.scenes = Game.scenes || {};
Game.scenes.LevelSelectScene = LevelSelectScene;
