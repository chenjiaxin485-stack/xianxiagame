// ============================================================
// 音频管理器：目前是占位实现
// 以后放入音乐/音效素材后，在这里统一播放和调音量
// ============================================================
var Game = window.Game = window.Game || {};

class AudioManager {
  constructor() {
    this.muted = false;
  }

  playBgm(key) {
    console.log('[AudioManager] 占位：播放背景音乐', key);
  }

  playSfx(key) {
    console.log('[AudioManager] 占位：播放音效', key);
  }

  setMuted(muted) {
    this.muted = muted;
  }
}

Game.AudioManager = AudioManager;
Game.audio = new Game.AudioManager();
