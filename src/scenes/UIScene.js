// ============================================================
// UI 叠加场景：负责 HUD 显示，不参与战斗逻辑
// ============================================================
var Game = window.Game = window.Game || {};

class UIScene extends Game.SceneBase {
  constructor() {
    super(Game.SceneKeys.UI);
  }

  create() {
    this.hud = new Game.ui.HUD(this);
    this.events.on('shutdown', this.onShutdown, this);
  }

  update(time) {
    if (this.hud) {
      this.hud.update(time);
    }
  }

  onShutdown() {
    if (this.hud) {
      this.hud.destroy();
      this.hud = null;
    }
  }
}

Game.scenes = Game.scenes || {};
Game.scenes.UIScene = UIScene;
