// ============================================================
// 道具配置表
// type: currency 表示灵石，equipment 表示装备
// ============================================================
var Game = window.Game = window.Game || {};

Game.configs = Game.configs || {};

Game.configs.items = {
  spirit_stone: {
    name: '灵石',
    type: 'currency',
    value: 8,
    texture: 'item_gold'
  },

  iron_sword: {
    name: '玄铁剑',
    type: 'equipment',
    attackBonus: 6,
    texture: 'item_sword'
  },

  jade_pendant: {
    name: '青玉佩',
    type: 'equipment',
    attackBonus: 3,
    texture: 'item_jade'
  }
};
