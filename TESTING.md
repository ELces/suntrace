# 验证说明

在项目根目录运行命令。游戏运行时不需要测试依赖。浏览器测试使用 Playwright Core 和本机已安装的 Chrome、Edge 或 Chromium，必要时将 `CHROME_BIN` 设为浏览器程序的路径。测试浏览器使用独立资料目录，结果截图位于 `shots/`。

## 战斗逻辑

```sh
pnpm test
pnpm run test:model
```

第一项检查升级与重抽、存档复制、复活上限、护盾核心、邀请参数验证、三架战机通关和无尽循环。第二项用五种输入策略、三种难度、三架战机和三个种子模拟 135 局，用于检查难度曲线。模拟结果不能代表真人通关率。

## 浏览器验证

```sh
pnpm run build
pnpm run portable
pnpm run test:release
pnpm run test:wechat
pnpm run test:prepare
pnpm run test:ui
pnpm run test:touch
pnpm run test:gamepad
pnpm run test:fallback
pnpm run test:campaign
```

| 脚本 | 覆盖内容 |
| --- | --- |
| test:release | 将正式站点挂在多级子路径下，模拟网络限速，检查首屏请求、资源来源、断网单文件、损坏的存档和被禁用的存储 |
| test:wechat | 检查桌面、手机、平板和离线版的微信弹窗、二维码放大、下载文件与原图是否一致，以及 Esc 关闭 |
| test:prepare | 生成隔离的测试版本。只有这两个测试版本包含状态观察接口 |
| test:ui | 机库、设置、重试、暂停、恢复、存档统计、挑战链接与两个独立浏览器环境的存档隔离 |
| test:touch | 竖屏入口、锁定竖屏时的旋转坐标、双指操作、触屏技能、旋转暂停与改装选择 |
| test:gamepad | 模拟标准手柄按钮与摇杆，覆盖菜单和战斗 |
| test:fallback | 禁用 WebGL 后用软件渲染进入游戏、射击、翻滚、显示首领和切换战机 |
| test:campaign | 通过键盘和菜单操作连续飞完整个标准难度战役，记录成绩和帧间隔 |

部分界面分支测试通过注入状态触发。完整战役测试仅观察状态和发送按键，不改写战斗数值。触控与手柄使用模拟输入。建议发布后在目标网络、实际手机和实体手柄上复核操作手感。

## 发布前检查

只将 `docs/` 用作站点目录。正式构建不应出现 `window.__app`。首次加载、挑战链接和游戏内音乐均应在项目路径下工作。若播放器在内嵌浏览器里限制分享或全屏，可在系统浏览器打开。

