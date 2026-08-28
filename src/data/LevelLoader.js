// ============================================================
// 关卡读取器：从 Game.levels 里按 id 取关卡配置
// ============================================================
var Game = window.Game = window.Game || {};

class LevelLoader {
  // 根据关卡 id 返回关卡配置
  static get(levelId) {
    var level = Game.levels[levelId];
    if (!level) {
      throw new Error('[LevelLoader] 未找到关卡: ' + levelId);
    }
    return level;
  }

  // 返回所有已配置的关卡 id，按从小到大排列
  static getAvailableLevels() {
    var ids = [];
    for (var key in Game.levels) {
      if (Game.levels.hasOwnProperty(key)) {
        ids.push(Number(key));
      }
    }
    ids.sort(function (a, b) { return a - b; });
    return ids;
  }
}

Game.LevelLoader = LevelLoader;
