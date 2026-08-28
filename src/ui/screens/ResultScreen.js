// ============================================================
// 结算界面：胜利/失败、本局数据、下一关/重玩/返回
// ============================================================
var Game = window.Game = window.Game || {};

Game.screens = Game.screens || {};

class ResultScreen {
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
    var options = this.options;

    var overlay = scene.add.rectangle(0, 0, W, H, 0x000000, 0.6)
      .setOrigin(0)
      .setInteractive();
    var panel = Game.ui.UIFactory.createPanel(scene, W / 2, H / 2, 480, 380);

    var title = Game.ui.UIFactory.createText(
      scene, W / 2, H / 2 - 130,
      options.victory ? '通关成功' : '挑战失败',
      {
        fontSize: '44px',
        color: options.victory ? '#ffd76a' : '#ff8080'
      }
    );

    var stats = Game.ui.UIFactory.createText(
      scene, W / 2, H / 2 - 60,
      '击杀 ' + options.killCount +
      '   灵石 ' + options.gold +
      '   等级 ' + options.playerLevel,
      { fontSize: '20px', color: '#ffffff' }
    );

    var buttons = [];
    var hasNext = Game.LevelLoader.getAvailableLevels().indexOf(options.levelId + 1) >= 0;

    if (hasNext) {
      buttons.push(Game.ui.UIFactory.createButton(
        scene, W / 2, H / 2 + 20, 260, 50, '下一关',
        function () {
          if (this.options.onNext) this.options.onNext();
        }.bind(this),
        { depth: Game.LayerDepth.OVERLAY + 1 }
      ));
    }

    buttons.push(Game.ui.UIFactory.createButton(
      scene, W / 2, hasNext ? H / 2 + 90 : H / 2 + 20, 260, 50, '重新挑战',
      function () {
        if (this.options.onReplay) this.options.onReplay();
      }.bind(this),
      { depth: Game.LayerDepth.OVERLAY + 1 }
    ));

    buttons.push(Game.ui.UIFactory.createButton(
      scene, W / 2, hasNext ? H / 2 + 160 : H / 2 + 90, 260, 50, '返回主菜单',
      function () {
        if (this.options.onMenu) this.options.onMenu();
      }.bind(this),
      { depth: Game.LayerDepth.OVERLAY + 1 }
    ));

    this.container.add([overlay, panel, title, stats].concat(buttons));
  }

  destroy() {
    this.container.destroy();
  }
}

Game.screens.ResultScreen = ResultScreen;
