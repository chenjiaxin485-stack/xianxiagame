// ============================================================
// 主菜单界面
// ============================================================
var Game = window.Game = window.Game || {};

Game.screens = Game.screens || {};

class MainMenuScreen {
  constructor(scene, options) {
    this.scene = scene;
    this.options = options || {};
    this.container = scene.add.container(0, 0).setDepth(Game.LayerDepth.OVERLAY);
    this.statusText = null;
    this.build();
  }

  build() {
    var scene = this.scene;
    var W = scene.scale.width;
    var H = scene.scale.height;

    scene.cameras.main.setBackgroundColor('#0d1f14');

    var title = Game.ui.UIFactory.createText(scene, W / 2, 130, Game.GameConst.GAME_TITLE, {
      fontSize: '58px',
      color: '#f5e6b8'
    });
    var subtitle = Game.ui.UIFactory.createText(scene, W / 2, 195, '仙侠 2.5D 打怪冒险', {
      fontSize: '22px',
      color: '#9fc7ab'
    });

    var startButton = Game.ui.UIFactory.createButton(
      scene, W / 2, 290, 260, 58, '开始游戏',
      function () {
        if (this.options.onStart) this.options.onStart();
      }.bind(this),
      { depth: Game.LayerDepth.OVERLAY + 1 }
    );

    var resetButton = Game.ui.UIFactory.createButton(
      scene, W / 2, 370, 260, 50, '重置存档',
      function () {
        if (this.options.onReset) this.options.onReset();
      }.bind(this),
      { depth: Game.LayerDepth.OVERLAY + 1 }
    );

    this.statusText = Game.ui.UIFactory.createText(scene, W / 2, 440, '', {
      fontSize: '16px',
      color: '#9fc7ab'
    });

    this.container.add([title, subtitle, startButton, resetButton, this.statusText]);
  }

  setStatus(text) {
    this.statusText.setText(text);
  }

  destroy() {
    this.container.destroy();
  }
}

Game.screens.MainMenuScreen = MainMenuScreen;
