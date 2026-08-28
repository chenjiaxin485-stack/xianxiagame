# 开发规范

## 命名规则

- 文件名使用大驼峰，例如 `Player.js`、`CombatSystem.js`。
- 常量使用全大写，例如 `Game.SceneKeys.MAIN_MENU`。
- 事件名全部放在 `src/constants/EventNames.js`。

## 目录规则

- 图片、音频、配置表只放 `assets/`，代码只放 `src/`。
- 每个文件只负责一件事，遇到“职责模糊”时优先拆分。
- 修改数值优先改配置表，不要在代码里写死魔法数字。

## 如何新增一个怪物

1. 在 `assets/data/config/enemyConfig.js` 增加一条怪物配置。
2. 在 `assets/data/levels/level1.js` 的 `spawns` 里引用这个怪物。
3. 如果要新外观，在 `src/core/AssetManager.js` 加一个占位贴图。

## 如何新增一个关卡

1. 复制 `assets/data/levels/level1.js` 改成 `level2.js`。
2. 在 HTML 的 `<script>` 列表里加载这个新文件。
3. 在选关界面和结算界面的“下一关”逻辑里接入。
