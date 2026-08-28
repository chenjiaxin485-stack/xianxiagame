// ============================================================
// 主菜单场景：展示标题和按钮
// ============================================================
var Game = window.Game = window.Game || {};

class MainMenuScene extends Game.SceneBase {
  constructor() {
    super(Game.SceneKeys.MAIN_MENU);
  }

  create() {
    this.screen = new Game.screens.MainMenuScreen(this, {
      onStart: function () {
        this.scene.start(Game.SceneKeys.LEVEL_SELECT);
      }.bind(this),
      onReset: function () {
        Game.save.reset();
        this.screen.setStatus('存档已重置');
      }.bind(this)
    });
  }
}

Game.scenes = Game.scenes || {};
Game.scenes.MainMenuScene = MainMenuScene;
