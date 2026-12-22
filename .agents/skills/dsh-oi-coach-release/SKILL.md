---
name: dsh-oi-coach-release
description: >-
  End-to-end release, security, and cross-platform QA checklist for the
  dsh-oi-coach DeepSeek Harness plugin. Use whenever modifying plugins/dsh-oi-coach/,
  bumping plugin versions, fixing Windows console/session issues, or running final
  E2E and read-only cold review before pushing to origin/main.
---

# `dsh-oi-coach` 插件改动与发布核查手册

当本次改动涉及 `plugins/dsh-oi-coach/`、`AGENTS.md`、`.dsh/skills/` 或同步脚本时，按本清单逐项核对，并与 `GEMINI.md` 的分级门禁保持严格一致。

## 1. 版本、更新日志与测试断言一致性

凡发版改动（patch / minor），必须同步更新以下全部位置并确保文案一致（禁止只改版本号漏写日志）：
- `plugins/dsh-oi-coach/package.json`（`version` 与 `description`）
- `plugins/dsh-oi-coach/README.md`（首行标题版本号）
- `plugins/dsh-oi-coach/client.js`（`APP_VERSION` 常量与 `CHANGELOG_ENTRIES` 顶部最新条目）
- `scripts/test_oi_coach.mjs`（版本与更新日志断言）

## 2. 安全、防泄密与教学规则多入口一致性清单

1. **多入口零泄密与讲义折页隔离**：
   - 含参考答案/评分规则的数据文件必须同时从 `/api/overview` 与 `/api/doc`（含大小写、斜杠折叠与 `/./` 变体返回 `403`）彻底屏蔽；前端绝不提供“跳过验真直接打卡/通关”按钮；
   - 未 AC 编程真题与模考替补题在卡片与模板排雷卡中必须脱敏考点标签（`🔒 AC 后解锁考点标签`）；
   - 普通做题模式下（含第 2 轮），未 AC 讲义 `<details>` 折页严禁旁路注入教练上下文（仅 `lecture-digest` 模式授权读取）。
2. **教学规则四处一致性核对**（凡修改辅导方法论/护栏必查）：
   - 根规则：`AGENTS.md`（身份边界、S1~S5 公理、零提示、防泄题复盘）
   - 技能细则：`.dsh/skills/{socratic-hint,bug-clinic,post-mortem}/SKILL.md`
   - DSH 预设：`plugins/dsh-oi-coach/cordis.patch.yml`（`oi-coach` 与 `oi-parent`）
   - Web 运行时：`plugins/dsh-oi-coach/index.js`（`buildSelfContainedChildRules`、`GESP8_ARCHETYPE_META`、`gateLines`/`gateVerifyBlock`、`fiveStepLines`、`consult_antigravity`）及 `scripts/test_oi_coach.mjs` 回归断言。
   - 重点不变量：① 四大建模跃迁禁直接点破与问句偷渡；② 单锚点防撞数与未算通前锁锚排惑；③ 纯实现笔误无论连交几次均零提示；④ 上机门禁（B 型简单保底暴力 vs 满分必过自检卡）；⑤ 未攻克卡题禁借复盘泄正解且无回执绝不虚报已保存；⑥ 全程零原始 LaTeX。
3. **隐藏控制标记清洗与严格模式物理隔离**：
   - 新增 `[[...]]` 标记须经 `stripCoachControlTags` 摘除，且仅在非流式（`!m.streaming`）助手消息且精准匹配目标 `subMode` + 题号 ID 时生效；
   - 实时 OJ 提交源码注入必须排除 `closed-book-retest`、`stress-gen`、未交卷封存客观卷与黑盒模考题。

## 3. 跨平台工程、扫码与临时资源生命周期清单

1. **Windows 零黑窗硬约束**：
   - `index.js` 所有子进程强制 `windowsHide: true`、`stdio[0] = 'ignore'`（或流式管道），禁止调用 `where.exe`、`GIT_ASKPASS: 'echo'` 或明文 `cmd.exe`；
   - `.cmd/.bat` 垫片解包须跳过 `IF/SET/REM` 控制行，区分 `%~dp0` 与 `%dp0%`，并用 `unwrapWindowsCmdShim(..., { forceWin32: true })` 覆盖验证。
2. **草稿拍照、扫码上传与临时端口生命周期**：
   - 用户取消、上传成功、失败、超时、切页、切换/删除会话及插件卸载时，必须关闭临时 LAN HTTP 服务、清理一次性令牌与轮询定时器；
   - 已消费或过期令牌必须返回 `404`/`410`；同照片哈希、同天同题及跨源（`photo_gate` vs `scratch_paper`）必须严格防重刷幂等，异常路径不得错误写入 `training/scratch_rewards.json`。
3. **前端状态与定时器回收**：
   - `setState({ notice })` 必须传 `{ text }` 对象；新开会话先写 `chatId` 防切页丢流；测试中挂载 `OiCoachPage` 触发的 `45_000ms` 轮询定时器必须在 `finally` 中回收 cleanup 函数。

## 4. 分级门禁、安全工作区与提交流程（对齐 `GEMINI.md` §二）

| 改动类型 | 语法与测试要求 | 只读冷审要求 |
| :--- | :--- | :--- |
| 日常小改（文案/样式/小修补/讲义入库） | `node --check` + `node scripts/test_oi_coach.mjs --skip-live-agy` | 按需 |
| 核心大改（教学护栏/权限安全/架构/新模块） | 先对齐方案（新训练形态先做微模拟）→ `node --check` + 全量 `node scripts/test_oi_coach.mjs`（含 live agy） | **强制**：物理只读子代理（`EnableWriteTools: false`）冷审工作区、暂存区与新增文件至 `APPROVED` |

**安全提交纪律（严禁无条件覆盖真实学习数据）**：
1. 跑测试前先运行 `git status -sb` 确认基线干净（`/api/sync` 时间线单测已在临时目录副本隔离运行，不再污染主仓 `profile/activity_timeline.md` 与 `profile/solved_timeline.md`）；**严禁未核查差异就直接 `git checkout -- profile/*.md`**，以免误删后台刚写入的真实未提交刷题记录。
2. 确认暂存范围仅含预期改动文件后执行 `git commit`、`git pull --rebase origin main`（若变基引入新冲突或变更，先复跑对应门禁）与 `git push origin main`。
