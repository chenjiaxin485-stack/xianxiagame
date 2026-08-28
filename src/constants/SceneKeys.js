// ============================================================
// 场景名称统一登记
// 场景切换时用这里的名字，避免手写字符串拼错
// ============================================================
var Game = window.Game = window.Game || {};

Game.SceneKeys = {
  BOOT: 'BootScene',
  PRELOAD: 'PreloadScene',
  MAIN_MENU: 'MainMenuScene',
  LEVEL_SELECT: 'LevelSelectScene',
  GAME: 'GameScene',
  UI: 'UIScene',
  PAUSE: 'PauseScene',
  RESULT: 'ResultScene'
};
