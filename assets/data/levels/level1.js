// ============================================================
// 第 1 关：青木林
// 关卡由代码读取，改这里就能调整怪物位置/数量/装饰
// ============================================================
var Game = window.Game = window.Game || {};

Game.levels = Game.levels || {};

Game.levels[1] = {
  id: 1,
  name: '青木林',

  // 地图尺寸
  worldWidth: 1600,
  worldHeight: 1200,

  // 背景颜色
  background: '#16231a',

  // 玩家出生点
  playerStart: { x: 160, y: 160 },

  // 怪物刷新点：全部消灭即可通关
  spawns: [
    { x: 700, y: 220, enemyId: 'wolf' },
    { x: 1100, y: 280, enemyId: 'wolf' },
    { x: 1400, y: 700, enemyId: 'wolf' },
    { x: 900, y: 950, enemyId: 'wolf' },
    { x: 500, y: 800, enemyId: 'wolf' },
    { x: 620, y: 520, enemyId: 'fox' },
    { x: 1230, y: 500, enemyId: 'fox' },
    { x: 300, y: 950, enemyId: 'fox' }
  ],

  // 场景装饰：树和石头，目前只做视觉效果
  decor: [
    { type: 'tree', x: 380, y: 340 },
    { type: 'tree', x: 1300, y: 330 },
    { type: 'tree', x: 260, y: 850 },
    { type: 'tree', x: 820, y: 1120 },
    { type: 'tree', x: 1480, y: 1000 },
    { type: 'rock', x: 550, y: 400 },
    { type: 'rock', x: 1050, y: 620 },
    { type: 'rock', x: 200, y: 620 },
    { type: 'rock', x: 900, y: 300 },
    { type: 'rock', x: 1350, y: 900 }
  ]
};
