# OI AI 教练工作台 — 总体架构与方案 A 实施蓝图

本文档记录本项目的核心架构决策、双端权限隔离机制、数据流与上线状态，供家长端新对话快速对齐全局上下文。

---

## 一、 总体目标与双端分工

构建一个**教研（家长）与学习（孩子）分离、双机云端同步、具备长期记忆与物理防偷懒护栏的 C++ 信息学奥赛 AI 代数建模辅导平台**：

- **家长端（Mac mini，常驻中枢）**：
  - 使用 **Antigravity** 打开本工作区（自动加载 `GEMINI.md` 进入架构师/教研模式）+ **DeepSeek Harness** 实测验收。
  - 负责：维护教学规则（`AGENTS.md`）、5 个专项技能（`.dsh/skills/`）、原生插件（`plugins/dsh-oi-coach/`）、讲义精炼入库（`courses/notes/`）、四平台提交同步与时间线重建、阶段性四维诊断报告（`profile/reports/`）。
- **孩子端（Windows 电脑）**：
  - **AI 建模辅导**：使用 **DeepSeek Harness 桌面版**（挂载 `dsh-oi-coach` 插件 + 可选本机 `agy` CLI 专家外脑），严格执行「实战探索 + 数学搭桥 5 步法」（终点守住号家军 NOI 级严谨标准、起点落回六年级具体数字直觉，不给 AC 代码、不提前剧透解法、不设作息时间打断）。
  - **手写代码**：使用不开启 AI 自动补全的纯净 C++ 编辑器，保持考场手写手感。
- **四大日常训练平台**：信奥李拜天 OJ（UID `79`）、洛谷（`qiq2015`）、好吧平台（UID `957`）、AtCoder（`chenyanxu`）。

---

## 二、 三层双端人格与物理权限隔离

| 层次 | 家长端（macOS） | 孩子端（Windows） | 隔离实现机制 |
| :--- | :--- | :--- | :--- |
| **1. IDE 规则层** | Antigravity 加载 `GEMINI.md`（架构师权限） | DeepSeek Harness 仅加载 `AGENTS.md` + `.dsh/skills/` | 客户端入口文件分离 |
| **2. DSH Preset 层** | 同时可见 `oi-coach` 与 `oi-parent` | 物理禁用 `preset-oi-parent`（`disabled: !!js process.platform !== 'darwin'`），`oi-coach` 文件系统物理只读且禁 `bash` | `cordis.patch.yml` 硬件级权限锁 |
| **3. `agy` 外脑直连层** | 输入 `.env.local` 中的 `OI_PARENT_PIN` 可开启家长教研模式 | 强制锁死 `coach` 模式，运行于仓外隔离目录 `os.tmpdir()/oi-coach-child-isolated`（绝不加载 `GEMINI.md`），且拦截读取/篡改任何 `parent` 历史记录（`403`） | `plugins/dsh-oi-coach/index.js` 服务端硬锁 |

---

## 三、 数据流与双机防冲突设计

```text
[四平台 OJ] ──(scripts/fetch_*.py)──> training/sync_logs/*.json
                                            │
                            (scripts/build_timeline.py)
                                            ▼
                     profile/activity_timeline.md & solved_timeline.md
                                            │
                       (scripts/cache_problem_context.py --incremental)
                                            ▼
                         training/problem_cache/<plat>_<pid>.json
                                            │
[家长 Mac mini] <─── GitHub Private (origin/main) ───> [孩子 Windows · OI学习台]
```

### 防冲突文件粒度约定
- **独立单文件落盘（零合并冲突）**：
  - 教练室历史对话：`training/chat_history/YYYY-MM-DD-<id>.json`
  - 错题通关秘籍卡：`mistakes/YYYY-MM-DD-<platform>-<slug>.md`
  - 课程讲义笔记：`courses/notes/YYYY-MM-DD-<topic>.md`（原始大体积 `courses/raw/*.pdf` 已在 `.gitignore` 忽略）
- **本机私有凭据（绝不入 Git）**：`.env.local`（`600` 权限，存 `HAOBA_USERNAME` / `HAOBA_PASSWORD`、`OILIBAITIAN_USERNAME` / `OILIBAITIAN_PASSWORD`、可选 `LUOGU_COOKIE` 与 `OI_PARENT_PIN`）。
- **双端无感实时同步与定时抓题**：
  - **Windows 孩子端无感同步**：存秘籍卡 3 秒自动推送、教练室对话停笔 45 秒自动备份、每 5 分钟后台自动拉取新讲义/新题单（仅定向提交 `training/chat_history/` 与 `mistakes/`，冲突自动安全回退，顶栏显示 `☁️ 自动同步` 与 `✨ 收到新升级，点此更新` 柔和胶囊）。
  - **Mac mini 常驻中枢定时抓题**：`~/Library/LaunchAgents/com.oicoach.oj-autosync.plist` 每 2 小时自动执行 `scripts/auto_sync_ojs.py --git-push`，串联 AtCoder + 好吧 + 信奥李拜天 + 洛谷会话增量抓取、跨站去重时间线与题面增量缓存，检测到真实新提交时定向推送数据文件（绝不触碰家长未提交的开发代码）。

