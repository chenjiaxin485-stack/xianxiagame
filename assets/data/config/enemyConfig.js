// ============================================================
// 敌人配置表
// 想新增怪物，在这里加一条配置即可
// ============================================================
var Game = window.Game = window.Game || {};

Game.configs = Game.configs || {};

Game.configs.enemies = {
  // 青狼妖：血量高、速度慢
  wolf: {
    name: '青狼妖',
    texture: 'enemy_wolf',
    maxHp: 40,
    attack: 8,
    speed: 80,
    attackRange: 48,
    attackCooldown: 1000,
    aggroRange: 320,
    expReward: 25,
    goldReward: 6,
    dropTable: [
      { itemId: 'spirit_stone', chance: 45 },
      { itemId: 'iron_sword', chance: 12 }
    ]
  },

  // 火狐妖：血量低、速度快
  fox: {
    name: '火狐妖',
    texture: 'enemy_fox',
    maxHp: 30,
    attack: 6,
    speed: 110,
    attackRange: 46,
    attackCooldown: 800,
    aggroRange: 380,
    expReward: 20,
    goldReward: 5,
    dropTable: [
      { itemId: 'spirit_stone', chance: 50 },
      { itemId: 'jade_pendant', chance: 8 }
    ]
  }
};
