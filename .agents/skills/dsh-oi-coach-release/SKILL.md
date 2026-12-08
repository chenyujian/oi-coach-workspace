---
name: dsh-oi-coach-release
description: >-
  End-to-end release, security, and cross-platform QA checklist for the
  dsh-oi-coach DeepSeek Harness plugin. Use whenever modifying plugins/dsh-oi-coach/,
  bumping plugin versions, fixing Windows console/session issues, or running final
  E2E and read-only cold review before pushing to origin/main.
---

# `dsh-oi-coach` 插件改动与发布核查手册

当本次改动涉及 `plugins/dsh-oi-coach/` 下的前后端代码、UI 状态机或插件配置时，按以下步骤逐项核对，避免遗漏跨平台隐患或隐性状态回归。

## 1. 版本号三件套同步

若属于发版改动（patch / minor），必须同步更新以下 3 处版本号及说明，并同步更新 `scripts/test_oi_coach.mjs` 中的版本断言：
- `plugins/dsh-oi-coach/package.json`（`version` 与 `description`）
- `plugins/dsh-oi-coach/README.md`（首行标题版本号）
- `plugins/dsh-oi-coach/client.js`（`APP_VERSION` 常量）

## 2. 安全、防泄密与护栏排查清单

1. **多接口防旁路**：凡新增含标准答案/防蒙陷阱的数据文件，必须同时核查：
   - `/api/overview`（及所有聚合统计接口）已显式剥离敏感字段；
   - `handleDoc`（`/api/doc`）已拦住该路径的大小写、斜杠折叠与 `/./` 变体（返回 `403`）；
   - 前端弹窗与卡片组件不渲染任何“直接标绿/手动过关”绕过按钮。
2. **隐藏控制标记清洗**：新增 `[[...]]` 后端通关标记时，必须同步做到：
   - `stripCoachControlTags` 彻底摘除展示文本中的标记；
   - 仅在非流式（`!m.streaming`）助手消息且精准匹配当前目标 `subMode` + 当前题卡/题号 ID 时触发状态更新；
   - 跨天重练同题卡时允许刷新今天打卡日期，同天重复打开旧会话不重复提交或覆盖提示。
3. **严格模式物理隔离**：向题目上下文注入实时 OJ 提交源码或错因提示时，必须确认已排除 `closed-book-retest`、`stress-gen`、未交卷封存客观卷与黑盒模考题，并保留“纯实现笔误零提示（严禁点破行号或变量名）”约束。
4. **零原始 LaTeX**：所有新增给孩子看的卡片、题目 JSON、提示词、错题卡与反馈回复，禁止出现 `$...$`、`\\le`、`\\times` 等原始 LaTeX 源码。

## 3. 前端状态机与 Windows 工程清单

1. **Toast 与返回导航**：
   - `setState({ notice: ... })` 必须传 `{ text: '...' }` 对象（顶栏读取 `st.notice?.text`），严禁直接传裸字符串；
   - 回到教练首页的 `returnNav`（`tab: 'coach'`）必须显式关闭当前会话视图并清空 `returnNav`，避免点返回仍停留在对话中。
2. **新开会话切页防丢**：
   - 新开对话发请求前先分配 `chatId` 并写入 `sessionStorage` 与乐观侧栏项；
   - `OiCoachPage` 挂载恢复逻辑必须检查 `hasLiveLocalStream` 与 `!inFlightPollTimer`，防止切换面板回来时掐断流式请求并跳回上一条旧对话；
   - 后端 `handleAgyChat` 在调用可能耗时的 `buildFinalPrompt` 之前先写盘 `pending: true`、注册 `activeChatJobs` 并发出首行 `meta` NDJSON 事件，同时保留 Turn-2 通用寒暄标题升级覆盖。
3. **Windows 零黑窗检查**：
   - 检查 `index.js` 所有新子进程均强制 `windowsHide: true` 且不调用 `where.exe`、`GIT_ASKPASS: 'echo'` 或明文 `cmd.exe`；
   - 涉及 `.cmd/.bat` 垫片解包时，过滤 `IF/SET/REM` 控制行，区分无右 `%` 的 `%~dp0` 与有右 `%` 的 `%dp0%` 占位符，并用 `scripts/test_oi_coach.mjs` 的 `unwrapWindowsCmdShim(..., { forceWin32: true })` 实测覆盖。

## 4. 测试、定时器清理与提交流程

1. **单测钩子与定时器回收**：在 `scripts/test_oi_coach.mjs` 中通过捕获 `useEffect` 测试组件重新挂载时，必须在 `finally` 中调用返回的 cleanup 函数清掉 `OiCoachPage` 的 `45_000ms` 轮询 `setInterval`，确保测试进程正常退出。
2. **门禁顺序执行**：
   ```bash
   node --check plugins/dsh-oi-coach/index.js && node --check plugins/dsh-oi-coach/client.js && node --check scripts/test_oi_coach.mjs
   node scripts/test_oi_coach.mjs
   ```
3. **清理测试副作用后再冷审与提交**：
   ```bash
   git checkout -- profile/activity_timeline.md profile/solved_timeline.md
   git status -sb
   ```
   - 确认工作区仅剩预期改动文件后，拉起物理只读 `reviewer` 子代理冷审 `git diff`，全部阻塞项清零并获得明确 `APPROVED` 后再执行 `commit`、`git pull --rebase origin main` 与 `git push origin main`。
