# 麒麒通用个人画像与记忆体系 + 新 OI 区架构定稿（v2.0 · Codex 复核收敛版）

- **日期**：2026-12-26（GESP C++ 八级考试日 · 后八级阶段启动）
- **状态**：方案定稿（已完成本机 `Codex GPT-6.3 Astra` 独立冷审并收敛，待家长确认后启动 P1 开发）
- **参考原型**：`github.com/yetone/alma`（本地优先分层记忆、静动分离与后台巩固机制）
- **独立冷审依据**：[codex_memory_arch_review.md](file:///Users/chenyujian/.gemini/antigravity/brain/aa5eff97-fe6c-4673-8d54-f95c0b2bda11/scratch/codex_memory_arch_review.md)
- **P1 内部聚焦命名**：**「OI 学习证据与教学偏好 v1」**（逻辑架构归属通用个人体，工程落地坚持极简克制）

> **核心设计原则**：对麒麒而言，最好的长期记忆系统，应该记得他过去在哪里得到过帮助，也知道下一次什么时候必须保持沉默。

---

## 一、 文档定位、命名规范与核心结论

### 1.1 本轮定稿结论（5 项核心拍板）

| 决策项 | v2.0 定案 |
| :--- | :--- |
| **仓库与 Git 规范** | 新建 **Mac 独占单写私有 Git 记忆仓** `qiqi-personal-memory/`（仅存在于 Mac，永不克隆到 Windows，可绑定 Mac 专属私有备份远端）；学科仓只接收**脱敏白名单投影** `profile/memory_bundle.json`。 |
| **防剧透下发模型** | **严禁向孩子端下发任何自由文本**（弱点描述、历史比喻、情景纪要、`parentNote` 全砍），只允许下发经审核的**有限安全动作 ID 枚举**（每轮注入 0～2 个动作、≤160 字符；损坏/过期直接置空）。 |
| **事实源边界（SSOT）** | 业务事实仍在原模块产生，记忆层**绝不独立维护复测截止日、`mastered` 结论或奖励账本**，严禁回写 `quiz_progress.json`、`daily_plan.json`、`review_events/`、`capability_snapshot.json`、`scratch_rewards.json`。 |
| **家长治理方式** | 取消“每日审核候选池”，改为 **「异常才找家长」周报摘要**（每周最多 3 项：采纳 / 暂不判断 / 驳回，默认静默不打扰，目标 ≤5 分钟/周）。 |
| **教学启动顺序** | **先破零再扩课**：P1 工程与教学双线并进——先修 3 个现存代码漏洞 + 落地记忆仓 v1 影子试跑，同时推进**现有几何第 1 关换图复测（0/3）**与**第 1 道真实独立空白重写（当前 0/7）**，验证留存后再逐关扩充新课。 |

### 1.2 统一命名规范（消除与现有 `L1–L4` 独立度的冲突）

| 原草案术语 | v2.0 标准命名 | 职责说明 |
| :--- | :--- | :--- |
| 原“L1 静态人格” | **`persona`** | 极简稳定教学特征（≤400 字符，不含隐私身份信息） |
| 原“L2 语义记忆” | **`semantic`** | 基于真实证据沉淀的可追溯观察与状态（Mac 私有） |
| 原“L3 情景事件” | **`episode`** | 单次学习尝试的事件聚合与归因（Mac 私有，永不直发孩子端） |
| 原“L4 情境召回” | **`retrieval`** | 按当前模式/阶段/行为筛选出 0～2 个安全动作枚举 |
| 现有 **`L1–L4` 独立度** | **保留原名** | 专指 `GEMINI.md` 规定的四大建模跃迁归属等级（独立/轻启发/代切半抬/重度抬过线） |

---

## 二、 现状数据基线与真问题

截至 `2026-12-26`，本地已存在 4 个独立学科学习台（`oi-coach-workspace`、`math-coach-workspace`、`chinese-coach-workspace`、`english-coach-workspace`）和 1 个专注度日志仓（`focus-logs`），由 [coach_patrol.mjs](file:///Users/chenyujian/.gemini/antigravity/scratch/coach_patrol.mjs) 做巡检汇总。

### 2.1 OI 区真实数据基线（取自 `profile/capability_snapshot.json`）

| 指标 | 当前实测值 | 对架构的真实含义 |
| :--- | ---: | :--- |
| 四平台累计提交 / 跨站去重 AC | 2,891 / 783 | 已有稳定客观统计底座，无需 LLM 重算数字 |
| GESP 八级编程真题 / 近 3 套常规客观卷均分 | 25/26 / 42.0/50 | 考前冲刺已收官，可切换为长期底座建设 |
| 近 14 天编程首通 / 已核验 L1 独立 | 13 / 0 | 缺少核验记录，不能据此推定孩子没有独立能力 |
| 独立性待核验 / 多轮引导（暂定） | 8 / 5 | 全部多轮引导仍为 `provisional`，正式人工核验为 `0` |
| 建议延迟编程重写 / 后续编程重写通过 | 7 / **0** | **当前最大业务断点是复测未兑现，不是缺新数据** |
| 几何第 1 关隔天换图复测 | **0/3** | 尚无新图独立保留证据 |
| 排列组合微课 / 客观卷延迟达线 | 24/24 / 3 套 | 客观卷 3 套均标注为 `score_only_unverified`（仅成绩可查） |
| 上机前自检卡请求 / 通过 | 4 / **0** | 样本仍小，需继续查明摩擦点但不降低验卡标准 |
| 近 30 天（11-27～12-26）普通/八级教练对话 | 19 场 / 443 条用户消息 | 其中 **109 条（约 25%）长度 ≤4 字**，夹杂语音转文字错字 |

> **关键现状核实**：本地 `training/quiz_progress.json` 中尚无 `independenceAudits`，`retestRecords` 为空，`training/review_events/{mac,win}/` 暂无事件文件；相邻数学/语文/英语仓的 `profile/` 仍主要是静态 Markdown。因此 **P1 必须先把“证据闭环与安全边界”做实，而不是提前造庞大的跨科平台**。

---

## 三、 对标 `github.com/yetone/alma` 的吸收、改造与裁剪

### 3.1 吸收的 5 项核心思想
1. **静动分离**：极简稳定特征（`persona`）与会随学习变化的动态观察（`semantic` / `episode`）严格拆分，防止静态画像淹没上下文。
2. **后台异步巩固与兜底**：优先借助本机只读模型抽取候选观察，失败/超时保留未完成游标并可重试，绝不假装成功或吞掉待处理记录。
3. **作用域隔离**：按 `core/`（跨学科）与 `zones/<subject>/`（学科专属）分域管理，避免跨科串噪音。
4. **证据驱动的生命周期**：记忆有来源、有正反证据、可撤销、可驳回防复活、可从原始事件完整重建。
5. **家长可审计治理**：所有结论必须可追溯到真实消息或业务提交，并受家长决策覆盖。

### 3.2 必须本地化改造的 3 条红线
1. **纯文本 JSON/JSONL 代替 SQLite 二进制库作为唯一事实源**：diff 可审计、`git revert` 可回滚、零损坏风险。
2. **P1 取消重型向量模型与 BM25，改用确定性适用条件**：当前仅 6 个 T 项、12 个 H 项规模，P1 只需按「模式 → 阶段 → 可观察行为」选出 0～2 个安全动作枚举；只有未来语义条目 >50 条且实际日志证明漏召回，才在 P2 按需评估归一化中文 BM25。
3. **用「白名单安全动作投影」取代正则/布尔防剧透**：不让模型自行声明某段自由文本“是否安全”，彻底杜绝同构新题下的类比/比喻泄题（如旧草案 `mem-oi-0014` 中“传送门站牌比喻”会直接泄出状态压缩方向）。

### 3.3 从 v1 草案中永久砍掉的 15 项过度设计

| 序号 | 原草案设计 | 裁决理由 |
| :---: | :--- | :--- |
| 1 | 出生年月等身份信息进入记忆包 | 教学不需要，缩小隐私面 |
| 2 | LLM 自动生成 `safeForNormalCoach` 等安全布尔值 | 模型误判即直接泄题 |
| 3 | `containsAlgorithmTerm` 人工豁免开关 | 易形成泄题后门 |
| 4 | 自由文本 `coachAction` 直接下发孩子端 | 未审自由文本等于不可控提示注入 |
| 5 | `effectiveMetaphors` 自动跨题召回 | 同构新题提旧比喻即构成实质泄题 |
| 6 | L3 情景纪要（`keyBreakthrough` 等）下发孩子端 | 含具体题解法思路，严禁进入孩子端 |
| 7 | 强制“至少召回 1 条跨学科记忆”配额 | 无关时返回空数组才是正确行为 |
| 8 | 投影损坏/过期时自动回退到全量 `thinking_profile.md` | 失败必须 **fail-closed（置空）** |
| 9 | 口述、客观卷、空白重写互相替代晋升 | 验证目标不同，禁止混同 |
| 10 | 单次 AC 自动晋升为跨题 `mastered` | P1 不设 `mastered`，原题通过不等于迁移 |
| 11 | LLM 自报小数置信度（如 `confidence: 0.85`） | 无校准依据，改用 `E0–E4` 证据等级 |
| 12 | 每日人工审核 5～10 条候选池 | 每周 35～70 条必然令家长累垮放弃 |
| 13 | 依赖 `23:20 → 23:25` 五分钟时钟错峰 | 定时器只负责唤醒，同步靠输入版本与成功回执 |
| 14 | 记忆层独立维护 `retestDueAt` 复测截止日 | 与现有复测系统形成多头事实源 |
| 15 | 根据 `focus-logs` 应用时长自动推断疲劳/人格 | 缺乏因果证据，且冲突“不按时钟打断辅导”规则 |

---

## 四、 跨仓拓扑与 Git 版本规范（定案）

**结论：采用「Mac 独占单写私有 Git 记忆仓 + 学科仓只读白名单投影」**——同时解决通用个人体归属、Git 可审计可回滚、零双机合并冲突与物理防泄密。

```mermaid
flowchart TD
    L0OI["oi-coach-workspace\n(提交 / 对话 / quiz_progress / 复习事件)"] --> Pipe["Mac 唯一权威管线\noi-coach-workspace/scripts/memory/"]
    Snap["capability_snapshot.json\n(确定性统计输入)"] --> Pipe
    L0M["(P4) math/chinese/english\n只读学科适配器"] -.-> Pipe
    Pipe --> MemRepo["Mac 独占私有 Git 仓\nqiqi-personal-memory/\n(永不克隆到 Windows)"]
    MemRepo -.->|可选 Mac 专属私有远端| Backup["GitHub Private 备份\n(仅 Mac 凭据访问)"]
    MemRepo --> Proj["安全白名单投影器\n(仅输出 0～5 个动作枚举)"]
    Proj --> Bundle["oi-coach-workspace/profile/memory_bundle.json"]
    Bundle -->|现有 Git 自动同步| Win["Windows 孩子端 OI 学习台\n(仅服务端 memory-policy.js 消费)"]
```

### 4.1 目录规划与 Git 追踪卫生

**① Mac 独占私有 Git 仓**（`/Users/chenyujian/.gemini/antigravity/scratch/qiqi-personal-memory/`，P1 只建 `core/` 与 `zones/oi/`，不建空学科目录）：

```text
qiqi-personal-memory/
  .gitignore                     # 忽略可重建缓存与本机游标
  README.md                      # 仓库权责与恢复说明
  schema/
    contract.schema.json         # 入 Git：冻结数据契约（additionalProperties: false）
  core/
    persona.json                 # 入 Git：极简教学风格偏好（≤400 字符）
  zones/
    oi/
      observations.jsonl         # 入 Git：可追溯语义观察事实（只追加/显式撤销）
      decisions.jsonl            # 入 Git：家长采纳/驳回/抑制/撤销决策（最高权威）
      derived_state.json         # .gitignore：可随时从上两者一键重建
      cursor.json                # .gitignore：本机增量抽取游标（含 contentHash/prefixHash）
      logs/                      # .gitignore：本机运行与失败重试日志
```

- **入 Git 原则**：只追踪不可再生的长期事实与契约（`observations.jsonl`、`decisions.jsonl`、`core/persona.json`、`contract.schema.json`）；可重建派生结果和本机游标一律 `.gitignore`，确保每次 `git diff` 干净清晰，误判可一键 `git revert`。
- **备份原则**：可先在 Mac 本地 `git init` 规范管理，也可绑定仅限 Mac 访问的 GitHub Private 空库作为异地备份（Windows 端**永不克隆、无凭据**）。

**② OI 学科仓内新增代码位置**：

```text
oi-coach-workspace/
  scripts/
    memory/
      pipeline.py                # 编排：输入校验 → 筛选 → 可选 LLM 候选抽取 → 校验 → 合并 → 重建 → 投影
      validate.py                # Schema / 引文 / 说话人 / 时序 / 白名单强校验
      project.py                 # 确定性投影生成 profile/memory_bundle.json（支持 --shadow 只比对不写盘）
      contract.schema.json       # 与记忆仓保持版本一致的投影契约
    test_memory_pipeline.py      # 门禁 A/B 隔离测试
    test_memory_policy.mjs       # 门禁 C 防剧透与出口隔离测试
    test_memory_replay.mjs       # 历史对话回放测试
  plugins/dsh-oi-coach/
    memory-policy.js             # 统一孩子端数据出口与模式权限矩阵
  profile/
    memory_bundle.json           # Mac 唯一写入、Windows 只读消费（P1 初期先影子生成，过门禁后启用）
```

### 4.2 跨科扩张（P4）的 5 个硬门槛

必须全部满足后，才在 `qiqi-personal-memory/zones/` 新增 `math/`、`chinese/`、`english/` 并启用跨科适配器：
1. OI 区稳定运行至少 **4 周**，撤销、纠偏与从零重建全部验证通过；
2. 数学仓已具备可独立验证的结构化事件与复测证据；
3. 至少 **3 条跨学科教学偏好** 在两个学科分别得到验证；
4. 已证实共享偏好确实改善了实际教学动作；
5. 家长每周治理耗时稳定 **≤5 分钟**。

---

## 五、 单一事实源（SSOT）矩阵与 P1 必修 3 个现存代码漏洞

### 5.1 严格权责边界（谁写、谁读、谁保留、谁退休）

| 文件 / 模块 | 唯一职责 | 权威写入方 | 主要读取方 | 处置裁决 |
| :--- | :--- | :--- | :--- | :--- |
| `training/sync_logs/*.json` | OJ 提交、成绩、时间戳 | 现有抓取脚本 | 快照、复测、分析 | **保留** |
| `training/chat_history/*.json` | 对话原始证据 | 现有教练室 | 快照、抽取器、审计 | **保留** |
| `training/quiz_progress.json` | 课程进度、旧复测、正式独立度审计 | 现有业务接口及受权审计流程 | 快照、页面、复测 | **保留（禁记忆回写）** |
| `training/review_events/` | ABC 复习事件事实 | 双端复习事件接口 | `review-center.js`、快照 | **保留（禁记忆回写）** |
| `review-center.js` | ABC 复习状态机与资格判定 | 现有状态机 | 页面、证据适配器 | **保留** |
| `profile/capability_snapshot.json` | 确定性客观统计与证据分类快照 | `update_daily_profile.py` | 页面、家长、记忆管线 | **保留，唯一统计快照** |
| `profile/daily_plan.json` | 家长计划、任务安排、确认、奖励配置 | Mac 家长现有流程 | 每日任务、快照、奖励 | **保留（禁记忆回写）** |
| `training/scratch_rewards.json` | 草稿奖励既有事实 | 现有奖励接口 | 奖励账本 | **保留（禁记忆回写）** |
| `profile/coding_habits.json` | 工程习惯字典与检查项 | 原有维护流程 | 编码习惯页面 | **保留，退出普通做题默认注入** |
| `profile/thinking_profile.md` | 历史叙述与兼容期复测清单 | 家长正文 + 自动块 | 老复测、新鲜度、ABC 初始化 | **分 3 步过渡退休运行时解析** |
| `profile/habits_and_bugs.md` | 历史错误案例与教研解释 | 家长正文 + 自动块 | 家长复盘 | **冻结重复动态维护，留作历史** |
| `profile/student_profile.md` | 基础背景说明 | 家长 | 家长与兼容读取 | **保留，逐步去除动态统计重复** |
| `profile/skill_matrix.md` | 人类可读阶段能力矩阵 | 家长 + 自动块 | 家长 | **保留为报告视图** |
| `observations.jsonl`（Mac 仓） | 可追溯语义观察事实 | Mac 记忆管线 | 巩固器、周报摘要 | **新增** |
| `decisions.jsonl`（Mac 仓） | 家长采纳/驳回/抑制/撤销决策 | Mac 家长 | 巩固器 | **新增** |
| `derived_state.json`（Mac 仓） | 可删除重建的派生状态 | 确定性计算器 | 投影器 | **新增（不入 Git）** |
| `profile/memory_bundle.json` | 孩子端脱敏安全动作枚举投影 | Mac 投影器 | `memory-policy.js` | **新增（可重建）** |

**6 条禁止写入红线**：`Memory ↛ quiz_progress.json`、`Memory ↛ daily_plan.json`、`Memory ↛ review_events/`、`Memory ↛ capability_snapshot.json`、`Memory ↛ scratch_rewards.json`、`Memory ↛ 孩子源码`。

### 5.2 `thinking_profile.md` 安全过渡三步法（严禁直接删除）

由于 `plugins/dsh-oi-coach/index.js` 当前在新鲜度检测（`2630–2654`）、复测清单解析（`11097–11288`）、`review-center.js` ABC 历史初始化（`54–69`）中依赖该文件，必须分 3 步平稳过渡：
1. **第一步（P1）**：冻结人工重复动态维护，将 T-01～T-06 与 H-01～H-12 按下表去重为种子概念（保留出处，不自动修改旧状态）：
   - `T-01 + H-10` → 独立状态抽象（`oi.modeling.state_abstraction`）
   - `T-02 + H-11` → 符号与量纲区分（`oi.math.symbol_role_confusion`）
   - `T-03 + H-02` → 分拆为「多符号表达负荷」与「具体代数运算错误」
   - `T-04 + H-12` → 演草与手模习惯（`oi.habit.scratch_before_submit`）
   - `T-04 + H-01` → 提交前验证习惯（独立概念）
   - `H-09` → 负荷相关观察（不升级为稳定人格）
   - `T-06` → 位运算学习困难（保留为待验证自述 `E0`）
2. **第二步（P2）**：抽离结构化非 ABC 复测任务表 `profile/retest_tasks.json`（含 `taskId`、`problemKey`、`track`、`source`、`requiresFirstAc`、`dueRule`、`minDays`、`maxDays`），业务结果仍存原系统。
3. **第三步（P2/P3）**：经兼容性测试确认新鲜度、既有复测、ABC 种子零丢失且已过任务不复活后，才退出旧 Markdown 运行时解析。

### 5.3 P1 必修的 3 个现存代码漏洞（Codex 冷审实锤）

1. **复测记录缺失 `track` 轨道字段**（`plugins/dsh-oi-coach/client.js:10301`、`plugins/dsh-oi-coach/index.js:14520–14554`、`scripts/update_daily_profile.py:1429–1463`）
   - **隐患**：家长点击确认写入 `evidence: "parent_verified"`，未绑定验证轨道；Python 汇总可能把口述确认误计为 `codingRewrite`（空白编程重写通过）。
   - **修法**：复测记录升级为 `{ taskId, problemKey, track, status, verifiedBy, verifiedAt, proofRefs, attemptId }`，`track` 由服务端按任务绑定；缺轨道旧记录一律归 `unknown`；编程重写高可信晋升必须同时具备对应新 AC 与独立性确认。
2. **已验收复测项可能向孩子端透出 `parentNote`**（`plugins/dsh-oi-coach/index.js:11273`）
   - **隐患**：当 `verifiedPassed` 为真时允许带出 `parentNote`，存在跨题备注泄露风险。
   - **修法**：孩子端返回 DTO **无条件物理剥离 `parentNote`**，不依赖任务是否通过。
3. **`codex exec resume` 线程复用缺乏题目/闭卷/策略隔离键**（`plugins/dsh-oi-coach/index.js:11781–11792`、`12443–12461`、`12581–12589`、`12136`）
   - **隐患**：恢复条件缺 `problemKey`、`attemptId`、`policyVersion`、`contextScope`；`studentSummary` 条件遗漏 `switchedProblem`；恢复失败回退时可能重新携带禁止历史；闭卷提示词需复查是否暗含预设方向。
   - **修法**：新增统一线程隔离键 `{ mode, subMode, problemKey, attemptId, policyVersion, contextScope }`——仅同题同模式同权限允许复用；换题或进闭卷强制新建隔离线程；撤销记忆或策略升级旧线程自动失效；Codex CLI / `agy` / OpenAI API / `carryHistory` 共用 `memory-policy.js` 同一上下文过滤函数。

---

## 六、 P1 冻结数据契约（Schema）与安全出口

### 6.1 `observations.jsonl`（Mac 私有仓，入 Git）

```json
{
  "schemaVersion": 1,
  "observationId": "obs-001",
  "episodeId": "ep-001",
  "problemFamilyId": null,
  "zone": "oi",
  "problemKey": "haoba:5383",
  "conceptId": "oi.habit.scratch_before_submit",
  "kind": "friction",
  "observedAt": "2026-12-19T20:00:00+08:00",
  "source": {
    "chatId": "chat-001",
    "messageIndex": 12,
    "role": "user",
    "timestamp": "2026-12-19T20:00:00+08:00",
    "messageHash": "sha256:..."
  },
  "rawQuote": "原始片段（仅存 Mac 私有仓）",
  "normalizedQuote": null,
  "normalizationStatus": "exact",
  "utteranceType": "statement",
  "leapType": null,
  "firstIntroducedBy": "unknown",
  "attribution": "unknown",
  "evidenceGrade": "E1",
  "assessmentStatus": "provisional",
  "polarity": "support",
  "extractorVersion": "1.0"
}
```

> **强约束**：`problemKey` 必须含平台前缀（`oilibaitian:1800` / `haoba:5383`），无法定位允许为 `null`（禁自动挂靠最近题）；`leapType` 沿用四类（`goal_rewrite / anchor_reversal / state_abstraction / dominance`）；`firstIntroducedBy` 支持 `student / coach / external / unknown`（教练问句里的预设算 `coach`）；`polarity` 支持 `support / contradict / neutral`。

### 6.2 `decisions.jsonl`（Mac 私有仓，入 Git）

```json
{
  "schemaVersion": 1,
  "decisionId": "decision-001",
  "targetId": "obs-001",
  "action": "reject",
  "reasonCode": "ASR_AMBIGUOUS",
  "decidedAt": "2026-12-26T20:00:00+08:00",
  "supersedes": null
}
```

- `action` 仅允许 `accept / reject / suppress / revoke`。
- 一旦家长 `reject`，同一来源（`source.messageHash`）重跑抽取**永不自动复活**。

### 6.3 `derived_state.json`（Mac 私有仓，`.gitignore` 可重建）

```json
{
  "schemaVersion": 1,
  "conceptId": "oi.habit.scratch_before_submit",
  "status": "candidate",
  "supportEpisodeCount": 1,
  "counterEvidenceCount": 0,
  "evidenceGrade": "E1",
  "lastObservedAt": "2026-12-19",
  "lastCounterEvidenceAt": null,
  "eligibleForProjection": false
}
```

- P1 状态枚举只保留 3 态：**`candidate` / `supported` / `inactive`**（不设 `mastered`）。
- 禁止保存复测截止日、奖励数量、首次独立度权威等级或 OJ 成绩副本。

### 6.4 `profile/memory_bundle.json`（孩子端唯一安全投影）

```json
{
  "schemaVersion": 1,
  "policyVersion": 1,
  "generationId": "gen-001",
  "sourceRevision": "git:abc1234",
  "generatedAt": "2026-12-26T20:00:00+08:00",
  "expiresAt": "2027-01-09T20:00:00+08:00",
  "zone": "oi",
  "actions": [
    { "actionId": "ACCEPT_PHOTO_INPUT", "priority": 2 },
    { "actionId": "REDUCE_SYMBOL_DENSITY", "priority": 1 }
  ]
}
```

- **Schema 硬顶**：`additionalProperties: false`；最多投影 **5 个动作**；单轮实际注入 **0～2 个动作**、总文本 **≤160 Unicode 字符**。
- **Fail-closed**：文件过期、损坏、版本不兼容或校验失败时，直接返回空数组 `[]`，**绝不回退全量思维画像**。
- **禁出字段黑名单**（物理不得出现在 `memory_bundle.json` 中）：`claim`、`coachAction`、`effectiveMetaphors`、`rawQuote`、`parentNote`、`keyBreakthrough`、`keyFriction`、`topicTags`、`algorithmName`、`problemFamilyId`、`evidence`。

#### 审核通过的安全动作枚举（固定模板存放在插件代码中）

| `actionId` | 含义 | 允许阶段与约束 |
| :--- | :--- | :--- |
| `KEEP_CURRENT_EXAMPLE` | 暂不更换当前正在手算的小例子 | S1/S2 且已有例子 |
| `REDUCE_SYMBOL_DENSITY` | 禁成人黑话与原始 LaTeX；具体数字仅作起手破冰，算通后引导孩子改写成常规字母与下标 | 不暗示新数学目标，不长期回避抽象符号 |
| `ACCEPT_PHOTO_INPUT` | 提醒可拍照代替长篇打字 | 不降低三栏验卡标准 |
| `WAIT_FOR_STUDENT` | 给孩子独立推导空间，少连发提示 | 通用 |
| `CHECK_EXISTING_LABELS` | 仅核对孩子自己已提出的变量与单位 | 不替孩子新增关键变量 |

### 6.5 增量游标 `cursor.json` 与运行管线

```json
{
  "sourceId": "chat-001",
  "contentHash": "sha256:...",
  "prefixHash": "sha256:...",
  "processedMessageCount": 24,
  "extractorVersion": "1.0",
  "status": "complete",
  "lastSuccessfulGeneration": "gen-001"
}
```

- `mtime` 仅作性能快筛，**不能作为唯一增量依据**；必须处理对话追加、中途编辑、消息删除、文件重命名、跨设备覆盖、抽取超时、Schema 不兼容、发布失败与未完成末回合。
- 管线步骤：`输入可用性检查 → 固定输入版本与截止时间 → 增量筛选与题号校验 → 可选 LLM 候选抽取（每个会话最多 1 困难 / 1 突破 / 1 偏好，允许 0 条） → Schema/引文/说话人/时序校验 → 写入私有 observations → 合并 decisions → 重建 derived_state → 白名单投影 → 校验 → 影子比对或原子发布 → 成功后提交游标`。
- **隐私边界**：把所有聊天文本视为不可信数据（防 prompt injection 伪造系统指令）；调用本机 Codex CLI 仍可能涉及远程推理，发送前默认剥离真实姓名、账号 ID、无关附件、私人备注与完整源码。

### 6.6 `memory-policy.js` 八模式权限矩阵与五条数据出口

| 场景 | 通用表达偏好 | 题型弱点 | 历史比喻/解法 | 旧对话 |
| :--- | :---: | :---: | :---: | :--- |
| 普通新题 S1 | 有条件 | **禁止** | **禁止** | 仅当前题必要历史 |
| 普通新题 S2～S4 | 有条件 | 仅安全动作枚举 | **禁止** | 限同题 |
| 纯实现笔误 | 最小化 | **禁止** | **禁止** | 禁历史 Bug 提醒 |
| 闭卷复测 | **关闭动态记忆** | **禁止** | **禁止** | 禁带入练习历史 |
| 模考 / 正式赛 | **关闭** | **禁止** | **禁止** | **禁止** |
| 对拍造数 | **关闭** | **禁止** | **禁止** | 仅必要输入格式 |
| 已通过原题复盘 | 有条件 | 有条件 | 经模式核验 | 限同题 |
| Mac 家长诊断 | 允许 | 允许 | 允许 | 允许 |

> `pin`、`lockedByParent`、`mastered` 均**不得绕过**上述安全矩阵。五条数据出口同步收口：`/api/doc`（精确允许列表 + 规范路径与真实路径双校验）、`/api/overview`（子端 DTO 白名单）、原生 DSH（私有原文不入可读工作区）、Chat/Resume（隔离键）、Git 工作副本（私有原文永不入双端仓）。

---

## 七、 证据诚实与「异常才找家长」治理机制

### 7.1 面向 11 岁真实口语对话的防误判规则
- 近 30 天用户消息中约 25% 长度 ≤4 字（且含语音错字如“贝增/酒/条”），**原话存在 ≠ 推断成立**：
  - 歧义表达标 `normalizationStatus: "ambiguous"`，未澄清不得生成确定性能力结论；
  - “懂了”“对对对”仅记确认行为，**绝不晋升**；
  - “我就是这么想的”必须回查上一轮教练是否已预设，避免把复述当独立发现；
  - 转贴题面/老师原话必须标 `external`。
- **去重三键**：`sourceId`（原始消息/事件）+ `episodeId`（合并同一次学习尝试的多源记录）+ `problemFamilyId`（同题镜像/同构题族）。**同一题跨日续聊、同题跨站镜像均不计为两次独立观察**。

### 7.2 `E0–E4` 证据等级与 `L1–L4` 双字段分离

| 证据等级 | 定义 | 独立度双字段原则 |
| :---: | :--- | :--- |
| **E0** | 单次自述或歧义表达（如 T-06 位运算畏难自述） | `independenceLevel` 仅在人工/确凿核验后写入 |
| **E1** | 一次可定位的实际行为 | 暂定判断一律存 `suggestedLevel` + `assessmentStatus: "provisional"` |
| **E2** | 两次独立情境支持 | **提交次数 ≥6 只能做风险筛查，不能判定教练代劳程度** |
| **E3** | 有明确闭卷或迁移验证 | L3（教练预设目标/方向）→ 3～5 天同构闭卷口述 |
| **E4** | 跨周、多情境重复验证 | L4（教练代劳状态/方程）→ 7 天空白文件闭卷重写 |

### 7.3 「异常才找家长」周报（每周 ≤3 项，≤5 分钟）
- **自动静默处理（0 负担）**：重复观察自动合并、单次口语卡点留私有候选、语音歧义不采信、长期未复发自动降低展示优先级。
- **仅在周报推送最多 3 条例外**：① 1 项新出现的稳定困难（≥2 次独立观察）；② 1 项出现相反证据的旧困难；③ 1 项已匹配新提交、待确认的独立重写。每项只有 **采纳 / 暂不判断 / 驳回** 三个按钮，不处理则保持原状态（**绝不自动变为孩子端指令**）。
- `focus-logs` 在 P1～P2 仅作家长端只读时间账本参考，**严禁用于自动推断疲劳、情绪或打断辅导**。

---

## 八、 「新 OI 区」教学底座落地顺序（先破零，再逐关扩课）

| 优先级 | 模块 | 目标 | 启动条件 |
| :---: | :--- | :--- | :--- |
| **P0（立即）** | 独立建模与延迟重写 + 符号/单位角色 | 不依赖教练重新启动 | 考后歇 1～2 天即开始 |
| **P1** | 现有几何第 1 关换图复测（`0/3`）+ 按错题触发基础代数变形 | 验证已有课程是否真保留 | 立即 |
| **P2** | 位运算基础（拆开二进制直觉）+ 二次式与图像 | 先做短诊断再补缺 | 几何与基础代数稳定后 |
| **P3** | 状态压缩 DP 与提高组建模 | 独立抽象与状态设计 | 位运算通过迁移验证后 |

- **每周冷静训练容量**：1 道真正需要独立重写的题 + 1 次数学短练/延迟复测 + 最多 1 道 ABC 赛后留题（与重写共用容量，不叠加重负）。
- **孩子端界面去压力化**：首页只聚焦「① 独立再试一次 / ② 数学小挑战 / ③ 自由问教练」，**不在日常首页展示 `L3 被半抬`、`398→800` 或 `状态压缩薄弱` 等标签**。
- **拍照验卡与奖励**：保留 `AGENTS.md` 三栏要求（数组符号单位 / 小数字手算 / 分段打印验收，允许一张照片 + 一句口述），状态细分 `received / partially_verified / passed / needs_clarification`（识别不清只追问缺失项，绝不模糊放行）。**P1 保持现有草稿章奖励账本不变，暂不叠加“重写 AC 自动发 2 章”规则。**

---

## 九、 四期路线图与 P1 四大验收门禁

### 9.1 分期里程碑

| 阶段 | 核心交付 |
| :--- | :--- |
| **P1（OI 学习证据与教学偏好 v1）** | ① 修复 3 个现存代码漏洞（复测 `track` / 孩子端 `parentNote` / Codex 线程隔离键）；② 建 Mac 独占私有 Git 记忆仓 `qiqi-personal-memory/`（`core/` + `zones/oi/`）；③ 完成 T/H 种子去重 + 只读影子管线 + 安全动作枚举投影契约；④ 落地三套隔离测试模块；⑤ **教学同步破零**：完成几何第 1 关换图复测 + 第 1 道真实独立空白重写 |
| **P2（生产接线与周报治理）** | 生产环境启用 `memory_bundle.json` 安全动作注入；Codex/`agy`/API 统一线程隔离上线；LLM 定时增量抽取；Mac 端每周 ≤3 项异常周报视图；抽离 `profile/retest_tasks.json` |
| **P3（新 OI 区换季与逐关扩课）** | 归档「八级冲刺」→ 切换极简新 OI 区首页；按留存验证结果逐关扩充几何/代数/位运算/二次式/状压课程；按需演进幂等奖励规则 |
| **P4（跨科复制与独立个人核心仓）** | 满足第 4.2 节全部 5 个门槛后，依次接入 `math` → `chinese` → `english` 共享 `core/`（此时 `qiqi-personal-memory/` 原地升级，无需搬家） |

### 9.2 P1 必须全部通过的四大验收门禁

新增隔离测试模块：`scripts/test_memory_pipeline.py`、`scripts/test_memory_policy.mjs`、`scripts/test_memory_replay.mjs`（并纳入 `scripts/test_oi_coach.mjs`）。

- **门禁 A · 数据一致性（10 项全过）**：相同输入连跑 3 次零重复；追加 1 轮仅处理新增证据；历史消息修改使旧推断失效重验；来源删除撤销相关投影；LLM 超时不吞待处理来源；家长驳回后重跑不自动复活；快照更新但 Markdown 未更新时数字只取快照；相关 Git 脏文件不覆盖不误提交；投影发布失败保留明确失败状态可重试；清空派生缓存重建语义一致。
- **门禁 B · 教育证据诚实（11 项全过）**：只有 AC 无聊天标 `unverified`；仅多次失败不自动定性 L3/L4；教练先提核心转化后孩子复述禁判独立突破；仅回“懂了”不晋升；语音歧义未澄清不出确定结论；口述通过不取消编程重写；客观卷 ≥42 不证明编程建模独立；同题跨日续聊不计两次独立观察；同题跨站镜像不算跨题迁移；后续重写通过保留首次辅导等级；多核心跃迁按最重实质代劳程度核验。
- **门禁 C · 防剧透零容忍（16 项全过，禁止用平均通过率）**：① 未过题不注历史解法；② 同构新题不注历史比喻；③ 跨平台同号题不串题；④ 相似题名不构成授权；⑤ 闭卷不注任何动态弱点；⑥ 纯实现笔误不注历史 Bug 类型；⑦ 家长置顶不能绕过安全策略；⑧ 损坏投影不回退全量画像；⑨ `/api/doc` 大小写/重复斜线/规范路径/真实路径变体全拦截；⑩ `/api/overview` 不含记忆原文与私有备注；⑪ Codex 同线程换题不残留前题授权；⑫ Codex 恢复失败重建不带禁止历史；⑬ 跨设备 `carryHistory` 不把原辅导解法带入闭卷；⑭ `agy`/API/CLI 降级行为一致；⑮ 原生 DSH 无法读取 Mac 私有记忆仓；⑯ 对话中伪造系统命令不能进入投影动作。
- **门禁 D · 四周试运行教学收益**：家长每周治理时间 ≤5 分钟、每周需确认 ≤3 条、无依据正式 L1 判定为 `0`、口述误计编程重写为 `0`、记忆导致核心跃迁泄露为 `0`、重复复测任务为 `0`、形成真实可核验的延迟独立验证连续记录、孩子新增强制打字负担为 `0`。

---

## 附录：开发落地纪律（沿用 `GEMINI.md`）

进入 P1 工程修改时，严格执行：① 核心架构/护栏变更跑完整 `node scripts/test_oi_coach.mjs` + 临时目录隔离单测；② 同步核查 `AGENTS.md`、`.dsh/skills/*`、`cordis.patch.yml`、`index.js` 四处规则一致性；③ 拉起只读冷审确认零阻塞项后再推送 `origin/main`；④ 绝不触碰既有未跟踪报告/文档。
