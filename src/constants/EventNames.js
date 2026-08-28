// ============================================================
// 事件名统一登记
// 事件总线通过字符串通信，统一登记可以防止打错字
// ============================================================
var Game = window.Game = window.Game || {};

Game.EventNames = {
  // 玩家相关
  PLAYER_HP_CHANGED: 'player-hp-changed',
  PLAYER_EXP_CHANGED: 'player-exp-changed',
  PLAYER_LEVEL_UP: 'player-level-up',
  PLAYER_STATS_CHANGED: 'player-stats-changed',
  PLAYER_DIED: 'player-died',

  // 战斗相关
  ENEMY_DAMAGED: 'enemy-damaged',
  ENEMY_KILLED: 'enemy-killed',
  DAMAGE_NUMBER: 'damage-number',

  // 道具/奖励相关
  ITEM_PICKED: 'item-picked',
  KILL_COUNT_CHANGED: 'kill-count-changed',

  // 技能相关
  SKILL_CAST: 'skill-cast',
  SKILL_COOLDOWN_CHANGED: 'skill-cooldown-changed',

  // 关卡流程相关
  LEVEL_COMPLETE: 'level-complete',
  LEVEL_FAILED: 'level-failed',
  PAUSE_REQUESTED: 'pause-requested',
  RESUME_REQUESTED: 'resume-requested',
  RESTART_REQUESTED: 'restart-requested',
  EXIT_TO_MENU: 'exit-to-menu',

  // UI 通用
  UI_TOAST: 'ui-toast'
};
