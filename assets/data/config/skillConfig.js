// ============================================================
// 技能配置表
// 第一版只做“御剑术”，以后新增技能在这里加
// ============================================================
var Game = window.Game = window.Game || {};

Game.configs = Game.configs || {};

Game.configs.skills = {
  sword_flight: {
    name: '御剑术',
    unlocked: true,
    cooldown: 3000,
    damageMultiplier: 2.2,
    projectileSpeed: 420,
    projectileLifetime: 1200,
    texture: 'skill_sword'
  }
};
