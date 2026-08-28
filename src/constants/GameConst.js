// ============================================================
// 全局常量：把所有“通用数字/名字”集中放在这里
// 以后想统一调整时，只改这一个文件
// ============================================================
var Game = window.Game = window.Game || {};

Game.GameConst = {
  // 游戏标题
  GAME_TITLE: '仙侠闯关',

  // 存档用的 localStorage 键名
  SAVE_KEY: 'xianxia_game_save_v1',

  // 玩家基础战斗参数（更细致的数值在 assets/data/config/playerConfig.js）
  PLAYER_BASE_SPEED: 220,
  PLAYER_BASE_MAX_HP: 120,
  PLAYER_BASE_ATTACK: 15,
  PLAYER_ATTACK_RANGE: 90,
  PLAYER_ATTACK_COOLDOWN: 500,

  // 飘字动画时长（毫秒）
  DAMAGE_TEXT_DURATION: 600,

  // 游戏世界尺寸的默认上限，防止配置表忘写时出错
  DEFAULT_WORLD_WIDTH: 1600,
  DEFAULT_WORLD_HEIGHT: 1200
};
