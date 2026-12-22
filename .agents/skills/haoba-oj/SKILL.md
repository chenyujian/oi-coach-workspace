---
name: haoba-oj
description: 在家长端（Mac mini）只读同步好吧平台（https://haoba.vip/，Hydro 架构）的课程、模拟赛、作业提交记录，或拉取单题历史 .cpp 提交版本做四维错题归因时使用。
---

# 好吧平台 OJ 数据同步与错题分析技能（haoba-oj）

本技能仅限**家长端（Mac mini）**使用：对远程好吧平台（`https://haoba.vip/`，如主域 `/d/cpptrain/` 及历史域 `/d/Cpp2023/`）**始终保持严格只读**，拉取课程进度、模拟赛成绩、提交记录与逐版 `.cpp` 代码到本地约定缓存目录，辅助定位数学建模与调试习惯问题。

> [!CAUTION]
> **安全与只读铁律**
> 1. **远程 OJ 始终只读**：严禁向 `haoba.vip` 提交代码、修改账号设置或发帖。
> 2. **凭据物理隔离**：账号密码只允许保存在工作区根目录的 `.env.local`（已在 `.gitignore` 中忽略，权限 `600`），绝不允许写入任何脚本、笔记、Skill 或 Git 提交。
> 3. **人机校验即停**：登录或抓取遇到验证码/风控时脚本自动停止，改由家长手动处理，绝不绕过验证。

## 前置凭据配置（仅需一次）

在工作区根目录确认存在 `.env.local`（不纳入 Git）：

```bash
HAOBA_USERNAME=<用户名>
HAOBA_PASSWORD=<密码>
```

## 场景一：同步课程、模拟赛与提交记录

在工作区根目录执行（零第三方依赖，系统 `python3` 运行；按实际需要指定域与时间窗口 `--days`）：

```bash
python3 scripts/fetch_haoba.py sync --domains cpptrain,Cpp2023 --days 60
```

产出文件（写入本地 `training/sync_logs/`，文件名按当前登录账号 UID 自动生成，如 `haoba_uid957_*`）：
- `haoba_uid<uid>_summary.md`：结构化汇总（近期模拟赛/作业完成度、未满分题、高频摩擦标签与最近提交明细）。
- `haoba_uid<uid>_activities.json`：课程/作业/比赛明细与逐题得分。
- `haoba_uid<uid>_records.json`：去重提交记录（窗口口径受 `--days` 与已有本地历史合并影响，分析时须核对时间覆盖范围）。

## 场景二：拉取单道题的题面与全部历史 `.cpp` 版本

提供好吧题目链接时**务必保留原始域路径与 `?tid=...` 参数**（不得因 URL 清洗丢失比赛/作业上下文，且相同题号跨域不得直接混并）：

```bash
python3 scripts/fetch_haoba.py problem "https://haoba.vip/d/cpptrain/p/5310?tid=6afabb40e725d44e22f640df"
```

产出目录（以 `scripts/fetch_haoba.py` 当前写盘路径为准）：`training/oj/haoba-<pid>/`
- `problem.md`：题面与约束
- `records.json`：按时间顺序的分数与状态轨迹
- `submissions/*.cpp`：每一次提交的源码快照

## 访问失败与 `tsdoc.journal` 403 合规降级

- 若部分课程/作业记录接口或 `tsdoc.journal` 返回 `403`（如未登记域或受限条目），`scripts/fetch_haoba.py` 会自动走合规降级并跳过受限条目，**绝不破坏已有本地缓存，也不得尝试绕过权限**；
- 报告与复盘中必须把无法获取的条目如实标记为**“数据不可用/受限”**，严禁将其推断为“未提交、零分或未订正”。

## 复盘分析与本地写入边界（对齐 `GEMINI.md`）

读完 `problem.md`、`records.json` 与 `submissions/*.cpp` 后，按以下原则提炼结论：
1. **先判根因性质，严守纯实现笔误零提示**：对比相邻两版代码 Diff，先判属于**思维/建模大问题**还是**纯实现笔误**；若思路已对仅属实现笔误，**严禁向孩子转述具体行号、变量名或改法**，只建议让孩子自造极小数据独立 Debug。
2. **四维打标与 L1–L4 边界**：严格归类到 `coding` / `algorithm` / `math` / `habit` 并结合 `profile/student_profile.md`、`profile/thinking_profile.md` 核查历史弱点；**注意：逐版 `.cpp` 代码演化只能反映实现改动，不能单独判定 L1–L4 建模归属**——凡涉及教练室辅导的题目，必须转交/联动 `parent-diagnosis` 核查 `training/chat_history/*.json` 对话实录。
3. **本地授权写入边界**：分析任务默认先输出诊断结论；仅在家长端授权确认后，才在 `mistakes/` 下新建独立错题卡或增量更新家长维护的画像文件。
