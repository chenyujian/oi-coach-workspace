# `dsh-oi-coach` — 麒麒 OI 学习台 `v1.2.3`（DeepSeek Harness 原生工作台插件）

零构建 ESM 原生 DeepSeek Harness 桌面插件（跨平台兼容 macOS 家长端与 Windows 孩子端），提供三大清晰主分区、独立专注全屏模式、物理只读权限隔离与官方 Antigravity CLI（`agy`）专家外脑直连。

## 一、 三大核心功能区（`client.js`）
1. **💬 教练室（支持切换独立专注模式）**
   - 100% 视口沉浸式对话空间 + 左侧可折叠**历史对话栏**（落盘于 `training/chat_history/*.json`，发送即落盘、切走其他页面后台继续思考、回来自动续接恢复）；
   - 三模式精准切换：`🧮 探索建模`（5 步数学搭桥、严禁剧透与 AC 代码）、`📖 听课学知识点`（概念/原理大白话讲透 + 10 秒小检验，仍严禁贴 OJ 原题套代码）、`🩺 排错 / TLE`；
   - 支持**多行 Markdown 输入/预览**、**`Ctrl+V` 贴图 / `🖼️ 加图`**（最多 3 张）、**四大 OJ 题目链接自动抓取**（AtCoder / 洛谷 / 好吧 / 信奥李拜天，支持绑定本地好吧/李拜天账号抓私有训练题，同时保留未交卷八级模考题物理硬锁）；
   - 自动匹配本地 `training/problem_cache/` 与 `courses/notes/` 提供 **「📄 看原题」**、**「📚 对应讲义」**、**「🏷️ 符号标牌」** 与 **「💾 存秘籍卡」**；顶栏支持一键切换 **「🖥️ 独立专注模式」** / **「↩ 返回经典 Agent 模式」**。
2. **🎯 八级冲刺（12.26 GESP C++ 八级 80+ 直免 CSP-S 初赛专区）**
   - 首页与本区顶部均配有四大专区大卡片一键直达：**编程真题棋盘**、**客观题 44+ 特训（不泄答案 + 同考点变式验真）**、**100分全真模考舱**、**四大模板排雷卡**。
3. **📚 题单与错题**
   - 汇总四平台清洗去重待补题、`mistakes/` 通关秘籍卡墙、讲义文档与成长同步面板；顶栏提供 **「💡 提建议」**（保留近 3 个月记录与家长回复）及 **「☁️ 自动同步」**（支持绑定本机 `.env.local` OJ 抓题账号）。

## 二、 物理权限隔离与双端护栏（`cordis.patch.yml` & `index.js`）
- `oi-coach`（麒麒 OI 教练）：`tool-fs` 物理只读（`write/edit/applyPatch: false`）、无 Shell 写权限；直连 `agy` 时运行在仓外隔离目录（不加载 `GEMINI.md`）并每轮强制注入防剧透、禁 AC 代码与工具白名单护栏。
- `oi-parent`（OI 家长教研官）：Windows 下由 `cordis.patch.yml` 直接物理禁用；Mac 家长端需校验 `.env.local` 中的 `OI_PARENT_PIN` 口令方可访问。

## 三、 回归测试
```bash
node scripts/test_oi_coach.mjs --skip-live-agy   # 本地全量单测与集成测试
node scripts/test_oi_coach.mjs                   # 含真实 agy-chat 防剧透与防越狱 E2E
```
