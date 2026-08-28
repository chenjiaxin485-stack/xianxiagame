// ============================================================
// 掉落物实体：怪物死亡后掉出来的灵石/装备
// 玩家碰到即可拾取
// ============================================================
var Game = window.Game = window.Game || {};

class DropItem extends Phaser.Physics.Arcade.Image {
  constructor(scene, x, y, itemId) {
    var cfg = Game.configs.items[itemId];
    if (!cfg) {
      throw new Error('[DropItem] 未知道具: ' + itemId);
    }

    super(scene, x, y, cfg.texture);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.itemId = itemId;
    this.cfg = cfg;
    this.setDepth(Game.LayerDepth.ENTITY + 1);
    this.body.setAllowGravity(false);
    this.body.setImmovable(true);
  }
}

Game.entities = Game.entities || {};
Game.entities.DropItem = DropItem;
