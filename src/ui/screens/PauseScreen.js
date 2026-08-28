// ============================================================
// 暂停界面
// ============================================================
var Game = window.Game = window.Game || {};

Game.screens = Game.screens || {};

class PauseScreen {
  constructor(scene, options) {
    this.scene = scene;
    this.options = options || {};
    this.container = scene.add.container(0, 0).setDepth(Game.LayerDepth.OVERLAY);
    this.build();
  }

  build() {
    var scene = this.scene;
    var W = scene.scale.width;
    var H = scene.scale.height;

    var overlay = scene.add.rectangle(0, 0, W, H, 0x000000, 0.55)
      .setOrigin(0)
      .setInteractive();
    var panel = Game.ui.UIFactory.createPanel(scene, W / 2, H / 2, 420, 320);
    var title = Game.ui.UIFactory.createText(scene, W / 2, H / 2 - 100, '已暂停', {
      fontSize: '38px',
      color: '#f5e6b8'
    });

    var resumeButton = Game.ui.UIFactory.createButton(
      scene, W / 2, H / 2 - 30, 240, 50, '继续游戏',
      function () {
        if (this.options.onResume) this.options.onResume();
      }.bind(this),
      { depth: Game.LayerDepth.OVERLAY + 1 }
    );
    var restartButton = Game.ui.UIFactory.createButton(
      scene, W / 2, H / 2 + 40, 240, 50, '重新开始',
      function () {
        if (this.options.onRestart) this.options.onRestart();
      }.bind(this),
      { depth: Game.LayerDepth.OVERLAY + 1 }
    );
    var menuButton = Game.ui.UIFactory.createButton(
      scene, W / 2, H / 2 + 110, 240, 50, '返回主菜单',
      function () {
        if (this.options.onMenu) this.options.onMenu();
      }.bind(this),
      { depth: Game.LayerDepth.OVERLAY + 1 }
    );

    this.container.add([overlay, panel, title, resumeButton, restartButton, menuButton]);
  }

  destroy() {
    this.container.destroy();
  }
}

Game.screens.PauseScreen = PauseScreen;
