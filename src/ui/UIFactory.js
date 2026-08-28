// ============================================================
// UI 工厂：统一创建按钮、文字、面板
// 所有界面都用它，保证外观一致
// ============================================================
var Game = window.Game = window.Game || {};

Game.ui = Game.ui || {};

class UIFactory {
  // 创建按钮：返回一个容器，点击时执行 onClick
  static createButton(scene, x, y, width, height, label, onClick, options) {
    options = options || {};

    var container = scene.add.container(x, y);
    var bg = scene.add.rectangle(
      0, 0, width, height,
      options.color || 0x2f6b4f
    ).setStrokeStyle(2, options.strokeColor || 0xcfe8d8);

    var text = scene.add.text(0, 0, label, {
      fontFamily: 'sans-serif',
      fontSize: options.fontSize || '20px',
      color: options.textColor || '#ffffff'
    }).setOrigin(0.5);

    container.add([bg, text]);
    container.setSize(width, height);
    container.setInteractive({ useHandCursor: true });

    container.on('pointerover', function () {
      bg.setFillStyle(options.hoverColor || 0x3d8a63);
    });
    container.on('pointerout', function () {
      bg.setFillStyle(options.color || 0x2f6b4f);
    });
    container.on('pointerdown', function () {
      if (onClick) onClick();
    });

    if (options.depth) container.setDepth(options.depth);
    return container;
  }

  // 创建普通文字
  static createText(scene, x, y, content, options) {
    options = options || {};
    var text = scene.add.text(x, y, content, {
      fontFamily: 'sans-serif',
      fontSize: options.fontSize || '20px',
      color: options.color || '#ffffff',
      align: options.align || 'center'
    });
    if (options.origin !== undefined) {
      text.setOrigin(options.origin);
    } else {
      text.setOrigin(0.5);
    }
    if (options.depth) text.setDepth(options.depth);
    return text;
  }

  // 创建半透明面板（弹窗底框）
  static createPanel(scene, x, y, width, height, options) {
    options = options || {};
    var graphics = scene.add.graphics();
    graphics.fillStyle(options.fill || 0x101d15, options.alpha || 0.92);
    graphics.fillRoundedRect(-width / 2, -height / 2, width, height, 8);
    graphics.lineStyle(2, options.stroke || 0x7fa88e, 1);
    graphics.strokeRoundedRect(-width / 2, -height / 2, width, height, 8);

    var container = scene.add.container(x, y);
    container.add(graphics);
    return container;
  }
}

Game.ui.UIFactory = UIFactory;
