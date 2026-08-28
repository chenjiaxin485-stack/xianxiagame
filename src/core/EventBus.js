// ============================================================
// 全局事件总线：场景/系统之间互相喊话用的“对讲机”
// A 喊一嗓子，B 收到后干活，双方不需要认识彼此
// ============================================================
var Game = window.Game = window.Game || {};

class EventBus {
  constructor() {
    // 底层直接使用 Phaser 自带的事件发射器
    this._emitter = new Phaser.Events.EventEmitter();
  }

  // 订阅事件：event 触发时调用 fn
  on(event, fn, context) {
    this._emitter.on(event, fn, context);
    return this;
  }

  // 只触发一次的事件订阅
  once(event, fn, context) {
    this._emitter.once(event, fn, context);
    return this;
  }

  // 取消订阅
  off(event, fn, context, once) {
    this._emitter.off(event, fn, context, once);
    return this;
  }

  // 发布事件：带上参数喊出去
  emit(event, ...args) {
    this._emitter.emit(event, ...args);
  }
}

Game.EventBus = EventBus;

// 整个游戏只使用一个全局事件总线
Game.bus = new Game.EventBus();
