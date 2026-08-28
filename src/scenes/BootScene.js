// ============================================================
// 启动场景：生成占位贴图，然后进入资源加载页
// ============================================================
var Game = window.Game = window.Game || {};

class BootScene extends Game.SceneBase {
  constructor() {
    super(Game.SceneKeys.BOOT);
  }

  create() {
    this.log('启动场景');
    // 用代码生成全部占位贴图，保证第一次打开就有画面
    Game.AssetManager.createPlaceholderTextures(this);
    this.scene.start(Game.SceneKeys.PRELOAD);
  }
}

Game.scenes = Game.scenes || {};
Game.scenes.BootScene = BootScene;
