// ============================================================
// 结算场景：胜利/失败后展示数据与后续按钮
// ============================================================
var Game = window.Game = window.Game || {};

class ResultScene extends Game.SceneBase {
  constructor() {
    super(Game.SceneKeys.RESULT);
  }

  create(data) {
    data = data || {};

    // 只有胜利才解锁下一关
    if (data.victory) {
      Game.save.unlockLevel(data.levelId + 1);
    }

    this.screen = new Game.screens.ResultScreen(this, {
      victory: data.victory,
      killCount: data.killCount,
      gold: data.gold,
      playerLevel: data.playerLevel,
      levelId: data.levelId,
      onNext: function () {
        this.nextLevel(data);
      }.bind(this),
      onReplay: function () {
        this.replayLevel(data);
      }.bind(this),
      onMenu: function () {
        this.exitToMenu();
      }.bind(this)
    });
  }

  nextLevel(data) {
    this.scene.stop(Game.SceneKeys.RESULT);
    this.scene.stop(Game.SceneKeys.GAME);
    this.scene.stop(Game.SceneKeys.UI);
    Game.state.currentLevelId = data.levelId + 1;
    Game.state.resetRun();
    this.scene.start(Game.SceneKeys.GAME, {
      levelId: data.levelId + 1
    });
  }

  replayLevel(data) {
    this.scene.stop(Game.SceneKeys.RESULT);
    this.scene.stop(Game.SceneKeys.GAME);
    this.scene.stop(Game.SceneKeys.UI);
    Game.state.resetRun();
    this.scene.start(Game.SceneKeys.GAME, {
      levelId: data.levelId
    });
  }

  exitToMenu() {
    this.scene.stop(Game.SceneKeys.RESULT);
    this.scene.stop(Game.SceneKeys.GAME);
    this.scene.stop(Game.SceneKeys.UI);
    this.scene.start(Game.SceneKeys.MAIN_MENU);
  }
}

Game.scenes = Game.scenes || {};
Game.scenes.ResultScene = ResultScene;
