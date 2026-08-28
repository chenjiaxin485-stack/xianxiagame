// ============================================================
// 数据读取器：统一读取配置表和关卡数据
// 当前配置是 JS 文件，以后如果换成 JSON 也只需改这里
// ============================================================
var Game = window.Game = window.Game || {};

class DataLoader {
  // 读取配置表里的某一条，例如 get('enemies', 'wolf')
  static get(tableName, id) {
    var table = Game.configs[tableName];
    if (!table) {
      throw new Error('[DataLoader] 配置表不存在: ' + tableName);
    }
    var item = table[id];
    if (!item) {
      throw new Error('[DataLoader] 配置不存在: ' + tableName + '.' + id);
    }
    return item;
  }

  // 读取整个配置表
  static getAll(tableName) {
    return Game.configs[tableName] || {};
  }
}

Game.DataLoader = DataLoader;
