// ============================================================
// 资源管理器：当前用代码生成“占位贴图”
// 以后换成真实仙侠美术时，在 PreloadScene 加载图片即可
// ============================================================
var Game = window.Game = window.Game || {};

class AssetManager {
  // 在启动场景里调用，一次性生成所有占位贴图
  static createPlaceholderTextures(scene) {
    var textures = [
      { key: 'ground', w: 64, h: 64, draw: this.drawGround },
      { key: 'player', w: 48, h: 48, draw: this.drawPlayer },
      { key: 'enemy_wolf', w: 44, h: 44, draw: this.drawWolf },
      { key: 'enemy_fox', w: 44, h: 44, draw: this.drawFox },
      { key: 'item_gold', w: 28, h: 28, draw: this.drawGold },
      { key: 'item_sword', w: 28, h: 32, draw: this.drawSword },
      { key: 'item_jade', w: 26, h: 26, draw: this.drawJade },
      { key: 'skill_sword', w: 32, h: 32, draw: this.drawSkillSword },
      { key: 'slash', w: 64, h: 64, draw: this.drawSlash },
      { key: 'tree', w: 96, h: 112, draw: this.drawTree },
      { key: 'rock', w: 64, h: 40, draw: this.drawRock }
    ];

    for (var i = 0; i < textures.length; i++) {
      this._makeTexture(scene, textures[i]);
    }
  }

  // 生成一张贴图：画完图形后转成贴图，再销毁画板
  static _makeTexture(scene, item) {
    if (scene.textures.exists(item.key)) return;
    var graphics = scene.add.graphics();
    item.draw(graphics, item.w, item.h);
    graphics.generateTexture(item.key, item.w, item.h);
    graphics.destroy();
  }

  static drawGround(g, w, h) {
    g.fillStyle(0x243b2b, 1);
    g.fillRect(0, 0, w, h);
    g.lineStyle(1, 0x2f4a37, 0.5);
    g.lineBetween(0, 16, w, 16);
    g.lineBetween(0, 48, w, 48);
    g.lineBetween(16, 0, 16, h);
    g.lineBetween(48, 0, 48, h);
    g.fillStyle(0x2c4a34, 0.45);
    g.fillRect(8, 24, 10, 6);
    g.fillRect(38, 8, 8, 5);
  }

  static drawPlayer(g, w, h) {
    var cx = w / 2;
    var cy = h / 2;
    g.fillStyle(0x3f7ef0, 1);
    g.fillCircle(cx, cy, 18);
    g.lineStyle(3, 0xffffff, 1);
    g.strokeCircle(cx, cy, 18);
    g.fillStyle(0x9cc4ff, 1);
    g.fillCircle(cx, cy - 4, 9);
    g.fillStyle(0xffffff, 1);
    g.fillTriangle(cx, cy - 24, cx - 5, cy - 14, cx + 5, cy - 14);
  }

  static drawWolf(g, w, h) {
    var cx = w / 2;
    var cy = h / 2;
    g.fillStyle(0xd9534f, 1);
    g.fillCircle(cx, cy, 18);
    g.lineStyle(2, 0x7a2320, 1);
    g.strokeCircle(cx, cy, 18);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(cx - 6, cy - 4, 4);
    g.fillCircle(cx + 6, cy - 4, 4);
    g.fillStyle(0x222222, 1);
    g.fillCircle(cx - 5, cy - 3, 2);
    g.fillCircle(cx + 7, cy - 3, 2);
  }

  static drawFox(g, w, h) {
    var cx = w / 2;
    var cy = h / 2;
    g.fillStyle(0xe8934a, 1);
    g.fillCircle(cx, cy, 18);
    g.lineStyle(2, 0x8a4a1a, 1);
    g.strokeCircle(cx, cy, 18);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(cx - 6, cy - 4, 4);
    g.fillCircle(cx + 6, cy - 4, 4);
    g.fillStyle(0x222222, 1);
    g.fillCircle(cx - 5, cy - 3, 2);
    g.fillCircle(cx + 7, cy - 3, 2);
  }

  static drawGold(g, w, h) {
    var cx = w / 2;
    var cy = h / 2;
    g.fillStyle(0xffd76a, 1);
    g.fillTriangle(cx, cy - 10, cx + 10, cy, cx, cy + 10);
    g.fillTriangle(cx, cy - 10, cx - 10, cy, cx, cy + 10);
    g.lineStyle(1, 0x8a6d1a, 1);
    g.strokeTriangle(cx, cy - 10, cx + 10, cy, cx, cy + 10);
    g.strokeTriangle(cx, cy - 10, cx - 10, cy, cx, cy + 10);
  }

  static drawSword(g, w, h) {
    var cx = w / 2;
    g.fillStyle(0x9fb8d8, 1);
    g.fillRect(cx - 2, 2, 4, 20);
    g.fillStyle(0x7a5c2e, 1);
    g.fillRect(cx - 7, 12, 14, 4);
    g.fillStyle(0xc9a227, 1);
    g.fillRect(cx - 2, 22, 4, 8);
  }

  static drawJade(g, w, h) {
    var cx = w / 2;
    var cy = h / 2;
    g.fillStyle(0x6fd8a2, 1);
    g.fillCircle(cx, cy, 11);
    g.lineStyle(2, 0xffffff, 1);
    g.strokeCircle(cx, cy, 11);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(cx, cy, 4);
  }

  static drawSkillSword(g, w, h) {
    var cx = w / 2;
    var cy = h / 2;
    g.fillStyle(0x8ee6ff, 0.45);
    g.fillCircle(cx, cy, 15);
    g.fillStyle(0xd9f6ff, 1);
    g.fillCircle(cx, cy, 9);
    g.lineStyle(2, 0xffffff, 1);
    g.strokeCircle(cx, cy, 9);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(cx, cy, 3);
  }

  static drawSlash(g, w, h) {
    var cx = w / 2;
    var cy = h / 2;
    g.lineStyle(5, 0xffffff, 0.9);
    g.beginPath();
    g.arc(cx, cy, 26, -0.7, 0.7);
    g.strokePath();
    g.lineStyle(3, 0xbfefff, 0.9);
    g.beginPath();
    g.arc(cx, cy, 19, -0.5, 0.5);
    g.strokePath();
  }

  static drawTree(g, w, h) {
    var cx = w / 2;
    g.fillStyle(0x6b4a2f, 1);
    g.fillRect(cx - 10, 34, 20, 58);
    g.fillStyle(0x2e7d46, 1);
    g.fillCircle(cx - 22, 24, 26);
    g.fillCircle(cx + 22, 24, 26);
    g.fillStyle(0x3b9c5a, 1);
    g.fillCircle(cx, 6, 34);
  }

  static drawRock(g, w, h) {
    var cx = w / 2;
    var cy = h / 2;
    g.fillStyle(0x8b8f8c, 1);
    g.fillEllipse(cx, cy, w - 4, h - 4);
    g.lineStyle(2, 0x555b58, 1);
    g.strokeEllipse(cx, cy, w - 4, h - 4);
    g.fillStyle(0x9fa5a1, 1);
    g.fillEllipse(cx - 8, cy - 4, 16, 8);
  }
}

Game.AssetManager = AssetManager;
