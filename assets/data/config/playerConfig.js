// ============================================================
// 玩家数值配置表
// 想改玩家强度，优先改这里，不用碰代码
// ============================================================
var Game = window.Game = window.Game || {};

Game.configs = Game.configs || {};

Game.configs.player = {
  // 玩家初始属性
  base: {
    maxHp: 120,
    attack: 15,
    speed: 220
  },

  // 升级成长属性
  levelUp: {
    baseExp: 60,      // 升到 2 级需要的经验
    expGrowth: 35,    // 之后每升一级，需求经验额外增加的值
    hpGrowth: 12,     // 每升一级增加的生命上限
    attackGrowth: 3   // 每升一级增加的攻击力
  }
};
