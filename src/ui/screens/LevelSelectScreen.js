// ============================================================
// 选关界面
// ============================================================
var Game = window.Game = window.Game || {};

Game.screens = Game.screens || {};

class LevelSelectScreen {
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

    scene.cameras.main.setBackgroundColor('#10241a');

    var title = Game.ui.UIFactory.createText(scene, W / 2, 120, '选择关卡', {
      fontSize: '42px',
      color: '#f5e6b8'
    });

    var backButton = Game.ui.UIFactory.createButton(
      scene, 90, 40, 120, 44, '返回',
      function () {
        if (this.options.onBack) this.options.onBack();
      }.bind(this),
      { fontSize: '18px', depth: Game.LayerDepth.OVERLAY + 1 }
    );

    var levelIds = Game.LevelLoader.getAvailableLevels();
    var unlocked = Game.save.getUnlockedLevel();
    var buttons = [backButton];

    for (var i = 0; i < levelIds.length; i++) {
      (function (levelId, index) {
        var level = Game.levels[levelId];
        var locked = levelId > unlocked;
        var label = locked
          ? '第 ' + levelId + ' 关 未解锁'
          : '第 ' + levelId + ' 关 ' + level.name;

        var x = W / 2 + (index - (levelIds.length - 1) / 2) * 240;
        var button = Game.ui.UIFactory.createButton(
          scene, x, H / 2, 220, 64, label,
          function () {
            if (locked) {
              Game.bus.emit(Game.EventNames.UI_TOAST, '先通关前面的关卡');
            } else if (this.options.onSelect) {
              this.options.onSelect(levelId);
            }
          }.bind(this),
          {
            color: locked ? 0x333a36 : 0x2f6b4f,
            hoverColor: locked ? 0x333a36 : 0x3d8a63,
            fontSize: '18px',
            depth: Game.LayerDepth.OVERLAY + 1
          }
        );
        buttons.push(button);
      }).call(this, levelIds[i], i);
    }

    this.container.add([title].concat(buttons));
  }

  destroy() {
    this.container.destroy();
  }
}

Game.screens.LevelSelectScreen = LevelSelectScreen;
