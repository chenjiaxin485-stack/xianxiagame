// ============================================================
// HUD：战斗中的血条、经验条、技能冷却、金币等
// 放在 UIScene 里，和战斗场景分离
// ============================================================
var Game = window.Game = window.Game || {};

Game.ui = Game.ui || {};

class HUD {
  constructor(scene) {
    this.scene = scene;
    this.container = scene.add.container(0, 0).setDepth(Game.LayerDepth.UI);
    this.handlers = [];
    this.skillCooldownMs = 0;
    this.skillCooldownEnd = 0;
    this.skillBarHeight = 44;
    this.build();
    this.bindEvents();
  }

  build() {
    var scene = this.scene;
    var W = scene.scale.width;
    var H = scene.scale.height;

    // 生命条
    this.hpBarBg = scene.add.rectangle(16, 16, 220, 18, 0x000000, 0.5)
      .setOrigin(0, 0)
      .setStrokeStyle(1, 0xffffff, 0.6);
    this.hpBar = scene.add.rectangle(17, 17, 218, 16, 0x4fd26b)
      .setOrigin(0, 0);
    this.hpText = Game.ui.UIFactory.createText(scene, 126, 25, '生命 120/120', {
      fontSize: '13px',
      color: '#ffffff'
    });

    // 经验条
    this.expBarBg = scene.add.rectangle(16, 40, 220, 12, 0x000000, 0.5)
      .setOrigin(0, 0)
      .setStrokeStyle(1, 0xffffff, 0.4);
    this.expBar = scene.add.rectangle(17, 41, 218, 10, 0x8fc7ff)
      .setOrigin(0, 0);
    this.levelText = Game.ui.UIFactory.createText(scene, 126, 46, '等级 1', {
      fontSize: '12px',
      color: '#ffffff'
    });

    // 右上角信息
    this.goldText = Game.ui.UIFactory.createText(scene, W - 180, 18, '灵石 0', {
      fontSize: '18px',
      color: '#ffd76a',
      origin: 1
    });
    this.killText = Game.ui.UIFactory.createText(scene, W - 180, 46, '击杀 0', {
      fontSize: '16px',
      color: '#ffffff',
      origin: 1
    });

    // 暂停按钮
    this.pauseButton = Game.ui.UIFactory.createButton(
      scene, W - 70, 30, 110, 40, '暂停',
      function () {
        Game.bus.emit(Game.EventNames.PAUSE_REQUESTED);
      },
      { fontSize: '18px', depth: Game.LayerDepth.UI + 1 }
    );

    // 技能按钮 + 冷却遮罩
    this.skillBg = scene.add.rectangle(W - 90, H - 60, 140, 48, 0x223d2c)
      .setStrokeStyle(2, 0x7fa88e);
    this.skillText = Game.ui.UIFactory.createText(scene, W - 90, H - 60, '1 御剑术', {
      fontSize: '16px',
      color: '#bfefff'
    });
    this.skillCooldownBar = scene.add.rectangle(
      W - 160, H - 36, 140, this.skillBarHeight,
      0x000000, 0.55
    ).setOrigin(0, 1);

    // 底部提示文字
    this.toastText = Game.ui.UIFactory.createText(scene, W / 2, H - 20, '', {
      fontSize: '16px',
      color: '#ffffff'
    });

    this.container.add([
      this.hpBarBg, this.hpBar, this.hpText,
      this.expBarBg, this.expBar, this.levelText,
      this.goldText, this.killText,
      this.pauseButton,
      this.skillBg, this.skillText, this.skillCooldownBar,
      this.toastText
    ]);

    // 初始宽度按比例设为 1
    this.expBar.width = 218;
  }

  // 订阅需要监听的事件
  bindEvents() {
    var self = this;
    var E = Game.EventNames;

    this.handlers.push({
      event: E.PLAYER_HP_CHANGED,
      fn: function (data) { self.onHpChanged(data); }
    });
    this.handlers.push({
      event: E.PLAYER_EXP_CHANGED,
      fn: function (data) { self.onExpChanged(data); }
    });
    this.handlers.push({
      event: E.PLAYER_LEVEL_UP,
      fn: function (data) {
        self.levelText.setText('等级 ' + data.level);
        self.showToast('升级！当前等级 ' + data.level);
      }
    });
    this.handlers.push({
      event: E.KILL_COUNT_CHANGED,
      fn: function (data) { self.killText.setText('击杀 ' + data.killCount); }
    });
    this.handlers.push({
      event: E.ITEM_PICKED,
      fn: function () { self.goldText.setText('灵石 ' + Game.state.gold); }
    });
    this.handlers.push({
      event: E.SKILL_CAST,
      fn: function (data) {
        self.skillCooldownMs = data.skill.cooldown;
        self.skillCooldownEnd = data.cooldownEnd;
      }
    });
    this.handlers.push({
      event: E.UI_TOAST,
      fn: function (message) { self.showToast(message); }
    });

    for (var i = 0; i < this.handlers.length; i++) {
      Game.bus.on(this.handlers[i].event, this.handlers[i].fn);
    }
  }

  onHpChanged(data) {
    var ratio = data.maxHp <= 0 ? 0 : data.hp / data.maxHp;
    this.hpBar.width = 218 * ratio;
    this.hpText.setText('生命 ' + Math.ceil(data.hp) + '/' + data.maxHp);
  }

  onExpChanged(data) {
    var ratio = data.needed <= 0 ? 0 : data.exp / data.needed;
    this.expBar.width = 218 * Math.max(0, Math.min(1, ratio));
    this.levelText.setText('等级 ' + data.level);
  }

  showToast(message) {
    this.toastText.setText(message);
    this.toastText.setAlpha(1);
    this.scene.tweens.killTweensOf(this.toastText);
    this.scene.tweens.add({
      targets: this.toastText,
      alpha: 0,
      delay: 1400,
      duration: 400
    });
  }

  // 每帧更新技能冷却遮罩
  update(time) {
    var remaining = Math.max(0, this.skillCooldownEnd - time);
    var ratio = this.skillCooldownMs <= 0 ? 0 : remaining / this.skillCooldownMs;
    this.skillCooldownBar.height = this.skillBarHeight * ratio;
  }

  destroy() {
    for (var i = 0; i < this.handlers.length; i++) {
      Game.bus.off(this.handlers[i].event, this.handlers[i].fn);
    }
    this.handlers.length = 0;
    this.container.destroy();
  }
}

Game.ui.HUD = HUD;
