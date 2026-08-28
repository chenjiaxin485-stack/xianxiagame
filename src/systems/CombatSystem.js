// ============================================================
// 战斗系统：伤害结算、技能释放、飘字通知
// 所有“打一下”都走这里，方便统一管理规则
// ============================================================
var Game = window.Game = window.Game || {};

class CombatSystem {
  // 对目标造成伤害，并处理死亡广播
  static dealDamage(target, amount, source) {
    if (!target || !target.active || !target.health || target.health.dead) return 0;

    var dmg = Math.max(1, Math.round(amount));
    target.health.takeDamage(dmg);

    // 飘字：玩家受伤用红色，其他用白色
    Game.bus.emit(Game.EventNames.DAMAGE_NUMBER, {
      x: target.x,
      y: target.y - 26,
      text: String(dmg),
      color: target === Game.state.player ? '#ff8080' : '#ffffff'
    });

    // 玩家血量变化通知 HUD
    if (target === Game.state.player) {
      Game.bus.emit(Game.EventNames.PLAYER_HP_CHANGED, {
        hp: target.health.hp,
        maxHp: target.health.maxHp
      });
    }

    // 死亡后分别广播敌人死亡/玩家死亡
    if (target.health.dead) {
      if (target instanceof Game.entities.Enemy) {
        target.onDeath();
      } else if (target === Game.state.player) {
        Game.bus.emit(Game.EventNames.PLAYER_DIED, { player: target });
      }
    }

    return dmg;
  }

  // 释放技能：在施法者位置生成一个飞剑弹道
  static castSkill(caster, skill, aimX, aimY) {
    var scene = caster.scene;
    var angle = Math.atan2(aimY - caster.y, aimX - caster.x);
    var projectile = new Game.entities.SkillProjectile(
      scene,
      caster.x,
      caster.y,
      skill.texture,
      skill,
      angle
    );
    scene.skillGroup.add(projectile);
  }
}

Game.systems = Game.systems || {};
Game.systems.CombatSystem = CombatSystem;