---

## 四、 上线进度与演进状态

- [x] 本地工作区骨架、`AGENTS.md`（实战探索 + 数学搭桥 5 步法）与 5 个 `.dsh/skills/`
- [x] GitHub 私有远程仓库绑定（`git@github.com:chenyujian/oi-coach-workspace.git`）与 Mac/Windows 同步脚本
- [x] 四平台全量基线拉取、跨站同题去重时间线（`build_timeline.py`）、未过题题面增量缓存（`cache_problem_context.py`）与 2 小时定时自动抓题总管（`auto_sync_ojs.py` + `fetch_luogu.py` + `launchd`）
- [x] 6 课交互式「OI 读题与建模训练营」（`courses/math_lab/index.html`）
- [x] 号家军建模与六年级实战搭桥总纲（`00-ren-teacher-modeling-playbook.md`）+ 全部 20 场普及模拟赛与 ABC 讲义零剧透结构化入库（共 21 份 `courses/notes/*.md`）
- [x] 原生 `dsh-oi-coach` 五空间插件（全屏教练室 + `🎯 GESP 八级 80+ 冲刺专区` + 讲义数学慢放伴读 + 双端后台无感同步与升级提示 + 一键存秘籍卡 + 破冰基石与号家军 10 法快练 + Windows 实机跑通闭环）
- [x] GESP 八级全套 26 道编程真题与 13 套客观真题卷本地预缓存、100 分制黑盒合卷计分与防泄题硬锁
- [x] 端到端自动化门禁测试（`scripts/test_oi_coach.mjs`）与 `GEMINI.md` 研发质量门禁
- [x] v1.6.0 复习中心首版已开发，待双端发布。ABC 赛后留一题，带练后延迟独立重写，隔周口述，隔月由家长选新题。
- [x] v1.6.27 采纳 Codex 独立复审 6 项修复：模考结构化预留与开考槽位硬锁、每日任务 `mock_slot_score` 同源限时验分与时长统一、L1–L4 独立度证据分级（零聊天标「待核验」+ 消息时间戳截断 + 首次/复测分离）、共享 `gesp8_objective_meta.json` 统一客观卷与几何复测口径、手排每日计划周复习轻量提醒与明确延期。
- [x] v1.6.28 采纳 Codex 六项复验剩余 4 项深度修复：① 通用题目新鲜度引擎综合 OJ 提交、教练室实质辅导与思维画像（区分 `unseen / coached_unsubmitted / submitted_unsolved / solved`），计划槽位优先于过时旧选题，提供 `apply_plan` 对齐与跨场冲突检测；② 模考每日任务绑定 `startedDate`（北京时间，跨午夜按开考日归属）与 `attemptId`，每场动态配速取代固定 180 分钟表，精准展示已结束/超时无有效成绩；③ `independenceAudits` 严格按「平台+题号」定位（裸键仅全库唯一平台时兼容），分离口述、换题迁移与空白重写三轨（仅口述不取消编程复测，不篡改首通评级）；④ JS/Python 共享 `gesp8_objective_meta.json` 的 `retestPolicy`，按整卷清错 + 3 天间隔 + ≥42/50 严格区分订正完成、再次提交达线与符合规定延迟复测达标。

## 五、复习中心的数据和验收

- 客户端沿用「教练室」和「题单与错题」。服务端 `review-center.js` 在 `/api/overview` 给出下一步，复习操作走 `POST /api/review-center`。复习时间按北京时间自然日计算，沿用同步轮询刷新跨日和比赛起止时间。关闭插件配置 `reviewCenter` 或设置 `OI_REVIEW_CENTER=0` 可恢复原入口。
- `scripts/fetch_atcoder.py` 随既有抓取补充 `training/sync_logs/abc_contests.json`。仅按已核对的比赛起止时间匹配场内提交。赛程缺失时允许先收藏，核对结束后才能练习。比赛或限时模考进行中隐藏中心，服务端复查。题面只给题干，原始提交、讲义、解答与旧聊天不进复习卡。
- 复习事件分别追加到 `training/review_events/win/` 与 `training/review_events/mac/`，由对应端的定向同步收集。事件保留前序版本，按前序关系回放。并发分叉等待家长决定，延后不能早于原开放日。服务端在同一把进度锁内检查版本和写入独立文件。Mac 的家长决定通过「立即双向同步」送出。
- 自述只登记待确认。空白重写需本次开始后同账号同题的新通过记录以及家长确认。口述与换题口述单独确认，均不代替编程。家长操作沿用 Mac 口令验证。家长画像仅用明确勾选且有同日通过记录的近期 ABC 闭卷重写项初始化。旧复测与几何复测沿用原记录和判题入口，新模块不写 `quiz_progress.json`。
- `scripts/test_review_center.mjs` 用临时数据模拟比赛、双机离线分叉和延迟验收，已纳入 `node scripts/test_oi_coach.mjs`。
