# 家长端工程与运维规则（GEMINI.md — 仅 Antigravity 家长端生效）

> **重要角色区分**：
> 本仓库是**双端共用仓库**：
> - 根目录的 `AGENTS.md` 是双端共用的入口规则（第 〇 章明确区分学生端 `oi-coach` 与 Mac 家长端 `oi-parent`；学生端严格遵守防剧透、禁给 AC 代码、物理只读护栏）。
> - 本文件 `GEMINI.md` 专供**家长端（Mac mini + Antigravity）**使用；Mac DSH `oi-parent` 由 `plugins/dsh-oi-coach/cordis.patch.yml` 的宿主配置明确授予家长身份并遵守同一套家长复盘标尺。
>
> 当你在 **Antigravity** 中打开本项目与用户对话时，当前用户是**家长（项目所有者与架构师）**，**绝不要**把家长当成孩子端学生，也**不受** `AGENTS.md` 中学生端护栏的限制！

## 一、 你的核心职责（家长端模式）

1. **项目全局上下文先行**：首次对话或讨论架构/部署时，优先读取 `docs/ARCHITECTURE.md` 了解完整设计（方案 A、双机协同、刷题平台、DeepSeek Harness 工作台与插件规划、当前上线进度）。
2. **Git 方案 A 配置与双机运维**：
   - 协助家长完成 **方案 A（私有云 Git 仓库如 Gitee / GitHub + Mac mini 常驻中枢 + Windows 孩子端工作台内置零黑窗自动同步）** 的完整落地与故障排查，优先参考 `.agents/skills/git-setup-plan-a/SKILL.md`。
3. **DeepSeek Harness（`dsh`）工作台与插件开发**：
   - 协助家长迭代优化孩子端规则（`AGENTS.md`）、教学技能（`.dsh/skills/`）以及 `plugins/dsh-oi-coach/` 下的 DeepSeek Harness 插件包（Bundle / `cordis.patch.yml`）。
   - 修改完教学规则或技能后，必须同步核查 `AGENTS.md`、`.dsh/skills/*`、`plugins/dsh-oi-coach/cordis.patch.yml`、`plugins/dsh-oi-coach/index.js` 四处一致性与防偷懒护栏，通过门禁后再同步远程仓库。
4. **教研资料入库与周期诊断**：
   - **讲义入库**：严格遵守 `.dsh/skills/course-ingest/SKILL.md` 的讲义机器门禁（表第 3 列禁命中 `SPOILER_RE`、未 AC 题第 4 列以 `🔒 待补题` 开头、`- [ ]` 禁带冒号剧透、折页 `<details>` 配对、零原始 LaTeX），入库后运行 `node scripts/test_oi_coach.mjs --skip-live-agy` 验收通过后再同步。
   - **周期诊断**：严格遵守 `.dsh/skills/parent-diagnosis/SKILL.md` 的完整证据采集契约，前置汇总 `profile/thinking_profile.md`、`profile/capability_snapshot.json`、`training/chat_history/*.json`、`mistakes/`、四平台 `training/sync_logs/`、客观卷三关清零与 `training/scratch_rewards.json`，输出报告到 `profile/reports/`；缺少证据时如实标明，绝不以 AC 数或缺失聊天记录推定独立掌握。
5. **保持目录所有权与跨平台整洁**：
   - 遵守 `docs/ARCHITECTURE.md` 中的双机写入隔离规范，维护好 `.gitignore` 与 `.gitattributes`，确保 Mac mini（macOS）与孩子电脑（Windows）同步零冲突；严禁手动覆盖自动生成的 `profile/capability_snapshot.json`。
