// ============================================================
// 存档管理：使用浏览器 localStorage 保存永久进度
// 存档内容：已解锁关卡、累计击杀、累计灵石
// ============================================================
var Game = window.Game = window.Game || {};

class SaveManager {
  constructor() {
    this.key = Game.GameConst.SAVE_KEY;
    this.data = {
      version: 1,
      unlockedLevel: 1,
      totalKills: 0,
      totalGold: 0
    };
    this.load();
  }

  // 从浏览器读取存档
  load() {
    try {
      var raw = localStorage.getItem(this.key);
      if (raw) {
        var parsed = JSON.parse(raw);
        // 把读到的数据合并进默认值，防止老存档缺字段
        Object.assign(this.data, parsed);
      }
    } catch (error) {
      console.warn('[SaveManager] 读取存档失败，将使用新存档', error);
    }
  }

  // 写入浏览器
  save() {
    try {
      localStorage.setItem(this.key, JSON.stringify(this.data));
    } catch (error) {
      console.warn('[SaveManager] 保存存档失败', error);
    }
  }

  getUnlockedLevel() {
    return this.data.unlockedLevel || 1;
  }

  // 解锁新关卡：只允许往更高处解锁
  unlockLevel(levelId) {
    if (levelId > this.getUnlockedLevel()) {
      this.data.unlockedLevel = levelId;
      this.save();
    }
  }

  addKill() {
    this.data.totalKills += 1;
    this.save();
  }

  addGold(amount) {
    this.data.totalGold += amount;
    this.save();
  }

  // 重置全部存档
  reset() {
    this.data = {
      version: 1,
      unlockedLevel: 1,
      totalKills: 0,
      totalGold: 0
    };
    this.save();
  }
}

Game.SaveManager = SaveManager;
Game.save = new SaveManager();
