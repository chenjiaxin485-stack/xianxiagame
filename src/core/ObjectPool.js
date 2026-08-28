// ============================================================
// 对象池：重复使用对象，避免频繁创建/销毁导致卡顿
// 典型用途：伤害飘字、子弹、特效
// ============================================================
var Game = window.Game = window.Game || {};

class ObjectPool {
  constructor(createFn, resetFn) {
    this._create = createFn;
    this._reset = resetFn || function () {};
    this._free = [];
    this._active = [];
  }

  // 取出一个对象：优先复用，没有空闲对象才新建
  get(...args) {
    var obj = this._free.pop() || this._create(...args);
    this._reset(obj, args);
    if (obj.setActive) obj.setActive(true);
    if (obj.setVisible) obj.setVisible(true);
    this._active.push(obj);
    return obj;
  }

  // 归还对象：隐藏并放回空闲列表
  release(obj) {
    var index = this._active.indexOf(obj);
    if (index >= 0) {
      this._active.splice(index, 1);
    }
    if (obj.setActive) obj.setActive(false);
    if (obj.setVisible) obj.setVisible(false);
    this._free.push(obj);
  }

  // 归还所有活跃对象
  releaseAll() {
    while (this._active.length > 0) {
      this.release(this._active[0]);
    }
  }
}

Game.ObjectPool = ObjectPool;
