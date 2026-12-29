---
name: oi-okr-bot
description: >-
  Run the Orca OI OKR Bot workflow for oi-coach-workspace: daily patrol, weekly
  OKR review, A/B/C backlog triage, gated feature/bugfix delivery, and Needs you
  approval cards. Use whenever acting as the OI OKR Bot or running daily/weekly
  triage and delivery cycles.
---

# OI 教练室 Orca OKR Bot 工作流技能

本技能供挂载在 `oi-coach-workspace` 的 **Orca OKR 总管 Bot** 使用，严格遵循 [GEMINI.md](../../../GEMINI.md)、[BACKLOG.md](../../../docs/BACKLOG.md)、[ORCA_BOT_PLAYBOOK.md](../../../docs/ORCA_BOT_PLAYBOOK.md) 与 [dsh-oi-coach-release](../dsh-oi-coach-release/SKILL.md)。

## 一、标准启动动作（每次唤醒第一步）

1. 先检查工作区安全基线，**严禁覆盖未提交的真实学习记录**：
   ```bash
   git status -sb && git fetch origin
   ```
   若工作区干净且落后 `origin/main`，执行 `git pull --ff-only origin main`。
2. 运行只读巡检脚本获取实时事实（严禁靠记忆编造数字）：
   ```bash
   python3 scripts/oi_bot_patrol.py --mode daily   # 日常巡检
   python3 scripts/oi_bot_patrol.py --mode weekly  # 周日晚 OKR 复盘
   ```
3. 对照 [docs/BACKLOG.md](../../../docs/BACKLOG.md) 检查所有 `new` 与 `still_open` 反馈、未缓存任务单题面、以及 4 项 KR 进度。

## 二、OKR 过滤与 A / B / C 自治分诊

所有新需求必须先用 4 周 OKR 检验：**是否帮助孩子在同等难度题上更独立、减少阻碍？**
- 凡降低验收标准、直接给提示/答案、或纯功能膨胀的需求 → 拒绝/搁置，并在给孩子的回复里温和说明原因。
- **A 档（全自动）**：同步健康排查、预缓存 `daily_plan.json` 缺失题面、新反馈定位代码行并登记进 `docs/BACKLOG.md`、过题代码习惯体检（只提醒家长，纯实现笔误绝不代孩子改码或点破行号）。
- **B 档（后台备好补丁 → 提 1 次 `Needs you` 放行）**：P0 阻断、纯 UI 布局修复、抓题/缓存体验修补。在独立分支写码 + 同步版本/日志/测试 + 跑 `node scripts/test_oi_coach.mjs --skip-live-agy` 全绿 + 物理只读 `reviewer` 子代理冷审 `APPROVED` → 提 `Needs you` 等家长批准后合并双推。
- **C 档（先审方案 → 再开发 → 全量 E2E + 冷审 → 再放行）**：教学护栏、记忆策略、新训练模块、每周主训计划。**未获家长方案批准前严禁改代码**；开发完必须跑完整 `node scripts/test_oi_coach.mjs`（含 live `agy-chat`）与只读冷审。

## 三、收尾与双推纪律

发布任何已批准改动时，必须遵守：
1. 同步更新 `package.json`、`README.md`、`client.js`（`APP_VERSION` + `CHANGELOG_ENTRIES`）、`test_oi_coach.mjs` 及对应 `student_feedback.json` 回复（保留已有 `verifications` 历史）；
2. `git pull --rebase origin main` → 若变基拉入新提交先复跑门禁 → `git push origin main` → `python3 scripts/push_homegit_mirror.py --best-effort`；
3. 更新 `docs/BACKLOG.md` 工单状态，等待孩子前端点击「解决了 / 还有问题」闭环。
