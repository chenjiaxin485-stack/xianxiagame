// ============================================================
// 资源加载场景：目前加载的是程序生成的贴图，所以直接放行
// 以后换成真实图片/音频时，在这里用 this.load 加载
// ============================================================
var Game = window.Game = window.Game || {};

class PreloadScene extends Game.SceneBase {
  constructor() {
    super(Game.SceneKeys.PRELOAD);
  }

  create() {
    this.log('资源加载场景（当前为占位实现）');

    var W = this.scale.width;
    var H = this.scale.height;

    this.add.text(W / 2, H / 2 - 60, '正在进入仙侠世界...', {
      fontFamily: 'sans-serif',
      fontSize: '26px',
      color: '#f5e6b8'
    }).setOrigin(0.5);

    var barBg = this.add.rectangle(W / 2, H / 2 + 10, 300, 18, 0x000000, 0.6);
    var bar = this.add.rectangle(W / 2 - 150, H / 2 + 10, 0, 14, 0x7fd4a0)
      .setOrigin(0, 0.5);

    // 占位加载动画：进度条走完后进入主菜单
    this.tweens.add({
      targets: bar,
      width: 300,
      duration: 600,
      onComplete: function () {
        this.scene.start(Game.SceneKeys.MAIN_MENU);
      },
      onCompleteScope: this
    });
  }
}

Game.scenes = Game.scenes || {};
Game.scenes.PreloadScene = PreloadScene;
