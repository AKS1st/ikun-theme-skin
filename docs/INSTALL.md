# 安装指南（INSTALL.md）

本插件是 DeepSeek Harness 的**动态 Cordis 插件（Client 端）**。动态插件只存在于进程内存，不写磁盘——因此安装 = 把源码粘贴给 `cordis_define`，激活 = `cordis_run`。

## 前置条件

- 运行中的 DeepSeek Harness（Web GUI 已打开）
- 当前会话具备 Cordis 动态插件能力（`cordis_define` / `cordis_run` 工具）

## 安装步骤

### 方式 A：直接复制源码（推荐）

1. 复制 [`src/client.js`](../src/client.js) 中的**函数体**（从 `return {` 到末尾的 `}` 整段，不含文件头注释）
2. 在会话中执行：

   ```
   cordis_define
   plugin: new，idPrefix: ikun
   name: IKUN 主题皮肤
   purpose: ikun 应援主题 + 全屏壁纸 + 发送音效 + 音乐盒
   code.client: <粘贴刚才复制的函数体>
   ```

3. 执行 `cordis_run`（首次运行 Client 插件需要你在界面中允许授权）
4. 完成后界面自动应用浅色主题、开始壁纸轮播、右下角出现小坤坤

### 方式 B：让模型读取文件后安装

如果会话环境能访问本仓库文件，直接把 `src/client.js` 的文件路径告诉模型，让它读取后填入 `cordis_define` 的 `code.client`。

## 使用

| 操作 | 效果 |
| --- | --- |
| 发送任意消息（回车或点发送） | 播放「你干嘛~哎哟」 |
| 点侧边栏底部「IKUN 音乐」 | 开关音乐盒 |
| 音乐盒 ▶ 播放 | 基尼太美音乐，坤坤跳舞转球 |
| 设置 → 通用 → 外观 | 系统主题列表已含 3 个 ikun 主题 |
| 设置 → IKUN 主题 | 主题切换 / 🖼 换一张 / 音乐控制 |

## 常见问题

- **发送没声音**：浏览器自动播放策略要求页面至少有一次用户交互；先点击一下页面任意位置即可。若仍无声，按 F12 查看 Console 中 `ikun:` 开头的日志。
- **壁纸没显示**：壁纸仅在 ikun 主题激活时显示（切回系统主题会自动撤下）；图片加载失败会落到渐变底色，属正常降级。
- **卸载**：`cordis_stop` 停用（保留定义可再启动）或 `cordis_undefine` 彻底删除；外观行、壁纸、主题全部自动还原。
- **重启后插件消失**：动态插件不持久化，属正常行为；重新 `cordis_run` 即可（已授权的 Package 无需重复授权）。

## 素材替换

所有外部资源在 `src/client.js` 顶部常量区与 `WALLPAPERS` 数组中集中管理，直接替换 URL 即可。