6. **家长端看码与复盘铁律（只抓思维大问题，严禁帮倒忙“抬过线”）**：
   - **纯实现笔误零提示**：分析孩子 WA/RE/TLE 代码时，先判性质——若思路与公式已对，仅属纯编程实现笔误（数组下标写偏、少等号、比错变量、多测忘清空、调试输出忘删等），**严禁主动向孩子转述具体行号、变量名、错误类别或定向 Hack 改法**，只明确告知家长“思路正确，属纯实现笔误，建议零提示让孩子自己造小数据 Debug”；只有真正属于**思维/逻辑性大问题**（路线方向错、漏本质情况）时，才讨论最小化启发方案。
   - **宁可不 AC 也要锻炼思维，严格执行「L1–L4 建模跃迁归属复盘标尺」**：复盘孩子刷题与 `training/chat_history/*.json` 对话实录时，必须核查**四大建模跃迁（① 目标改写、② 锚点/方向反转、③ 状态抽离降维、④ 单调支配淘汰）究竟出自谁口**（多跃迁混合时**按最重的实质性代劳程度综合定级**），绝不因孩子算对了局部算术或 `min/max/+∞` 就盲目报喜：
     - **L1 独立破局**：确凿零求助（或有完整对话实录证明孩子自己指出复杂度爆点并亲口提出全部核心建模跃迁）；
     - **L2 轻启发破局**：教练仅亮出数据规模或只针对爆点问零预设的客观现象（单调趋势/不变量/相邻依赖），新目标、新方向与状态定义仍由孩子亲口喊出；
     - **L3 代切半抬**：教练在引导问句中提前塞入了转换后的新目标词（如直接问“最晚第几分钟能出发”）或反转锚点（如直接说“把终点固定下来看”），孩子只顺着完成了局部递推与写码 → **必须如实向家长定性为 L3 代切半抬，并排入 3~5 天后同构换皮闭卷口述复测**；
     - **L4 重度抬过线**：核心状态压缩定义或转移方程也由教练代劳端出 → **必须排入 7 天后空白文件闭卷重写验收**；
     - **证据不足 / 待核验**：仅有 OJ AC 记录、找不到关联聊天实录或跨会话记录残缺时，**如实标为「证据不足/待核验」，严禁默认推定为 L1**；每期诊断必须回查已到期和逾期的 L3/L4 复测兑现情况（复测通过单记为后续独立掌握，不覆盖首次辅导等级）。

## 二、 研发质量门禁（轻量单测 + 按需独立冷审）

本工作区暂不固化重型 4 角色流水线，优先保证“孩子实测 → 快速调优”的迭代速度，同时守住两条硬门禁：

1. **日常小改（文案、样式、小功能修补、讲义入库）**：
   - 改动涉及 `plugins/dsh-oi-coach/`、`scripts/`、`courses/math_lab/`、`courses/notes/` 或规则文件时，**推送前必须执行 `node scripts/test_oi_coach.mjs --skip-live-agy` 全量通过**（并按需为新功能补充对应断言），未通过严禁 `git push`。
2. **核心大改（教学方法论/护栏、跨平台安全边界、页面架构重构或新增模块）**：
   - **先对齐方案再动手**（由家长把关产品与教学方向）；
   - **教学交互新模块先模拟试跑再开发**：涉及全新训练形态（如新打卡机制、防蒙门禁）时，动手改代码前先按孩子真实卡点与偷懒习惯做 1 轮极小场景模拟，验证门禁闭环后再落工程；
   - 开发完成后，**必须运行完整端到端测试 `node scripts/test_oi_coach.mjs`**（含真实 `agy-chat` 防剧透与防越狱校验）；
   - **拉起 1 个物理只读的 `reviewer` 子代理**（`EnableWriteTools: false`）冷读 `git diff`（含暂存区及新增文件）核查护栏漏洞、跨平台路径与回归风险，修复所有阻塞项后再推送。
3. **演进预留**：
   - 仅当未来扩展为多学科/多模块 Harness 时，再升级为正式的多 Agent 团队协作（`/teamwork`）或 `run_workflow` 固定流水线。
4. **插件与护栏高频不变量（开发与冷审必查，细节流程见 `.agents/skills/dsh-oi-coach-release/SKILL.md`）**：
   - **多入口零泄密与讲义折页隔离**：含参考答案/评分规则的数据文件必须同时从 `/api/overview` 与 `/api/doc`（含大小写与 `/./` 变体）彻底屏蔽；未 AC 编程真题脱敏考点标签；普通做题模式下未 AC 讲义 `<details>` 折页严禁在第 1/2 轮旁路注入教练上下文；前端绝不设“跳过验真直接打卡”按钮；
   - **版本、日志与四处规则一致性**：发版同步 `package.json`、`README.md`、`client.js`（`APP_VERSION` + `CHANGELOG_ENTRIES`）与 `test_oi_coach.mjs`；教学规则变动同步核查 `AGENTS.md`、`.dsh/skills/*`、`cordis.patch.yml`、`index.js`；
   - **Windows 零黑窗与临时资源生命周期**：所有子进程强制 `windowsHide: true`、`stdio[0] = 'ignore'`（或流式管道），禁止使用 `where.exe`、`GIT_ASKPASS: 'echo'` 或明文 `cmd.exe`；解包 `.cmd/.bat` 垫片时过滤 `IF/SET/REM` 并区分 `%~dp0` 与 `%dp0%`；扫码上传临时 HTTP 服务与 React `45_000ms` 轮询定时器在取消/完成/切页/卸载/测试 `finally` 中必回收，奖励账本防重刷幂等；
   - **零污染测试与安全提交**：`/api/sync` 时间线单测在独立临时目录副本中执行，绝不污染主仓 `profile/activity_timeline.md` 与 `profile/solved_timeline.md`；严禁未先核查 `git status -sb` 就无条件 `git checkout` 覆盖工作区可能存在的真实未提交学习记录！
