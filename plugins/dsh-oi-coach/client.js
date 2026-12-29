window.__ModuleLoader__.load({
  id: 'dsh-oi-coach',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const API = '/dsh-oi-coach/api'
    const APP_VERSION = '1.8.4'
    const CHANGELOG_ENTRIES = [
      {
        version: 'v1.8.4',
        date: '2026-12-29',
        items: [
          '「毒代码找茬 / 5 分钟建模」升级为左右分栏：左栏独立全高展示题面与带行号代码，右栏专注对话，彻底不遮挡教练提问与输入框。',
          '带行号代码块改用独立逐行排版与显式前景色，自动收起历史栏腾出整屏视野，避免代码显示不全或被宿主样式压切。',
        ],
      },
      {
        version: 'v1.8.3',
        date: '2026-12-29',
        items: [
          '今日主训和教练室同步提醒一道到期的独立重写题。口述、自报和核验分开记录。',
          '草稿没拍清可以在原卡补拍。已回复的建议可以告诉我们「解决了」或「还有问题」。',
          '修复旧课程受限时新成绩无法更新的问题，完善听课辅导记录和过题后的习惯回顾。',
        ],
      },
      {
        version: 'v1.8.2',
        date: '2026-12-28',
        items: [
          '🔄 采纳麒麒建议：编程题正式上线「🔄 刚交完？拉成绩」一键抓分！① 「今日主训」每张未完成编程题卡片与页面顶部都新增拉成绩按钮，「题单与归档」顶部也同步加上「🔄 刚 AC？拉最新编程成绩」；② 后台 30 秒按需抓题哨兵全面升级支持好吧、AtCoder、信奥李拜天与全平台定向快抓，交完 AC 不用再干等 2 小时，自动轮询点亮绿勾！',
        ],
      },
      {
        version: 'v1.8.1',
        date: '2026-12-28',
        items: [
          '🧹 采纳麒麒建议：彻底清理教练室首页考后的 GESP 八级残余提示与「Step 1 八级客观题攻坚」大卡片（考完后不再反复催刷 44/50 客观卷，历史记录仍在「题单与归档 → 八级归档」里安静留存）。',
          '🔍 采纳麒麒建议：修复「毒代码找茬 / 5 分钟建模」顶部预览框代码只露出一半、长注释行横向被裁切的问题——预览框现已放大并禁止被聊天区压扁、长行自动换行且给毒代码自动标上 `1 | 2 | ...` 行号，一眼看全全部代码！',
        ],
      },
      {
        version: 'v1.8.0',
        date: '2026-12-27',
        items: [
          '🌱 八级考后正式换季「新 OI 区」：① 顶栏瘦身为 4 个清爽入口（`今日主训` / `教练室` / `数学短练` / `题单与归档`），原「八级冲刺」完整收纳进「题单与归档 → 🏛️ 八级归档」，历史成绩与模考记录全部保留可查；② 「📐 数学短练」整合几何看图读式（优先突出第 1 关换图复测）与排列组合，并支持一键打开读题与建模训练营；③ 「今日主训」自动任务单停止续推八级客观卷与模考，改为对齐新课表（周一/周三平台主训单、周日好吧消化与巩固单），教练室欢迎页切换为 3 张零压力卡片；④ Mac 端自动同步接入绿联 HomeGit 专用最小权限 Token 非阻塞双推（不中断孩子 Windows GitHub 同步）。',
        ],
      },
      {
        version: 'v1.7.0',
        date: '2026-12-27',
        items: [
          '🧠 上线「OI 学习证据与教学偏好 v1（Personal Memory OS P1）」：完成三项核心底层加固——① 复测记录服务端强制绑定 `track`（口述/换题/编程重写/客观卷），彻底杜绝口述确认被误算成空白编程重写；② 孩子端无条件剥离 `parentNote`；③ 新增 `memory-policy.js` 安全白名单投影校验与跨模式/跨题/闭卷线程隔离（Codex / agy / API 统一过滤，损坏或过期投影一律置空）。',
        ],
      },
      {
        version: 'v1.6.30',
        date: '2026-12-26',
        items: [
          '🩺 采纳麒麒建议：现在 AI 教练能直接看到你**全部已提交**的 GESP 八级客观卷与历史错题啦！① 在「八级客观真题卷」顶部新增「🩺 让 AI 看全部 X 套已交卷错题 · 诊断薄弱点 →」一键直达按钮；② 在普通聊天/听课/八级冲刺模式里直接问“看看我客观题提交和薄弱点”也会自动按考点汇总全部已交卷错题（严守防剧透：未提交锁卷与标准答案绝不泄出）；③ 同步加上考试当天倒计时感知与“排列组合 24/24 不等于零失误”提醒，考前冲刺绝不再误跳过排列组合或乱说“3~5 天后再复习”！',
        ],
      },
      {
        version: 'v1.6.29',
        date: '2026-12-25',
        items: [
          '✅ 采纳麒麒建议：在「探索建模」快捷栏（`✏️ 没听懂...` 旁边）新增「✅ 这步听懂了，继续」一键回复按钮；配套服务端防跳过护栏——上一轮纯答疑澄清后点它立刻顺着同一组小例子往下推进，若上一轮已抛出 🎯 思考题/填空，教练仍会温和等你先用 1 个数字或 1 句话答出刚才的问题，绝不代答或跳过！',
        ],
      },
      {
        version: 'v1.6.28',
        date: '2026-12-23',
        items: [
          '🔬 采纳 Codex v1.6.27 六项复验剩余 4 项深度修复：① 通用题目新鲜度引擎综合 OJ 提交、教练室实质辅导对话（词边界防串号）与思维画像，严格区分「未发现接触记录 / 已辅导未提交（延迟复测）/ 已提交未通过 / 已通过」，计划槽位优先于过时旧选题，开考前明确展示实际三题、跨场冲突与一键「✨ 按计划对齐」；② 每日任务模考验收严格绑定计划日期与当场实例（跨日旧封存不点亮新任务，跨午夜按开考日归属），移除固定 180 分钟配速表改为每场按实际时长动态配速，精准显示已结束/超时无有效成绩状态；③ 能力画像与复习闹钟严格按「平台+题号」核验（历史裸题号仅唯一平台时兼容），并彻底分离口述、换题口述与空白重写三轨——仅口述通过绝不取消编程复测，也不覆写首次评级；④ JS 与 Python 共享 gesp8_objective_meta.json 复测策略，严格按整卷清错 + 3 天间隔 + ≥42/50 区分「订正完成 / 再次提交达线 / 符合规定延迟复测达标」并诚实标注证据状态！',
          '🎯 采纳孩子实测反馈修复两处模考交互痛点：① 全真模考卡片顶部与三道题槽位均新增「🔄 刚交完卷？拉取本场成绩 / 拉成绩」一键抓分并自动轮询解锁复盘（同步监控客观卷与编程 T1/T2 三题新提交）；② 消除未开考时卡片按钮误导——未计时状态下点击「🔗 去 OJ 作答（未计时）」自动弹出确认，支持一键开启限时模考并跳转 OJ，彻底避免考完才发现忘记开计时！',
          '🩺 采纳孩子客观复盘反馈升级三关讲解闭环：第 1 关强制显式拆成「❌ 为什么刚才选错了 + ✅ 正确规律为什么成立」两段讲透正向因果（不提前报原题字母）；第 3 关选对原题后必须补齐「✅ 为什么原题正确答案是对的」正向验算与防坑口诀！',
        ],
      },
      {
        version: 'v1.6.27',
        date: '2026-12-23',
        items: [
          '🛡️ 采纳 Codex v1.6.26 独立复审 6 项修复：① 模考预留题彻底隔离日常推荐——先读取已选与计划预留槽位再生成无冲突替补、新增「⇄ 互换 T1/T2」，且普通题池为空时绝不再把模考题塞回推荐；② 开考即锁定三道题与计时——前后端均禁止进行中/到期后换题，重置作废自动留档；③ 每日任务模考项（`mock_slot_score`）与模考舱同源限时验分，并按计划配置统一计时时长；④ 后台能力画像严格落实 L1–L4 证据标准——未匹配到辅导标为「独立性待核验」绝不推定零求助独立 AC，按消息实际时间戳截断到首次通过时刻，分开记录首次过关与后续闭卷复测；⑤ 统一普通客观卷近 3 套最新均分、共享 100 分卷折算表并修复几何复测 3 张全过判定；⑥ 手排考前计划页保留长期周复习到期轻量提醒与家长明确延期入口，不堆积今日必做！',
        ],
      },
      {
        version: 'v1.6.26',
        date: '2026-12-22',
        items: [
          '🪟 采纳麒麒反馈，彻底消灭 Windows 端切换 Gemini Helium（agy）时弹出黑窗口的问题：自动探测并启用 `--no-server` 嵌入式无服务进程模式（阻止 agy.exe 在后台额外拉起独立的 console 守护进程），同时扩展原生 `agy.exe` 搜索路径并支持解包无引号 `.cmd` 垫片，现在 Astra 和 Helium 全程零黑窗！',
        ],
      },
      {
        version: 'v1.6.25',
        date: '2026-12-22',
        items: [
          '⚡ 采纳麒麒反馈，GPT-6.3 Astra 本机 Codex CLI 全面提速：① 上线「同会话线程复用（codex exec resume）」，首轮建立只读线程后，第 2 轮起命中服务端 KV Cache、不再重复灌入全量规则与 40 条历史，且内置跨设备（Mac ↔ Windows）/ 混切模型 / rollout 失效自动重建兜底，依然严守只读沙箱与禁工具硬拦截；② 智能主力模式新增 Astra 双档自适应——短句口算与顺算追问自动走 Medium（~7 秒响应），开题、看图、Debug、自检卡验卡与“没听懂/？？？”刹车保持 High 深度思考！',
        ],
      },
      {
        version: 'v1.6.24',
        date: '2026-12-22',
        items: [
          '🛡️ 全量采纳 GPT-6.3 Astra (High) 规则与技能深度审查：① 排错正交分流——纯实现笔误无论连交几次均坚持零提示自主 Debug，40% 暴力阶次 TLE 直切 S3 瓶颈诊断不重走 S1；② 防泄题复盘与权限对齐——未攻克卡题仅记卡点快照绝不借复盘泄正解，Web 端存卡如实引导点击「💾 存秘籍卡」绝不虚报已入库，B 型简单保底暴力可先交、升满分前必过「上机前自检卡」；③ 讲义未 AC 折页物理防旁路——普通做题模式第 2 轮也不再注入未 AC 讲义 `<details>` 推导折页，彻底杜绝教练被标准答案诱发偷渡提示！',
        ],
      },
      {
        version: 'v1.6.23',
        date: '2026-12-21',
        items: [
          '🧠 教学护栏通用公理化升级：①「四大建模跃迁禁预设公理」——目标改写（如 Yes/No 转临界极值）、锚点/方向反转（如固定终点倒推/反图）、状态降维与单调淘汰一律严禁由教练问句预设偷渡，改按「顺算破冰 → 亮规模撞墙 → 只问客观现象 → 自己喊出转化」推进；②「思维与写码解耦」——A 型题不再由教练代看穿建图机关，未 AC 编程题自动隐藏考点标签防剧透；③「单锚点防撞数与锁锚排惑」——立小例子时不同物理量用不同数字，没算通或发 ？？？ 时锁死同一组例子拆卡点，绝不再来回换样例把人绕晕！',
        ],
      },
      {
        version: 'v1.6.22',
        date: '2026-12-21',
        items: [
          '🆕 采纳麒麒建议：客观真题卷有新交卷后，点复盘不再跳回旧对话，而是按最新交卷批次自动新开一条复盘对话专讲本次新错的题（同一次交卷期间依然自动续接，旧记录原样保留在历史栏）！',
          '🎯 采纳麒麒建议：排列组合与小规模计数题（如 n ≤ 6、5 球放 5 盒错排等）不再机械要求“再换更小数字算一遍”，直接按分步/分类结构直奔重点；即使需要小例子也最多锁定 1 个一次讲穿，绝不反复来回换数绕晕。',
        ],
      },
      {
        version: 'v1.6.21',
        date: '2026-12-21',
        items: [
          '📱 采纳爸爸建议：新增「手机扫码拍草稿」！在「🏆 奖励账本 → 拍今日草稿换章」和「💬 教练室 → 上机前自检卡拍演草纸」两处均支持一键生成离线标准 SVG 二维码，微信或手机相机一扫即可直接调用后置摄像头拍照回传电脑（无需装 App、无需发微信文件）。',
          '🛡️ 局域网按需安全通道：平时完全关闭，点击扫码才临时开启一次性令牌收图端口（5 分钟自动关闭、传完即停、绝不暴露任何学习台 API 或本地文件），自动过滤 Clash/VPN 虚拟网卡直连家庭 Wi-Fi！',
        ],
      },
      {
        version: 'v1.6.20',
        date: '2026-12-21',
        items: [
          '📷 采纳麒麒建议：在「🏆 演草纸奖励账本」里直接新增「拍今日草稿换章」！做 5 分钟建模、排列组合、客观题或任意刷题时都能直接拍手写草稿交 AI 高标准验真（4 项硬门槛：标牌 + 画图/小样例推演 + 链条清晰 + 对应题目，照片指纹防重刷），过关自动 +1 枚草稿章并挂图留档供爸爸随时抽查！',
          '✏️ 写不好就现场画给你看：未通过验真时，教练会当场画出「规范草稿示范板」（用无关迷你例子示范左上角标牌、中间画图/手算表、右下角边界核验，绝不剧透原题），账本内还常驻 4 类题型 SVG 规范草稿范本！',
          '⏱️ 兑换体系升级：默认调整为「1 枚草稿章 = 2 分钟游戏时间，每日自动记章封顶 10 枚（20 分钟）」，规则说明改写为大白话（明确解释「纸笔短练」为线下给爸爸口述讲题），爸爸在 Mac 端可一键调节单章分钟数与每日上限。',
        ],
      },
      {
        version: 'v1.6.19',
        date: '2026-12-21',
        items: [
          '🚀 采纳麒麒反馈：GPT-6.3 Astra 主力通道新增「本机 Codex CLI（codex exec）」直连支持，优先走已登录的 ChatGPT 订阅额度、不再受 OpenAI API 余额耗尽（HTTP 429）影响！',
          '🛡️ 跨平台零黑窗与只读沙箱隔离：Mac 与 Windows（自动解包 .cmd 垫片 + windowsHide）均在仓外只读沙箱中运行，完整保留 60 条长上下文、首轮原题永久锚定、截图附件与全部教学护栏。',
        ],
      },
      {
        version: 'v1.6.18',
        date: '2026-12-20',
        items: [
          '🛡️ GESP 八级考前模考替补保护：尚未开考的全真模考合卷替补题（如 #2700、#1345、#786、#801）在编程真题棋盘自动标为「🔒 留作全真模考替补」并移出日常推荐队列，引导优先在模考舱限时开考，不提前透题！',
          '📅 考前冲刺冷静预算升级：12 月 26 日考试前，到期客观卷闭卷重交与清错自动排在主任务最前；同日不再把复习中心口述与家长口述抽查叠在一起，只留 1 项口述任务、其余自动归入「有精力再做」。',
          '⚙️ 后台稳定性与同步加固：修复插件重载时定时器与退出监听残留、升级家长口令常时间比对，并优化好吧与自动同步脚本（忽略登录时间戳抖动空提交、未记录课程 403 跳过而不破坏已有数据）。',
        ],
      },
      {
        version: 'v1.6.17',
        date: '2026-12-20',
        items: [
          '🏆 新增「演草纸奖励账本」：自动统计 📷 拍演草纸验卡过关（+1 枚草稿章）与 ✏️ 纸笔短练（独立讲清 +2 枚 / 提示后讲清 +1 枚），顶栏常驻「🏆 X章 · Y分」随时看余额与流水明细！',
          '🎮 家长端（Mac 凭口令）支持一键核销兑换游戏时间、手动加奖、撤销/恢复演草纸记录与自定义兑换比例（默认 1 枚 = 10 分钟），Windows 孩子端只读展示、零越权操作按钮。',
        ],
      },
      {
        version: 'v1.6.16',
        date: '2026-12-19',
        items: [
          '📷 上机前自检卡新增「拍演草纸直交（免打字 · 换草稿章）」模式！在纸上写好数组标牌 + 3~4 个小数字手算过程后，拍照上传或 Ctrl+V 直接粘贴即可交教练看图验卡（最多 3 张）；服务端强制要求至少 1 张真实图片并按 4 项严格核验，过关提醒找爸爸盖 1 枚「草稿章」兑换游戏时间。仍保留「⌨️ 键盘填 3 栏」切换，无跳过按钮。',
        ],
      },
      {
        version: 'v1.6.15',
        date: '2026-12-19',
        items: [
          '🎬 采纳麒麒建议：支持上传老师讲课录屏片段（`.mp4` / `.mov` / `.webm`，单次 1 个、上限 50MB，建议 1~3 分钟）；视频仅暂存本机临时目录（绝不入 Git 拖慢同步），发送时自动切至 Gemini Helium 看画面+听老师讲解，依然严守禁给作业 AC 代码护栏！',
          '✨ 采纳麒麒建议：模型选择器大瘦身——移除多余的 Hydrogen / Neon 等旧模型，只保留主力 GPT-6.3 Astra（High / Medium）与备选 Gemini Helium（High / Medium / Low）。',
        ],
      },
      {
        version: 'v1.6.14',
        date: '2026-12-19',
        items: [
          '📝 采纳麒麒建议：「上机前自检卡」在待验卡（requested）状态下也可以点「收起 ▲」折叠成一行提示条，方便先看对话和教练逐栏练；同时给展开态加了滚动限高（maxHeight: 42vh），不再遮挡半屏，门禁校验不变、想填随时点「展开填写 ▼」。',
        ],
      },
      {
        version: 'v1.6.13',
        date: '2026-12-19',
        items: [
          '🧹 采纳麒麒建议：修复从网页复制数学公式后「👁️ 预览 Markdown」出现两遍（如 `0,1,2,3,40,1,2,3,4`、`TiTi`、`1≤N≤1051≤N≤105`）的 Bug——HTML 粘贴清洗兼容无 annotation 的 KaTeX/MathML 并修复嵌套 span 残留，纯文本与 Markdown 预览同步智能去重并保留普通数字不误伤。',
        ],
      },
      {
        version: 'v1.6.12',
        date: '2026-12-19',
        items: [
          '📊 真实动态数据看板：AtCoder Rating 与最高表现改为实时读取官方历史（398 / 1146）；「近 30 天 ≥4 交占比」仅统计编程题首次 AC 前尝试并单独列出客观卷重测；「近 7 天新过」只计首次 AC；文案更名「四平台去重通过题数」。',
          '📅 冷静每日任务单：未来预排计划不再遮盖今日自动任务（改为顶部预告条）；自动顺延任务自动清理旧日期/旧剩余题数文字；到期周复习项直通每日任务；默认仅展示「1 短练 + 1 主任务」，其余自动折叠至「有精力再做」。',
          '📝 七次纸笔短练 & 弱项进度清晰分离：新增可打印离线练习册（升级第 1、2、7 张），与 5 分钟建模打卡共用今日短练名额；打卡进度明确显示当日实际完成卡名与「Stage 5/6 弱项专项」进度；Mac 端提供口令保护 3 态家长记录。',
        ],
      },
      {
        version: 'v1.6.11',
        date: '2026-12-19',
        items: [
          '🫶 教练减累提速（不再聊成审讯！）：死路验证完 ≥2 个反例果断翻篇不打太极；你已算对小样例或悟出关键洞见时立刻推进下一层，不再重复刷口算；每 4~5 轮附一行「✅ 已拿下 → 🎯 下一步只差」进度锚点！',
          '🔒 同卷重交严谨验真：客观卷重新提交后，变式过关锁按本轮 submissionKey 重新计时，旧对话不会提前解锁新提交的原题按钮；防蒙拦截补齐全角字母与明说猜题，且不再发出自相矛盾的提示。',
          '📅 每日复测真正限 1 套 & 双机同步加固：当日重交就算未达 42 分也不再塞第二套卷（先订正，次日再排）；Mac 忽略无关文档阻塞自动拉取，Windows 同步脚本改白名单且不吞提交失败。',
        ],
      },
      {
        version: 'v1.6.10',
        date: '2026-12-19',
        items: [
          '🏷️ 采纳麒麒建议：遵循语义化版本号规则，v1.6.9 后顺延升级为 v1.6.10（后续小更新按 1.6.11、1.6.12 递增）！',
          '🛡️ P0 同步数据安全加固：已无损恢复好吧平台 673 条历史提交与 65 场活动（完整保留 #1562 三条新提交）；好吧抓取改为 Python 3.14 并新增域/分页失败禁覆写、条数骤降暂存拦截、洛谷未登录显式标记与时间线失败阻断发布保护。',
        ],
      },
      {
        version: 'v1.6.9',
        date: '2026-12-19',
        items: [
          '🧠 强化建模肌肉：每日任务单自动将「每日 5 分钟无代码建模打卡」置顶为第 1 项，并优先推荐 Stage 5（状态瘦身）→ Stage 6（量纲找茬）微卡。',
          '🔁 客观卷 3 天自动闭卷重交：八级客观卷错题清零后，若 OJ 分数仍低于 42/50，冷却满 3 天自动排入每日任务单（每天最多 1 套，只认信奥李拜天新提交 ≥ 42/50 点亮绿勾）。',
          '🔒 防蒙验真升级：客观复盘第 2 关变式题只发单字母/对错时，服务端自动拦截并追问 1 句算式或理由；家长端同步显示清零耗时与疑似快刷提示。',
        ],
      },
      {
        version: 'v1.6.8',
        date: '2026-12-19',
        items: [
          '🖼️ 采纳麒麒建议：修复客观题「题干 + A/B/C/D 四个选项都是图片」时只传前 2 张图的问题！现在单题最多自动附上 6 张题图（总上限 8 张），并给每张图明确贴上「题干配图 / 选项 A 配图 / 选项 B 配图 / 选项 C 配图 / 选项 D 配图」标签，教练核验 #1761 第 12 题这类看图选择题再也不缺图啦！',
        ],
      },
      {
        version: 'v1.6.7',
        date: '2026-12-19',
        items: [
          '👁️ 采纳麒麒建议：现在教练也能直接看到题目配图啦！系统会自动把当前这一题的几何图/代码截图（例如 #1677 第 14 题）直接喂给教练，不用你再手动截屏贴图，也不再对着图片链接说看不到图啦！',
        ],
      },
      {
        version: 'v1.6.6',
        date: '2026-12-18',
        items: [
          '🔁 采纳麒麒建议：从「八级客观真题卷」点进「慢放复盘 / 继续清错」时，会自动回到你刚才那份卷子的原有复盘对话继续聊（再也不重复新开空对话啦！）',
          '📐 采纳麒麒建议：给教练立下「六年级数学起点」硬规矩——只要题目里遇到 sin/cos/tan、弧度、对数 log、余弦定理或中学以上数学符号，必须先用小学大白话 + 具体小数字讲清楚它代表什么，再带你算和出变式题！',
        ],
      },
      {
        version: 'v1.6.5',
        date: '2026-12-18',
        items: [
          '🖼️ 采纳麒麒建议：全面支持左侧原题栏显示题目配图！已打通八级客观真题卷与号爸/信奥李拜天 Hydro 题面图片（含几何阴影图与代码截图），并一次性离线缓存 29 张客观卷原图，秒开清晰显示，再也不显示成一串 file:// 代码啦',
        ],
      },
      {
        version: 'v1.6.4',
        date: '2026-12-18',
        items: [
          '📅 采纳麒麒建议：每日任务单现在会自动更新日期！如果当天没有爸爸手工定制的任务单，系统会自动切到今天日期、顺延还没做完的任务并按最新进度补齐今日打卡项（跨午夜也会自动刷新）',
          '🛡️ 采纳麒麒建议：彻底修复「每次升级都会跳出 OI 学习台」和「点升级没提示重启直接跳走」的问题——后台同步不再中途强踢页面；涉及后端升级时点击按钮会弹出明确的重启指引弹窗且留在原页面，纯前端更新刷新后也会自动帮你切回 OI 学习台',
          '🩺 采纳麒麒建议：升级八级客观题复盘第 1 关规则——不仅拆穿错选项为什么错，还会用大白话把正确概念/判定原理一起讲透，且第 2 关变式题严格紧扣刚讲透的同一考点，不再突然考没讲过的新语法',
          '💬 采纳麒麒建议：修复提建议弹窗遇到超长链接时横向撑宽、输入框不自动换行的问题，并为 Gemini 登录态过期（Authentication required）加上无感自动切回 GPT-6.3 Astra (High) 兜底，不再吐出一长串英文登录链接',
        ],
      },
      {
        version: 'v1.6.3',
        date: '2026-12-15',
        items: [
          '📐 采纳麒麒建议：修复「看图读式」进入教练室看不到原题的问题，现在自动在原题栏展示完整题干、表达式选项与 1:1 网格图（重开历史会话也自动恢复）',
          '📎 采纳麒麒建议：教练室输入框在原有「🖼️ 加图 / Ctrl+V 贴图」基础上，新增「📎 传文件」按钮，支持直接附带 .cpp / .h / .txt / .md / .py 等代码与文本文件（单次最多 2 个、单文件 ≤ 32KB）',
        ],
      },
      {
        version: 'v1.6.2',
        date: '2026-12-14',
        items: [
          '🛡️ 采纳独立审查加固「今日任务」与复习中心：去除任务单与找茬卡标题中的方向剧透，并将 #1562 闭卷口述前置到打开旧对话之前，家长验收要点仅在 Mac 家长端展示',
          '⚡ 实时同步任务进度：完成几何、排列组合、客观错题清零或 5 分钟建模微卡后，服务端同步回传最新任务进度，顶栏切回「📅 今日任务」即刻变绿且带防旧响应回退保护；顶栏按实际日期准确显示今日/明日/预告/历史标签',
          '🔄 打通 ABC488 官方参赛记录与延迟回填：复习中心合并官方赛绩与赛程，逐题明细尚未回填时显示「已参赛，逐题记录待同步」并允许手选；AtCoder 同步脚本支持近期窗口回扫与待判（WJ）更新为终判',
          '🎯 新增 8 张八级编程短板微特训卡（4 张状态瘦身 + 4 张毒代码找茬），OJ 任务严格按平台验收且支持微卡按日期重新验真，解除家长确认 200 条上限',
        ],
      },
      {
        version: 'v1.6.1',
        date: '2026-12-14',
        items: [
          '📅 顶栏新增「今日任务」独立专页：展示家长排定的每日学习清单、预计时长与一键直达入口，并自动联动几何/排列组合/八级客观卷/OJ AC 真实进度点亮绿勾（家长口述项仅限 Mac 家长端凭口令确认，杜绝虚勾）',
          '🔧 修复 Mac 端后台 OJ 自动同步被未追踪文档误判为脏工作区而跳过推送的问题，确保孩子端「拉成绩解锁」实时同步最新客观卷得分与错题明细',
        ],
      },
      {
        version: 'v1.6.0',
        date: '2026-12-12',
        items: [
          '每周回头看一题。ABC 赛后选一题，首页按进度推荐补题、独立重写或隔周口述。',
          '家长分别确认独立提交和口述，隔月换题。可以顺延或暂停，不会把旧提交当成新成绩。',
        ],
      },
      {
        version: 'v1.5.7',
        date: '2026-12-12',
        items: [
          '📐 新增「看图读式｜几何与二次式」第 1 关试水卡（藏在「🎯 八级冲刺 → 客观题 44+ 特训」内，默认折叠不占今日清单，不增加当天负担）',
          '🎯 支持 1:1 比例交互式 SVG 网格图点选连线/撤销清除、分数与小数斜率校验、切去教练再返回原图保留草稿，以及 3～5 天后换负坐标新图延迟复测',
          '🛡️ 严格区分「独立首答」与「求助后通过」，并按量选错/正负号/算式方向自动归类错因（题库答案服务端物理隔离）',
        ],
      },
      {
        version: 'v1.5.6',
        date: '2026-12-12',
        items: [
          '🛡️ 模考真实度升级：彻底拆分「本场 180 分钟限时模考成绩」与「历史最高分合计」，历史旧题满分与场外提交不再计入本场达标；支持持久化选择替补真题并独立计分',
          '🎯 客观卷重做错题清零按提交批次隔离：重做后再次答错旧题不再沿用上次清零标记，缓存未更新时明确提示「成绩已到，错题明细同步中」，重开旧会话不误清零新卷',
          '🔒 闭卷复测去剧透与证据分级：孩子端开考前隐藏家长备注中的解法提示；未完成首次 OJ AC 的题禁止提前打闭卷通过卡；首次通过后按真实 AC 日期推算复测日；区分「孩子自报」与「家长确认/口述通过」',
          '🔧 Mac 端「立即双向同步」升级为双 AI 协作安全模式：仅提交学习资料白名单，原样保留暂存区代码与未跟踪文件，遇到未发布研发提交自动暂停推送',
        ],
      },
      {
        version: 'v1.5.5',
        date: '2026-12-12',
        items: [
          '✨ 采纳麒麒建议：GPT-6.3 Astra 主力档位正式升级为 High（深度思考模式，实测开启真实推理 token 且依然 3~5 秒快答），并保留 Medium 极速档供自由切换',
          '✨ 采纳麒麒建议：GPT-6.3 Astra 上下文从 20 条扩充至 60 条（30 轮），且永久锚定第 1 轮原题题干，长对话 40+ 轮也绝不遗忘原题',
          '✨ 采纳麒麒建议：Gemini (agy) 遇到代理 EOF / FetchAvailableModels 瞬时网络波动时自动无感备切至 GPT-6.3 Astra，告别英文报错',
        ],
      },
      {
        version: 'v1.5.4',
        date: '2026-12-12',
        items: [
          '✨ 采纳麒麒建议：直接从 OJ 网页拖选复制粘贴时自动清洗 KaTeX 重复拆行并还原真 LaTeX 公式 + 标题，点「👁️ 预览 Markdown」立刻美观排版',
          '✨ 采纳麒麒建议：在所有输入框内按 Ctrl+A 只全选当前输入框内容，不再误选整个页面',
          '✨ 采纳麒麒建议：所有绿色提示横幅（提建议成功、同步完成等）5 秒后自动淡出消失，不再一直挡视线',
          '✨ 采纳麒麒建议：「💡 提建议」弹窗支持一键「撤回」尚未处理的建议',
          '✨ 采纳麒麒建议：全站平台名称统一修正为「号爸平台 / 号爸」（纠正历史拼写“好吧”）',
        ],
      },
      {
        version: 'v1.5.3',
        date: '2026-12-12',
        items: [
          '✨ 采纳麒麒建议：流式输出改为「粘底滚动」——教练输出时用滚轮往上翻历史消息不再被拽回最底，附「↓ 回到底部」快捷按钮',
          '✨ 采纳麒麒建议：修复从 OJ 平台复制题面后「👁️ 预览 Markdown」不生效的问题（兼容 Windows 换行、带空格行内数学公式、组合数与样例代码块，并加滚动限高）',
          '✨ 采纳麒麒建议：教练去掉“哈哈 / 😂”口头禅，语气更真诚平实；「听课学知识点」小检验最多 1 次，答对即结课不再无限套娃',
          '✨ 采纳麒麒建议：补全从 v1.0.0 到 v1.5.3 的全部历史更新日志',
          '🛡️ 排列组合变式验真升级：第 2 关需同时报出算式或数值，防止只点单字母误解锁',
        ],
      },
      {
        version: 'v1.5.2',
        date: '2026-12-12',
        items: [
          '🔧 依据 GPT-6.3 Astra 全项目深度审查完成可靠性加固：修复 Node v22 下 OpenAI HTTP 代理隧道生效问题与 SSE 完整度校验',
          '🛡️ 后台抓题同步全面防误覆盖：绝不覆写未提交本地修改、push 失败下轮自动重推、按需抓题成功后再标已处理',
          '🎯 修复复测列表幽灵题与未 AC 题提前到期问题，画像摘要改为优先注入当前题与最新高危题',
          '✨ 修复静态代码体检改码锁死、每日建模跨日重放、客观题条件句误放行及文档/反馈弹窗并发竞态',
        ],
      },
      {
        version: 'v1.5.1',
        date: '2026-12-12',
        items: [
          '✨ 采纳麒麒建议：点顶栏版本号可一键查看「更新日志」',
          '✨ 采纳麒麒建议：聊天顶栏直接开放模型选择器（随时切换 GPT-6.3 Astra / Neon / Hydrogen）',
          '✨ 采纳麒麒建议：修复从「排列组合 → 听课讲透」切回后找不到返回按钮的问题，一键直达原关卡',
          '✨ 采纳麒麒建议：排列组合拆题启用专属大白话快捷栏（保留 A/B/C/D + 比喻/小例子/3 句防坑口诀）',
          '✨ 采纳麒麒建议：提完建议弹窗不再自动关闭，连续提多条更顺手',
          '✨ 采纳麒麒建议：「听课学知识点」支持就地慢放讲透老师课上卡住的那一步（仍严守不给 AC 代码红线）',
        ],
      },
      {
        version: 'v1.5.0',
        date: '2026-12-12',
        items: [
          '🚀 接入 OpenAI GPT-6.3 Astra 直连流式主力通道（5 秒级快答严师，支持看截图，异常自动备切 agy）',
          '🔑 同步中心新增本机 .env.local 密钥绑定与在线验证入口（绝不上传云端）',
        ],
      },
      {
        version: 'v1.4.0',
        date: '2026-12-11',
        items: [
          '📝 上线服务器级「上机前自检卡」防假懂门禁（先写清数组标牌、小数字手算、分段计划，过卡再写代码）',
          '🛑 困惑刹车常驻每轮置顶：点「没听懂」后强制换新小数字重算，不再草率放行',
        ],
      },
      {
        version: 'v1.3.0',
        date: '2026-12-09',
        items: [
          '🎲 采纳麒麒建议：新增「排列组合」专项特训 Tab（6 关 24 题阶梯练习 + 第 7 关 12 题闭卷综合测，答错锁题过变式解锁）',
          '🔒 彻底移除题源线索，专心练计数本质',
        ],
      },
      {
        version: 'v1.2.3',
        date: '2026-12-08',
        items: [
          '⚡ 八级客观题复盘升级左右分栏（左侧题面实时对照 + 右侧教练慢放），自动折叠历史栏腾出大视野',
          '🔁 过关 1 道错题后自动接力开讲下一道未清零错题，第 1 关禁直接问原题字母防剧透',
        ],
      },
      {
        version: 'v1.2.2',
        date: '2026-12-08',
        items: [
          '📡 放行 Windows 孩子端按需触发「拉最新 OJ 成绩」请求，Mac 端哨兵自动抓取并回推解锁',
        ],
      },
      {
        version: 'v1.2.1',
        date: '2026-12-07',
        items: [
          '🪟 采纳麒麒建议：修复 Windows 端解包 npm .cmd 垫片与无弹窗 Git 同步，根治黑窗闪烁问题',
          '💾 修复切页重挂丢失新题草稿的问题，并接入实时拉取号爸/信奥李拜天最新提交代码',
        ],
      },
      {
        version: 'v1.2.0',
        date: '2026-12-07',
        items: [
          '⏱️ 新增「每日 5 分钟无代码纸笔建模打卡」（12 关四阶梯 + 第 2 关防蒙陷阱验真点亮星星）',
        ],
      },
      {
        version: 'v1.1.0',
        date: '2026-12-06',
        items: [
          '🛡️ 新增「防坑小习惯」专区、C++ 13 大工程暗雷静态体检弹窗与 10 秒找茬小测',
        ],
      },
      {
        version: 'v1.0.3',
        date: '2026-12-06',
        items: [
          '✨ 采纳麒麒建议：八级客观复盘快捷回复栏补全 D 选项，秒选更顺手',
        ],
      },
      {
        version: 'v1.0.2',
        date: '2026-12-06',
        items: [
          '✨ 采纳麒麒主动提议：上线客观题「复盘错因 → 过变式 → 解锁原题」三关真懂门禁',
          '🖥️ 专注模式顶栏防拖拽遮挡优化',
        ],
      },
      {
        version: 'v1.0.1',
        date: '2026-12-06',
        items: [
          '🪟 专注模式顶栏避让 Windows 右上角最小化/关闭窗口按钮，并发删除与配置写入加固',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-05',
        items: [
          '🎉 麒麒 OI 学习台 1.0 正式发布：4 大清晰主分区 + 独立专注全屏模式 + 聊天 Markdown/数学排版 + 贴图提问',
          '🔄 支持后台断连保活、云端无感双向同步、四大 OJ 题面抓取与「💡 给爸爸和教练提建议」弹窗',
        ],
      },
    ]
    const PANEL_ID = 'oi-coach-board'
    const STYLE_ID = 'dsh-oi-coach-styles'
    const OI_REOPEN_AFTER_RELOAD_KEY = 'oi_reopen_after_reload_v1'

    function localDateYmd(date = new Date()) {
      const y = date.getFullYear()
      const m = String(date.getMonth() + 1).padStart(2, '0')
      const d = String(date.getDate()).padStart(2, '0')
      return `${y}-${m}-${d}`
    }

    function saveReloadReopenState(tab) {
      try {
        if (typeof localStorage === 'undefined') return
        localStorage.setItem(
          OI_REOPEN_AFTER_RELOAD_KEY,
          JSON.stringify({
            tab: typeof tab === 'string' ? tab : 'coach',
            ts: Date.now(),
          }),
        )
      } catch {
        // ignore storage restrictions
      }
    }

    function consumeReloadReopenState() {
      try {
        if (typeof localStorage === 'undefined') return null
        const raw = localStorage.getItem(OI_REOPEN_AFTER_RELOAD_KEY)
        if (!raw) return null
        localStorage.removeItem(OI_REOPEN_AFTER_RELOAD_KEY)
        const parsed = JSON.parse(raw)
        if (!parsed || typeof parsed !== 'object') return null
        const ageMs = Date.now() - Number(parsed.ts || 0)
        if (!Number.isFinite(ageMs) || ageMs < 0 || ageMs > 60_000) return null
        return {
          tab: typeof parsed.tab === 'string' ? parsed.tab : 'coach',
        }
      } catch {
        return null
      }
    }

    const C = {
      text: 'var(--dsw-alias-label-primary)',
      sub: 'var(--dsw-alias-label-secondary)',
      border: 'var(--dsw-alias-border-l1)',
      layer: 'var(--dsw-alias-bg-layer-2)',
      base: 'var(--dsw-alias-bg-base)',
      accent: 'var(--dsw-alias-brand-primary)',
      err: 'var(--dsw-alias-state-error-primary)',
      ok: 'var(--dsw-alias-state-success-primary)',
      warn: 'var(--dsw-alias-state-warn-primary)',
    }

    const MATH_PRIMERS = [
      {
        id: 'combo-mod',
        title: '微卡片 1 · 组合计数与取模律',
        tag: '衔接 838 计算系数 / 794 手套配对',
        term: '标准挂牌：乘法原理 / 组合数 C(n,m) / 模运算分配律',
        questions: [
          {
            q: '从 5 个不同小球里选 2 个（不看顺序），演草纸列一列一共有几种选法？',
            options: ['A. 10 种', 'B. 20 种', 'C. 25 种'],
            ans: 0,
            explain: '先选第一个有 5 种、第二个有 4 种，但 (1,2) 和 (2,1) 算同一种，所以 5×4÷2 = 10，这就是 C(5,2)。',
          },
          {
            q: '算 (1000000000 × 1000000000) % 10007，先乘再取模会爆 long long 吗？',
            options: ['A. 不会爆', 'B. 会爆，应该先各自 % 10007 再相乘再取模'],
            ans: 1,
            explain: '10^9 × 10^9 = 10^18 接近上限，若三个数连乘必爆！乘法取模满足 (a×b)%p = ((a%p)×(b%p))%p。',
          },
          {
            q: '杨辉三角里，C(n, m) 等于上一行的哪两个数相加？',
            options: ['A. C(n-1, m-1) + C(n-1, m)', 'B. C(n-1, m) + C(n-1, m+1)'],
            ans: 0,
            explain: '选不选第 n 个元素：选了就从前 n-1 个再选 m-1 个；不选就从前 n-1 个选 m 个。',
          },
        ],
      },
      {
        id: 'tree-diff',
        title: '微卡片 2 · 树上路径与差分抵消',
        tag: '衔接 1171 / 806 松鼠的新家 / 799 割裂',
        term: '标准挂牌：树上距离 dist(u,v) = dep[u]+dep[v]-2·dep[lca] / 树上点差分',
        questions: [
          {
            q: '一棵树上 u 的深度是 5，v 的深度是 4，它们的最近公共祖先 lca 深度是 2，u 到 v 经过几条边？',
            options: ['A. 5 条', 'B. 7 条', 'C. 9 条'],
            ans: 0,
            explain: '5 + 4 - 2×2 = 5 条边！lca 到根的那段被算了两次，减掉 2×dep[lca] 刚好抵消。',
          },
          {
            q: '想给 u 到 v 路径上每个点都 +1（树上点差分），除了 d[u]++, d[v]++, d[lca]--，还需要对谁 -1？',
            options: ['A. d[fa[lca]]--', 'B. 不用再减了'],
            ans: 0,
            explain: '子树求和时 lca 自己会收到 u 和 v 传上来的 2，减一次剩 1 刚好留给 lca；再往上传到 fa[lca] 必须清零，所以 d[fa[lca]]--！',
          },
          {
            q: '如果题目问 10^5 次树上路径加 1，最后只查一次每个点的值，最稳的复杂度是？',
            options: ['A. 每次暴力跳父亲 O(Q·N)', 'B. 树上差分 + 最后一次 DFS 汇总 O(Q log N + N)'],
            ans: 1,
            explain: '离线批量修改最后统一汇总，差分把每次 O(N) 降成 O(log N) 求 LCA + O(1) 打标记！',
          },
        ],
      },
      {
        id: 'contrib-shift',
        title: '微卡片 3 · 整体平移与拆贡献',
        tag: '衔接 ABC C/D 思维题 / 机器人翻转',
        term: '标准挂牌：拆贡献（乘法分配律）/ 前后缀最值预处理',
        questions: [
          {
            q: '数组 [2, 5, 3] 所有连续子数组长度总和怎么算更快？问“中间的 5 一共出现在几个子数组里”：',
            options: ['A. 3 个', 'B. 4 个', 'C. 6 个'],
            ans: 1,
            explain: '左端点有 2 种选法（下标 1 或 2），右端点有 2 种选法（下标 2 或 3），共 2×2 = 4 个！不用枚举所有区间就能算出每个数的贡献。',
          },
          {
            q: '机器人第 i 步本来向右走 +3，如果把这一步翻成向左走 -3，后面所有位置会整体变化多少？',
            options: ['A. 全部减 3', 'B. 全部减 6（即 -2×3）'],
            ans: 1,
            explain: '从 +3 变成 -3，净变化是 -6！画数轴最不容易错，这就是“单点修改→后缀整体平移”。',
          },
          {
            q: '当 N = 2×10^5 时，两层 for 循环枚举所有区间 [L, R] 会运行约多少次？',
            options: ['A. 2×10^5 次，稳过', 'B. 2×10^10 次，必 TLE'],
            ans: 1,
            explain: '超过 10^8 就会超时！看到 N ≥ 10^5，第一反应立刻找前缀和、双指针或拆贡献降到 O(N) / O(N log N)。',
          },
        ],
      },
      {
        id: 'invariant-parity',
        title: '微卡片 4 · 奇偶性与操作不变量',
        tag: '衔接 ABC C 构造题 / 操作判定题',
        term: '标准挂牌：不变量（Invariant）/ 奇偶性守恒',
        questions: [
          {
            q: '黑板上有 3 个数 [1, 2, 4]，每次允许挑两个数同时加 1。不管怎么操作，这三个数的什么性质死活不会变？',
            options: ['A. 总和的奇偶性（永远是奇数）', 'B. 最大值和最小值的差'],
            ans: 0,
            explain: '每次总和 +2，所以总和的奇偶性永远不变！想让它们最后全相等（比如都变成偶/奇）时，先查总和奇偶性就能秒判无解。',
          },
          {
            q: '相邻交换数组里的两个元素，每交换一次“逆序对个数”的奇偶性会怎么变？',
            options: ['A. 保持不变', 'B. 每次必定翻转（奇变偶、偶变奇）'],
            ans: 1,
            explain: '相邻交换必然使逆序对 +1 或 -1，所以奇偶性严格每次翻转，这是排列构造题超常用的不变量！',
          },
          {
            q: '看不出任何算法模板的思维题，动笔写代码前第一步最该做什么？',
            options: ['A. 先写个暴力交上去看看分', 'B. 在演草本画 N=3 和 N=4 的小例子，盯“什么没变”'],
            ans: 1,
            explain: '小表实验找不变量，3 分钟草稿纸往往省掉 30 分钟连环 WA！',
          },
        ],
      },
      {
        id: 'greedy-exchange',
        title: '微卡片 5 · 邻项交换与反例证伪',
        tag: '衔接 P1080 国王游戏 / EDPC dp_x',
        term: '标准挂牌：邻项交换法（Exchange Argument）/ 极小反例检验',
        questions: [
          {
            q: '有两个任务相邻排在一起，想知道“谁排前面更优”，最稳的推导方法是？',
            options: ['A. 凭感觉按耗时从小到大排', 'B. 只写这两个任务的表达式，比较 (1在前) 和 (2在前) 谁更优'],
            ans: 1,
            explain: '这就是你过蓝题 P1080 国王游戏和 dp_x 用过的神技——邻项交换法！只看相邻两个，立刻得出精确排序条件。',
          },
          {
            q: '猜出一个贪心策略后，如果连交 2 次 WA，最有效的一步是？',
            options: ['A. 微调一下小于号成小于等于再交一次', 'B. 停手！找一组 N ≤ 4 的小数据，拿暴力答案和贪心答案对拍'],
            ans: 1,
            explain: '贪心错通常在 N=3 或 N=4 就能抓到现行反例，绝不靠盲改赌运气！',
          },
          {
            q: '在贪心/最优化题里，为什么要单独测“全相同 / N=1 / 全负数”？',
            options: ['A. 这些极值边界最容易把初始化 0 或特判逻辑打穿', 'B. 只是形式要求'],
            ans: 0,
            explain: '就像之前最大子矩阵和全负数时 ans=0 会错输出 0，极小边界永远是出题人最爱埋的坑！',
          },
        ],
      },
    ]

    function buildDocShortcuts(data) {
      const subCnt = Number(data?.totals?.submissions ?? 0).toLocaleString('en-US')
      const unsolvedCnt = Number(data?.totals?.trueUnsolved ?? 0)
      const acCnt = Number(data?.totals?.uniqueAc ?? 0)
      const list = [
        { path: 'courses/notes/00-ren-teacher-modeling-playbook.md', title: '📌 号家军建模与六年级搭桥总纲', desc: '零基础数字译字母、考场手玩打表、十大转化抓手与对拍验毒' },
        { path: 'profile/learning_journey.md', title: '30 个月完整成长路径', desc: '从 9 岁启蒙到六年级八级攻坚的七阶段轨迹' },
        ...(data?.isWindows
          ? []
          : [
              {
                path: 'profile/reports/2026-11-22-full-diagnosis.md',
                title: '四平台全局诊断报告（家长教研版）',
                desc: '四维弱点雷达、核心习惯指标与家长配合清单（需口令）',
              },
            ]),
        { path: 'profile/thinking_profile.md', title: '持续思维画像档案（自动注入 AI 教练）', desc: '动态追踪活跃思维弱点（🔴/🟡）、专项练法与待闭卷复测题' },
        { path: 'profile/habits_and_bugs.md', title: '高频老毛病与习惯库', desc: '含连错急刹车、IO/数组边界、状态瘦身/量纲混淆与防坑自查口诀' },
        { path: 'profile/skill_matrix.md', title: '四维知识点掌握矩阵', desc: '区分短期突击与隔月留存的真实掌握状态' },
        { path: 'profile/activity_timeline.md', title: `全量 ${subCnt} 条提交时间线`, desc: `含全部 AC/非 AC 轨迹与清洗后 ${unsolvedCnt} 道真正待补题` },
        { path: 'profile/solved_timeline.md', title: `AC 首通时间线（去重 ${acCnt} 题）`, desc: '精确到分钟的跨平台首通记录与失误轨迹' },
      ]
      return list
    }


    const MODELING_DRILLS = [
      {
        id: 'translate-words-to-math',
        title: '破冰基石 A · 把人话与口算翻译成字母式',
        subtitle: '专为六年级数学搭桥：消除“看黑板字母公式发懵”的第一课',
        signal: '看懂题目故事，但一看到 i、j、l、r、向下取整式就发怵',
        focus: '先拿 N = 3~4 具体数字口算 1 步 → 给数字起字母外号 → 亲手把口算动作写成数学式',
      },
      {
        id: 'small-case-tabulate',
        title: '破冰基石 B · 手玩小数据与打表抓不变量',
        subtitle: '如 ABC482-D 僵尸碰撞、ABC484-D 极小移位、PJ04-T6 树构造',
        signal: '面对陌生构造、博弈或操作等价题，干瞪题面下不了笔',
        focus: '先在演草本画 N = 3~4 小图或列小表抓对称/抵消/重复现象 → 再用数学式锁死并验证',
      },
      {
        id: 'abs-prefix-suffix',
        title: '抓手 1 · 挂靠右端点、绝对值与前后缀拆解',
        subtitle: '如 PJ02 合唱团排练、ABC485-C 最近异色点、ABC483-D 翻转一步',
        signal: '看到 |i - j| 或区间 [l, r] 双变量同时动、枚举点对必超时',
        focus: '固定右端点 r（或按 j<i / j>i 去绝对值）→ 把左边 l 的最优选择变成滑动窗口或前后缀递推',
      },
      {
        id: 'contrib-separation',
        title: '抓手 2 · 翻转视角按边与元素算贡献',
        subtitle: '如 PJ06 树上染色、PJ11 路径最大边权之和、PJ05 走廊泼水节',
        signal: '看到所有点对 (u, v) 或所有子区间求和，N ≤ 10⁵ 无法两两枚举',
        focus: '反过来盯着每一条边或单个元素，算它被多少对合法点经过（如 Kruskal 首次连通 a×b）',
      },
      {
        id: 'diff-and-reverse',
        title: '抓手 3 · 先记账后结算与逆序看最后一次',
        subtitle: '如 PJ04 活动覆盖、PJ09 黑板擦写、ABC474-C / ABC477-D 覆盖操作',
        signal: '看到批量区间修改只问最终结果，或后操作覆盖前操作',
        focus: '可叠加用一维两端 / 二维四角差分记账最后前缀和还原；后盖前从 q=Q 倒着扫定稿',
      },
      {
        id: 'mod-earliest',
        title: '抓手 4 · 差转同余与只记最早位置',
        subtitle: '如 PJ06 最长 K 倍区间、ABC484-E 子段和计数',
        signal: '看到连续子段和是 K 的倍数、等于定值或满足不等式',
        focus: 'P[r] - P[l] 整除 K ⇔ 模 K 余数相同；预登 first[0]=0，负数取模写 ((sum%k)+k)%k',
      },
      {
        id: 'binary-answer',
        title: '抓手 5 · 二分答案转判定与整除消浮点',
        subtitle: '如 PJ02 分蛋糕、PJ06 树苗间隔、PJ11 切木头、PJ05 半度时钟',
        signal: '看到“最大化最小值 / 最小化最大值”单调分界，或讨厌的小数切割',
        focus: '猜参数 x 写 feasible(x) 判定；熟用 ⌊(a-1)/x⌋、(a+b-1)/b 与最小单位整数化消浮点',
      },
      {
        id: 'greedy-exchange',
        title: '抓手 6 · 贪心交换论证与遮挡淘汰证明',
        subtitle: '如 PJ07 打印排队、PJ03 紧急通知 max(i+tᵢ)、PJ10 单调栈',
        signal: '看到决定先后顺序、选点位置或单调栈/队列弹掉旧候选',
        focus: '排顺序写相邻两项交换不等式；选点做逐项对齐比较；栈队证“又老又差永无出头之日”',
      },
      {
        id: 'dp-state-slim',
        title: '抓手 7 · 状态瘦身只留影响未来的最小量',
        subtitle: '如 PJ04 单词接龙 dp[26]、PJ02 限 K 条边最短路、PJ11 换根 down/up',
        signal: '看到历史路径太长存不下，或额外多了一条 K ≤ 20 的小参数约束',
        focus: '追问“决定下一步能不能接上，最少只需记住什么？”压掉无关历史或把小约束收进维度',
      },
      {
        id: 'unique-anchor',
        title: '抓手 8 · 抓唯一中心与极小操作防重复计数',
        subtitle: '如 PJ09 最长回文 2n-1 中心、PJ10 欧拉筛、ABC484-C/D 极小移位',
        signal: '看到不同操作/不同路径会造出相同结果，计数怕重怕漏',
        focus: '给每个结果绑定唯一锚点（奇偶中心、最小质因子、首尾必异的极小操作区间 [l, r]）',
      },
      {
        id: 'break-cycle-dim',
        title: '抓手 9 · 破环按值域拓扑与二维压一维',
        subtitle: '如 PJ07 环形分糖下标升序、PJ09 最大子矩阵压列和、ABC482-C 行列解耦',
        signal: '看到围成圆圈两趟扫描失灵，或二维子矩阵四重循环超时',
        focus: '环形无端点改按数值升序排下标 ord 定稿；二维枚举上下行压成一维 colsum 跑 Kadane',
      },
      {
        id: 'graph-and-cycle',
        title: '抓手 10 · 抽象关系建图染色与尾链循环节',
        subtitle: '如 PJ07 数字变换 BFS、PJ04 树距离 2 二部染色、PJ11 传送器走 10¹⁸ 步',
        signal: '看到操作求最少步数、距离/不等式约束构造、或唯一后继走 10¹⁸ 步',
        focus: '数当点操作当边跑 BFS；距离 2 转同色连通块双星构造；大步数先扣尾链 s + (K-s)%L',
      },
    ]

    const SCOPED_CSS = `
      .oi-shell {
        height: 100%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        box-sizing: border-box;
        font-feature-settings: "cv02", "cv03", "cv04", "cv11";
      }
      .oi-topbar {
        flex-shrink: 0;
        min-height: 54px;
        padding: 8px 24px;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        flex-wrap: wrap;
        background: var(--dsw-alias-bg-base);
      }
      .oi-nav-seg {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px;
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-2);
        border: 1px solid var(--dsw-alias-border-l1);
      }
      .oi-nav-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 14px;
        border-radius: 7px;
        border: none;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .oi-nav-btn:hover {
        color: var(--dsw-alias-label-primary);
      }
      .oi-nav-btn-active {
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
      }
      .oi-scroll {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: 24px 28px 44px;
        box-sizing: border-box;
      }
      .oi-container {
        width: 100%;
        max-width: 1080px;
        margin: 0 auto;
        display: grid;
        gap: 20px;
      }
      .oi-card {
        background: var(--dsw-alias-bg-layer-2);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 14px;
        padding: 18px 20px;
      }
      .oi-rv-stack, .oi-rv-item, .oi-rv-card { display: grid; gap: 12px; min-width: 0; }
      .oi-rv-card { width: 100%; box-sizing: border-box; gap: 7px; border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, var(--dsw-alias-border-l1)); background: linear-gradient(105deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-base)), var(--dsw-alias-bg-layer-2)); }
      .oi-rv-card > .oi-rv-row:last-child { margin-top: 5px; }
      .oi-rv-bar { width: 100%; box-sizing: border-box; padding: 4px 0; }
      .oi-rv-bar b, .oi-rv-head b, .oi-rv-kicker { margin-right: auto; }
      .oi-rv-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
      .oi-rv-kicker { font-size: 13px; color: var(--dsw-alias-brand-primary); }
      .oi-rv-note, .oi-rv-date { font-size: 13px; line-height: 1.65; color: var(--dsw-alias-label-secondary); }
      .oi-rv-date { font-variant-numeric: tabular-nums; }
      .oi-modal.oi-rv-modal { width: min(680px, 94vw); }
      .oi-rv-head, .oi-rv-error { padding: 12px 20px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
      .oi-rv-error { color: var(--dsw-alias-state-error-primary); }
      .oi-rv-body { padding: 22px; overflow-y: auto; font-size: 14px; line-height: 1.55; }
      .oi-rv-item { border-top: 1px solid var(--dsw-alias-border-l1); padding: 14px 0 3px; gap: 9px; }
      .oi-rv-input, .oi-rv-paper { border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; padding: 8px; color: inherit; background: var(--dsw-alias-bg-layer-2); }
      .oi-rv-paper { white-space: pre-wrap; overflow-wrap: anywhere; max-height: 31vh; overflow: auto; line-height: 1.7; padding: 14px; }
      .oi-rv-input { max-width: 150px; font: inherit; }
      .oi-rv-body summary, .oi-rv-body label { cursor: pointer; }
      .oi-card-flat {
        background: var(--dsw-alias-bg-layer-2);
        border-radius: 14px;
        padding: 18px 20px;
      }
      .oi-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        border-radius: 9px;
        border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        padding: 7px 14px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: opacity 0.15s ease, border-color 0.15s ease, background 0.15s ease;
      }
      .oi-btn:hover { border-color: var(--dsw-alias-brand-primary); }
      .oi-btn:disabled { opacity: 0.48; cursor: not-allowed; }
      .oi-btn-primary {
        background: var(--dsw-alias-brand-primary);
        color: #fff;
        border-color: transparent;
      }
      .oi-btn-primary:hover { opacity: 0.92; border-color: transparent; }
      .oi-btn-ghost {
        background: transparent;
        border-color: transparent;
        color: var(--dsw-alias-label-secondary);
        padding: 6px 10px;
      }
      .oi-btn-ghost:hover {
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
        border-color: transparent;
      }
      .oi-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 999px;
        border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-secondary);
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
      }
      .oi-chip:hover {
        border-color: var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-label-primary);
      }
      .oi-chip-active {
        border-color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        color: var(--dsw-alias-brand-primary);
      }
      .oi-grid-3 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 14px;
      }
      .oi-grid-2 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr));
        gap: 14px;
      }
      .oi-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 9px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 600;
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
      }
      .oi-composer {
        width: 100%;
        max-width: 740px;
        border-radius: 16px;
        border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-2);
        padding: 14px 16px 12px;
        display: grid;
        gap: 12px;
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.06);
      }
      .oi-composer:focus-within {
        border-color: var(--dsw-alias-brand-primary);
      }
      .oi-textarea {
        width: 100%;
        min-height: 92px;
        box-sizing: border-box;
        border: none;
        outline: none;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        padding: 2px 2px;
        font-size: 14.5px;
        line-height: 1.65;
        font-family: inherit;
        resize: vertical;
      }
      .oi-chat-room {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .oi-chat-workspace {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: row;
        overflow: hidden;
      }
      .oi-obj-side-pane {
        width: 45%;
        min-width: 340px;
        max-width: 580px;
        flex-shrink: 0;
        border-right: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-1);
        overflow-y: auto;
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .oi-chat-col {
        flex: 1;
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      @media (max-width: 960px) {
        .oi-chat-workspace {
          flex-direction: column;
        }
        .oi-obj-side-pane {
          width: 100%;
          min-width: 0;
          max-width: none;
          max-height: 42vh;
          box-sizing: border-box;
          border-right: none;
          border-bottom: 1px solid var(--dsw-alias-border-l1);
        }
      }
      .oi-chat-head {
        flex-shrink: 0;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
        padding: 10px 24px;
        background: var(--dsw-alias-bg-base);
      }
      .oi-chat-head-inner {
        max-width: 840px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .oi-chat-messages {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: 20px 24px 24px;
      }
      .oi-chat-stream {
        max-width: 840px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .oi-msg-assistant {
        align-self: stretch;
        background: var(--dsw-alias-bg-layer-2);
        border-radius: 16px;
        padding: 16px 20px;
        font-size: 15px;
        line-height: 1.85;
        word-break: break-word;
      }
      .oi-msg-user {
        align-self: flex-end;
        max-width: 78%;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, var(--dsw-alias-bg-layer-2));
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent);
        border-radius: 16px 16px 4px 16px;
        padding: 11px 16px;
        font-size: 14.5px;
        line-height: 1.7;
        word-break: break-word;
      }
      .oi-chat-dock {
        flex-shrink: 0;
        border-top: 1px solid var(--dsw-alias-border-l1);
        padding: 12px 24px 16px;
        background: var(--dsw-alias-bg-base);
      }
      .oi-chat-dock-inner {
        max-width: 840px;
        margin: 0 auto;
        display: grid;
        gap: 10px;
      }
      .oi-reply-input {
        flex: 1;
        border-radius: 11px;
        border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
        padding: 11px 14px;
        font-size: 14.5px;
        font-family: inherit;
        outline: none;
      }
      .oi-reply-input:focus {
        border-color: var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-bg-base);
      }
      .oi-reply-textarea {
        flex: 1;
        min-height: 44px;
        max-height: 150px;
        resize: vertical;
        border-radius: 11px;
        border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
        padding: 10px 14px;
        font-size: 14.5px;
        line-height: 1.55;
        font-family: inherit;
        outline: none;
      }
      .oi-reply-textarea:focus {
        border-color: var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-bg-base);
      }
      .oi-md-preview {
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px dashed var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-base);
        font-size: 14px;
        line-height: 1.75;
        word-break: break-word;
      }
      .oi-list-item {
        display: flex;
        gap: 8px;
        align-items: flex-start;
        padding-left: 4px;
      }
      .oi-shell-focus {
        position: fixed;
        inset: 0;
        z-index: 9000;
        height: 100vh;
        width: 100vw;
        background: var(--dsw-alias-bg-base);
      }
      .oi-shell-focus.oi-shell-win {
        padding-top: 38px;
      }
      .oi-shell-focus.oi-shell-mac .oi-topbar {
        padding-left: 88px;
      }
      .oi-shell-focus .oi-topbar,
      .oi-shell-focus .oi-topbar button,
      .oi-shell-focus .oi-topbar a {
        -webkit-app-region: no-drag;
        app-region: no-drag;
      }
      .oi-modal-bg {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        padding: 24px;
      }
      .oi-modal {
        width: min(920px, 95vw);
        max-height: 85vh;
        display: flex;
        flex-direction: column;
        background: var(--dsw-alias-bg-base);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 14px;
        overflow: hidden;
      }
      .oi-math {
        display: inline-block;
        padding: 0 5px;
        margin: 0 1px;
        border-radius: 5px;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
        color: var(--dsw-alias-label-primary);
        font-family: ui-serif, Georgia, 'Times New Roman', -apple-system, sans-serif;
        font-size: 15px;
        font-weight: 700;
        letter-spacing: 0.2px;
        line-height: 1.35;
      }
      .oi-math-block {
        display: block;
        margin: 10px 0;
        padding: 10px 14px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent);
        border-left: 3px solid var(--dsw-alias-brand-primary);
        font-family: ui-serif, Georgia, 'Times New Roman', -apple-system, sans-serif;
        font-size: 16px;
        font-weight: 700;
        text-align: center;
      }
      .oi-math sup, .oi-math-block sup {
        font-size: 0.74em;
        vertical-align: super;
        line-height: 0;
        font-weight: 700;
      }
      .oi-math sub, .oi-math-block sub {
        font-size: 0.74em;
        vertical-align: sub;
        line-height: 0;
        font-weight: 700;
      }
      .oi-frac {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        vertical-align: middle;
        margin: 0 3px;
        line-height: 1.15;
        font-size: 0.88em;
      }
      .oi-frac-num {
        padding: 0 3px 1px;
        border-bottom: 1.5px solid currentColor;
      }
      .oi-frac-den {
        padding: 1px 3px 0;
      }
      .oi-quote {
        margin: 6px 0;
        padding: 7px 12px;
        border-left: 3px solid var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, transparent);
        border-radius: 0 6px 6px 0;
      }
      .oi-md-table {
        width: 100%;
        border-collapse: collapse;
        margin: 8px 0;
        font-size: 13.5px;
      }
      .oi-md-table th, .oi-md-table td {
        border: 1px solid var(--dsw-alias-border-l1);
        padding: 7px 10px;
        text-align: left;
      }
      .oi-md-table th {
        background: var(--dsw-alias-bg-layer-2);
        font-weight: 700;
      }
      .oi-details {
        margin: 8px 0;
        padding: 8px 12px;
        border: 1px dashed var(--dsw-alias-border-l1);
        border-radius: 8px;
        background: var(--dsw-alias-bg-layer-2);
      }
      .oi-details summary {
        cursor: pointer;
        font-weight: 700;
        color: var(--dsw-alias-brand-primary);
      }
      .oi-code-inline {
        display: inline-block;
        padding: 0 5px;
        margin: 0 1px;
        border-radius: 4px;
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent);
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 13px;
        font-weight: 600;
      }
      .oi-code-block {
        margin: 8px 0;
        padding: 10px 14px;
        border-radius: 8px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        border: 1px solid var(--dsw-alias-border-l1);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 13px;
        line-height: 1.55;
        max-width: 100%;
        box-sizing: border-box;
        overflow-x: auto;
        white-space: pre;
      }
      .oi-preview-card .oi-code-block {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        word-break: break-word;
      }
      .oi-code-numbered {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 10px 12px;
        white-space: normal;
      }
      .oi-code-line {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        min-width: 0;
      }
      .oi-code-ln {
        flex-shrink: 0;
        min-width: 22px;
        text-align: right;
        color: var(--dsw-alias-label-secondary);
        user-select: none;
        padding-right: 8px;
        border-right: 1px solid var(--dsw-alias-border-l1);
      }
      .oi-code-src {
        flex: 1;
        min-width: 0;
        color: var(--dsw-alias-label-primary);
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        word-break: break-word;
      }
    
      .oi-coach-layout {
        flex: 1;
        min-height: 0;
        display: flex;
        overflow: hidden;
      }
      .oi-history-rail {
        width: 256px;
        flex-shrink: 0;
        border-right: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-2);
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      .oi-history-list {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: 8px 10px 16px;
        display: grid;
        gap: 6px;
        align-content: start;
      }
      .oi-history-item {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 6px;
        padding: 9px 10px;
        border-radius: 10px;
        border: 1px solid transparent;
        background: transparent;
        cursor: pointer;
        text-align: left;
        color: var(--dsw-alias-label-primary);
        transition: background 0.14s ease, border-color 0.14s ease;
      }
      .oi-history-item:hover {
        background: var(--dsw-alias-bg-base);
      }
      .oi-history-item-active {
        background: var(--dsw-alias-bg-base);
        border-color: var(--dsw-alias-brand-primary);
      }
      .oi-input-sm {
        width: 100%;
        box-sizing: border-box;
        border-radius: 8px;
        border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        padding: 7px 10px;
        font-size: 12.5px;
        font-family: inherit;
        outline: none;
      }
      .oi-input-sm:focus {
        border-color: var(--dsw-alias-brand-primary);
      }
      .oi-field-label {
        font-size: 12.5px;
        font-weight: 700;
        color: var(--dsw-alias-label-secondary);
        margin-bottom: 4px;
        display: block;
      }
`

    function ensureStyles() {
      const existing = document.getElementById(STYLE_ID)
      if (existing) {
        existing.textContent = SCOPED_CSS
        return
      }
      const el = document.createElement('style')
      el.id = STYLE_ID
      el.textContent = SCOPED_CSS
      document.head.appendChild(el)
    }

    const navServices = { uiWorkspace: null, layout: null }

    function loadSavedGesp8Quiz() {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('oi_gesp8_quiz_v1') : null
        return raw ? JSON.parse(raw) || {} : {}
      } catch {
        return {}
      }
    }

    function loadSavedObjCleared() {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('oi_gesp8_obj_cleared_v1') : null
        return raw ? JSON.parse(raw) || {} : {}
      } catch {
        return {}
      }
    }

    function loadSavedRetestRecords() {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('oi_retest_records_v1') : null
        return raw ? JSON.parse(raw) || {} : {}
      } catch {
        return {}
      }
    }

    function loadSavedHabitChecks() {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('oi_habit_checks_v1') : null
        return raw ? JSON.parse(raw) || {} : {}
      } catch {
        return {}
      }
    }

    function loadSavedDailyModeling() {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('oi_daily_modeling_v1') : null
        return raw ? JSON.parse(raw) || {} : {}
      } catch {
        return {}
      }
    }

    function loadSavedSymbolPlacards() {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('oi_symbol_placards_v1') : null
        return raw ? JSON.parse(raw) || {} : {}
      } catch {
        return {}
      }
    }

    function formatObjChoiceLabel(qid, choice) {
      const c = String(choice || '').toUpperCase()
      if (!c) return ''
      if (Number(qid) >= 16) {
        if (c === 'A') return 'A（正确）'
        if (c === 'B') return 'B（错误）'
      }
      return c
    }

    function parseObjectiveQuestionBlocks(statement) {
      const lines = String(statement || '').replace(/\r\n/g, '\n').split('\n')
      const blocks = {}
      let i = 0
      let stemLines = []
      while (i < lines.length) {
        const line = lines[i]
        const s = line.trim()
        const m = /^\{\{\s*select\((\d+)\)\s*\}\}$/.exec(s)
        if (!m) {
          if (stemLines.every((l) => !l.trim()) && /^(?:#{1,4}\s|\*\*[一二三][、.．])/.test(s)) {
            stemLines = []
            i++
            continue
          }
          stemLines.push(line)
          i++
          continue
        }
        const qid = Number(m[1])
        const fenceCnt = stemLines.filter((l) => l.trim().startsWith('```')).length
        if (fenceCnt % 2 === 1) stemLines.push('```')
        let j = i + 1
        const opts = []
        let inOptFence = false
        while (j < lines.length) {
          const raw = lines[j]
          const sj = raw.trim()
          if (inOptFence) {
            opts[opts.length - 1].push(raw)
            if (sj.startsWith('```')) inOptFence = false
            j++
            continue
          }
          if (sj === '') {
            j++
            continue
          }
          if (sj.startsWith('- ')) {
            const firstOpt = sj.slice(2).trim()
            opts.push([firstOpt])
            if (firstOpt.startsWith('```')) inOptFence = true
            j++
            continue
          }
          if (opts.length > 0 && (raw.startsWith('  ') || raw.startsWith('\t'))) {
            opts[opts.length - 1].push(raw)
            if (sj.startsWith('```')) inOptFence = true
            j++
            continue
          }
          break
        }
        const letters = ['A', 'B', 'C', 'D', 'E', 'F']
        const stemText = stemLines.join('\n').trim()
        const cleanStem = stemText.replace(/^\*\*第\s*\d+\s*题\*\*\s*/, '').replace(/^\d+\.\s*/, '')
        const typeLabel = qid >= 16 ? '判断题' : '单选题'
        const optMd = opts
          .map((linesArr, idx) => {
            const letter = letters[idx] || String(idx + 1)
            const body = linesArr.join('\n').trim()
            if (body.startsWith('```')) return `- **${letter}.**\n${body}`
            return `- **${letter}.** ${body}`
          })
          .join('\n')
        blocks[qid] = `**第 ${qid} 题（${typeLabel}）** ${cleanStem}\n\n${optMd}`.trim()
        stemLines = []
        i = j
      }
      return blocks
    }

    const listeners = new Set()
    let state = {
      reviewBusy: false,
      reviewModal: null,
      reviewError: '',
      loading: true,
      error: null,
      notice: null,
      busy: null,
      tab: 'coach',
      gesp8SubTab: 'board',
      gesp8PackId: 'oop',
      gesp8TplId: 'dijkstra',
      comboStageId: 's1',
      mathSubTab: '',
      comboShowSheet: true,
      comboExamActive: false,
      comboExamDraft: {},
      comboBusyQid: '',
      geoQuadOpen: false,
      geoQuadScope: 'pilot',
      geoQuadCardId: '',
      geoQuadDrafts: {},
      geoQuadFeedback: {},
      geoQuadBusy: '',
      dailyPlanDate: '',
      dailyPlanBusy: '',
      dailyPlanShowOptional: false,
      paperDrillBusy: '',
      gesp8QuizAnswers: loadSavedGesp8Quiz(),
      gesp8ObjCleared: loadSavedObjCleared(),
      gesp8ObjClearedAttempts: {},
      retestRecords: loadSavedRetestRecords(),
      habitChecks: loadSavedHabitChecks(),
      dailyModelingRecords: loadSavedDailyModeling(),
      habitCatFilter: 'all',
      habitSevFilter: 'all',
      dailyModelingModal: false,
      symbolPlacards: loadSavedSymbolPlacards(),
      fallbackSolvedPids: ['787', '788', '789', '791', '794', '795', '799', '800', '1505', '1344', '2322'],
      problemSubTab: 'unsolved',
      platformFilter: 'ALL',
      practiceSubTab: 'lab',
      drillLevel: 'cspj',
      archiveSubTab: 'mistakes',
      intakeMode: 'hint',
      intakeImages: [],
      replyImages: [],
      intakeVideos: [],
      replyVideos: [],
      videoUploading: false,
      intakeFiles: [],
      replyFiles: [],
      data: null,
      intakeText: '',
      useAgyBrain: true,
      agyModel: 'auto',
      chatHistory: [],
      showHistoryRail: true,
      showNativeHistory: false,
      historyQuery: '',
      expandAllReviews: false,
      homeBlindDeckIds: [],
      homeBlindSessionAnswers: {},
      quizEverWrongIds: {},
      showCoachToolbox: false,
      confirmObjClearQid: null,
      lastLibraryTab: 'problems',
      agyChat: {
        open: false,
        chatId: null,
        title: '',
        mode: 'coach',
        subMode: '',
        dailyModelingId: '',
        comboLabId: '',
        geoQuadCardId: '',
        codeGate: null,
        conversationId: null,
        previewQuery: '',
        messages: [],
        draft: '',
        sending: false,
        elapsed: 0,
      },
      problemPreview: null,
      showProblemPreview: false,
      objFocusQid: null,
      objShowFullPaper: false,
      objAutoStartNext: (() => {
        try {
          return typeof localStorage !== 'undefined' ? localStorage.getItem('oi_obj_auto_next_v1') !== '0' : true
        } catch {
          return true
        }
      })(),
      showSymbolBoard: false,
      placardSymDraft: '',
      placardMeanDraft: '',
      placardUnitDraft: '格',
      staticCheckModal: null,
      previewLang: 'bi',
      returnNav: null,
      studyFoldersInfo: null,
      studyPathDraft: '',
      studyLabelDraft: '',
      saveCardModal: null,
      lectureDigestModal: null,
      syncStatus: null,
      showSyncModal: false,
      ojCreds: null,
      ojCredForm: { open: false, haobaUser: '', haobaPass: '', oiliUser: '', oiliPass: '', openaiKey: '', openaiBaseUrl: '', saving: '' },
      feedbackModal: null,
      showChangelogModal: false,
      showRewardsModal: false,
      rewardsBusy: false,
      rewardGrantStamps: 1,
      rewardGrantNote: '',
      rewardRedeemStamps: 1,
      rewardRedeemMinutes: '',
      rewardRedeemNote: '',
      scratchVerifyLabel: '',
      scratchVerifyCategory: 'sim',
      scratchVerifyImage: null,
      scratchVerifyBusy: false,
      scratchVerifyError: '',
      scratchVerifyResult: null,
      scratchDemoOpen: false,
      scratchDemoTab: 'dp',
      scratchPreviewUrl: '',
      qrUpload: null,
      showUpgradeRestartModal: false,
      focusMode: (() => {
        try {
          return typeof localStorage !== 'undefined' && localStorage.getItem('oi_focus_mode_v1') === '1'
        } catch {
          return false
        }
      })(),
      intakePreviewMd: false,
      replyPreviewMd: false,
      activePrimerId: 'combo-mod',
      primerAnswers: {},
      codeGateOpen: false,
      codeGateCollapsed: false,
      codeGateMode: (() => {
        try {
          return typeof localStorage !== 'undefined' && localStorage.getItem('oi_code_gate_mode_v1') === 'photo'
            ? 'photo'
            : 'text'
        } catch {
          return 'text'
        }
      })(),
      codeGateDraft: { a1: '', a2: '', a3: '' },
      codeGatePhotos: [],
      codeGatePhotoNote: '',
      docModal: null,
    }
    let seenPullAt = undefined

    function generateClientChatId() {
      const localDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
      const hex =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID().replace(/-/g, '').slice(0, 8)
          : Math.random().toString(16).slice(2, 10).padEnd(8, '0')
      return `${localDate}-${hex}`
    }

    function saveActiveChatId(id) {
      try {
        if (typeof sessionStorage === 'undefined') return
        if (id) sessionStorage.setItem('oi_active_chat_id_v1', String(id))
        else sessionStorage.removeItem('oi_active_chat_id_v1')
      } catch {
        // ignore storage restrictions
      }
    }

    function loadActiveChatId() {
      try {
        if (typeof sessionStorage === 'undefined') return ''
        return String(sessionStorage.getItem('oi_active_chat_id_v1') || '').trim()
      } catch {
        return ''
      }
    }

    function toggleFocusMode() {
      const next = !state.focusMode
      setState({ focusMode: next })
      try {
        if (typeof localStorage !== 'undefined') {
          if (next) localStorage.setItem('oi_focus_mode_v1', '1')
          else localStorage.removeItem('oi_focus_mode_v1')
        }
      } catch {
        // ignore storage restrictions
      }
    }

    function toggleObjAutoStartNext() {
      const next = !state.objAutoStartNext
      setState({ objAutoStartNext: next })
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('oi_obj_auto_next_v1', next ? '1' : '0')
        }
      } catch {
        // ignore storage restrictions
      }
    }

    function formatSyncTime(iso) {
      if (!iso) return '等待首次自动巡检'
      const d = new Date(iso)
      if (Number.isNaN(d.getTime())) return String(iso).slice(0, 16)
      const pad = (n) => String(n).padStart(2, '0')
      return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
    }

    function readFileAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result || ''))
        reader.onerror = () => reject(new Error('读取图片失败'))
        reader.readAsDataURL(file)
      })
    }

    function compressDataUrlIfNeeded(dataUrl, mime, rawSize) {
      return new Promise((resolve) => {
        if (typeof Image === 'undefined' || typeof document === 'undefined') {
          resolve(dataUrl)
          return
        }
        const img = new Image()
        img.onload = () => {
          try {
            const maxDim = 1600
            const needResize = img.width > maxDim || img.height > maxDim
            const needCompress = rawSize > 600 * 1024
            if (!needResize && !needCompress) {
              resolve(dataUrl)
              return
            }
            const scale = needResize ? Math.min(maxDim / img.width, maxDim / img.height) : 1
            const w = Math.max(1, Math.round(img.width * scale))
            const hPx = Math.max(1, Math.round(img.height * scale))
            const canvas = document.createElement('canvas')
            canvas.width = w
            canvas.height = hPx
            const ctx2d = canvas.getContext('2d')
            if (!ctx2d) {
              resolve(dataUrl)
              return
            }
            ctx2d.drawImage(img, 0, 0, w, hPx)
            const outMime = mime === 'image/png' && !needCompress ? 'image/png' : 'image/jpeg'
            const out = canvas.toDataURL(outMime, 0.85)
            resolve(out && out.length < dataUrl.length ? out : dataUrl)
          } catch {
            resolve(dataUrl)
          }
        }
        img.onerror = () => resolve(dataUrl)
        img.src = dataUrl
      })
    }

    async function readAndCompressImages(fileList, currentList = [], maxCount = 3) {
      const files = Array.from(fileList || []).filter(Boolean)
      if (files.length === 0) return currentList
      const next = [...(Array.isArray(currentList) ? currentList : [])]
      const allowedMimes = new Set(['image/png', 'image/jpeg', 'image/webp'])
      for (const f of files) {
        if (next.length >= maxCount) {
          setState({ error: `单次提问最多附带 ${maxCount} 张截图哦！` })
          break
        }
        const mime = String(f.type || '').toLowerCase()
        if (!allowedMimes.has(mime)) {
          setState({ error: '仅支持 PNG / JPG / WEBP 格式的截图哦！' })
          continue
        }
        if (f.size > 10 * 1024 * 1024) {
          setState({ error: '原图太大（>10MB），请截图小一点再贴~' })
          continue
        }
        try {
          const rawUrl = await readFileAsDataUrl(f)
          const finalUrl = await compressDataUrlIfNeeded(rawUrl, mime, f.size)
          if (finalUrl.length > 2.8 * 1024 * 1024) {
            setState({ error: '图片压缩后仍超过 2MB，请缩小截图范围后重试~' })
            continue
          }
          next.push({
            localId: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            label: String(f.name || `截图 ${next.length + 1}`).slice(0, 48),
            mime: /^data:(image\/[a-z0-9+.-]+);/i.exec(finalUrl)?.[1] || mime,
            dataUrl: finalUrl,
          })
        } catch {
          setState({ error: '读取剪贴板/本地图片失败，请重试' })
        }
      }
      return next
    }

    const ALLOWED_TEXT_FILE_EXTS = new Set(['cpp', 'cc', 'cxx', 'c', 'h', 'hpp', 'py', 'txt', 'md', 'json', 'in', 'out', 'csv'])
    const TEXT_FILE_ACCEPT = '.cpp,.cc,.cxx,.c,.h,.hpp,.py,.txt,.md,.json,.in,.out,.csv'

    async function readTextAttachments(fileList, currentList = [], maxCount = 2) {
      const files = Array.from(fileList || []).filter(Boolean)
      if (files.length === 0) return currentList
      const next = [...(Array.isArray(currentList) ? currentList : [])]
      for (const f of files) {
        if (next.length >= maxCount) {
          setState({ error: `单次提问最多附带 ${maxCount} 个代码/文本文件哦！` })
          break
        }
        const name = String(f.name || 'file.txt').trim().slice(0, 80)
        const ext = (name.includes('.') ? name.split('.').pop() : '').toLowerCase()
        if (!ALLOWED_TEXT_FILE_EXTS.has(ext)) {
          setState({ error: `暂仅支持代码/文本文件（.cpp / .h / .txt / .md / .py 等），截图请点「🖼️ 加图」哦！` })
          continue
        }
        if (Number(f.size || 0) > 32 * 1024) {
          setState({ error: `文件「${name}」超过 32KB 上限，请粘贴关键代码片段再发送~` })
          continue
        }
        try {
          const text = typeof f.text === 'function'
            ? await f.text()
            : await new Promise((resolve, reject) => {
                const reader = new FileReader()
                reader.onload = () => resolve(String(reader.result || ''))
                reader.onerror = () => reject(new Error('读取文件失败'))
                reader.readAsText(f, 'utf-8')
              })
          if (/\u0000/.test(text)) {
            setState({ error: `文件「${name}」包含二进制内容，请上传纯文本或代码文件~` })
            continue
          }
          next.push({
            localId: `file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name,
            ext,
            size: Number(f.size || text.length),
            text: String(text).replace(/\r\n/g, '\n').slice(0, 12000),
          })
        } catch {
          setState({ error: `读取文件「${name}」失败，请重试` })
        }
      }
      return next
    }

    function formatAttachedFilesForMessage(files = []) {
      if (!Array.isArray(files) || files.length === 0) return ''
      const langMap = { cpp: 'cpp', cc: 'cpp', cxx: 'cpp', c: 'c', h: 'cpp', hpp: 'cpp', py: 'python', json: 'json', md: 'markdown' }
      return files
        .map((f) => {
          const lang = langMap[f.ext] || ''
          const body = String(f.text || '').replace(/```/g, '``\u200b`').trimEnd()
          return `📎 附件文件：\`${f.name}\`\n\`\`\`${lang}\n${body}\n\`\`\``
        })
        .join('\n\n')
    }

    const MAX_CHAT_VIDEO_BYTES = 50 * 1024 * 1024
    const VIDEO_FILE_ACCEPT = 'video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm'

    async function uploadChatVideoFiles(fileList) {
      const files = Array.from(fileList || []).filter(Boolean)
      if (files.length === 0) return null
      const file = files[0]
      const okExt = /\.(?:mp4|mov|webm)$/i.test(String(file.name || ''))
      const okMime = /^video\/(?:mp4|quicktime|webm)$/i.test(String(file.type || ''))
      if (!okExt && !okMime) {
        setState({ error: '仅支持 MP4 / MOV / WEBM 格式的录屏视频哦！' })
        return null
      }
      if (file.size > MAX_CHAT_VIDEO_BYTES) {
        setState({ error: '录屏文件超过 50MB 上限啦，建议剪成 1~3 分钟最卡壳的那一段再传。' })
        return null
      }
      setState({ videoUploading: true, error: null, notice: { text: '🎬 正在上传课堂录屏到本机临时区（不进同步仓库）…' } })
      try {
        const res = await fetch(`${API}/chat-video-upload`, {
          method: 'POST',
          headers: {
            'content-type': file.type || 'application/octet-stream',
            'x-video-name': encodeURIComponent(String(file.name || '课堂录屏.mp4')),
          },
          body: file,
        })
        const json = await res.json().catch(() => ({}))
        if (!res.ok || !json?.ok || !json?.video?.id) {
          throw new Error(json?.error || `上传失败（HTTP ${res.status}）`)
        }
        setState({ videoUploading: false, notice: { text: '✅ 录屏已就绪！发送时将自动切换 Gemini Helium 看画面+听讲解。' } })
        return [json.video]
      } catch (err) {
        setState({ videoUploading: false, error: err?.message || '录屏上传失败，请稍后重试。' })
        return null
      }
    }

    function renderVideoAttachmentStrip(videos = [], { onRemove, keyPrefix = 'vid' } = {}) {
      if (!Array.isArray(videos) || videos.length === 0) return null
      return h(
        'div',
        { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
        ...videos.map((v, idx) =>
          h(
            'span',
            {
              key: v.id || `${keyPrefix}-${idx}`,
              className: 'oi-pill',
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                color: C.text,
                borderColor: C.accent,
                padding: '3px 10px',
              },
            },
            `🎬 ${v.label || '课堂录屏'} (${((Number(v.size || 0)) / (1024 * 1024)).toFixed(1)}MB) · 发送时自动用 Gemini Helium 分析`,
            onRemove
              ? h(
                  'button',
                  {
                    type: 'button',
                    title: '移除这段录屏',
                    style: {
                      border: 'none',
                      background: 'transparent',
                      color: C.sub,
                      cursor: 'pointer',
                      fontSize: 13,
                      lineHeight: 1,
                      padding: 0,
                    },
                    onClick: () => onRemove(idx),
                  },
                  '×',
                )
              : null,
          ),
        ),
      )
    }

    function renderFileAttachmentStrip(files = [], { onRemove, keyPrefix = 'file' } = {}) {
      if (!Array.isArray(files) || files.length === 0) return null
      return h(
        'div',
        { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
        ...files.map((f, idx) =>
          h(
            'span',
            {
              key: f.localId || `${keyPrefix}-${idx}`,
              className: 'oi-pill',
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                color: C.text,
                borderColor: C.accent,
                padding: '2px 9px',
              },
            },
            `📎 ${f.name} (${f.size >= 1024 ? `${(f.size / 1024).toFixed(1)}KB` : `${f.size}B`})`,
            onRemove
              ? h(
                  'button',
                  {
                    type: 'button',
                    title: '移除该文件',
                    style: {
                      border: 'none',
                      background: 'transparent',
                      color: C.sub,
                      cursor: 'pointer',
                      padding: '0 2px',
                      fontWeight: 700,
                    },
                    onClick: () => onRemove(idx),
                  },
                  '×',
                )
              : null,
          ),
        ),
      )
    }

    function extractClipboardImages(e) {
      const items = Array.from(e?.clipboardData?.items || [])
      const files = []
      for (const it of items) {
        if (it.kind === 'file' && /^image\/(?:png|jpeg|webp)$/i.test(it.type || '')) {
          const f = it.getAsFile?.()
          if (f) files.push(f)
        }
      }
      return files
    }

    function mathmlNodeToTex(node) {
      if (!node) return ''
      if (node.nodeType === 3) return String(node.nodeValue || '').replace(/[\u200b\ufeff]/g, '')
      if (node.nodeType !== 1) return ''
      const tag = String(node.tagName || '').toLowerCase()
      if (tag === 'annotation' || tag === 'annotation-xml') return ''
      const kids = Array.from(node.childNodes || []).filter((n) => {
        if (n.nodeType === 3) return String(n.nodeValue || '').trim().length > 0
        if (n.nodeType === 1) {
          const kt = String(n.tagName || '').toLowerCase()
          return kt !== 'annotation' && kt !== 'annotation-xml'
        }
        return false
      })
      const childTex = (i) => (kids[i] ? mathmlNodeToTex(kids[i]) : '')
      const wrapBrace = (s) => (s.length <= 1 ? s : `{${s}}`)
      if (tag === 'msup' && kids.length >= 2) return `${childTex(0)}^${wrapBrace(childTex(1))}`
      if (tag === 'msub' && kids.length >= 2) return `${childTex(0)}_${wrapBrace(childTex(1))}`
      if (tag === 'msubsup' && kids.length >= 3) return `${childTex(0)}_${wrapBrace(childTex(1))}^${wrapBrace(childTex(2))}`
      if (tag === 'mfrac' && kids.length >= 2) return `\\frac{${childTex(0)}}{${childTex(1)}}`
      if (tag === 'msqrt') return `\\sqrt{${kids.map(mathmlNodeToTex).join('')}}`
      if (tag === 'mroot' && kids.length >= 2) return `\\sqrt[${childTex(1)}]{${childTex(0)}}`
      if (tag === 'mover' && kids.length >= 2) return childTex(0)
      if (tag === 'munder' && kids.length >= 2) return childTex(0)
      return kids.map(mathmlNodeToTex).join('')
    }

    function stripBalancedHtmlTagByClass(html, tagName, classRe) {
      const openRe = new RegExp(`<${tagName}\\b[^>]*class=["'][^"']*${classRe}[^"']*["'][^>]*>`, 'i')
      const tokenRe = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi')
      let out = String(html || '')
      let guard = 0
      while (guard++ < 500) {
        const m = openRe.exec(out)
        if (!m) break
        const startIdx = m.index
        tokenRe.lastIndex = startIdx + m[0].length
        let depth = 1
        let endIdx = -1
        let tm
        while ((tm = tokenRe.exec(out)) !== null) {
          if (/^<\//.test(tm[0])) {
            depth -= 1
            if (depth === 0) {
              endIdx = tm.index + tm[0].length
              break
            }
          } else if (!/\/>$/.test(tm[0])) {
            depth += 1
          }
        }
        if (endIdx < 0) break
        out = out.slice(0, startIdx) + out.slice(endIdx)
      }
      return out
    }

    function mathmlHtmlToTex(mathHtml) {
      let s = String(mathHtml || '')
        .replace(/<annotation(?:-xml)?\b[\s\S]*?<\/annotation(?:-xml)?>/gi, '')
      s = s
        .replace(/<msubsup>\s*([\s\S]*?)\s*<\/msubsup>/gi, (m) => m.replace(/<[^>]+>/g, ''))
        .replace(/<msup>\s*<([a-z0-9]+)[^>]*>([^<]*)<\/\1>\s*<([a-z0-9]+)[^>]*>([^<]*)<\/\3>\s*<\/msup>/gi, (_m, _t1, b, _t2, p) =>
          `${b}^${p.length <= 1 ? p : `{${p}}`}`,
        )
        .replace(/<msub>\s*<([a-z0-9]+)[^>]*>([^<]*)<\/\1>\s*<([a-z0-9]+)[^>]*>([^<]*)<\/\3>\s*<\/msub>/gi, (_m, _t1, b, _t2, sub) =>
          `${b}_${sub.length <= 1 ? sub : `{${sub}}`}`,
        )
        .replace(/<[^>]+>/g, '')
        .replace(/[\u200b\ufeff]/g, '')
        .trim()
      return s
    }

    function extractMarkdownFromClipboardHtml(html) {
      const rawHtml = String(html || '')
      if (!rawHtml || !/(?:katex|application\/x-tex|MathJax|<math\b)/i.test(rawHtml)) return null
      try {
        if (typeof DOMParser !== 'undefined') {
          const doc = new DOMParser().parseFromString(rawHtml, 'text/html')
          const body = doc?.body
          if (body) {
            body.querySelectorAll('style, script, mjx-assistive-mml, .MJX_Assistive_MathML').forEach((n) => n.remove())
            const replaceMathEl = (el, isDisplay) => {
              const ann = el.querySelector('annotation[encoding="application/x-tex"], annotation[encoding="application/x-latex"], annotation')
              const tex = String(ann?.textContent || '').replace(/[\u200b\ufeff]/g, '').trim()
              if (tex) {
                el.replaceWith(doc.createTextNode(isDisplay ? `\n$$\n${tex}\n$$\n` : `$${tex}$`))
                return
              }
              const mathEl = String(el.tagName || '').toLowerCase() === 'math' ? el : el.querySelector('math')
              if (mathEl) {
                el.querySelectorAll('.katex-html, [aria-hidden="true"]').forEach((n) => n.remove())
                const conv = mathmlNodeToTex(mathEl).trim() || String(mathEl.textContent || '').replace(/[\u200b\ufeff]/g, '').trim()
                if (conv) {
                  el.replaceWith(doc.createTextNode(isDisplay ? `\n$$\n${conv}\n$$\n` : `$${conv}$`))
                }
                return
              }
              const fallback = String(el.textContent || '').replace(/[\u200b\ufeff]/g, '').trim()
              if (fallback) el.replaceWith(doc.createTextNode(fallback))
            }
            body.querySelectorAll('.katex-display').forEach((el) => replaceMathEl(el, true))
            body.querySelectorAll('.katex, math').forEach((el) => {
              if (!el.isConnected) return
              replaceMathEl(el, false)
            })
            body.querySelectorAll('.katex-html[aria-hidden="true"]').forEach((el) => {
              if (el.parentElement?.querySelector('.katex-mathml, math')) el.remove()
            })
            body.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((el) => {
              const lvl = Math.min(4, Math.max(1, Number(el.tagName?.slice(1) || 2)))
              const t = String(el.textContent || '').trim()
              if (t) el.replaceWith(doc.createTextNode(`\n${'#'.repeat(lvl)} ${t}\n`))
            })
            body.querySelectorAll('pre').forEach((el) => {
              const t = String(el.textContent || '').replace(/^\n+|\n+$/g, '')
              el.replaceWith(doc.createTextNode(`\n\`\`\`\n${t}\n\`\`\`\n`))
            })
            body.querySelectorAll('li').forEach((el) => {
              const t = String(el.textContent || '').trim()
              if (t) el.replaceWith(doc.createTextNode(`\n- ${t}`))
            })
            body.querySelectorAll('br').forEach((el) => el.replaceWith(doc.createTextNode('\n')))
            body.querySelectorAll('p, div').forEach((el) => {
              el.prepend(doc.createTextNode('\n'))
              el.append(doc.createTextNode('\n'))
            })
            const out = String(body.textContent || '')
              .replace(/[\u200b\ufeff]/g, '')
              .replace(/\r\n?/g, '\n')
              .replace(/[ \t]+\n/g, '\n')
              .replace(/\n{3,}/g, '\n\n')
              .trim()
            if (out) return out
          }
        }
        // Fallback when DOMParser is absent (e.g. Node unit tests): strip balanced duplicate layers & extract tex/MathML
        const decoded = (s) =>
          String(s || '')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/&nbsp;/g, ' ')
        let txt = rawHtml
          .replace(/<style[\s\S]*?<\/style>/gi, '')
          .replace(/<script[\s\S]*?<\/script>/gi, '')
          .replace(/<mjx-assistive-mml[\s\S]*?<\/mjx-assistive-mml>/gi, '')
        if (/<math\b|katex-mathml/i.test(txt)) {
          txt = stripBalancedHtmlTagByClass(txt, 'span', 'katex-html')
        }
        txt = txt
          .replace(/<annotation(?:\s+[^>]*)?>([\s\S]*?)<\/annotation>/gi, (_m, tex) => {
            const cleanTex = decoded(tex).replace(/[\u200b\ufeff]/g, '').trim()
            return cleanTex ? `$${cleanTex}$` : ''
          })
          .replace(/<math\b[\s\S]*?<\/math>/gi, (m) => {
            const inner = m.match(/\$[^$]+\$/g)
            if (inner) return inner.join(' ')
            const conv = decoded(mathmlHtmlToTex(m))
            return conv ? `$${conv}$` : ''
          })
          .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, lvl, inner) => `\n${'#'.repeat(Math.min(4, Number(lvl)))} ${inner}\n`)
          .replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, (_m, inner) => `\n\`\`\`\n${inner}\n\`\`\`\n`)
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(/<\/(?:p|div|li)>/gi, '\n')
          .replace(/<[^>]+>/g, '')
        txt = decoded(txt)
          .replace(/[\u200b\ufeff]/g, '')
          .replace(/\r\n?/g, '\n')
          .replace(/[ \t]+\n/g, '\n')
          .replace(/\n{3,}/g, '\n\n')
          .trim()
        return txt || null
      } catch {
        return null
      }
    }

    function cleanKatexPlainPaste(rawText) {
      let s = String(rawText || '').replace(/\r\n?/g, '\n')
      // 1. 清洗网页复制 KaTeX 产生的角度重复拆行：\n90\n∘\n90 \n∘\n -> 90°
      s = s.replace(/[ \t]*\n(\d{1,3})\n∘\n\1[ \t]*\n∘\n[ \t]*/g, ' $1° ')
      // 2. 清洗网页复制 KaTeX 产生的二元组重复拆行：\n(\nR\n,\nS\n)\n(R,S) -> (R, S)
      s = s.replace(/[ \t]*\n\(\n([A-Za-z0-9_]+)\n,\n([A-Za-z0-9_]+)\n\)\n\(\1,\s*\2\)/g, ' ($1, $2)')
      // 3. 清洗中文语境下 KaTeX 单变量重复拆行：图形 \nR\nR 和 -> 图形 R 和
      s = s.replace(/([\u4e00-\u9fff])[ \t]*\n([A-Za-z][A-Za-z0-9_]{0,4})\n\2(?=[ \t]*(?:[\u4e00-\u9fff，。、；：！？）)]|$))/g, '$1 $2')

      let hadKatexDup = false
      const dedupSegment = (seg) => {
        const m = /^([\s\S]*?)([，。、；：！？）】)]*)$/.exec(seg)
        const coreRaw = m ? m[1] : seg
        const punct = m ? m[2] : ''
        // 4. 含零宽空格 \u200b 的同行双写公式：如 TiTi​ -> Ti，0<T1<⋯≤1050<T1​<⋯≤105 -> 0<T1<⋯≤105
        if (coreRaw.includes('\u200b')) {
          const core = coreRaw.replace(/[\u200b\ufeff]/g, '')
          if (core.length >= 2 && core.length % 2 === 0) {
            const half = core.length / 2
            if (core.slice(0, half) === core.slice(half)) {
              hadKatexDup = true
              return core.slice(0, half) + punct
            }
          }
          return core + punct
        }
        // 5. 含数学运算符/逗号的同行双写公式：如 0,1,2,3,40,1,2,3,4 -> 0,1,2,3,4，1≤N≤1051≤N≤105 -> 1≤N≤105
        const core = coreRaw.replace(/\ufeff/g, '')
        if (core.length >= 4 && core.length % 2 === 0) {
          const half = core.length / 2
          const first = core.slice(0, half)
          if (first === core.slice(half) && /[≤≥<>=,⋯×÷±+\-^_]/.test(first)) {
            hadKatexDup = true
            return first + punct
          }
        }
        return core + punct
      }

      s = s.replace(/[^\s，。、；：！？（）()]+/g, (tok) => {
        const direct = dedupSegment(tok)
        if (direct !== tok && !direct.includes('\u200b')) return direct
        if (direct.includes(',')) {
          const parts = direct.split(',')
          const nextParts = parts.map(dedupSegment)
          const joined = nextParts.join(',')
          if (joined !== direct) return joined
        }
        return direct
      })

      // 6. 仅当已检测到 KaTeX 双写证据时，才折叠中文语境里的单字符双写（如 有 NN 只 / 时刻 00， / 不超过 11 的）
      if (hadKatexDup) {
        s = s.replace(
          /([\u4e00-\u9fff][ \t]+)([A-Za-z0-9])\2(?=[ \t]+[\u4e00-\u9fff]|[ \t]*[，。、；：！？）】)]|$)/g,
          '$1$2',
        )
      }
      return s
    }

    function applyCleanedOjPaste(e, curVal, setVal) {
      const cd = e?.clipboardData
      if (!cd) return false
      const html = typeof cd.getData === 'function' ? cd.getData('text/html') : ''
      const plain = typeof cd.getData === 'function' ? cd.getData('text/plain') : ''
      let cleaned = extractMarkdownFromClipboardHtml(html)
      if (!cleaned && plain) {
        const plainCleaned = cleanKatexPlainPaste(plain)
        if (plainCleaned !== plain.replace(/\r\n?/g, '\n')) {
          cleaned = plainCleaned
        }
      }
      if (!cleaned) return false
      e.preventDefault()
      const el = e.currentTarget
      const start = typeof el?.selectionStart === 'number' ? el.selectionStart : String(curVal || '').length
      const end = typeof el?.selectionEnd === 'number' ? el.selectionEnd : start
      const prev = String(curVal || '')
      setVal(prev.slice(0, start) + cleaned + prev.slice(end))
      return true
    }

    function handleTextareaSelectAll(e) {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && String(e.key || '').toLowerCase() === 'a') {
        e.preventDefault()
        e.stopPropagation?.()
        try {
          e.currentTarget?.select?.()
        } catch {
          // ignore
        }
        return true
      }
      return false
    }

    let noticeAutoHideTimer = null
    let feedbackJustSentTimer = null
    function clearTransientNoticeTimers() {
      if (noticeAutoHideTimer) {
        clearTimeout(noticeAutoHideTimer)
        noticeAutoHideTimer = null
      }
      if (feedbackJustSentTimer) {
        clearTimeout(feedbackJustSentTimer)
        feedbackJustSentTimer = null
      }
    }

    function setState(patch) {
      const nextLib =
        patch?.tab === 'problems' || patch?.tab === 'archive' || patch?.tab === 'practice'
          ? { lastLibraryTab: patch.tab }
          : {}
      state = { ...state, ...nextLib, ...patch }
      if (patch && Object.prototype.hasOwnProperty.call(patch, 'notice')) {
        if (noticeAutoHideTimer) {
          clearTimeout(noticeAutoHideTimer)
          noticeAutoHideTimer = null
        }
        const targetNotice = patch.notice
        if (targetNotice) {
          noticeAutoHideTimer = setTimeout(() => {
            noticeAutoHideTimer = null
            if (state.notice === targetNotice) {
              state = { ...state, notice: null }
              for (const fn of listeners) fn()
            }
          }, 5000)
          noticeAutoHideTimer.unref?.()
        }
      }
      for (const fn of listeners) fn()
    }

    function useStore() {
      return React.useSyncExternalStore(
        (fn) => {
          listeners.add(fn)
          return () => listeners.delete(fn)
        },
        () => state,
      )
    }

    async function fetchJson(url, options) {
      const res = await fetch(url, { cache: 'no-store', ...options })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || json.ok === false) {
        throw new Error(json.error || `请求失败 (${res.status})`)
      }
      return json
    }

    async function loadChatHistory() {
      try {
        const res = await fetchJson(`${API}/chats`)
        setState({ chatHistory: Array.isArray(res.chats) ? res.chats : [] })
      } catch {
        // ignore chat history load failure
      }
    }

    async function pollSyncStatus() {
      try {
        const res = await fetchJson(`${API}/sync-status`)
        const sync = res?.sync || null
        if (!sync) return
        setState({ syncStatus: sync })
        const reviewTick = Date.now() >= state.data?.reviewCenter?.refreshAt
        const dailyDateRollover = Boolean(state.data?.dailyPlan?.today && state.data.dailyPlan.today !== localDateYmd())
        if (
          reviewTick ||
          dailyDateRollover ||
          (seenPullAt !== undefined && sync.lastPullAt && sync.lastPullAt !== seenPullAt)
        ) {
          if (!state.agyChat?.sending && !state.busy && !state.reviewBusy) {
            seenPullAt = sync.lastPullAt
            void loadOverview()
          }
        }
      } catch {
        // 静默忽略网络波动，不打扰孩子思考
      }
    }

    let overviewSeq = 0
    let dailyPlanEpoch = 0

    function mergeDailyPlanResponse(dailyPlan, expectedEpoch) {
      if (!dailyPlan || !state.data) return
      if (expectedEpoch !== undefined && expectedEpoch !== dailyPlanEpoch) return
      setState({ data: { ...state.data, dailyPlan } })
    }

    async function loadOverview() {
      const mySeq = ++overviewSeq
      const myDpEpoch = dailyPlanEpoch
      setState({ loading: !state.data, error: null })
      try {
        const [ovRes, chatsRes, syncRes, studyRes] = await Promise.all([
          fetchJson(`${API}/overview`),
          fetchJson(`${API}/chats`).catch(() => ({ chats: state.chatHistory })),
          fetchJson(`${API}/sync-status`).catch(() => ({ sync: state.syncStatus })),
          fetchJson(`${API}/study-folders`).catch(() => null),
        ])
        if (mySeq !== overviewSeq) return
        const nextSync = syncRes?.sync ?? state.syncStatus
        if (seenPullAt === undefined) {
          seenPullAt = nextSync?.lastPullAt ?? null
        } else if (nextSync?.lastPullAt) {
          seenPullAt = nextSync.lastPullAt
        }
        let nextFallbackPids = state.fallbackSolvedPids
        if (!ovRes.data?.gesp8) {
          try {
            const docRes = await fetchJson(`${API}/doc?path=profile/solved_timeline.md`)
            const merged = new Set(nextFallbackPids)
            for (const line of String(docRes?.content || '').split(/\r?\n/)) {
              if (line.includes('信奥李拜天')) {
                const m = /`(\d{3,5})`/.exec(line)
                if (m) merged.add(m[1])
              }
            }
            nextFallbackPids = [...merged]
          } catch {
            // ignore doc fallback failure
          }
        }
        const serverQuiz = ovRes.data?.quizProgress?.gesp8Answers || {}
        const savedLocal = loadSavedGesp8Quiz()
        const mergedQuiz = { ...savedLocal, ...serverQuiz }
        const hasUnsyncedLocalQuiz = Object.keys(savedLocal).some((k) => !(k in serverQuiz))
        if (Object.keys(serverQuiz).length > 0) {
          try {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('oi_gesp8_quiz_v1', JSON.stringify(mergedQuiz))
            }
          } catch {
            // ignore storage quota
          }
        }
        if (hasUnsyncedLocalQuiz) {
          fetchJson(`${API}/quiz-progress`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ answers: mergedQuiz }),
          }).catch(() => {})
        }
        const serverObjRaw = ovRes.data?.quizProgress?.objCleared
        const serverHasObjCleared = Boolean(
          serverObjRaw && typeof serverObjRaw === 'object' && !Array.isArray(serverObjRaw),
        )
        const serverObjAttemptsRaw = ovRes.data?.quizProgress?.objClearedAttempts
        const mergedObjClearedAttempts =
          serverObjAttemptsRaw && typeof serverObjAttemptsRaw === 'object' && !Array.isArray(serverObjAttemptsRaw)
            ? serverObjAttemptsRaw
            : {}
        const localObjCleared = loadSavedObjCleared()
        const mergedObjCleared = serverHasObjCleared ? serverObjRaw : localObjCleared
        if (serverHasObjCleared) {
          try {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('oi_gesp8_obj_cleared_v1', JSON.stringify(mergedObjCleared))
            }
          } catch {
            // ignore storage quota
          }
        } else if (Object.keys(localObjCleared).length > 0) {
          fetchJson(`${API}/quiz-progress`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ objCleared: localObjCleared }),
          }).catch(() => {})
        }
        const serverRetestRaw = ovRes.data?.quizProgress?.retestRecords
        const serverHasRetest = Boolean(
          serverRetestRaw && typeof serverRetestRaw === 'object' && !Array.isArray(serverRetestRaw),
        )
        const mergedRetestRecords = serverHasRetest ? serverRetestRaw : loadSavedRetestRecords()
        if (serverHasRetest) {
          try {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('oi_retest_records_v1', JSON.stringify(mergedRetestRecords))
            }
          } catch {
            // ignore storage quota
          }
        }
        const serverHabitRaw = ovRes.data?.quizProgress?.habitChecks
        const serverHasHabits = Boolean(
          serverHabitRaw && typeof serverHabitRaw === 'object' && !Array.isArray(serverHabitRaw),
        )
        const mergedHabitChecks = serverHasHabits ? serverHabitRaw : loadSavedHabitChecks()
        if (serverHasHabits) {
          try {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('oi_habit_checks_v1', JSON.stringify(mergedHabitChecks))
            }
          } catch {
            // ignore storage quota
          }
        }
        const serverDailyRaw = ovRes.data?.quizProgress?.dailyModeling
        const serverHasDaily = Boolean(
          serverDailyRaw && typeof serverDailyRaw === 'object' && !Array.isArray(serverDailyRaw),
        )
        const mergedDailyModeling = serverHasDaily ? serverDailyRaw : loadSavedDailyModeling()
        if (serverHasDaily) {
          try {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('oi_daily_modeling_v1', JSON.stringify(mergedDailyModeling))
            }
          } catch {
            // ignore storage quota
          }
        }
        const resumedDmCard =
          state.agyChat?.open &&
          state.agyChat?.subMode === 'daily-modeling' &&
          state.agyChat?.dailyModelingId &&
          !state.problemPreview
            ? (ovRes.data?.dailyModeling?.items || []).find((x) => x.id === state.agyChat.dailyModelingId) || null
            : null
        const resumedComboHit =
          state.agyChat?.open &&
          state.agyChat?.subMode === 'combo-lab-drill' &&
          state.agyChat?.comboLabId &&
          !state.problemPreview
            ? findComboQuestionById(ovRes.data?.combinatorics, state.agyChat.comboLabId)
            : null
        const resumedGeoHit =
          state.agyChat?.open &&
          state.agyChat?.subMode === 'geo-quad-drill' &&
          state.agyChat?.geoQuadCardId &&
          !state.problemPreview
            ? findGeoQuadCardById(ovRes.data?.geoQuad, state.agyChat.geoQuadCardId)
            : null
        const nextOverviewData =
          dailyPlanEpoch > myDpEpoch && ovRes.data && (state.data?.dailyPlan || state.data?.rewards)
            ? {
                ...ovRes.data,
                ...(state.data?.dailyPlan ? { dailyPlan: state.data.dailyPlan } : {}),
                ...(state.data?.rewards ? { rewards: state.data.rewards } : {}),
              }
            : ovRes.data
        const prevPlanToday = state.data?.dailyPlan?.today || ''
        const nextPlanToday = nextOverviewData?.dailyPlan?.today || ''
        const resetStaleDailyDate =
          Boolean(prevPlanToday && nextPlanToday && prevPlanToday !== nextPlanToday && state.dailyPlanDate === prevPlanToday)
        setState({
          loading: false,
          data: nextOverviewData,
          ...(resetStaleDailyDate ? { dailyPlanDate: '' } : {}),
          chatHistory: Array.isArray(chatsRes?.chats) ? chatsRes.chats : state.chatHistory,
          syncStatus: nextSync,
          fallbackSolvedPids: nextFallbackPids,
          gesp8QuizAnswers: mergedQuiz,
          gesp8ObjCleared: mergedObjCleared,
          gesp8ObjClearedAttempts: mergedObjClearedAttempts,
          retestRecords: mergedRetestRecords,
          habitChecks: mergedHabitChecks,
          dailyModelingRecords: mergedDailyModeling,
          studyFoldersInfo: studyRes?.ok ? studyRes : state.studyFoldersInfo,
          ...(resumedDmCard
            ? {
                problemPreview: buildDailyModelingPreviewDoc(resumedDmCard),
                showProblemPreview: true,
              }
            : resumedComboHit
              ? {
                  problemPreview: buildComboPreviewDoc(resumedComboHit.q, resumedComboHit.stageTitle, resumedComboHit.q.lastPickedIdx),
                  showProblemPreview: true,
                }
              : resumedGeoHit
                ? {
                    problemPreview: buildGeoQuadPreviewDoc(resumedGeoHit.card, getGeoQuadDraft(resumedGeoHit.card)),
                    showProblemPreview: true,
                  }
                : {}),
        })
      } catch (err) {
        setState({ loading: false, error: err?.message || String(err) })
      }
    }

    let inFlightPollTimer = null

    function stopInFlightPolling() {
      if (inFlightPollTimer) {
        clearInterval(inFlightPollTimer)
        inFlightPollTimer = null
      }
    }

    async function loadOjCredentials() {
      try {
        const res = await fetchJson(`${API}/oj-credentials`)
        setState({
          ojCreds: { haoba: res.haoba, oilibaitian: res.oilibaitian, openai: res.openai || null },
          ojCredForm: {
            ...state.ojCredForm,
            haobaUser: state.ojCredForm.haobaUser || res.haoba?.username || '',
            oiliUser: state.ojCredForm.oiliUser || res.oilibaitian?.username || '',
            openaiBaseUrl: state.ojCredForm.openaiBaseUrl || res.openai?.baseUrl || '',
          },
        })
      } catch {
        // ignore
      }
    }

    async function saveOjCredentials(platform, clear = false) {
      const f = state.ojCredForm || {}
      const username = platform === 'haoba' ? f.haobaUser : f.oiliUser
      const password = platform === 'haoba' ? f.haobaPass : f.oiliPass
      const reqBody =
        platform === 'openai'
          ? clear
            ? { platform: 'openai', clear: true }
            : { platform: 'openai', apiKey: f.openaiKey || '', baseUrl: f.openaiBaseUrl || '' }
          : clear
            ? { platform, clear: true }
            : { platform, username, password }
      setState({ ojCredForm: { ...f, saving: platform }, error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/oj-credentials`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(reqBody),
        })
        const nextCodexReady =
          platform === 'openai'
            ? typeof res.codexCliReady === 'boolean'
              ? res.codexCliReady
              : Boolean(state.data?.openai?.codexCliReady || state.ojCreds?.openai?.codexCliReady)
            : false
        const nextCreds = {
          ...(state.ojCreds || {}),
          [platform]:
            platform === 'openai'
              ? {
                  ...(state.ojCreds?.openai || {}),
                  configured: Boolean(res.configured),
                  codexCliReady: nextCodexReady,
                  codexVersion: res.codexVersion !== undefined ? res.codexVersion : state.ojCreds?.openai?.codexVersion || null,
                  keyHint: res.keyHint || '',
                  baseUrl: res.baseUrl || '',
                  model: res.model || 'gpt-6.3-astra',
                }
              : { configured: Boolean(res.configured), username: res.username || '' },
        }
        const nextData =
          platform === 'openai' && state.data
            ? {
                ...state.data,
                openai: {
                  ...(state.data.openai || {}),
                  ready: Boolean(res.configured || nextCodexReady),
                  codexCliReady: nextCodexReady,
                  codexVersion: res.codexVersion !== undefined ? res.codexVersion : state.data?.openai?.codexVersion || null,
                  apiKeyReady: Boolean(res.configured),
                  via: res.via || (nextCodexReady ? 'codex-cli' : res.configured ? 'api-key' : 'none'),
                  model: res.model || 'gpt-6.3-astra',
                },
              }
            : state.data
        setState({
          ...(nextData ? { data: nextData } : {}),
          ojCreds: nextCreds,
          ojCredForm: {
            ...state.ojCredForm,
            saving: '',
            ...(platform === 'haoba'
              ? { haobaPass: '' }
              : platform === 'oilibaitian'
                ? { oiliPass: '' }
                : { openaiKey: '', ...(clear ? { openaiBaseUrl: '' } : {}) }),
          },
          notice: {
            text:
              platform === 'openai'
                ? clear
                  ? nextCodexReady
                    ? '已解绑本机 OpenAI API Key（本机 Codex CLI 仍就绪，继续免额度使用 GPT-6.3 Astra）'
                    : '已解绑本机 OpenAI API Key（已自动切回 Antigravity 教练）'
                  : '✅ OpenAI GPT-6.3 Astra 密钥已验证并保存在本机 .env.local！'
                : clear
                  ? `已解绑${platform === 'haoba' ? '号爸' : '信奥李拜天'}账号`
                  : `✅ ${platform === 'haoba' ? '号爸' : '信奥李拜天'}抓题账号（${res.username}）已验证并保存在本机！`,
          },
        })
      } catch (err) {
        setState({
          ojCredForm: { ...state.ojCredForm, saving: '' },
          error: `保存凭据失败：${err?.message || err}`,
        })
      }
    }

    function startInFlightPolling(chatId, parentPin = '') {
      stopInFlightPolling()
      if (!chatId) return
      inFlightPollTimer = setInterval(async () => {
        if (!state.agyChat?.open || state.agyChat.chatId !== chatId || !state.agyChat.sending) {
          stopInFlightPolling()
          return
        }
        try {
          const res = await fetchJson(
            `${API}/chat?id=${encodeURIComponent(chatId)}`,
            parentPin ? { headers: { 'x-oi-parent-pin': parentPin } } : undefined,
          )
          if (state.agyChat?.chatId !== chatId || !state.agyChat.sending) return
          const rec = res.chat
          const inf = res.inFlight
          if (inf && inf.active) {
            const base = Array.isArray(rec?.messages) ? rec.messages : state.agyChat.messages
            const mergedMsgs = inf.streamedText?.trim()
              ? [...base.filter((m) => !m.streaming), { role: 'assistant', text: inf.streamedText, model: inf.model || rec?.model, streaming: true }]
              : base
            setState({
              agyChat: {
                ...state.agyChat,
                messages: mergedMsgs,
                activeModel: inf.model || state.agyChat.activeModel || '',
                elapsed: Math.max(0, Math.floor((Date.now() - (inf.startedAt || Date.now())) / 1000)),
              },
            })
            return
          }
          stopInFlightPolling()
          if (rec) {
            const finalMsgs = Array.isArray(rec.messages) ? rec.messages : state.agyChat.messages
            const polledGate = readCodeGateFromRecord(rec)
            const didPhotoPass = state.agyChat.codeGate?.status !== 'passed' && polledGate?.status === 'passed' && Boolean(polledGate?.passedByPhoto)
            const switchedGate = polledGate?.key && state.agyChat.codeGate?.key && polledGate.key !== state.agyChat.codeGate.key
            if ((switchedGate || polledGate?.status === 'passed') && state.qrUpload?.target === 'code_gate') {
              void closeQrUploadSession()
            }
            setState({
              ...(inf?.error ? { error: inf.error } : {}),
              ...(switchedGate
                ? { codeGateOpen: false, codeGateCollapsed: false, codeGateDraft: { a1: '', a2: '', a3: '' }, codeGatePhotos: [], codeGatePhotoNote: '' }
                : {}),
              ...(polledGate?.status === 'requested' && state.agyChat.codeGate?.status !== 'requested' ? { codeGateOpen: true, codeGateCollapsed: false } : {}),
              ...(polledGate?.status === 'passed'
                ? {
                    codeGateOpen: false,
                    codeGateCollapsed: false,
                    codeGateDraft: { a1: '', a2: '', a3: '' },
                    codeGatePhotos: [],
                    codeGatePhotoNote: '',
                    ...(didPhotoPass
                      ? { notice: { text: '🏆 演草纸验卡过关！已自动记入 +1 枚「草稿章」（点顶栏 🏆 随时查看可兑游戏时间）！' } }
                      : {}),
                  }
                : {}),
              agyChat: {
                ...state.agyChat,
                title: rec.title || state.agyChat.title,
                conversationId: rec.conversationId || state.agyChat.conversationId,
                previewQuery: rec.previewQuery !== undefined ? String(rec.previewQuery || '') : state.agyChat.previewQuery,
                messages: finalMsgs,
                codeGate: polledGate || state.agyChat.codeGate || null,
                activeModel: '',
                sending: false,
                elapsed: 0,
              },
            })
            if (didPhotoPass) void loadOverview()
            if ((rec.subMode || state.agyChat.subMode) === 'gesp8-obj-review') {
              const lastCompletedAssistant = [...finalMsgs].reverse().find((m) => m && m.role === 'assistant' && !m.streaming)
              if (lastCompletedAssistant) {
                const syncRes = syncObjClearedFromMessages([lastCompletedAssistant], state.problemPreview, {
                  allowReapply: true,
                  allowAutoNext: true,
                  isLiveReply: true,
                })
                if (syncRes?.nextAutoQ) {
                  scheduleObjAutoNext(syncRes.nextAutoQ, rec.id || state.agyChat.chatId, state.problemPreview?.pid)
                }
              }
            } else if ((rec.subMode || state.agyChat.subMode) === 'daily-modeling') {
              const lastCompletedAssistant = [...finalMsgs].reverse().find((m) => m && m.role === 'assistant' && !m.streaming)
              if (lastCompletedAssistant) {
                syncDailyModelingPassFromMessages([lastCompletedAssistant])
              }
            } else if ((rec.subMode || state.agyChat.subMode) === 'combo-lab-drill') {
              const lastCompletedAssistant = [...finalMsgs].reverse().find((m) => m && m.role === 'assistant' && !m.streaming)
              if (lastCompletedAssistant) {
                syncComboUnlockFromMessages([lastCompletedAssistant])
              }
            }
            void loadChatHistory()
          }
        } catch {
          // transient poll failure; retry next tick
        }
      }, 1200)
    }

    async function openChatFromHistory(chatId) {
      if (!chatId) return
      const meta = (state.chatHistory || []).find((c) => c.id === chatId)
      const isParentChat = meta?.mode === 'parent'
      const pin = isParentChat ? ensureParentPin('查看家长教研对话，请输入家长口令：') : ''
      if (isParentChat && !pin) return
      stopInFlightPolling()
      if (activeAgyAbort) {
        try { activeAgyAbort.abort() } catch { /* ignore */ }
        activeAgyAbort = null
      }
      if (agyTimerId) {
        clearInterval(agyTimerId)
        agyTimerId = null
      }
      setState({ error: null, notice: null })
      try {
        const res = await fetchJson(
          `${API}/chat?id=${encodeURIComponent(chatId)}`,
          pin ? { headers: { 'x-oi-parent-pin': pin } } : undefined,
        )
        const rec = res.chat
        if (!rec) return
        saveActiveChatId(rec.id)
        const inf = res.inFlight && res.inFlight.active ? res.inFlight : null
        const baseMsgs = Array.isArray(rec.messages) ? rec.messages : []
        const initMsgs = inf && inf.streamedText?.trim()
          ? [...baseMsgs, { role: 'assistant', text: inf.streamedText, model: inf.model || rec.model, streaming: true }]
          : baseMsgs
        const quizCtx = rec.subMode === 'gesp8-quiz-drill' ? findGesp8QuizContextByTitle(rec.title) : null
        const dmCard =
          rec.subMode === 'daily-modeling' && rec.dailyModelingId
            ? (state.data?.dailyModeling?.items || []).find((x) => x.id === rec.dailyModelingId) || null
            : null
        const comboHit =
          rec.subMode === 'combo-lab-drill' && rec.comboLabId
            ? findComboQuestionById(state.data?.combinatorics, rec.comboLabId)
            : null
        const geoHit =
          rec.subMode === 'geo-quad-drill' && rec.geoQuadCardId
            ? findGeoQuadCardById(state.data?.geoQuad, rec.geoQuadCardId)
            : null
        const comboConceptMatch =
          rec.subMode === 'concept-learn' ? /第\s*([1-6])\s*关/.exec(String(rec.title || '')) : null
        const restoredReturnNav =
          quizCtx?.returnNav ||
          (rec.subMode === 'daily-modeling'
            ? { tab: 'coach', closeChat: true, label: '↩ 返回今日首页' }
            : rec.subMode === 'combo-lab-drill'
              ? {
                  tab: 'combinatorics',
                  ...(comboHit?.stageId ? { comboStageId: comboHit.stageId } : {}),
                  closeChat: true,
                  label: '↩ 返回排列组合',
                }
              : comboConceptMatch
                ? {
                    tab: 'combinatorics',
                    comboStageId: `s${comboConceptMatch[1]}`,
                    closeChat: true,
                    label: `↩ 返回排列组合（第 ${comboConceptMatch[1]} 关）`,
                  }
                : rec.subMode === 'geo-quad-drill'
                  ? state.data?.gesp8?.summary?.examPassed
                    ? {
                        tab: 'combinatorics',
                        mathSubTab: 'geo',
                        openGeoQuad: true,
                        ...(rec.geoQuadCardId
                          ? {
                              geoQuadScope: String(rec.geoQuadCardId).startsWith('gq-r') ? 'retest' : 'pilot',
                              geoQuadCardId: rec.geoQuadCardId,
                            }
                          : {}),
                        label: '↩ 返回数学短练继续作答',
                      }
                    : {
                        tab: 'gesp8',
                        gesp8SubTab: 'objective',
                        openGeoQuad: true,
                        ...(rec.geoQuadCardId
                          ? {
                              geoQuadScope: String(rec.geoQuadCardId).startsWith('gq-r') ? 'retest' : 'pilot',
                              geoQuadCardId: rec.geoQuadCardId,
                            }
                          : {}),
                        label: '↩ 返回原图继续作答',
                      }
                  : rec.subMode === 'gesp8-obj-review'
                  ? { tab: 'gesp8', gesp8SubTab: 'objective', label: '↩ 返回八级客观真题卷' }
                  : rec.subMode === 'gesp8-coach' || rec.subMode === 'gesp8-code-audit'
                    ? { tab: 'gesp8', gesp8SubTab: 'board', label: '↩ 返回八级冲刺棋盘' }
                    : null)
        const restoredGate = readCodeGateFromRecord(rec)
        const switchedGate = state.agyChat?.chatId !== rec.id || state.agyChat?.codeGate?.key !== restoredGate?.key
        setState({
          tab: 'coach',
          returnNav: restoredReturnNav,
          problemPreview:
            quizCtx?.preview ||
            (dmCard
              ? buildDailyModelingPreviewDoc(dmCard)
              : comboHit
                ? buildComboPreviewDoc(comboHit.q, comboHit.stageTitle, comboHit.q.lastPickedIdx)
                : geoHit
                  ? buildGeoQuadPreviewDoc(geoHit.card, getGeoQuadDraft(geoHit.card))
                  : null),
          showProblemPreview: Boolean(quizCtx?.preview || dmCard || comboHit || geoHit),
          showCoachToolbox: false,
          confirmObjClearQid: null,
          replyPreviewMd: false,
          ...(switchedGate
            ? { replyImages: [], replyFiles: [], replyVideos: [], codeGateOpen: false, codeGateCollapsed: false, codeGateDraft: { a1: '', a2: '', a3: '' }, codeGatePhotos: [], codeGatePhotoNote: '' }
            : {}),
          ...(rec.subMode === 'gesp8-obj-review' || rec.subMode === 'daily-modeling' ? { showHistoryRail: false } : {}),
          agyChat: {
            open: true,
            chatId: rec.id,
            title: rec.title || rec.id,
            mode: rec.mode || 'coach',
            subMode: rec.subMode || '',
            objSubmissionKey: String(rec.objSubmissionKey || ''),
            dailyModelingId: rec.dailyModelingId || '',
            comboLabId: rec.comboLabId || '',
            geoQuadCardId: rec.geoQuadCardId || '',
            codeGate: restoredGate,
            conversationId: rec.conversationId || null,
            previewQuery: rec.previewQuery !== undefined ? String(rec.previewQuery || '') : (rec.title || ''),
            skipProblemContext: Boolean(rec.skipProblemContext),
            updatedAt: rec.updatedAt || rec.createdAt || '',
            messages: initMsgs,
            draft: '',
            activeModel: inf?.model || '',
            sending: Boolean(inf),
            elapsed: inf ? Math.max(0, Math.floor((Date.now() - (inf.startedAt || Date.now())) / 1000)) : 0,
          },
        })
        if (state.qrUpload?.target === 'code_gate' && (switchedGate || restoredGate?.status === 'passed')) {
          void closeQrUploadSession()
        }
        if (inf) {
          startInFlightPolling(rec.id, pin)
        }
        const effectivePreview = rec.previewQuery !== undefined ? String(rec.previewQuery || '') : (rec.title || '')
        if (!quizCtx?.preview && effectivePreview && !rec.skipProblemContext) {
          void fetchProblemPreview(effectivePreview, rec.subMode === 'gesp8-obj-review')
        }
        if (rec.subMode === 'gesp8-obj-review' && !inf && state.problemPreview?.isObjective) {
          syncObjClearedFromMessages(initMsgs, state.problemPreview, {
            allowReapply: false,
            isLiveReply: false,
            chatUpdatedAt: rec.updatedAt || rec.createdAt || '',
          })
        }
      } catch (err) {
        if (/鉴权|口令|403/.test(String(err?.message || ''))) activeParentPin = ''
        setState({ error: `打开历史对话失败：${err?.message || err}` })
      }
    }

    async function deleteChatFromHistory(chatId) {
      if (!chatId) return
      const meta = (state.chatHistory || []).find((c) => c.id === chatId)
      const isParentChat = meta?.mode === 'parent'
      const pin = isParentChat ? ensureParentPin('删除家长教研对话，请输入家长口令：') : ''
      if (isParentChat && !pin) return
      const isCurrent = state.agyChat?.chatId === chatId
      if (isCurrent) {
        if (state.qrUpload?.target === 'code_gate') {
          void closeQrUploadSession()
        }
        if (activeAgyAbort) {
          try { activeAgyAbort.abort() } catch { /* ignore */ }
          activeAgyAbort = null
        }
        if (agyTimerId) {
          clearInterval(agyTimerId)
          agyTimerId = null
        }
      }
      try {
        await fetchJson(`${API}/chat-delete`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', ...(pin ? { 'x-oi-parent-pin': pin } : {}) },
          body: JSON.stringify({ id: chatId, parentPin: pin || undefined }),
        })
        const nextList = (state.chatHistory || []).filter((c) => c.id !== chatId)
        setState({
          chatHistory: nextList,
          ...(isCurrent
            ? {
                problemPreview: null,
                showProblemPreview: false,
                agyChat: {
                  open: false,
                  chatId: null,
                  title: '',
                  mode: 'coach',
                  subMode: '',
                  conversationId: null,
                  previewQuery: '',
                  skipProblemContext: false,
                  messages: [],
                  draft: '',
                  sending: false,
                  elapsed: 0,
                },
              }
            : {}),
        })
      } catch (err) {
        if (/鉴权|口令|403/.test(String(err?.message || ''))) activeParentPin = ''
        setState({ error: `删除失败：${err?.message || err}` })
      }
    }

    function inferCardDraftFromChat(chat, pv) {
      const rawTitle = String(pv?.title || chat?.title || '')
        .replace(/^(探索建模|课堂作业|讲义慢放|任氏建模|代数建模|讲义变式|八级冲刺|八级闯关|暗雷排毒|本地代码|八级客观复盘|闭卷复测|建模|排错|复盘|旧题重斩|变形手算|建模快练)\s*·\s*/i, '')
        .trim()
      const urlPidMatch = /https?:\/\/[^\s]*\/(?:p|problem|tasks|contest\/\d+\/p)\/([a-z0-9_-]{2,32})/i.exec(rawTitle)
      const cleanedTitle = rawTitle.replace(/https?:\/\/\S+/gi, ' ').replace(/\s+/g, ' ').trim()
      const title = cleanedTitle || (urlPidMatch ? urlPidMatch[1] : '') || '未命名题目'
      const combined = `${pv?.platform || ''} ${rawTitle}`.toLowerCase()
      let platform = 'oj'
      if (/atcoder|abc\d+|arc\d+|agc\d+/.test(combined)) platform = 'atcoder'
      else if (/好吧|号爸|haoba/.test(combined)) platform = 'haoba'
      else if (/洛谷|luogu|\bp\d{4}\b/.test(combined)) platform = 'luogu'
      else if (/李拜天|oilibaitian/.test(combined)) platform = 'oilibaitian'
      else if (/建模快练|微卡片|讲义/.test(String(chat?.title || ''))) platform = 'drill'

      const slugSource = String(pv?.pid || (urlPidMatch ? urlPidMatch[1] : '') || cleanedTitle)
      const asciiSlug = (slugSource.match(/[a-z0-9_-]{2,}/gi) || []).join('-').toLowerCase().slice(0, 32)
      const rawLastAssistant = [...(chat?.messages || [])].reverse().find((m) => m.role === 'assistant')?.text || ''
      const lastAssistant = stripCoachControlTags(rawLastAssistant)
      const pickLine = (re) => {
        const m = re.exec(lastAssistant)
        return m ? m[1].replace(/\*\*/g, '').trim() : ''
      }
      const pitfall = pickLine(/(?:刚才掉进的坑|掉进的坑|卡点|坑点)\*{0,2}[：:]\s*(.+)/i) || pickLine(/^\s*1[.、]\s*(.+)/m)
      const breakthrough = pickLine(/(?:破局[^：:\n]*|关键规律|核心模型|数学转化)\*{0,2}[：:]\s*(.+)/i) || pickLine(/^\s*2[.、]\s*(.+)/m)
      const motto = pickLine(/(?:防坑口诀|口诀|下次[^：:\n]*)\*{0,2}[：:]\s*(.+)/i) || pickLine(/^\s*3[.、]\s*(.+)/m)

      return {
        title,
        platform,
        problem_slug: asciiSlug || '',
        dimension: 'math',
        pitfall,
        breakthrough,
        motto,
        saving: false,
      }
    }

    function openSaveCardModal() {
      const draft = inferCardDraftFromChat(state.agyChat, state.problemPreview)
      setState({ saveCardModal: draft })
    }

    async function submitSaveCard() {
      const m = state.saveCardModal
      if (!m || m.saving) return
      setState({ saveCardModal: { ...m, saving: true }, error: null })
      try {
        const res = await fetchJson(`${API}/save-card`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            title: m.title,
            platform: m.platform,
            problem_slug: m.problem_slug,
            dimension: m.dimension,
            pitfall: m.pitfall,
            breakthrough: m.breakthrough,
            motto: m.motto,
          }),
        })
        setState({
          saveCardModal: null,
          notice: { text: `通关秘籍卡已保存：${res.saved}` },
        })
        await loadOverview()
      } catch (err) {
        setState({
          saveCardModal: { ...m, saving: false },
          error: `保存秘籍卡失败：${err?.message || err}`,
        })
      }
    }

    function buildGesp8QuizPreview(groupTitle, q, pickedStr = '') {
      if (!q || !q.q) return null
      const lines = [`**题干**：${q.q}`, '']
      for (const opt of q.options || []) lines.push(`- ${opt}`)
      if (pickedStr) {
        lines.push('', `> 你刚才选的选项：**${pickedStr}**`)
      }
      return {
        title: `${groupTitle || 'GESP 八级闯关'} · ${q.id}`,
        platform: 'GESP 八级客观题',
        statement: lines.join('\n'),
      }
    }

    function findGesp8QuizContextByTitle(chatTitle) {
      const m = /([a-z]+(?:-[a-z]+)*-\d+)\b/i.exec(String(chatTitle || ''))
      if (!m) return null
      const qid = m[1].toLowerCase()
      for (const pk of GESP8_BLIND_PACKS) {
        const hit = (pk.questions || []).find((q) => String(q.id || '').toLowerCase() === qid)
        if (hit) {
          const pickedIdx = state.gesp8QuizAnswers?.[hit.id]
          const pickedStr = pickedIdx !== undefined && hit.options?.[pickedIdx] ? hit.options[pickedIdx] : ''
          return {
            preview: buildGesp8QuizPreview(pk.title, hit, pickedStr),
            returnNav: {
              tab: 'gesp8',
              gesp8SubTab: 'objective',
              gesp8PackId: pk.id,
              label: `↩ 返回八级闯关 · ${pk.title.replace(/^盲区\s*\S+\s*·\s*/, '')}`,
            },
          }
        }
      }
      for (const pk of GESP8_TEMPLATE_PACKS) {
        const hit = (pk.questions || []).find((q) => String(q.id || '').toLowerCase() === qid)
        if (hit) {
          const pickedIdx = state.gesp8QuizAnswers?.[hit.id]
          const pickedStr = pickedIdx !== undefined && hit.options?.[pickedIdx] ? hit.options[pickedIdx] : ''
          return {
            preview: buildGesp8QuizPreview(pk.title, hit, pickedStr),
            returnNav: {
              tab: 'gesp8',
              gesp8SubTab: 'templates',
              gesp8TplId: pk.id,
              label: `↩ 返回模板排雷 · ${pk.title.replace(/^模板\s*\S+\s*·\s*/, '')}`,
            },
          }
        }
      }
      return null
    }

    async function fetchProblemPreview(queryText, autoOpen = false) {
      const q = String(queryText || '').trim()
      if (!q) {
        setState({ problemPreview: null, showProblemPreview: false, objFocusQid: null, objShowFullPaper: false })
        return
      }
      try {
        const res = await fetchJson(`${API}/problem-preview?q=${encodeURIComponent(q.slice(0, 200))}`)
        const prob = res.found ? res.problem : null
        let nextFocusQid = null
        if (prob?.isObjective && Array.isArray(prob.wrongQuestions) && prob.wrongQuestions.length > 0) {
          const clearedMap = getObjClearedMapForPaper(prob)
          nextFocusQid = prob.wrongQuestions.find((num) => !clearedMap[String(num)]) ?? prob.wrongQuestions[0]
        }
        setState({
          problemPreview: prob,
          showProblemPreview: Boolean(prob && autoOpen),
          objFocusQid: nextFocusQid,
          objShowFullPaper: false,
        })
        if (prob?.isObjective && state.agyChat?.subMode === 'gesp8-obj-review') {
          syncObjClearedFromMessages(state.agyChat?.messages, prob, {
            allowReapply: false,
            isLiveReply: false,
            chatUpdatedAt: state.agyChat?.updatedAt || '',
          })
        }
      } catch {
        setState({ problemPreview: null, showProblemPreview: false, objFocusQid: null, objShowFullPaper: false })
      }
    }

    async function openMathLabInBrowser() {
      setState({ error: null })
      try {
        await fetchJson(`${API}/open-math-lab`, { method: 'POST' })
      } catch (err) {
        setState({ error: err?.message || '无法调起系统浏览器，请直接使用页面内嵌训练营。' })
      }
    }

    async function openPaperDrillsInBrowser() {
      setState({ error: null })
      try {
        await fetchJson(`${API}/open-paper-drills`, { method: 'POST' })
      } catch (err) {
        setState({ error: err?.message || '无法打开七次纸笔短练练习册，请稍后再试。' })
      }
    }

    let activeAgyAbort = null
    let agyTimerId = null
    let staticCheckSeq = 0
    // 仅保留在当前页面内存态，绝不落盘到任何 JSON 文件
    let activeParentPin = ''

    function ensureParentPin(promptLabel) {
      if (state.data?.isWindows) return ''
      if (activeParentPin) return activeParentPin
      const entered =
        typeof window !== 'undefined' && typeof window.prompt === 'function'
          ? window.prompt(promptLabel || '请输入家长口令：')
          : ''
      if (!entered) return ''
      activeParentPin = String(entered).trim()
      return activeParentPin
    }

    function cancelAgyRequest(clearMessages = false) {
      stopInFlightPolling()
      const targetChatId = state.agyChat?.chatId || ''
      const wasSending = Boolean(state.agyChat?.sending)
      if (!clearMessages && wasSending && targetChatId) {
        void fetch(`${API}/chat-stop`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            chatId: targetChatId,
            ...(state.agyChat?.mode === 'parent' ? { parentPin: activeParentPin } : {}),
          }),
        }).catch(() => {})
      }
      if (activeAgyAbort) {
        try { activeAgyAbort.abort() } catch { /* ignore */ }
        activeAgyAbort = null
      }
      if (agyTimerId) {
        clearInterval(agyTimerId)
        agyTimerId = null
      }
      if (clearMessages) {
        saveActiveChatId('')
        if (state.qrUpload?.target === 'code_gate') {
          void closeQrUploadSession()
        }
      }
      setState({
        ...(clearMessages
          ? {
              problemPreview: null,
              showProblemPreview: false,
              objFocusQid: null,
              objShowFullPaper: false,
              showSymbolBoard: false,
              showCoachToolbox: false,
              confirmObjClearQid: null,
              returnNav: null,
              replyImages: [],
              replyVideos: [],
              replyFiles: [],
              replyPreviewMd: false,
              codeGateOpen: false,
              codeGateCollapsed: false,
              codeGateDraft: { a1: '', a2: '', a3: '' },
              codeGatePhotos: [],
              codeGatePhotoNote: '',
            }
          : {}),
        agyChat: {
          ...state.agyChat,
          sending: false,
          elapsed: 0,
          ...(clearMessages ? { open: false, chatId: null, conversationId: null, subMode: '', dailyModelingId: '', comboLabId: '', geoQuadCardId: '', codeGate: null, previewQuery: '', messages: [], title: '', draft: '' } : {}),
        },
      })
    }

    async function sendAgyMessage(text, opts = {}) {
      const msg = String(text || '').trim()
      const attachedImgs = Array.isArray(opts.images) ? opts.images : []
      const attachedVids = Array.isArray(opts.videos) ? opts.videos : []
      if (!msg && attachedImgs.length === 0 && attachedVids.length === 0) return
      if (activeAgyAbort) {
        try { activeAgyAbort.abort() } catch { /* ignore */ }
        activeAgyAbort = null
      }
      if (agyTimerId) {
        clearInterval(agyTimerId)
        agyTimerId = null
      }

      const isNew = Boolean(opts.reset)
      const prev = state.agyChat
      const effectiveMsg =
        msg ||
        (attachedVids.length > 0
          ? '请帮我看看这段老师讲课录屏里我没听懂的地方'
          : '请帮我看看这张图里的问题')
      const title =
        opts.title ||
        (isNew ? (msg ? msg.slice(0, 24) : attachedVids.length > 0 ? '🎬 课堂录屏分析' : '📷 截图提问') : prev.title) ||
        '新题目'
      const mode = opts.mode || (isNew ? 'coach' : prev.mode) || 'coach'
      const reqSubMode = opts.subMode !== undefined ? String(opts.subMode || '') : isNew ? '' : String(prev.subMode || '')
      const subMode = reqSubMode === 'stress-gen' ? (isNew ? '' : String(prev.subMode || '')) : reqSubMode
      const dailyModelingId = opts.dailyModelingId !== undefined ? String(opts.dailyModelingId || '') : isNew ? '' : String(prev.dailyModelingId || '')
      const comboLabId = opts.comboLabId !== undefined ? String(opts.comboLabId || '') : isNew ? '' : String(prev.comboLabId || '')
      const geoQuadCardId = opts.geoQuadCardId !== undefined ? String(opts.geoQuadCardId || '') : isNew ? '' : String(prev.geoQuadCardId || '')
      const codeGateCard = opts.codeGateCard && typeof opts.codeGateCard === 'object' ? opts.codeGateCard : null
      let parentPin = opts.parentPin || (mode === 'parent' ? activeParentPin : '')
      if (mode === 'parent' && !parentPin && !state.data?.isWindows) {
        parentPin = ensureParentPin('继续家长教研对话，请输入家长口令：')
        if (!parentPin) return
      }
      const convId = isNew ? null : prev.conversationId
      const chatId = isNew ? generateClientChatId() : prev.chatId
      if (isNew && chatId) saveActiveChatId(chatId)
      const previewQuery = isNew
        ? opts.previewQuery !== undefined
          ? String(opts.previewQuery || '')
          : String(title || '')
        : String(prev.previewQuery || '')
      const skipProblemContext = isNew ? Boolean(opts.skipProblemContext) : Boolean(prev.skipProblemContext)
      const baseMsgs = isNew ? [] : prev.messages
      const displayText = String(
        opts.displayText ||
          msg ||
          (attachedVids.length > 0
            ? '🎬 [课堂录屏] 请帮我分析这段老师讲课视频'
            : `📷 [${attachedImgs.length} 张截图] 请帮我看看图里的问题`),
      ).trim()
      const msgAttachments = [
        ...attachedImgs.map((im) => ({
          localId: im.localId || '',
          label: im.label || '截图',
          mime: im.mime || 'image/png',
          dataUrl: im.dataUrl || '',
        })),
        ...attachedVids.map((v) => ({
          id: v.id || '',
          kind: 'video',
          label: v.label || '课堂录屏',
          mime: v.mime || 'video/mp4',
          size: v.size || 0,
        })),
      ]
      const nowIso = new Date().toISOString()
      const activeObjSubKey =
        reqSubMode === 'gesp8-obj-review'
          ? String(
              opts.objSubmissionKey ||
                (!isNew && state.agyChat?.objSubmissionKey ? state.agyChat.objSubmissionKey : '') ||
                (state.problemPreview?.isObjective && state.problemPreview?.submissionKey ? state.problemPreview.submissionKey : ''),
            ).trim()
          : ''
      const userMsgObj = {
        role: 'user',
        text: displayText,
        ts: nowIso,
        ...(activeObjSubKey ? { submissionKey: activeObjSubKey } : {}),
        ...(msgAttachments.length > 0 ? { attachments: msgAttachments } : {}),
      }
      const nextMsgs = [...baseMsgs, userMsgObj]
      const nextChatHistory = isNew && chatId
        ? [
            {
              id: chatId,
              title,
              mode,
              subMode,
              ...(activeObjSubKey ? { objSubmissionKey: activeObjSubKey } : {}),
              previewQuery: mode === 'parent' ? '' : String(previewQuery || ''),
              turns: 1,
              updatedAt: nowIso,
              lastPreview: displayText.slice(0, 80),
            },
            ...(Array.isArray(state.chatHistory) ? state.chatHistory.filter((c) => c && c.id !== chatId) : []),
          ]
        : state.chatHistory

      const controller = new AbortController()
      activeAgyAbort = controller
      const startedAt = Date.now()
      agyTimerId = setInterval(() => {
        if (activeAgyAbort === controller && state.agyChat.sending) {
          setState({ agyChat: { ...state.agyChat, elapsed: Math.floor((Date.now() - startedAt) / 1000) } })
        }
      }, 1000)

      if (isNew && state.qrUpload?.target === 'code_gate') {
        void closeQrUploadSession()
      }
      setState({
        tab: 'coach',
        error: null,
        notice: null,
        intakeText: '',
        intakePreviewMd: false,
        replyPreviewMd: false,
        ...(isNew
          ? { chatHistory: nextChatHistory, intakeImages: [], intakeVideos: [], intakeFiles: [], replyImages: [], replyVideos: [], replyFiles: [], codeGateOpen: false, codeGateCollapsed: false, codeGateDraft: { a1: '', a2: '', a3: '' }, codeGatePhotos: [], codeGatePhotoNote: '' }
          : codeGateCard ? {} : { replyImages: [], replyVideos: [], replyFiles: [] }),
        ...(opts.returnNav !== undefined ? { returnNav: opts.returnNav } : isNew ? { returnNav: null } : {}),
        ...(isNew
          ? {
              problemPreview: opts.inlinePreview || null,
              showProblemPreview: Boolean(opts.inlinePreview && opts.autoOpenPreview !== false),
              objFocusQid: null,
              objShowFullPaper: false,
              showSymbolBoard: false,
              showCoachToolbox: false,
              confirmObjClearQid: null,
              ...(subMode === 'gesp8-obj-review' || subMode === 'daily-modeling' ? { showHistoryRail: false } : {}),
            }
          : {}),
        agyChat: {
          open: true,
          chatId,
          title,
          mode,
          subMode,
          ...(activeObjSubKey ? { objSubmissionKey: activeObjSubKey } : {}),
          dailyModelingId,
          comboLabId,
          geoQuadCardId,
          codeGate: isNew ? null : prev.codeGate || null,
          conversationId: convId,
          previewQuery,
          skipProblemContext,
          messages: nextMsgs,
          draft: codeGateCard ? prev.draft : '',
          sending: true,
          elapsed: 0,
        },
      })

      if (isNew && mode === 'coach' && !opts.inlinePreview && !skipProblemContext && previewQuery) {
        void fetchProblemPreview(previewQuery, Boolean(opts.autoOpenPreview))
      }

      try {
        const rawRes = await fetch(`${API}/agy-chat`, {
          cache: 'no-store',
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            message: effectiveMsg,
            displayText,
            title,
            previewQuery: previewQuery || undefined,
            skipProblemContext: skipProblemContext || undefined,
            chatId: chatId || undefined,
            model: opts.model || state.agyModel || 'auto',
            intakeMode: opts.intakeMode || undefined,
            stream: true,
            conversationId: convId || undefined,
            mode,
            subMode: reqSubMode || undefined,
            ...(activeObjSubKey ? { objSubmissionKey: activeObjSubKey } : {}),
            dailyModelingId: dailyModelingId || undefined,
            comboLabId: comboLabId || undefined,
            geoQuadCardId: geoQuadCardId || undefined,
            codeGateCard: codeGateCard || undefined,
            parentPin: parentPin || undefined,
            ...(attachedImgs.length > 0
              ? { images: attachedImgs.map((im) => ({ dataUrl: im.dataUrl, label: im.label })) }
              : {}),
            ...(attachedVids.length > 0
              ? { videos: attachedVids.map((v) => ({ id: v.id, label: v.label })) }
              : {}),
          }),
        })
        const ctype = String(rawRes.headers?.get?.('content-type') || '').toLowerCase()
        let res = null
        if (rawRes.ok && ctype.includes('application/x-ndjson') && rawRes.body && typeof rawRes.body.getReader === 'function') {
          const reader = rawRes.body.getReader()
          const decoder = new TextDecoder()
          let buf = ''
          let streamedText = ''
          let activeModel = ''
          let doneEvent = null
          let errEvent = null

          const handleLine = (rawLine) => {
            const line = rawLine.trim()
            if (!line || !line.startsWith('{')) return
            let ev = null
            try {
              ev = JSON.parse(line)
            } catch {
              return
            }
            if (ev.type === 'meta') {
              activeModel = ev.model || ''
              const metaChatId = ev.chatId || state.agyChat.chatId
              if (metaChatId) saveActiveChatId(metaChatId)
              if (activeAgyAbort === controller) {
                setState({ agyChat: { ...state.agyChat, activeModel, ...(metaChatId ? { chatId: metaChatId } : {}) } })
              }
            } else if (ev.type === 'delta') {
              streamedText += String(ev.delta || '')
              if (activeAgyAbort === controller && streamedText.trim()) {
                setState({
                  agyChat: {
                    ...state.agyChat,
                    activeModel,
                    messages: [
                      ...nextMsgs,
                      {
                        role: 'assistant',
                        text: streamedText,
                        model: activeModel,
                        streaming: true,
                      },
                    ],
                  },
                })
              }
            } else if (ev.type === 'done') {
              doneEvent = ev
            } else if (ev.type === 'error') {
              errEvent = ev
            }
          }

          while (true) {
            const { value, done } = await reader.read()
            if (done) break
            buf += decoder.decode(value, { stream: true })
            let nl
            while ((nl = buf.indexOf('\n')) !== -1) {
              const seg = buf.slice(0, nl)
              buf = buf.slice(nl + 1)
              handleLine(seg)
            }
          }
          buf += decoder.decode()
          if (buf.trim()) handleLine(buf)

          if (errEvent) {
            if (errEvent.aborted) {
              const ab = new Error(errEvent.error || '已取消')
              ab.name = 'AbortError'
              throw ab
            }
            throw new Error(errEvent.error || '流式输出异常中断')
          }
          if (codeGateCard && !doneEvent) throw new Error('验卡回执中断')
          res = doneEvent || {
            ok: true,
            chatId,
            title,
            previewQuery,
            model: activeModel,
            conversationId: convId,
            // 流意外截断未收到 done 事件时，剥离未经过服务端防蒙核验的 [[OBJ_VARIANT_PASS:...]] 标记
            reply: String(streamedText || '').replace(/\s*\[\[OBJ_VARIANT_PASS:\d+\]\]/gi, ''),
          }
        } else {
          const json = await rawRes.json().catch(() => ({}))
          if (!rawRes.ok || json.ok === false) {
            throw new Error(json.error || `请求失败 (${rawRes.status})`)
          }
          res = json
        }
        if (activeAgyAbort !== controller) return
        activeAgyAbort = null
        if (agyTimerId) { clearInterval(agyTimerId); agyTimerId = null }
        const beforeResolveScopeKey = String(
          state.problemPreview?.pid || state.agyChat.previewQuery || state.agyChat.chatId || state.agyChat.title || '_default',
        ).toLowerCase()
        const nextPreviewQ = res.previewQuery || state.agyChat.previewQuery
        const nextChatId = res.chatId || state.agyChat.chatId || chatId
        if (nextChatId) saveActiveChatId(nextChatId)
        const nextTitle = res.title || state.agyChat.title
        const afterResolveScopeKey = String(
          state.problemPreview?.pid || nextPreviewQ || nextChatId || nextTitle || '_default',
        ).toLowerCase()
        if (
          beforeResolveScopeKey !== afterResolveScopeKey &&
          Array.isArray(state.symbolPlacards?.[beforeResolveScopeKey]) &&
          state.symbolPlacards[beforeResolveScopeKey].length > 0 &&
          !(Array.isArray(state.symbolPlacards?.[afterResolveScopeKey]) && state.symbolPlacards[afterResolveScopeKey].length > 0)
        ) {
          persistSymbolPlacards({
            ...(state.symbolPlacards || {}),
            [afterResolveScopeKey]: state.symbolPlacards[beforeResolveScopeKey],
          })
        }
        if (!isNew && mode === 'coach' && !skipProblemContext && nextPreviewQ && nextPreviewQ !== prev.previewQuery) {
          void fetchProblemPreview(nextPreviewQ)
        }
        const nextChatMsgs = [
          ...nextMsgs,
          {
            role: 'assistant',
            text: res.reply || '（空回复）',
            model: res.model,
            duration: res.durationSeconds,
            ts: new Date().toISOString(),
            ...(activeObjSubKey ? { submissionKey: activeObjSubKey } : {}),
          },
        ]
        const didPhotoPass = state.agyChat?.codeGate?.status !== 'passed' && res.codeGate?.status === 'passed' && Boolean(res.codeGate?.passedByPhoto)
        const switchedGate = res.codeGate?.key && state.agyChat?.codeGate?.key && res.codeGate.key !== state.agyChat.codeGate.key
        setState({
          agyChat: {
            ...state.agyChat,
            chatId: nextChatId,
            title: nextTitle,
            previewQuery: nextPreviewQ,
            conversationId: res.conversationId !== undefined ? res.conversationId : convId,
            ...(res.codeGate && typeof res.codeGate === 'object'
              ? {
                  codeGate: {
                    key: String(res.codeGate.key || ''),
                    status: String(res.codeGate.status || 'locked'),
                    passedByPhoto: Boolean(res.codeGate.passedByPhoto),
                    photoCardAttempts: Number(res.codeGate.photoCardAttempts || 0),
                  },
                }
              : {}),
            activeModel: '',
            sending: false,
            elapsed: 0,
            messages: nextChatMsgs,
          },
          ...(switchedGate
            ? { codeGateOpen: false, codeGateCollapsed: false, codeGateDraft: { a1: '', a2: '', a3: '' }, codeGatePhotos: [], codeGatePhotoNote: '' }
            : {}),
          ...(res.codeGate?.status === 'requested' && state.agyChat?.codeGate?.status !== 'requested' ? { codeGateOpen: true, codeGateCollapsed: false } : {}),
          ...(res.codeGate?.status === 'passed'
            ? {
                codeGateOpen: false,
                codeGateCollapsed: false,
                codeGateDraft: { a1: '', a2: '', a3: '' },
                codeGatePhotos: [],
                codeGatePhotoNote: '',
                ...(didPhotoPass
                  ? { notice: { text: '🏆 演草纸验卡过关！已自动记入 +1 枚「草稿章」（点顶栏 🏆 随时查看可兑游戏时间）！' } }
                  : {}),
              }
            : {}),
        })
        if ((switchedGate || res.codeGate?.status === 'passed') && state.qrUpload?.target === 'code_gate') {
          void closeQrUploadSession()
        }
        if (didPhotoPass) void loadOverview()
        if ((subMode || state.agyChat?.subMode) === 'gesp8-obj-review') {
          const syncRes = syncObjClearedFromMessages([nextChatMsgs[nextChatMsgs.length - 1]], state.problemPreview, {
            allowReapply: true,
            allowAutoNext: true,
            isLiveReply: true,
          })
          if (syncRes?.nextAutoQ) {
            scheduleObjAutoNext(syncRes.nextAutoQ, nextChatId, state.problemPreview?.pid)
          }
        } else if ((subMode || state.agyChat?.subMode) === 'daily-modeling') {
          syncDailyModelingPassFromMessages([nextChatMsgs[nextChatMsgs.length - 1]])
        } else if ((subMode || state.agyChat?.subMode) === 'combo-lab-drill') {
          syncComboUnlockFromMessages([nextChatMsgs[nextChatMsgs.length - 1]], res.comboUnlockedId)
        }
        void loadChatHistory()
      } catch (err) {
        if (activeAgyAbort !== controller) return
        activeAgyAbort = null
        if (agyTimerId) { clearInterval(agyTimerId); agyTimerId = null }
        if (err?.name === 'AbortError') {
          setState({ agyChat: { ...state.agyChat, sending: false, activeModel: '', elapsed: 0 } })
          return
        }
        const liveCid = state.agyChat?.chatId || chatId
        if (!controller.signal.aborted && liveCid && /network|fetch|aborted|load failed|terminated|验卡回执中断/i.test(String(err?.message || ''))) {
          startInFlightPolling(liveCid, parentPin)
          return
        }
        const isAuthFailure = mode === 'parent' && /鉴权|口令|403/.test(String(err?.message || ''))
        if (isAuthFailure) {
          activeParentPin = ''
        }
        setState({
          error: `教练连接失败：${err?.message || err}`,
          agyChat: isAuthFailure && isNew ? { ...prev, sending: false, elapsed: 0 } : { ...state.agyChat, sending: false, elapsed: 0 },
        })
      }
    }

    async function launchCoachSession({
      presetId = 'oi-coach',
      title,
      prompt,
      displayText,
      previewQuery,
      skipProblemContext = false,
      subMode = '',
      objSubmissionKey = '',
      dailyModelingId = '',
      comboLabId = '',
      geoQuadCardId = '',
      intakeMode = '',
      images = [],
      videos = [],
      returnNav = null,
      inlinePreview = null,
      autoOpenPreview = false,
    }) {
      const wantsParent = !state.data?.isWindows && presetId === 'oi-parent'
      const pin = wantsParent ? ensureParentPin('请输入家长口令以进入家长教研模式：') : ''
      if (wantsParent && !pin) return
      const hasVideos = Array.isArray(videos) && videos.length > 0
      if (hasVideos && !state.data?.agy?.ready) {
        setState({ error: '分析课堂录屏需要本机已安装并登录 Gemini（agy）通道，请先让爸爸检查 agy 状态。' })
        return
      }
      const directReady = wantsParent
        ? Boolean(state.data?.agy?.ready)
        : Boolean(state.data?.openai?.ready || state.data?.agy?.ready)
      if (directReady && state.useAgyBrain) {
        await sendAgyMessage(prompt, {
          reset: true,
          title,
          displayText: displayText || title || prompt,
          previewQuery: previewQuery !== undefined ? previewQuery : (title || prompt),
          skipProblemContext,
          mode: wantsParent ? 'parent' : 'coach',
          subMode: wantsParent ? '' : subMode,
          objSubmissionKey: wantsParent ? '' : objSubmissionKey,
          dailyModelingId: wantsParent ? '' : dailyModelingId,
          comboLabId: wantsParent ? '' : comboLabId,
          geoQuadCardId: wantsParent ? '' : geoQuadCardId,
          intakeMode: wantsParent ? '' : intakeMode,
          images,
          videos,
          parentPin: wantsParent ? pin : undefined,
          returnNav,
          inlinePreview,
          autoOpenPreview,
        })
        return
      }
      if (
        (Array.isArray(images) && images.length > 0) ||
        hasVideos ||
        Boolean(comboLabId) ||
        Boolean(geoQuadCardId) ||
        Boolean(dailyModelingId)
      ) {
        setState({
          error: '当前图片讲解或专项验真需要直连 AI 教练通道（请先确认已登录 Codex CLI、配置 OpenAI 密钥或 Antigravity 外脑，草稿已为你保留）。',
        })
        return
      }
      setState({ busy: title || 'launching', error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/dispatch`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', ...(wantsParent && pin ? { 'x-oi-parent-pin': pin } : {}) },
          body: JSON.stringify({ presetId: wantsParent ? 'oi-parent' : 'oi-coach', title, prompt, parentPin: wantsParent ? pin : undefined }),
        })
        setState({
          busy: null,
          intakeText: '',
          notice: { text: `已开启对话「${res.title}」`, sessionId: res.sessionId },
        })
        if (navServices.uiWorkspace?.openSession && res.sessionId) {
          navServices.uiWorkspace.openSession(res.sessionId)
        }
      } catch (err) {
        if (wantsParent && /鉴权|口令|403/.test(String(err?.message || ''))) activeParentPin = ''
        setState({ busy: null, error: err?.message || String(err) })
      }
    }

    let ojUnlockPollTimer = null
    let ojUnlockEpoch = 0
    function stopOjUnlockPolling() {
      ojUnlockEpoch++
      if (ojUnlockPollTimer) {
        clearTimeout(ojUnlockPollTimer)
        ojUnlockPollTimer = null
      }
    }

    function inferOjSyncPlatform(rawPlatform = '', pid = '') {
      const s = String(rawPlatform || '').trim().toLowerCase()
      const p = String(pid || '').trim()
      if (s.includes('haoba') || s.includes('好吧') || s.includes('号爸')) return 'haoba'
      if (s.includes('atcoder') || (!s && /^(?:abc|arc|agc)\d+/i.test(p))) return 'atcoder'
      if (s === 'all' || s.includes('全部')) return 'all'
      if (s.includes('oilibaitian') || s.includes('李拜天')) return 'oilibaitian'
      return 'oilibaitian'
    }

    async function requestOjUnlockSync(pid = '', label = '最新成绩', extraWatchPids = [], opts = {}) {
      stopOjUnlockPolling()
      const myEpoch = ojUnlockEpoch
      const isAlive = () => myEpoch === ojUnlockEpoch
      const targetPid = String(pid || '').trim()
      const reqPlatform = inferOjSyncPlatform(opts?.platform, targetPid)
      const isProgramming = Boolean(opts?.isProgramming)
      const watchPids = [...new Set([targetPid, ...(Array.isArray(extraWatchPids) ? extraWatchPids : [])].map((x) => String(x || '').trim()).filter(Boolean))]
      const readSinglePid = (ovData, qPid) => {
        if (!qPid || !ovData) return { found: false, attempts: 0, solved: false }
        const qLower = qPid.toLowerCase()
        const planItems = Array.isArray(ovData?.dailyPlan?.activePlan?.items) ? ovData.dailyPlan.activePlan.items : []
        const dpHit = planItems.find(
          (it) =>
            it?.checkType === 'oj_ac' &&
            (String(it.checkPid || '').trim().toLowerCase() === qLower ||
              String(it.action?.pid || '').trim().toLowerCase() === qLower),
        )
        if (dpHit) {
          const mAtt = String(dpHit.progressText || '').match(/已提交\s*(\d+)\s*次/)
          const att = mAtt ? Number(mAtt[1]) || 0 : dpHit.done ? 1 : 0
          return { found: true, attempts: att, solved: Boolean(dpHit.done) }
        }
        const papers = Array.isArray(ovData?.gesp8?.objectivePapers) ? ovData.gesp8.objectivePapers : []
        const pHit = papers.find((x) => String(x.pid).toLowerCase() === qLower)
        if (pHit) return { found: true, attempts: Number(pHit.attempts || 0) || 0, solved: Boolean(pHit.solved) }
        const quadProbs = (Array.isArray(ovData?.gesp8?.quadrants) ? ovData.gesp8.quadrants : []).flatMap((q) => (Array.isArray(q?.items) ? q.items : []))
        const qHit = quadProbs.find((x) => String(x.pid).toLowerCase() === qLower)
        if (qHit) return { found: true, attempts: Number(qHit.attempts || 0) || 0, solved: Boolean(qHit.solved) }
        const suites = Array.isArray(ovData?.gesp8?.mockSuites) ? ovData.gesp8.mockSuites : []
        for (const ms of suites) {
          for (const sl of [ms?.obj, ms?.t1, ms?.t2]) {
            if (sl && String(sl.pid).toLowerCase() === qLower) {
              const att = Number(sl.historicalAttempts ?? sl.attempts ?? 0) || 0
              const slv = Boolean(sl.historicalSolved ?? sl.solved)
              return { found: true, attempts: att, solved: slv }
            }
          }
        }
        const hwProbs = Array.isArray(ovData?.latestHomework?.problems) ? ovData.latestHomework.problems : []
        const hHit = hwProbs.find((x) => String(x.pid).toLowerCase() === qLower)
        if (hHit) return { found: true, attempts: Number(hHit.attempts || 0) || 0, solved: Boolean(hHit.solved) }
        return { found: false, attempts: 0, solved: false }
      }
      const baselineMap = new Map(watchPids.map((wp) => [wp, readSinglePid(state.data, wp)]))
      const baselineTotals = {
        submissions: Number(state.data?.totals?.submissions || 0) || 0,
        uniqueAc: Number(state.data?.totals?.uniqueAc || 0) || 0,
      }
      setState({ busy: 'sync:request-oj-sync', error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/sync`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'request-oj-sync', pid: targetPid, platform: reqPlatform }),
        })
        if (!isAlive()) return
        if (res.immediate) {
          setState({ busy: null, notice: { text: `🎉 【${label}】成绩已同步刷新！` } })
          await loadOverview()
          return
        }
        const etaHint = reqPlatform === 'haoba' || reqPlatform === 'all' ? '30~60' : '20~40'
        setState({
          busy: null,
          notice: { text: `📡 已通知 Mac 抓【${label}】最新成绩，约 ${etaHint} 秒自动轮询刷新…` },
        })
        const checkPidUnlocked = (ovData) => {
          if (!ovData) return false
          const curSubs = Number(ovData?.totals?.submissions || 0) || 0
          const curAc = Number(ovData?.totals?.uniqueAc || 0) || 0
          if (watchPids.length === 0) {
            return curSubs > baselineTotals.submissions || curAc > baselineTotals.uniqueAc
          }
          return (
            watchPids.some((wp) => {
              const base = baselineMap.get(wp) || { attempts: 0, solved: false }
              const cur = readSinglePid(ovData, wp)
              if (base.attempts === 0 && !base.solved) return cur.attempts > 0 || cur.solved
              return cur.attempts > base.attempts || (!base.solved && cur.solved)
            }) ||
            (isProgramming && (curSubs > baselineTotals.submissions || curAc > baselineTotals.uniqueAc))
          )
        }
        const maxRounds = reqPlatform === 'haoba' || reqPlatform === 'all' ? 8 : 6
        let round = 0
        const schedulePoll = () => {
          if (!isAlive()) return
          ojUnlockPollTimer = setTimeout(async () => {
            if (!isAlive()) return
            round += 1
            let pollOk = false
            try {
              await fetchJson(`${API}/sync`, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ action: 'git-sync' }),
              })
              if (!isAlive()) return
              await loadOverview()
              if (!isAlive()) return
              pollOk = true
            } catch {
              // ignore transient poll error; never declare success from stale state.data
            }
            if (!isAlive()) return
            if (pollOk && checkPidUnlocked(state.data)) {
              stopOjUnlockPolling()
              setState({
                notice: {
                  text: isProgramming
                    ? `🎉 【${label}】最新编程成绩已同步刷新！`
                    : `🎉 【${label}】成绩已同步解锁，现在可以逐题慢放复盘啦！`,
                },
              })
              return
            }
            if (round < maxRounds) {
              schedulePoll()
            } else {
              stopOjUnlockPolling()
              setState({ notice: { text: `⏳ 【${label}】暂未收到新成绩入库，请确认已提交后稍等再点一次刷新。` } })
            }
          }, 12_000)
          ojUnlockPollTimer.unref?.()
        }
        schedulePoll()
      } catch (err) {
        if (!isAlive()) return
        const msg = String(err?.message || err)
        setState({
          busy: null,
          error: /\b40[045]\b/.test(msg)
            ? '按需同步需要彻底退出一次软件（Windows 右下角托盘右键退出）再重开才能启用哦！'
            : `同步【${label}】失败：${msg}`,
        })
      }
    }

    async function triggerSync(action, label) {
      setState({ busy: `sync:${action}`, error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/sync`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action }),
        })
        setState({
          busy: null,
          notice: { text: `${label}完成！${(res.output || '').split('\n').slice(-1)[0] || ''}` },
        })
        await loadOverview()
      } catch (err) {
        setState({ busy: null, error: `${label}失败：${err?.message || err}` })
      }
    }

    function answerGesp8Quiz(qid, idx, isCorrect = false) {
      const prevAns = state.gesp8QuizAnswers?.[qid]
      const next = { ...(state.gesp8QuizAnswers || {}), [qid]: idx }
      const changedFromPrev = prevAns !== undefined && prevAns !== idx
      const nextEverWrong =
        !isCorrect || (isCorrect && changedFromPrev)
          ? { ...(state.quizEverWrongIds || {}), [qid]: true }
          : state.quizEverWrongIds || {}
      const lockedDeck = Array.isArray(state.homeBlindDeckIds) ? state.homeBlindDeckIds : []
      const nextHomeSession = lockedDeck.includes(qid)
        ? { ...(state.homeBlindSessionAnswers || {}), [qid]: idx }
        : state.homeBlindSessionAnswers || {}
      setState({ gesp8QuizAnswers: next, quizEverWrongIds: nextEverWrong, homeBlindSessionAnswers: nextHomeSession })
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('oi_gesp8_quiz_v1', JSON.stringify(next))
        }
      } catch {
        // ignore storage quota
      }
      fetchJson(`${API}/quiz-progress`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ answers: next, event: { qid, picked: idx, correct: Boolean(isCorrect) } }),
      }).catch(() => {})
    }

    function answerHomeBlindQuiz(qid, idx, isCorrect = false, currentDeckIds = [], wasPreviouslyWrong = false) {
      const prevDeck = Array.isArray(state.homeBlindDeckIds) ? state.homeBlindDeckIds : []
      const lockedDeck = prevDeck.length > 0 ? prevDeck : currentDeckIds.slice(0, 3)
      const nextSession = { ...(state.homeBlindSessionAnswers || {}), [qid]: idx }
      const nextEverWrong =
        !isCorrect || wasPreviouslyWrong
          ? { ...(state.quizEverWrongIds || {}), [qid]: true }
          : state.quizEverWrongIds || {}
      setState({ homeBlindDeckIds: lockedDeck, homeBlindSessionAnswers: nextSession, quizEverWrongIds: nextEverWrong })
      answerGesp8Quiz(qid, idx, isCorrect)
    }

    const manuallyUnclearedKeys = new Set()

    const CODE_GATE_ELIGIBLE_SUBMODES = new Set(['', 'gesp8-coach'])
    const CODE_GATE_MIN_CHARS = 8
    const CODE_GATE_CHIP_LABEL = '📝 我想写代码了：先填上机前自检卡'
    const CODE_GATE_FIELDS = [
      { k: 'a1', title: '① 数组标牌', hint: '要开哪些数组/表？每个的「方括号里填什么（范围多大）、格子里存什么」？' },
      { k: 'a2', title: '② 核心表手算', hint: '最关键那张表/那个量，自己选 3~4 个小数字，一步步算出至少 2 个格子。' },
      { k: 'a3', title: '③ 分段计划', hint: '先写哪一段？用什么小数据打印什么来验收？有部分分就写清先交哪部分。' },
    ]

    function readCodeGateFromRecord(rec) {
      if (!rec || rec.mode === 'parent') return null
      const key = String(rec.activeProbKey || '_chat').toLowerCase()
      const entry = rec.codeGate && typeof rec.codeGate === 'object' ? rec.codeGate[key] : null
      return entry && entry.status
        ? { key, status: String(entry.status), passedByPhoto: Boolean(entry.passedByPhoto), photoCardAttempts: Number(entry.photoCardAttempts || 0) }
        : null
    }

    function isCodeGateEligibleChat(chat) {
      return Boolean(chat) && (chat.mode || 'coach') === 'coach' && CODE_GATE_ELIGIBLE_SUBMODES.has(String(chat.subMode || ''))
    }

    function setCodeGateMode(mode) {
      const next = mode === 'photo' ? 'photo' : 'text'
      if (next !== 'photo' && state.qrUpload?.target === 'code_gate') {
        void closeQrUploadSession()
      }
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem('oi_code_gate_mode_v1', next)
      } catch {
        // ignore storage errors
      }
      setState({ codeGateMode: next })
    }

    async function attachChatPhotos(chat, files, forGate) {
      if (state.agyChat?.sending) return
      const field = forGate ? 'codeGatePhotos' : 'replyImages'
      const prev = state[field]
      const images = await readAndCompressImages(files, prev || [], 3)
      const current = state.agyChat
      if (current?.chatId !== chat.chatId || current?.codeGate?.key !== chat.codeGate?.key || current?.sending ||
        (forGate && current?.codeGate?.status === 'passed')) return
      if (state[field] !== prev) {
        setState({ notice: { text: '图片列表已更新，请确认后再添加一次。' } })
        return
      }
      if (forGate && images.length >= 3 && state.qrUpload?.target === 'code_gate') void closeQrUploadSession()
      setState({ [field]: images })
    }

    function moveReplyPhotosToGate(chat) {
      const current = state.agyChat
      const images = state.replyImages || []
      if (!images.length || !isCodeGateEligibleChat(current) || current.sending || current.chatId !== chat.chatId ||
        current.codeGate?.key !== chat.codeGate?.key || current.codeGate?.status !== 'requested') return
      const photos = [...(state.codeGatePhotos || []), ...images]
      if (state.qrUpload?.target === 'code_gate') void closeQrUploadSession()
      setState({
        codeGateOpen: true, codeGateCollapsed: false, codeGateMode: 'photo',
        ...(photos.length > 3
          ? { notice: { text: '一次最多验 3 张照片。请先移除模糊的照片，再把新图移到自检卡。' } }
          : { replyImages: [], codeGatePhotos: photos, notice: { text: '图片已移到本题自检卡。确认后点「交演草纸给教练验卡」。' } }),
      })
    }

    function submitCodeGatePhotoCard() {
      const chat = state.agyChat
      if (!isCodeGateEligibleChat(chat) || chat.sending || !chat.chatId || chat.codeGate?.status === 'passed') return
      const photos = Array.isArray(state.codeGatePhotos) ? state.codeGatePhotos : []
      if (photos.length === 0) {
        setState({ notice: { text: '请先拍一张或粘贴你的手写演草纸照片（含数组标牌和小数字手算过程）再交验卡' } })
        return
      }
      if (state.qrUpload?.target === 'code_gate') {
        void closeQrUploadSession()
      }
      const note = String(state.codeGatePhotoNote || '').trim()
      const displayText = [
        '📷📝 上机前自检卡（演草纸拍照验卡）',
        ...(note ? [`**补充说明 / 分段计划**：${note}`] : []),
      ].join('\n\n')
      return sendAgyMessage(displayText, { displayText, images: photos, codeGateCard: { key: chat.codeGate?.key, photoMode: true, note } })
    }

    function submitCodeGateCard() {
      const chat = state.agyChat
      if (!isCodeGateEligibleChat(chat) || chat.sending || !chat.chatId) return
      const d = state.codeGateDraft || {}
      const vals = CODE_GATE_FIELDS.map((f) => String(d[f.k] || '').trim())
      const shortIdx = vals.findIndex((v) => v.replace(/\s+/g, '').length < CODE_GATE_MIN_CHARS)
      if (shortIdx >= 0) {
        setState({ notice: { text: `自检卡「${CODE_GATE_FIELDS[shortIdx].title}」至少写 ${CODE_GATE_MIN_CHARS} 个字（用你自己的话 + 小数字）` } })
        return
      }
      const displayText = ['📝 上机前自检卡', ...CODE_GATE_FIELDS.map((f, i) => `**${f.title}**：${vals[i]}`)].join('\n\n')
      void sendAgyMessage(displayText, { displayText, codeGateCard: { a1: vals[0], a2: vals[1], a3: vals[2] } })
    }

    function renderCodeGateCard(chat, st, opts = {}) {
      if (!isCodeGateEligibleChat(chat) || !chat.chatId) return null
      const status = chat.codeGate?.status || 'locked'
      if (status === 'passed') return null
      const retryPhoto = status === 'requested' && chat.codeGate?.photoCardAttempts > 0
      if (status === 'requested' && st.codeGateCollapsed) {
        return h(
          'div',
          {
            className: 'oi-code-gate-card oi-code-gate-collapsed',
            style: {
              border: `1px solid ${C.warn || C.accent}`,
              borderRadius: 10,
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              background: C.layer,
              fontSize: 12.5,
            },
          },
          h('span', { style: { fontWeight: 700, color: C.text } }, '📝 上机前自检卡（待通过验卡 · 已收起，可先看对话）'),
          h(
            'button',
            {
              type: 'button',
              className: 'oi-btn oi-btn-primary',
              style: { padding: '3px 10px', fontSize: 12, flexShrink: 0 },
              onClick: () => setState({ codeGateCollapsed: false, codeGateOpen: true, ...(retryPhoto ? { codeGateMode: 'photo' } : {}) }),
            },
            retryPhoto ? '📷 展开补拍验卡 ▼' : '展开填写 ▼',
          ),
        )
      }
      if (!(status === 'requested' || st.codeGateOpen)) return null
      const gateMode = st.codeGateMode === 'photo' ? 'photo' : 'text'
      const d = st.codeGateDraft || {}
      const photos = Array.isArray(st.codeGatePhotos) ? st.codeGatePhotos : []
      const photoInputRef = opts.gatePhotoInputRef || null
      const renderStrip = typeof opts.renderAttachmentStrip === 'function' ? opts.renderAttachmentStrip : null
      return h(
        'div',
        {
          className: 'oi-code-gate-card',
          style: {
            border: `1.5px solid ${C.warn || C.accent}`,
            borderRadius: 12,
            padding: '10px 12px',
            display: 'grid',
            gap: 8,
            background: C.layer,
            maxHeight: '42vh',
            overflowY: 'auto',
          },
        },
        h(
          'div',
          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 } },
          h('div', { style: { fontWeight: 800, fontSize: 14 } }, '📝 上机前自检卡（用你自己的话 + 小数字，教练确认后再写代码）'),
          h(
            'button',
            {
              type: 'button',
              className: 'oi-btn',
              style: { padding: '2px 8px', fontSize: 12, flexShrink: 0 },
              onClick: () => {
                if (state.qrUpload?.target === 'code_gate') void closeQrUploadSession()
                setState({ codeGateCollapsed: true, codeGateOpen: false })
              },
            },
            '收起 ▲',
          ),
        ),
        h(
          'div',
          { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
          h(
            'button',
            {
              type: 'button',
              className: gateMode === 'photo' ? 'oi-chip oi-chip-active' : 'oi-chip',
              disabled: chat.sending,
              onClick: () => setCodeGateMode('photo'),
            },
            retryPhoto ? '📷 补拍验卡' : '📷 拍演草纸直交（免打字 · 换草稿章）',
          ),
          h(
            'button',
            {
              type: 'button',
              className: gateMode === 'text' ? 'oi-chip oi-chip-active' : 'oi-chip',
              disabled: chat.sending,
              onClick: () => setCodeGateMode('text'),
            },
            '⌨️ 键盘填 3 栏',
          ),
        ),
        ...(gateMode === 'photo'
          ? [
              h(
                'div',
                {
                  style: {
                    fontSize: 12.5,
                    color: C.sub,
                    lineHeight: 1.55,
                    background: C.panel || C.bg,
                    border: `1px dashed ${C.border}`,
                    borderRadius: 8,
                    padding: '8px 10px',
                    display: 'grid',
                    gap: 4,
                  },
                },
                h('div', { style: { fontWeight: 700, color: C.text } }, retryPhoto
                  ? '上次验卡还没通过。可补拍局部，和清楚的整页一起提交。模糊的照片点 × 移除。'
                  : '拍照前核对纸上写清这 3 件事（过关找爸爸盖 1 枚「草稿章」换游戏时间 🏆）：'),
                h('div', null, '① 数组标牌：方括号里填什么（范围/单位）、格子里存什么'),
                h('div', null, '② 核心表手算：拿 3~4 个小数字一步步算出至少 2 格的过程'),
                h('div', null, '③ 分段计划：先写哪一段、打印什么验收（可写在纸上或填下方短句）'),
              ),
              h('input', {
                ref: photoInputRef,
                type: 'file',
                accept: 'image/png,image/jpeg,image/webp',
                multiple: true,
                disabled: chat.sending,
                style: { display: 'none' },
                onChange: async (e) => {
                  const files = e.target.files
                  if (!files || files.length === 0) return
                  await attachChatPhotos(chat, files, true)
                  e.target.value = ''
                },
              }),
              h(
                'div',
                {
                  style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
                  onPaste: async (e) => {
                    if (state.agyChat?.sending) return
                    const imgs = extractClipboardImages(e)
                    if (imgs.length > 0) {
                      e.preventDefault()
                      await attachChatPhotos(chat, imgs, true)
                    }
                  },
                },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn',
                    disabled: chat.sending || photos.length >= 3,
                    onClick: () => photoInputRef?.current?.click?.(),
                  },
                  retryPhoto ? `📷 选择补拍照片 (${photos.length}/3)` : photos.length > 0 ? `📷 再加一张草稿 (${photos.length}/3)` : '📷 选择电脑照片',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: st.qrUpload?.target === 'code_gate' && st.qrUpload?.targetChatId === chat.chatId ? 'oi-btn oi-btn-primary' : 'oi-btn',
                    disabled: chat.sending || photos.length >= 3,
                    onClick: () => {
                      if (st.qrUpload?.target === 'code_gate' && st.qrUpload?.targetChatId === chat.chatId) {
                        void closeQrUploadSession()
                      } else {
                        void startQrUpload('code_gate', Math.max(1, 3 - photos.length))
                      }
                    },
                  },
                  st.qrUpload?.target === 'code_gate' && st.qrUpload?.targetChatId === chat.chatId ? '📱 收起手机扫码' : '📱 手机扫码拍草稿',
                ),
                h('span', { style: { fontSize: 12, color: C.sub } }, '也支持 Ctrl+V 直接粘贴，最多 3 张'),
              ),
              st.qrUpload?.target === 'code_gate' && st.qrUpload?.targetChatId === chat.chatId ? renderQrUploadPanel(st.qrUpload) : null,
              renderStrip
                ? renderStrip(photos, {
                    removable: true,
                    keyPrefix: 'codegate-photo',
                    onRemove: (rmIdx) =>
                      setState({
                        codeGatePhotos: (state.codeGatePhotos || []).filter((_, i) => i !== rmIdx),
                      }),
                  })
                : null,
              h(
                'label',
                { style: { display: 'grid', gap: 4, fontSize: 12.5 } },
                h('span', { style: { fontWeight: 700 } }, '③ 分段计划 / 补充说明（选填）：'),
                h('textarea', {
                  className: 'oi-textarea',
                  style: { minHeight: 42, border: `1px solid ${C.border}`, borderRadius: 8, padding: '6px 10px' },
                  rows: 1,
                  placeholder: '如果纸上没写分段计划，可简短补一句（如“先写读入和表，打印 n=3 核对”）；也可直接 Ctrl+V 贴照片',
                  value: String(st.codeGatePhotoNote || ''),
                  disabled: chat.sending,
                  onChange: (e) => setState({ codeGatePhotoNote: e.target.value }),
                  onPaste: async (e) => {
                    if (state.agyChat?.sending) return
                    const imgs = extractClipboardImages(e)
                    if (imgs.length > 0) {
                      e.preventDefault()
                      await attachChatPhotos(chat, imgs, true)
                    }
                  },
                }),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn oi-btn-primary',
                  disabled: chat.sending,
                  onClick: () => submitCodeGatePhotoCard(),
                },
                retryPhoto ? '📷 交演草纸给教练验卡（重新核对）' : '📷 交演草纸给教练验卡',
              ),
            ]
          : [
              ...CODE_GATE_FIELDS.map((f) =>
                h(
                  'label',
                  { key: f.k, style: { display: 'grid', gap: 4, fontSize: 12.5 } },
                  h('span', { style: { fontWeight: 700 } }, `${f.title}：`, h('span', { style: { fontWeight: 400, color: C.sub } }, f.hint)),
                  h('textarea', {
                    className: 'oi-textarea',
                    style: { minHeight: 52, border: `1px solid ${C.border}`, borderRadius: 8, padding: '6px 10px' },
                    rows: 2,
                    value: String(d[f.k] || ''),
                    disabled: chat.sending,
                    onChange: (e) => setState({ codeGateDraft: { ...(state.codeGateDraft || {}), [f.k]: e.target.value } }),
                  }),
                ),
              ),
              h(
                'button',
                { type: 'button', className: 'oi-btn oi-btn-primary', disabled: chat.sending, onClick: () => submitCodeGateCard() },
                '交给教练验卡',
              ),
            ]),
      )
    }

    function stripCoachControlTags(text) {
      return String(text || '')
        .replace(/\[\[(?:OBJ_(?:VARIANT_PASS|CLEARED):\d+|MODEL_PASS:[a-z0-9_-]+|COMBO_UNLOCK:[a-z0-9_-]+|CODE_GATE_READY|CODE_GATE_PASS:[^\]\n]{1,80})\]\]/gi, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
    }

    function computeObjQuestionGate(messages, qid, opts = {}) {
      const qNum = Number(qid)
      if (!Number.isInteger(qNum) || qNum <= 0) {
        return { reviewDone: false, variantIssued: false, variantPassed: false, answerUnlocked: false }
      }
      const msgs = Array.isArray(messages) ? messages : []
      const targetSubKey = String(opts?.submissionKey || '').trim()
      const cutoffMs = opts?.latestAt ? Date.parse(String(opts.latestAt)) : NaN
      const qMentionRe = new RegExp(`第\\s*${qNum}\\s*题`)
      const variantTagRe = new RegExp(`\\[\\[OBJ_VARIANT_PASS:${qNum}\\]\\]`)
      const clearedTagRe = new RegExp(`\\[\\[OBJ_CLEARED:${qNum}\\]\\]`)
      let activeFocusQ = null
      let reviewAsked = false
      let reviewDone = false
      let variantAsked = false
      let pendingVariantIssue = false
      let variantIssued = false
      let variantIssuedIdx = -1
      let variantUserAnsweredAfter = false
      let variantPassed = false

      for (let i = 0; i < msgs.length; i++) {
        const m = msgs[i]
        if (!m || m.streaming) continue
        if (targetSubKey && m.submissionKey) {
          if (String(m.submissionKey).trim() !== targetSubKey) continue
        } else if (targetSubKey || Number.isFinite(cutoffMs)) {
          const mMs = m.ts ? Date.parse(String(m.ts)) : NaN
          if (!Number.isFinite(cutoffMs) || !Number.isFinite(mMs) || mMs < cutoffMs) continue
        }
        const txt = String(m.text || '')
        if (m.role === 'user') {
          const anyQMatches = [...txt.matchAll(/第\s*(\d+)\s*题/g)]
            .map((x) => Number(x[1]))
            .filter((n) => Number.isInteger(n) && n > 0)
          if (/原题最终答案/.test(txt)) {
            if (anyQMatches.length > 0) activeFocusQ = anyQMatches[anyQMatches.length - 1]
            continue
          }
          if (/变式/.test(txt) && qMentionRe.test(txt)) {
            activeFocusQ = qNum
            variantAsked = true
            pendingVariantIssue = true
            variantUserAnsweredAfter = false
          } else if (qMentionRe.test(txt)) {
            activeFocusQ = qNum
            // 如果变式已经发出，孩子带题号作答（如“第 3 题我选 B”）应同时计作已作答变式，而非仅当成复盘提问
            if (variantIssued && i > variantIssuedIdx && !/复盘|讲|重看/.test(txt)) {
              variantUserAnsweredAfter = true
            } else {
              reviewAsked = true
            }
          } else if (anyQMatches.length > 0) {
            activeFocusQ = anyQMatches[anyQMatches.length - 1]
          } else if (variantIssued && i > variantIssuedIdx && activeFocusQ === qNum) {
            variantUserAnsweredAfter = true
          }
        } else if (m.role === 'assistant') {
          const allCtrlMatches = [...txt.matchAll(/\[\[OBJ_(?:VARIANT_PASS|CLEARED):(\d+)\]\]/g)].map((x) => Number(x[1]))
          const hasForeignTag = allCtrlMatches.some((n) => n !== qNum)
          if (reviewAsked && activeFocusQ === qNum && !hasForeignTag) {
            reviewDone = true
          } else if (
            !hasForeignTag &&
            !variantAsked &&
            (activeFocusQ === null || activeFocusQ === qNum) &&
            qMentionRe.test(txt) &&
            !/^【?\s*变式/.test(txt.trim())
          ) {
            reviewDone = true
          }
          if (pendingVariantIssue && activeFocusQ === qNum && !hasForeignTag) {
            variantIssued = true
            variantIssuedIdx = i
            pendingVariantIssue = false
          }
          // 仅认显式结构化过关标记，移除宽松自然语言正则以防条件句（如“变式通过后才能解锁原题”）误放行
          if (variantTagRe.test(txt) || clearedTagRe.test(txt)) {
            variantPassed = true
          }
        }
      }
      return {
        reviewDone,
        variantIssued,
        variantPassed,
        answerUnlocked: Boolean(reviewDone && variantPassed),
      }
    }

    function getObjClearedMapForPaper(paperOrPv, allObjCleared = state.gesp8ObjCleared, allObjClearedAttempts = state.gesp8ObjClearedAttempts) {
      const pidStr = String(paperOrPv?.pid || '').trim()
      if (!pidStr) return {}
      const submissionKey = String(paperOrPv?.submissionKey || '').trim()
      const latestAt = String(paperOrPv?.latestAt || '').trim()
      const activeMap = {}
      const attemptBuckets =
        allObjClearedAttempts && typeof allObjClearedAttempts === 'object' && allObjClearedAttempts[pidStr] && typeof allObjClearedAttempts[pidStr] === 'object'
          ? allObjClearedAttempts[pidStr]
          : {}
      if (submissionKey && attemptBuckets[submissionKey] && typeof attemptBuckets[submissionKey] === 'object') {
        for (const [qid, ts] of Object.entries(attemptBuckets[submissionKey])) {
          if (ts) activeMap[String(qid)] = String(ts)
        }
      }
      const latestMs = latestAt ? Date.parse(latestAt) : NaN
      const legacyMap =
        allObjCleared && typeof allObjCleared === 'object' && allObjCleared[pidStr] && typeof allObjCleared[pidStr] === 'object'
          ? allObjCleared[pidStr]
          : {}
      for (const [qid, ts] of Object.entries(legacyMap)) {
        if (!ts) continue
        const tsMs = Date.parse(String(ts))
        if (Number.isFinite(latestMs)) {
          if (Number.isFinite(tsMs) && tsMs >= latestMs && !activeMap[String(qid)]) {
            activeMap[String(qid)] = String(ts)
          }
        } else if (!submissionKey && !activeMap[String(qid)]) {
          activeMap[String(qid)] = String(ts)
        }
      }
      return activeMap
    }

    function setObjWrongCleared(pid, qid, nextCleared, wrongQuestions = [], opts = {}) {
      const pidStr = String(pid || '').trim()
      const qNum = Number(qid)
      if (!pidStr || !Number.isInteger(qNum) || qNum <= 0) {
        return { changed: false, nextFocus: null, allCleared: false }
      }
      const submissionKey = String(opts.submissionKey || '').trim()
      const latestAt = String(opts.latestAt || '').trim()
      const manualKey = `${pidStr}#${submissionKey || 'latest'}#${qNum}`
      const prevAll = state.gesp8ObjCleared || {}
      const prevAttemptsAll = state.gesp8ObjClearedAttempts || {}
      const activeBefore = getObjClearedMapForPaper({ pid: pidStr, submissionKey, latestAt }, prevAll, prevAttemptsAll)
      const currentlyCleared = Boolean(activeBefore[String(qNum)])
      const wantCleared = Boolean(nextCleared)
      if (!wantCleared && opts.manual) {
        manuallyUnclearedKeys.add(manualKey)
      } else if (wantCleared) {
        manuallyUnclearedKeys.delete(manualKey)
      }
      if (currentlyCleared === wantCleared) {
        return { changed: false, nextFocus: null, allCleared: false }
      }
      const nowIso = new Date().toISOString()
      const nextAll = { ...prevAll }
      const nextAttemptsAll = { ...prevAttemptsAll }
      if (submissionKey) {
        const nextPidBuckets = { ...(nextAttemptsAll[pidStr] || {}) }
        const nextSubBucket = { ...(nextPidBuckets[submissionKey] || {}) }
        if (wantCleared) {
          nextSubBucket[String(qNum)] = nowIso
          nextPidBuckets[submissionKey] = nextSubBucket
        } else {
          delete nextSubBucket[String(qNum)]
          if (Object.keys(nextSubBucket).length > 0) nextPidBuckets[submissionKey] = nextSubBucket
          else delete nextPidBuckets[submissionKey]
        }
        if (Object.keys(nextPidBuckets).length > 0) nextAttemptsAll[pidStr] = nextPidBuckets
        else delete nextAttemptsAll[pidStr]
      } else {
        const prevPaper = { ...(prevAll[pidStr] || {}) }
        if (wantCleared) {
          prevPaper[String(qNum)] = nowIso
        } else {
          delete prevPaper[String(qNum)]
        }
        if (Object.keys(prevPaper).length > 0) nextAll[pidStr] = prevPaper
        else delete nextAll[pidStr]
      }

      const activeAfter = getObjClearedMapForPaper({ pid: pidStr, submissionKey, latestAt }, nextAll, nextAttemptsAll)
      let nextFocus = state.objFocusQid
      let remainingQ = null
      if (wantCleared && Array.isArray(wrongQuestions) && wrongQuestions.length > 0) {
        const idxNow = wrongQuestions.indexOf(qNum)
        const afterNow = idxNow >= 0 ? wrongQuestions.slice(idxNow + 1) : []
        const remaining =
          afterNow.find((q) => !activeAfter[String(q)]) ??
          wrongQuestions.find((q) => !activeAfter[String(q)])
        if (remaining !== undefined) {
          nextFocus = remaining
          remainingQ = remaining
        }
      }
      setState({
        gesp8ObjCleared: nextAll,
        gesp8ObjClearedAttempts: nextAttemptsAll,
        objFocusQid: nextFocus,
      })
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('oi_gesp8_obj_cleared_v1', JSON.stringify(nextAll))
        }
      } catch {
        // ignore storage quota
      }
      const dpEpoch = ++dailyPlanEpoch
      fetchJson(`${API}/quiz-progress`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          objClearedToggle: {
            pid: pidStr,
            qid: qNum,
            cleared: wantCleared,
            ...(submissionKey ? { submissionKey } : {}),
          },
        }),
      })
        .then((res) => {
          if (res?.dailyPlan) mergeDailyPlanResponse(res.dailyPlan, dpEpoch)
        })
        .catch((err) => {
          setState({ error: `保存错题清零状态失败：${err?.message || err}` })
        })
      return {
        changed: true,
        nextFocus: remainingQ,
        allCleared: Boolean(wantCleared && Array.isArray(wrongQuestions) && wrongQuestions.length > 0 && remainingQ === null),
      }
    }

    function toggleObjWrongCleared(pid, qid, wrongQuestions = [], paperOrPv = null) {
      const pidStr = String(pid || '').trim()
      const qNum = Number(qid)
      if (!pidStr || !Number.isInteger(qNum) || qNum <= 0) return
      const refObj = paperOrPv || { pid: pidStr }
      const clearedMap = getObjClearedMapForPaper(refObj)
      const currentlyCleared = Boolean(clearedMap[String(qNum)])
      setObjWrongCleared(pidStr, qNum, !currentlyCleared, wrongQuestions, {
        manual: true,
        submissionKey: refObj.submissionKey || '',
        latestAt: refObj.latestAt || '',
      })
    }

    function triggerObjQuestionReview(pv, qid) {
      const qNum = Number(qid)
      if (!pv || !Number.isInteger(qNum) || qNum <= 0) return null
      const pickedRaw = pv.wrongChoices?.[String(qNum)]
      const pickedLabel = pickedRaw ? formatObjChoiceLabel(qNum, pickedRaw) : ''
      const pickedNote = pickedLabel ? `，我当时选了 ${pickedLabel}` : ''
      return sendAgyMessage(
        `教练，我现在想专门过【${pv.title}】的第 ${qNum} 题${pickedNote}。请只围绕第 ${qNum} 题带我慢放推演：先用六年级小数字或 3 行小例子让我看清为什么我选的思路不对（第 1 关只拆透错因，先别问我原题选哪个选项字母，避免后面第 3 关重复答一遍！拆透后立刻出 1 道同考点小变式考我，变式过关后再让我去上方一次选定原题答案）！`,
        {
          subMode: 'gesp8-obj-review',
          displayText: `🩺 请带我慢放复盘第 ${qNum} 题${pickedNote}`,
        },
      )
    }

    function scheduleObjAutoNext(nextAutoQ, finishedChatId, finishedPid) {
      const targetQ = Number(nextAutoQ)
      if (!Number.isInteger(targetQ) || targetQ <= 0 || !finishedChatId || !finishedPid) return
      setTimeout(() => {
        const curChat = state.agyChat
        const curPv = state.problemPreview
        const curCleared = curPv ? getObjClearedMapForPaper(curPv) : {}
        if (
          !curChat?.open ||
          curChat.sending ||
          curChat.mode === 'parent' ||
          curChat.chatId !== finishedChatId ||
          curChat.subMode !== 'gesp8-obj-review' ||
          curPv?.pid !== finishedPid ||
          state.objAutoStartNext === false ||
          curCleared[String(targetQ)] ||
          computeObjQuestionGate(curChat.messages || [], targetQ, {
            submissionKey: curPv?.submissionKey || '',
            latestAt: curPv?.latestAt || '',
          }).reviewDone
        ) {
          return
        }
        void triggerObjQuestionReview(curPv, targetQ)
      }, 60)
    }

    function syncObjClearedFromMessages(messages, pv, opts = {}) {
      if (!pv?.isObjective || !pv?.pid || pv?.wrongDetailPending) return { clearedQids: [], nextAutoQ: null }
      const msgs = Array.isArray(messages) ? messages : []
      const allowReapply = Boolean(opts.allowReapply)
      const isLiveReply = Boolean(opts.isLiveReply)
      // 严防重开旧交卷的复盘会话误把新交卷的再错题自动清零
      if (!isLiveReply && pv.latestAt) {
        const latestMs = Date.parse(String(pv.latestAt))
        const chatTs = opts.chatUpdatedAt || state.agyChat?.updatedAt || ''
        const chatMs = chatTs ? Date.parse(String(chatTs)) : NaN
        if (Number.isFinite(latestMs) && (!Number.isFinite(chatMs) || chatMs < latestMs)) {
          return { clearedQids: [], nextAutoQ: null }
        }
      }
      const wrongSet = new Set((Array.isArray(pv.wrongQuestions) ? pv.wrongQuestions : []).map((x) => Number(x)))
      const clearedQids = []
      let lastNextFocus = null
      const subKey = String(pv.submissionKey || '').trim()
      const msgCutoffMs = !isLiveReply && pv.latestAt ? Date.parse(String(pv.latestAt)) : NaN
      for (const m of msgs) {
        if (!m || m.role !== 'assistant' || m.streaming) continue
        if (subKey && m.submissionKey && String(m.submissionKey).trim() !== subKey) continue
        if (!isLiveReply && !m.submissionKey && (subKey || Number.isFinite(msgCutoffMs))) {
          const mMs = m.ts ? Date.parse(String(m.ts)) : NaN
          if (!Number.isFinite(msgCutoffMs) || !Number.isFinite(mMs) || mMs < msgCutoffMs) continue
        }
        const matches = String(m.text || '').matchAll(/\[\[OBJ_CLEARED:(\d+)\]\]/g)
        for (const match of matches) {
          const qNum = Number(match[1])
          if (wrongSet.size > 0 && !wrongSet.has(qNum)) continue
          if (!allowReapply && manuallyUnclearedKeys.has(`${pv.pid}#${subKey || 'latest'}#${qNum}`)) continue
          const res = setObjWrongCleared(pv.pid, qNum, true, pv.wrongQuestions || [], {
            submissionKey: subKey,
            latestAt: pv.latestAt || '',
          })
          if (res?.changed) {
            clearedQids.push(qNum)
            lastNextFocus = res.nextFocus
          }
        }
      }
      let nextAutoQ = null
      if (
        opts.allowAutoNext &&
        clearedQids.length > 0 &&
        lastNextFocus !== null &&
        state.objAutoStartNext !== false &&
        state.agyChat?.mode !== 'parent' &&
        state.agyChat?.subMode === 'gesp8-obj-review' &&
        !computeObjQuestionGate(state.agyChat?.messages || [], lastNextFocus, {
          submissionKey: pv?.submissionKey || '',
          latestAt: pv?.latestAt || '',
        }).reviewDone
      ) {
        nextAutoQ = lastNextFocus
      }
      return { clearedQids, nextAutoQ }
    }

    async function updateRetestRecord(retestId, nextStatus, opts = {}) {
      const id = String(retestId || '').trim()
      if (!id) return
      const evidence = opts.evidence || (nextStatus === 'passed' ? 'self_report' : '')
      const track = String(opts.track || '').trim().toLowerCase()
      let pinHeader = {}
      if (evidence === 'parent_verified' && !state.data?.isWindows) {
        const pin = ensureParentPin('确认独立复测通过，请输入家长口令：')
        if (!pin) return
        pinHeader = { 'x-oi-parent-pin': pin }
      }
      const prevAll = state.retestRecords || {}
      const nextAll = { ...prevAll }
      if (nextStatus === 'pending') {
        delete nextAll[id]
      } else {
        nextAll[id] = {
          status: nextStatus,
          ts: new Date().toISOString(),
          ...(evidence ? { evidence } : {}),
          ...(track ? { track } : {}),
        }
      }
      setState({ retestRecords: nextAll, error: null })
      try {
        await fetchJson(`${API}/quiz-progress`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', ...pinHeader },
          body: JSON.stringify({
            retestUpdate: {
              id,
              status: nextStatus,
              ...(evidence ? { evidence } : {}),
              ...(track ? { track } : {}),
            },
          }),
        })
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('oi_retest_records_v1', JSON.stringify(nextAll))
          }
        } catch {
          // ignore storage quota
        }
        await loadOverview()
        if (nextStatus === 'passed' && evidence === 'parent_verified') {
          setState({ notice: { text: '已确认独立复测通过！' } })
        }
      } catch (err) {
        if (evidence === 'parent_verified' && /鉴权|口令|403/.test(String(err?.message || ''))) {
          activeParentPin = ''
        }
        setState({ retestRecords: prevAll, error: err?.message || '更新复测状态失败' })
      }
    }

    async function runMockSessionAction(payload, successMsg = '') {
      setState({ busy: 'mock:session', error: null })
      try {
        await fetchJson(`${API}/quiz-progress`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ mockSessionAction: payload }),
        })
        await loadOverview()
        if (successMsg) setState({ notice: { text: successMsg } })
        return true
      } catch (err) {
        setState({ error: err?.message || '更新本场模考状态失败' })
        return false
      } finally {
        setState({ busy: null })
      }
    }

    function getGeoQuadDraft(card) {
      if (!card?.id) return { points: [], input: '', direction: '', exprIdx: null }
      const local = state.geoQuadDrafts?.[card.id]
      const base = card.draft || {}
      return {
        points: Array.isArray(local?.points) ? local.points : Array.isArray(base.points) ? base.points : [],
        input: local?.input !== undefined ? String(local.input) : String(base.input || ''),
        direction: local?.direction !== undefined ? String(local.direction) : String(base.direction || ''),
        exprIdx: local?.exprIdx !== undefined ? local.exprIdx : base.exprIdx ?? null,
      }
    }

    function updateGeoQuadDraft(cardId, patch) {
      const id = String(cardId || '').trim()
      if (!id) return
      const cur = state.geoQuadDrafts?.[id] || {}
      setState({
        geoQuadDrafts: {
          ...(state.geoQuadDrafts || {}),
          [id]: { ...cur, ...patch },
        },
      })
    }

    function toggleGeoGridPoint(card, gx, gy) {
      if (!card?.id) return
      const draft = getGeoQuadDraft(card)
      const pts = Array.isArray(draft.points) ? [...draft.points] : []
      if (card.grid?.drawStyle === 'segment') {
        if (pts.length >= 2) {
          updateGeoQuadDraft(card.id, { points: [{ x: gx, y: gy }] })
        } else if (pts.length === 1 && pts[0].x === gx && pts[0].y === gy) {
          updateGeoQuadDraft(card.id, { points: [] })
        } else {
          updateGeoQuadDraft(card.id, { points: [...pts, { x: gx, y: gy }] })
        }
        return
      }
      const last = pts[pts.length - 1]
      if (last && last.x === gx && last.y === gy) {
        pts.pop()
      } else if (pts.length < 24) {
        pts.push({ x: gx, y: gy })
      }
      updateGeoQuadDraft(card.id, { points: pts })
    }

    async function submitGeoQuadCard(card, scope = 'pilot', opts = {}) {
      if (!card?.id || state.geoQuadBusy) return
      const draft = getGeoQuadDraft(card)
      const dpEpoch = ++dailyPlanEpoch
      setState({ geoQuadBusy: card.id, error: null })
      try {
        const res = await fetchJson(`${API}/geo-quad`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            action: 'submit',
            cardId: card.id,
            scope,
            rawInput: draft.input,
            direction: draft.direction,
            exprIdx: draft.exprIdx,
            stuckCalc: Boolean(opts.stuckCalc),
            draft,
          }),
        })
        setState({
          geoQuadBusy: '',
          geoQuadFeedback: {
            ...(state.geoQuadFeedback || {}),
            [card.id]: {
              correct: Boolean(res.correct),
              errorType: res.errorType || '',
              diagnosticHint: res.diagnosticHint || '',
              explanation: res.explanation || '',
            },
          },
          ...(state.data && (res.geoQuad || res.dailyPlan)
            ? {
                data: {
                  ...state.data,
                  ...(res.geoQuad ? { geoQuad: res.geoQuad } : {}),
                  ...(res.dailyPlan && dpEpoch === dailyPlanEpoch ? { dailyPlan: res.dailyPlan } : {}),
                },
              }
            : {}),
        })
      } catch (err) {
        setState({ geoQuadBusy: '', error: err?.message || '提交几何卡片失败' })
      }
    }

    function findGeoQuadCardById(geoQuadData, cardId) {
      const target = String(cardId || '').trim()
      if (!target || !geoQuadData) return null
      for (const [scope, list] of [
        ['pilot', Array.isArray(geoQuadData.pilotCards) ? geoQuadData.pilotCards : []],
        ['retest', Array.isArray(geoQuadData.retestCards) ? geoQuadData.retestCards : []],
      ]) {
        const hit = list.find((c) => c && c.id === target)
        if (hit) return { card: hit, scope }
      }
      return null
    }

    function buildGeoQuadPreviewDoc(card, draft = null) {
      if (!card || !card.id) return null
      const pts = Array.isArray(card.grid?.points) ? card.grid.points : []
      const ptLine = pts.length > 0 ? pts.map((p) => `${p.label}(${p.x}, ${p.y})`).join('　→　') : ''
      const opts = Array.isArray(card.exprOptions) ? card.exprOptions : []
      const lines = [
        `### 📐 看图读式 · 第 ${card.order} 题｜${card.title}`,
        '',
        card.prompt || '',
      ]
      if (ptLine) {
        lines.push('', `**图中关键点坐标**：${ptLine}`)
      }
      if (opts.length > 0) {
        lines.push('', '**待选算式**：', ...opts.map((opt, idx) => `- 选项 ${idx + 1}：\`${opt}\``))
      }
      if (draft && (draft.input || draft.direction)) {
        const dirText = draft.direction === 'down' ? '下降（−）' : draft.direction === 'up' ? '上升（+）' : ''
        lines.push(
          '',
          `> 📝 你刚才的草稿：${[dirText, draft.input ? `数值 \`${draft.input}\`` : ''].filter(Boolean).join(' · ')}（想清楚后点左上角「↩ 返回原图继续作答」提交即可）`,
        )
      }
      return {
        pid: card.id,
        platform: '看图读式',
        title: `第 ${card.order} 题 · ${card.title}`,
        geoQuadCard: card,
        geoQuadDraft: draft || { points: [] },
        statement: lines.join('\n'),
      }
    }

    async function launchGeoQuadCoach(card, scope = 'pilot') {
      if (!card?.id) return
      const draft = getGeoQuadDraft(card)
      const fb = state.geoQuadFeedback?.[card.id] || null
      try {
        const res = await fetchJson(`${API}/geo-quad`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            action: 'mark_coach_help',
            cardId: card.id,
            scope,
            draft,
          }),
        })
        if (res?.geoQuad && state.data) {
          setState({ data: { ...state.data, geoQuad: res.geoQuad } })
        }
      } catch {
        // non-blocking
      }
      const errNote = fb && !fb.correct && draft.input ? `（我刚才填的是 ${draft.input}${draft.direction ? `，方向选了${draft.direction === 'down' ? '下降' : '上升'}` : ''}）` : ''
      return launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'geo-quad-drill',
        geoQuadCardId: card.id,
        title: `看图读式 · 第 ${card.order} 题`,
        displayText: `📐 请带我看看这道「看图读式」第 ${card.order} 题${errNote}`,
        skipProblemContext: true,
        inlinePreview: buildGeoQuadPreviewDoc(card, draft),
        autoOpenPreview: true,
        returnNav: state.data?.gesp8?.summary?.examPassed
          ? {
              tab: 'combinatorics',
              mathSubTab: 'geo',
              openGeoQuad: true,
              geoQuadScope: scope,
              geoQuadCardId: card.id,
              label: '↩ 返回数学短练继续作答',
            }
          : {
              tab: 'gesp8',
              gesp8SubTab: 'objective',
              openGeoQuad: true,
              geoQuadScope: scope,
              geoQuadCardId: card.id,
              label: '↩ 返回原图继续作答',
            },
        prompt: `教练，我在「看图读式」第 ${card.order} 题卡住了${errNote}。请按单动作追问带我回到图形看清题目要算哪个量，千万别直接告诉我答案数字或选项字母！`,
      })
    }

    function renderGeoGridSvg(card, draft, onPointClick) {
      const g = card?.grid
      if (!g) return null
      const xMin = Number(g.xMin ?? 0)
      const xMax = Number(g.xMax ?? 6)
      const yMin = Number(g.yMin ?? 0)
      const yMax = Number(g.yMax ?? 6)
      const cols = Math.max(1, xMax - xMin)
      const rows = Math.max(1, yMax - yMin)
      const maxSpan = Math.max(cols, rows)
      const cell = maxSpan > 10 ? 22 : maxSpan > 7 ? 28 : 38
      const padL = 36
      const padR = 24
      const padT = 22
      const padB = 34
      const width = padL + cols * cell + padR
      const height = padT + rows * cell + padB
      const toX = (x) => padL + (x - xMin) * cell
      const toY = (y) => padT + (yMax - y) * cell

      const gridLines = []
      for (let x = xMin; x <= xMax; x++) {
        const px = toX(x)
        const isOrigin = x === 0
        gridLines.push(
          h('line', {
            key: `vx-${x}`,
            x1: px,
            y1: padT,
            x2: px,
            y2: padT + rows * cell,
            stroke: isOrigin ? C.text : C.border,
            strokeWidth: isOrigin ? 1.6 : 1,
            strokeOpacity: isOrigin ? 0.65 : 0.75,
          }),
        )
        gridLines.push(
          h(
            'text',
            {
              key: `tx-${x}`,
              x: px,
              y: padT + rows * cell + 16,
              textAnchor: 'middle',
              fontSize: 11,
              fill: C.sub,
            },
            String(x),
          ),
        )
      }
      for (let y = yMin; y <= yMax; y++) {
        const py = toY(y)
        const isOrigin = y === 0
        gridLines.push(
          h('line', {
            key: `hy-${y}`,
            x1: padL,
            y1: py,
            x2: padL + cols * cell,
            y2: py,
            stroke: isOrigin ? C.text : C.border,
            strokeWidth: isOrigin ? 1.6 : 1,
            strokeOpacity: isOrigin ? 0.65 : 0.75,
          }),
        )
        gridLines.push(
          h(
            'text',
            {
              key: `ty-${y}`,
              x: padL - 10,
              y: py + 4,
              textAnchor: 'end',
              fontSize: 11,
              fill: C.sub,
            },
            String(y),
          ),
        )
      }

      const overlays = []
      if (g.fixedSegment) {
        const fsSeg = g.fixedSegment
        overlays.push(
          h('line', {
            key: 'fixed-seg',
            x1: toX(fsSeg.x1),
            y1: toY(fsSeg.y1),
            x2: toX(fsSeg.x2),
            y2: toY(fsSeg.y2),
            stroke: C.accent,
            strokeWidth: 2.6,
          }),
        )
      }
      const pts = Array.isArray(draft?.points) ? draft.points : []
      if (pts.length >= 2) {
        overlays.push(
          h('polyline', {
            key: 'draft-poly',
            fill: 'none',
            stroke: g.drawStyle === 'segment' ? C.ok : C.warn,
            strokeWidth: 2.8,
            strokeDasharray: g.drawStyle === 'segment' ? 'none' : '6 4',
            points: pts.map((p) => `${toX(p.x)},${toY(p.y)}`).join(' '),
          }),
        )
      }
      for (let i = 0; i < pts.length; i++) {
        overlays.push(
          h('circle', {
            key: `dp-${i}`,
            cx: toX(pts[i].x),
            cy: toY(pts[i].y),
            r: 4,
            fill: g.drawStyle === 'segment' ? C.ok : C.warn,
          }),
        )
      }

      const hitDots = []
      if (g.drawStyle !== 'slope' && typeof onPointClick === 'function') {
        for (let x = xMin; x <= xMax; x++) {
          for (let y = yMin; y <= yMax; y++) {
            hitDots.push(
              h('circle', {
                key: `hit-${x}-${y}`,
                cx: toX(x),
                cy: toY(y),
                r: Math.max(7, Math.floor(cell * 0.3)),
                fill: 'transparent',
                style: { cursor: 'pointer' },
                onClick: () => onPointClick(x, y),
              }),
            )
          }
        }
      }

      const markers = (Array.isArray(g.points) ? g.points : []).map((pt) => {
        const cx = toX(pt.x)
        const cy = toY(pt.y)
        const isStart = pt.role === 'start'
        const labelY = cy - 11 < 14 ? cy + 18 : cy - 11
        return h(
          'g',
          { key: `mk-${pt.label}`, style: { pointerEvents: 'none' } },
          isStart
            ? h('circle', { cx, cy, r: 6.5, fill: C.accent, stroke: C.base, strokeWidth: 2 })
            : h('rect', {
                x: cx - 5.5,
                y: cy - 5.5,
                width: 11,
                height: 11,
                transform: `rotate(45 ${cx} ${cy})`,
                fill: C.ok,
                stroke: C.base,
                strokeWidth: 2,
              }),
          h(
            'text',
            {
              x: cx,
              y: labelY,
              textAnchor: 'middle',
              fontSize: 12,
              fontWeight: 800,
              fill: isStart ? C.accent : C.ok,
            },
            `${pt.label}(${pt.x}, ${pt.y})`,
          ),
        )
      })

      return h(
        'div',
        { style: { display: 'grid', gap: 6, justifyItems: 'start' } },
        h(
          'svg',
          {
            width,
            height,
            viewBox: `0 0 ${width} ${height}`,
            style: {
              maxWidth: '100%',
              height: 'auto',
              background: C.base,
              border: `1px solid ${C.border}`,
              borderRadius: 10,
              userSelect: 'none',
            },
          },
          ...gridLines,
          ...overlays,
          ...hitDots,
          ...markers,
          h('text', { x: padL + cols * cell + 8, y: padT + rows * cell + 4, fontSize: 11, fontWeight: 700, fill: C.sub }, 'x'),
          h('text', { x: padL - 6, y: padT - 8, fontSize: 11, fontWeight: 700, fill: C.sub }, 'y'),
        ),
        h(
          'div',
          { style: { display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', fontSize: 11.5, color: C.sub } },
          h('span', null, `📏 ${g.unitText || '1 格 = 1 单位（1:1 比例）'}`),
          ...(Array.isArray(g.points)
            ? g.points.map((pt) =>
                h(
                  'span',
                  { key: `lg-${pt.label}`, style: { fontWeight: 700, color: pt.role === 'start' ? C.accent : C.ok } },
                  `${pt.role === 'start' ? '●' : '◆'} ${pt.tag || `${pt.label}(${pt.x},${pt.y})`}`,
                ),
              )
            : []),
        ),
      )
    }

    function recordHabitCheck(habitId, action = 'check') {
      const id = String(habitId || '').trim()
      if (!id) return
      const act = action === 'reset' ? 'reset' : 'check'
      const nowIso = new Date().toISOString()
      const nextChecks = { ...(state.habitChecks || {}) }
      if (act === 'reset') {
        delete nextChecks[id]
      } else {
        const prevCnt = Number(nextChecks[id]?.count || state.data?.codingHabits?.items?.find((x) => x.id === id)?.checkCount || 0) || 0
        nextChecks[id] = { count: Math.min(999, prevCnt + 1), lastCheckedAt: nowIso }
      }
      let nextData = state.data
      if (nextData?.codingHabits && Array.isArray(nextData.codingHabits.items)) {
        let checkedTotal = 0
        const nextItems = nextData.codingHabits.items.map((it) => {
          const chk = nextChecks[it.id]
          const checkCount = act === 'reset' && it.id === id ? 0 : Number(chk?.count ?? it.checkCount ?? 0) || 0
          const lastCheckedAt = act === 'reset' && it.id === id ? '' : chk?.lastCheckedAt || it.lastCheckedAt || ''
          if (checkCount > 0) checkedTotal++
          return { ...it, checkCount, lastCheckedAt }
        })
        nextData = {
          ...nextData,
          codingHabits: {
            ...nextData.codingHabits,
            items: nextItems,
            checkedTotal,
          },
        }
      }
      setState({ habitChecks: nextChecks, ...(nextData !== state.data ? { data: nextData } : {}) })
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('oi_habit_checks_v1', JSON.stringify(nextChecks))
        }
      } catch {
        // ignore storage quota
      }
      fetchJson(`${API}/quiz-progress`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ habitCheck: { id, action: act } }),
      }).catch(() => {})
    }

    function updateDailyModelingRecord(cardId, nextStatus) {
      const id = String(cardId || '').trim()
      if (!id) return
      const stVal = nextStatus === 'passed' || nextStatus === 'paused' ? nextStatus : 'reset'
      const localDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
      const nowIso = new Date().toISOString()
      const nextMap = { ...(state.dailyModelingRecords || {}) }
      if (stVal === 'reset') {
        delete nextMap[id]
      } else {
        nextMap[id] = { status: stVal, date: localDate, ts: nowIso }
      }
      let nextData = state.data
      if (nextData?.dailyModeling && Array.isArray(nextData.dailyModeling.items)) {
        let passedCount = 0
        let pausedCount = 0
        const passedDates = new Set()
        const nextItems = nextData.dailyModeling.items.map((it) => {
          const rec = nextMap[it.id]
          const status = rec?.status === 'passed' || rec?.status === 'paused' ? rec.status : 'pending'
          const date = rec?.date || it.date || ''
          if (status === 'passed') {
            passedCount++
            if (date) passedDates.add(date)
          } else if (status === 'paused') {
            pausedCount++
          }
          return { ...it, status, date, ts: rec?.ts || it.ts || '' }
        })
        const todayPassed = passedDates.has(localDate)
        const shiftDateStr = (baseStr, delta) => {
          const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(baseStr)
          if (!m) return localDate
          const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + delta)
          return new Date(dt.getTime() - dt.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
        }
        const yestDate = shiftDateStr(localDate, -1)
        let streakDays = 0
        let curDate = todayPassed ? localDate : passedDates.has(yestDate) ? yestDate : ''
        while (curDate && passedDates.has(curDate) && streakDays < 3650) {
          streakDays++
          curDate = shiftDateStr(curDate, -1)
        }
        const nextRec = nextItems.find((it) => it.status !== 'passed') || nextItems[0] || null
        nextData = {
          ...nextData,
          dailyModeling: {
            ...nextData.dailyModeling,
            items: nextItems,
            passedCount,
            pausedCount,
            todayPassed,
            streakDays,
            recommendedId: nextRec ? nextRec.id : null,
          },
        }
      }
      setState({
        dailyModelingRecords: nextMap,
        ...(nextData !== state.data ? { data: nextData } : {}),
        ...(stVal === 'passed'
          ? { notice: { text: '⭐ 每日 5 分钟建模打卡过关！防蒙验真通过，今日星星已点亮！' } }
          : stVal === 'paused'
            ? { notice: { text: '⏸️ 已记录先留白，明天花 2 分钟回看小表再接着推！' } }
            : {}),
      })
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('oi_daily_modeling_v1', JSON.stringify(nextMap))
        }
      } catch {
        // ignore storage quota
      }
      const dpEpoch = ++dailyPlanEpoch
      fetchJson(`${API}/quiz-progress`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ dailyModelingUpdate: { id, status: stVal } }),
      })
        .then((res) => {
          if (res?.dailyPlan) mergeDailyPlanResponse(res.dailyPlan, dpEpoch)
        })
        .catch(() => {})
    }

    const consumedDailyPassEvents = new Set()

    function syncDailyModelingPassFromMessages(messages) {
      if (state.agyChat?.subMode !== 'daily-modeling') return
      const activeCardId = String(state.agyChat?.dailyModelingId || '').trim()
      if (!activeCardId) return
      const chatId = String(state.agyChat?.chatId || '')
      const localDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
      const msgs = Array.isArray(messages) ? messages : []
      for (let idx = 0; idx < msgs.length; idx++) {
        const m = msgs[idx]
        if (!m || m.role !== 'assistant' || m.streaming) continue
        // 防止次日重放历史过关消息重复点亮今日打卡：若消息自带历史时间戳且非今天，直接跳过
        if (m.ts) {
          const parsedMs = Date.parse(String(m.ts))
          if (Number.isFinite(parsedMs)) {
            const msgLocalDate = new Date(parsedMs - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
            if (msgLocalDate !== localDate) continue
          }
        }
        const matches = String(m.text || '').matchAll(/\[\[MODEL_PASS:([a-z0-9_-]+)\]\]/gi)
        for (const match of matches) {
          const cid = String(match[1] || '').trim()
          if (!cid || cid.toLowerCase() !== activeCardId.toLowerCase()) continue
          const evtKey = `${chatId}::${activeCardId}::${m.ts || idx}::${String(m.text || '').length}`
          if (consumedDailyPassEvents.has(evtKey)) continue
          consumedDailyPassEvents.add(evtKey)
          const existingRec = state.dailyModelingRecords?.[activeCardId]
          if (existingRec?.status === 'passed' && existingRec?.date === localDate) continue
          updateDailyModelingRecord(activeCardId, 'passed')
        }
      }
    }

    function findComboQuestionById(comboData, qid) {
      if (!comboData || !qid) return null
      for (const s of Array.isArray(comboData.stages) ? comboData.stages : []) {
        for (const q of Array.isArray(s?.questions) ? s.questions : []) {
          if (q && q.id === qid) return { scope: 'practice', stageId: s.id, stageTitle: s.title, q }
        }
      }
      const eqs = Array.isArray(comboData.exam?.questions) ? comboData.exam.questions : []
      const stageMap = new Map((Array.isArray(comboData.stages) ? comboData.stages : []).map((s) => [s.id, s.title]))
      for (const q of eqs) {
        if (q && q.id === qid) return { scope: 'exam', stageId: q.stageId, stageTitle: stageMap.get(q.stageId) || '综合测', q }
      }
      return null
    }

    function buildComboPreviewDoc(q, stageTitle = '', pickedIdx = undefined) {
      if (!q || !q.id) return null
      const wrongLine =
        Number.isInteger(pickedIdx) && pickedIdx >= 0 && q.options?.[pickedIdx]
          ? `\n> 你刚才选的选项：**${q.options[pickedIdx]}**\n`
          : ''
      return {
        pid: q.id,
        platform: '排列组合特训',
        title: `${stageTitle ? `${stageTitle} · ` : ''}${q.id}`,
        statement: [
          q.stem,
          '',
          ...(Array.isArray(q.options) ? q.options.map((o) => `- ${o}`) : []),
          wrongLine,
        ].join('\n'),
      }
    }

    function syncComboUnlockFromMessages(messages, unlockedIdFromRes = '') {
      if (state.agyChat?.subMode !== 'combo-lab-drill') return
      const targetId = String(unlockedIdFromRes || state.agyChat?.comboLabId || '').trim()
      if (!targetId) return
      let unlockedHit = Boolean(unlockedIdFromRes)
      if (!unlockedHit) {
        const msgs = Array.isArray(messages) ? messages : []
        for (const m of msgs) {
          if (!m || m.role !== 'assistant' || m.streaming) continue
          const matches = String(m.text || '').matchAll(/\[\[COMBO_UNLOCK:([a-z0-9_-]+)\]\]/gi)
          for (const match of matches) {
            if (String(match[1] || '').trim().toLowerCase() === targetId.toLowerCase()) {
              unlockedHit = true
              break
            }
          }
          if (unlockedHit) break
        }
      }
      if (!unlockedHit) return
      void loadOverview()
      setState({
        notice: { text: '🔓 变式已过关！本题已自动解锁，点左上角「↩ 返回排列组合」即可重新选答！' },
      })
    }

    async function answerCombinatoricsPractice(qid, pickedIdx) {
      if (!qid || state.comboBusyQid) return
      const dpEpoch = ++dailyPlanEpoch
      setState({ comboBusyQid: qid, error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/combinatorics`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'answer', qid, pickedIdx }),
        })
        setState({
          comboBusyQid: '',
          ...(res.combinatorics || (res.dailyPlan && dpEpoch === dailyPlanEpoch)
            ? {
                data: {
                  ...(state.data || {}),
                  ...(res.combinatorics ? { combinatorics: res.combinatorics } : {}),
                  ...(res.dailyPlan && dpEpoch === dailyPlanEpoch ? { dailyPlan: res.dailyPlan } : {}),
                },
              }
            : {}),
          notice: res.correct
            ? { text: '✅ 稳准狠！本题已过关！' }
            : { text: '🔒 答错已锁定！请点下方「🩺 让教练带我拆透这题」过 1 道小变式自动解锁重选！' },
        })
      } catch (err) {
        setState({
          comboBusyQid: '',
          error: err?.message || String(err),
        })
      }
    }

    async function submitCombinatoricsExam() {
      const exam = state.data?.combinatorics?.exam
      const questions = Array.isArray(exam?.questions) ? exam.questions : []
      const draft = state.comboExamDraft || {}
      if (questions.length === 0) return
      if (questions.some((q) => !Number.isInteger(draft[q.id]))) {
        setState({ error: `请先完成全部 ${questions.length} 道闭卷题再统一交卷！` })
        return
      }
      const dpEpoch = ++dailyPlanEpoch
      setState({ busy: 'combo-exam', error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/combinatorics`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'exam-submit', answers: draft }),
        })
        const r = res.result
        setState({
          busy: null,
          comboExamActive: false,
          comboExamDraft: {},
          ...(res.combinatorics || (res.dailyPlan && dpEpoch === dailyPlanEpoch)
            ? {
                data: {
                  ...(state.data || {}),
                  ...(res.combinatorics ? { combinatorics: res.combinatorics } : {}),
                  ...(res.dailyPlan && dpEpoch === dailyPlanEpoch ? { dailyPlan: res.dailyPlan } : {}),
                },
              }
            : {}),
          notice: {
            text: r?.passed
              ? `🎉 闭卷综合测拿到 ${r.score}/${r.total} 分，正式通关排列组合！`
              : `本次闭卷综合测得分 ${r?.score ?? 0}/${r?.total ?? questions.length}（目标 ≥ ${r?.passScore ?? 10}），可针对薄弱关与错题逐个拆透再战！`,
          },
        })
      } catch (err) {
        setState({ busy: null, error: err?.message || String(err) })
      }
    }

    function launchCombinatoricsConcept(stage) {
      if (!stage || !stage.conceptPrompt) return
      const stageTag = String(stage.title || '').split('·')[0].trim()
      void launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'concept-learn',
        title: `听课讲透 · ${stage.title}`,
        displayText: `老师，我想先从大白话把【${stage.title}】彻底听懂！`,
        previewQuery: '',
        skipProblemContext: true,
        returnNav: {
          tab: 'combinatorics',
          comboStageId: stage.id || state.comboStageId || 's1',
          closeChat: true,
          label: stageTag ? `↩ 返回排列组合（${stageTag}）` : '↩ 返回排列组合',
        },
        prompt: stage.conceptPrompt,
      })
    }

    function launchCombinatoricsDrill(q, stageTitle = '', pickedIdx = undefined) {
      if (!q || !q.id) return
      const hasPicked = Number.isInteger(pickedIdx) && pickedIdx >= 0 && q.options?.[pickedIdx]
      const pickedText = hasPicked ? q.options[pickedIdx] : ''
      const previewDoc = buildComboPreviewDoc(q, stageTitle, pickedIdx)
      const stageMatch = /第\s*([1-6])\s*关/.exec(String(stageTitle || ''))
      const resolvedStageId = stageMatch ? `s${stageMatch[1]}` : state.comboStageId || 's1'
      void launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'combo-lab-drill',
        comboLabId: q.id,
        title: `排列组合 · ${stageTitle || q.id}`,
        displayText: hasPicked
          ? `这题我错选了「${pickedText}」，请先用小数字带我看清错因，再出一道同考点小变式帮我解锁！`
          : `这道排列组合题我有点没把握，请用小数字带我拆透再出一道小变式验真！`,
        previewQuery: '',
        skipProblemContext: true,
        inlinePreview: previewDoc,
        autoOpenPreview: true,
        returnNav: {
          tab: 'combinatorics',
          comboStageId: resolvedStageId,
          closeChat: true,
          label: stageMatch ? `↩ 返回排列组合（第 ${stageMatch[1]} 关）` : '↩ 返回排列组合',
        },
        prompt: [
          `教练，我在做排列组合练习题【${q.id}】：`,
          `- 题干：${q.stem}`,
          `- 选项：${q.options.join(' | ')}`,
          hasPicked ? `- 我刚才错选了：${pickedText}` : '',
          '请按【两关自动解锁】带我过这题：先在第 1 关用极小数字（如 N = 2~4）帮我看清错因规则（不要直接报答案，也别提前问我原题选哪个字母）；等我懂了就出第 2 关同考点小变式考我，我独立答对变式后附上 [[COMBO_UNLOCK:' + q.id + ']] 帮我解锁重选！',
        ]
          .filter(Boolean)
          .join('\n'),
      })
    }

    function persistSymbolPlacards(nextMap) {
      setState({ symbolPlacards: nextMap })
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('oi_symbol_placards_v1', JSON.stringify(nextMap))
        }
      } catch {
        // ignore storage quota
      }
    }

    function addSymbolPlacard(scopeKey) {
      const sym = String(state.placardSymDraft || '').trim().slice(0, 24)
      const mean = String(state.placardMeanDraft || '').trim().slice(0, 40)
      const unit = String(state.placardUnitDraft || '格').trim().slice(0, 12)
      if (!sym || !mean) {
        setState({ error: '请填写变量字母和它代表的中文含义（如 f[i] / 最短耗时）' })
        return
      }
      const key = String(scopeKey || '_default')
      const curList = Array.isArray(state.symbolPlacards?.[key]) ? state.symbolPlacards[key] : []
      const nextList = [...curList.filter((x) => x.sym !== sym), { sym, meaning: mean, unit }].slice(-12)
      persistSymbolPlacards({ ...(state.symbolPlacards || {}), [key]: nextList })
      setState({ placardSymDraft: '', placardMeanDraft: '', error: null })
    }

    function removeSymbolPlacard(scopeKey, sym) {
      const key = String(scopeKey || '_default')
      const curList = Array.isArray(state.symbolPlacards?.[key]) ? state.symbolPlacards[key] : []
      const nextList = curList.filter((x) => x.sym !== sym)
      const nextMap = { ...(state.symbolPlacards || {}) }
      if (nextList.length > 0) nextMap[key] = nextList
      else delete nextMap[key]
      persistSymbolPlacards(nextMap)
    }

    async function runStaticCheck(initialCode = '') {
      const reqSeq = ++staticCheckSeq
      const codeStr = String(initialCode || '')
      setState({
        staticCheckModal: {
          code: codeStr,
          traps: null,
          loading: Boolean(codeStr.trim()),
          checkedChars: 0,
        },
        error: null,
      })
      if (!codeStr.trim()) return
      try {
        const res = await fetchJson(`${API}/static-check`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ code: codeStr }),
        })
        if (reqSeq !== staticCheckSeq || !state.staticCheckModal || state.staticCheckModal.code !== codeStr) return
        setState({
          staticCheckModal: {
            ...state.staticCheckModal,
            traps: Array.isArray(res.traps) ? res.traps : [],
            loading: false,
            checkedChars: res.checkedChars || codeStr.length,
          },
        })
      } catch (err) {
        if (reqSeq !== staticCheckSeq || !state.staticCheckModal || state.staticCheckModal.code !== codeStr) return
        setState({
          staticCheckModal: {
            ...state.staticCheckModal,
            traps: null,
            loading: false,
            error: err?.message || String(err),
          },
        })
      }
    }

    async function manageStudyFolder(action, payload = {}) {
      setState({ busy: `study:${action}`, error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/study-folders`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action, ...payload }),
        })
        const refreshed = await fetchJson(`${API}/study-folders`).catch(() => res)
        setState({
          busy: null,
          studyPathDraft: action === 'add' ? '' : state.studyPathDraft,
          studyLabelDraft: action === 'add' ? '' : state.studyLabelDraft,
          studyFoldersInfo: refreshed?.ok ? refreshed : state.studyFoldersInfo,
          data: state.data ? { ...state.data, localCppCatalog: refreshed?.catalog || res?.catalog || state.data.localCppCatalog } : state.data,
          notice: {
            text:
              action === 'add'
                ? '已成功绑定本地 C++ 学习目录！该窗口的原生提问与代码将自动归档同步。'
                : action === 'remove'
                  ? '已解除该目录关联'
                  : `已重新扫描本地目录与原生对话（归档 ${res?.mirroredChats ?? 0} 条会话）`,
          },
        })
        void loadChatHistory()
      } catch (err) {
        setState({ busy: null, error: `学习目录设置失败：${err?.message || err}` })
      }
    }

    async function openLocalCppFile(folderLabel, relPath, askCoach = false) {
      if (!relPath) return
      if (askCoach) {
        try {
          const res = await fetchJson(
            `${API}/local-cpp-file?label=${encodeURIComponent(folderLabel || '')}&rel=${encodeURIComponent(relPath)}`,
          )
          const code = String(res?.content || '').slice(0, 2600)
          void launchCoachSession({
            presetId: 'oi-coach',
            title: `本地代码 · ${relPath.split('/').pop()}`,
            displayText: `请帮我结合我的本地文件【${folderLabel ? `${folderLabel}/` : ''}${relPath}】做启发排错或复盘`,
            previewQuery: '',
            skipProblemContext: true,
            returnNav: { tab: 'archive', archiveSubTab: 'localcpp', label: '↩ 返回本地 C++ 资料库' },
            prompt: [
              `教练，这是我在本地学习目录（${folderLabel || 'C++学习'}）里的文件 \`${relPath}\`：`,
              '```cpp',
              code,
              '```',
              '请先别直接给我改好的完整代码！帮我看懂这份代码的核心逻辑或潜在坑点，用 1 个有含金量的小问题或 N≤4 极小测试例子考考我！',
            ].join('\n'),
          })
        } catch (err) {
          setState({ error: `读取本地代码失败：${err?.message || err}` })
        }
        return
      }
      const reqSeq = ++docRequestSeq
      setState({ docModal: { path: `${folderLabel || '本地'}/${relPath}`, title: relPath.split('/').pop() || relPath, loading: true, content: '', error: null } })
      try {
        const res = await fetchJson(
          `${API}/local-cpp-file?label=${encodeURIComponent(folderLabel || '')}&rel=${encodeURIComponent(relPath)}`,
        )
        if (reqSeq !== docRequestSeq || !state.docModal) return
        setState({ docModal: { path: `${folderLabel || '本地'}/${relPath}`, title: relPath.split('/').pop() || relPath, loading: false, content: res.content || '', error: null } })
      } catch (err) {
        if (reqSeq !== docRequestSeq || !state.docModal) return
        setState({ docModal: { path: `${folderLabel || '本地'}/${relPath}`, title: relPath.split('/').pop() || relPath, loading: false, content: '', error: err?.message || String(err) } })
      }
    }

    let docRequestSeq = 0
    function closeDocModal() {
      docRequestSeq++
      setState({ docModal: null })
    }

    let feedbackModalSeq = 0
    function openFeedbackModal() {
      const instanceId = ++feedbackModalSeq
      setState({ feedbackModal: { instanceId, category: 'feature', text: '', submitting: false } })
    }
    function closeFeedbackModal() {
      feedbackModalSeq++
      setState({ feedbackModal: null })
    }

    async function openOjUrl(url, label = '题目页', isRewrite = false) {
      if (!url) return
      try {
        await fetchJson(`${API}/open-oj`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ url }),
        })
        setState({ notice: { text: isRewrite ? '已打开题目。独立重写后同步新成绩，再请家长核验。' : `已在浏览器打开「${label}」，提交后将自动同步点亮进度！` } })
      } catch {
        try {
          window.open?.(url, '_blank', 'noopener,noreferrer')
        } catch {
          setState({ error: `请复制链接到浏览器打开：${url}` })
        }
      }
    }

    async function submitStudentFeedback() {
      const m = state.feedbackModal
      if (!m || m.submitting || m.verifyingId || m.withdrawingId) return
      const clean = String(m.text || '').trim()
      if (!clean) {
        setState({ error: '先写一句你的建议或想法再发送哦！' })
        return
      }
      const submitInstanceId = m.instanceId || 0
      const sentRawText = m.text
      setState({ feedbackModal: { ...m, submitting: true }, error: null })
      try {
        const res = await fetchJson(`${API}/feedback`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            category: m.category || 'feature',
            text: clean,
            pageTab: state.tab || 'coach',
            activeTitle: state.agyChat?.open ? state.agyChat.title || '' : '',
          }),
        })
        const nextItems = Array.isArray(res.items) ? res.items : state.data?.studentFeedback || []
        const curM = state.feedbackModal
        const sameModal = Boolean(curM && (curM.instanceId || 0) === submitInstanceId)
        setState({
          ...(sameModal
            ? {
                feedbackModal: {
                  ...curM,
                  text: curM.text === sentRawText ? '' : curM.text,
                  submitting: false,
                  justSent: true,
                },
              }
            : {}),
          data: state.data ? { ...state.data, studentFeedback: nextItems } : state.data,
          notice: { text: '🎉 建议已发给爸爸啦！可继续写下一条或点右上角关闭~' },
        })
        if (sameModal) {
          if (feedbackJustSentTimer) clearTimeout(feedbackJustSentTimer)
          feedbackJustSentTimer = setTimeout(() => {
            feedbackJustSentTimer = null
            const cur = state.feedbackModal
            if (cur && (cur.instanceId || 0) === submitInstanceId && cur.justSent) {
              setState({ feedbackModal: { ...cur, justSent: false } })
            }
          }, 5000)
          feedbackJustSentTimer.unref?.()
        }
      } catch (err) {
        const msg = String(err?.message || err)
        const curM = state.feedbackModal
        const sameModal = Boolean(curM && (curM.instanceId || 0) === submitInstanceId)
        setState({
          ...(sameModal ? { feedbackModal: { ...curM, submitting: false } } : {}),
          error: /\b40[45]\b/.test(msg)
            ? '新功能需要彻底退出一次软件（Windows 右下角托盘右键退出）再重开才能生效哦！（已保留你写好的内容）'
            : `发送建议失败：${msg}`,
        })
      }
    }

    function lastFeedbackCheck(item) {
      return Array.isArray(item?.verifications) ? item.verifications.at(-1) : null
    }

    async function verifyStudentFeedback(id, result) {
      const m = state.feedbackModal
      if (!m || !id || m.submitting || m.withdrawingId || m.verifyingId) return
      setState({ feedbackModal: { ...m, verifyingId: id, verifyError: null }, error: null })
      try {
        const res = await fetchJson(`${API}/feedback`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'verify', id, result }),
        })
        if (res.item?.id !== id || lastFeedbackCheck(res.item)?.result !== result) {
          throw new Error('没收到复验回执，请刷新后重试。')
        }
        const cur = state.feedbackModal
        const next = (state.data?.studentFeedback || []).map(it => it?.id === id ? res.item : it)
        setState({
          ...(cur?.instanceId === m.instanceId ? { feedbackModal: { ...cur, verifyingId: '' } } : {}),
          data: state.data ? { ...state.data, studentFeedback: next } : state.data,
        })
      } catch (err) {
        const cur = state.feedbackModal
        if (cur?.instanceId !== m.instanceId) return
        setState({ feedbackModal: { ...cur, verifyingId: '', verifyError: { id, text: String(err?.message || err) } } })
      }
    }

    async function withdrawStudentFeedback(id) {
      const targetId = String(id || '').trim()
      if (!targetId) return
      const curModal = state.feedbackModal
      if (curModal?.withdrawingId || curModal?.submitting || curModal?.verifyingId) return
      if (curModal) setState({ feedbackModal: { ...curModal, withdrawingId: targetId }, error: null })
      try {
        const res = await fetchJson(`${API}/feedback`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'delete', id: targetId }),
        })
        const nextItems = Array.isArray(res.items)
          ? res.items
          : (state.data?.studentFeedback || []).filter((x) => x && x.id !== targetId)
        const afterM = state.feedbackModal
        setState({
          ...(afterM ? { feedbackModal: { ...afterM, withdrawingId: '' } } : {}),
          data: state.data ? { ...state.data, studentFeedback: nextItems } : state.data,
          notice: { text: '↩️ 已撤回该条建议！' },
        })
      } catch (err) {
        const afterM = state.feedbackModal
        setState({
          ...(afterM ? { feedbackModal: { ...afterM, withdrawingId: '' } } : {}),
          error: `撤回建议失败：${err?.message || err}`,
        })
      }
    }

    async function openDoc(relPath, title) {
      const normRel = String(relPath || '')
        .replace(/\\/g, '/')
        .replace(/\/+/g, '/')
        .replace(/^(?:\.\/|\/)+/, '')
        .toLowerCase()
      const needsPin = normRel === 'profile/reports' || normRel.startsWith('profile/reports/')
      const pin = needsPin ? ensureParentPin('查看家长诊断报告，请输入家长口令：') : ''
      if (needsPin && !pin) return
      const reqSeq = ++docRequestSeq
      setState({ docModal: { path: relPath, title: title || relPath, loading: true, content: '', error: null } })
      try {
        const res = await fetchJson(
          `${API}/doc?path=${encodeURIComponent(relPath)}`,
          pin ? { headers: { 'x-oi-parent-pin': pin } } : undefined,
        )
        if (reqSeq !== docRequestSeq || !state.docModal) return
        setState({ docModal: { path: relPath, title: title || relPath, loading: false, content: res.content, error: null } })
      } catch (err) {
        if (needsPin && /鉴权|口令|403/.test(String(err?.message || ''))) activeParentPin = ''
        if (reqSeq !== docRequestSeq || !state.docModal) return
        setState({ docModal: { path: relPath, title: title || relPath, loading: false, content: '', error: err?.message || String(err) } })
      }
    }

    function fmtIsoShort(iso) {
      if (!iso) return '未同步'
      try {
        const d = new Date(iso)
        return `${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
      } catch {
        return iso.slice(0, 16)
      }
    }

    function buildQuickPrompt(mode, raw) {
      const cleanRaw = String(raw || '').trim() || '请先看我附带的图片截图，用大白话给我讲解'
      const prompts = {
        hint: `教练你好！我做这道题卡住了，请严格按【实战探索 + 数学搭桥 5 步法】（先用 N=3~4 具体小数字带我手算破冰并排掉题眼陷阱，绝不一上来甩抽象字母式 → 扶着把数字译成字母 → 让我自己发现哪步算重了、不直接塞套路菜单 → 代边界小数字慢放公式并做直观微证明 → 验毒对拍与回看讲义）从第 1 步开始，严禁首轮剧透解法方向或算法名，绝不给完整 AC 代码：\n\n${cleanRaw}`,
        concept: `老师你好！我想学懂一个概念/知识点，请用六年级秒懂的大白话和具体小数字一口气把原理讲透（不用卡着不告诉定义，讲完最后只用 1 道 10 秒小检验题考考我是否听懂；当然不要直接给具体 OJ 题 AC 代码）：\n\n${cleanRaw}`,
        wa: `教练你好！我这道题 WA 了，请先帮我核对数学模型和任氏验毒四件套边界（绝不要直接剧透正解思路或替我改代码；若已连错 2 次请先喂 1 组 N<=4 极小反例让我手算或本地暴力对拍抓虫）：\n\n${cleanRaw}`,
        tle: `教练你好！我这道题超时 TLE 了，先别告诉我怎么优化！请按【实战探索 + 数学搭桥 5 步法】先拿 1 组 N=3~4 具体小数字带我手算一遍，帮我自己看清哪一步算重了（严禁首轮剧透算法方向，绝不给 AC 代码）：\n\n${cleanRaw}`,
        re: `教练你好！我这道题 RE/CE 了，请带我自己定位数组越界、初始化或语法问题（绝不替我改代码）：\n\n${cleanRaw}`,
        pm: `教练你好！我刚刚把这道题 AC 了！请按 post-mortem 的 3 秒“敲 1 确认”模式直接帮我提炼 3 行通关秘籍卡，我确认后请你调用 save_mistake_card 存入错题库：\n\n${cleanRaw}`,
      }
      return prompts[mode] || prompts.hint
    }

    function launchProblemAction(p, kind) {
      if (kind === 'model') {
        return launchCoachSession({
          presetId: 'oi-coach',
          title: p.title,
          displayText: `我想补这道题：${p.title}（${p.platform} · ${p.trajectory}）`,
          previewQuery: p.title,
          prompt: `教练，我要补这道题：【${p.title}】（平台：${p.platform}，我之前交了 ${p.attempts} 次，最高 ${p.bestScore} 分，轨迹：${p.trajectory}）。请严格按【实战探索 + 数学搭桥 5 步法】从第 1 步开始：先拿 1 组 N=3~4 的具体小数字带我口算破冰（绝不一上来逼写抽象字母式，也严禁首轮剧透解法方向或算法名，绝不要直接给代码）。`,
        })
      }
      if (kind === 'debug') {
        return launchCoachSession({
          presetId: 'oi-coach',
          title: `排错 · ${p.title}`,
          displayText: `帮我排错：${p.title}（${p.platform} · ${p.trajectory}）`,
          previewQuery: p.title,
          prompt: `教练，我在【${p.title}】（平台：${p.platform}，轨迹：${p.trajectory}，最高 ${p.bestScore} 分）上卡住了。先别直接剧透正解方向！若是 WA 请喂 1 组 N<=4 极小反例让我手算或本地暴力对拍找错；若是 TLE 请按【实战探索 + 数学搭桥 5 步法】先拿具体小数字帮我自己看清哪步算重了。`,
        })
      }
      return launchCoachSession({
        presetId: 'oi-coach',
        title: `复盘 · ${p.title}`,
        displayText: `我刚 AC 了 ${p.title}，帮我生成 3 行通关秘籍卡`,
        previewQuery: p.title,
        prompt: `教练，我刚把【${p.title}】（${p.platform}）补过 AC 啦！请按 post-mortem 的 3 秒“敲 1 确认”模式，结合我之前的失误轨迹（${p.trajectory}）帮我生成 3 行通关秘籍卡，等我敲 1 确认后调用 save_mistake_card 存档。`,
      })
    }

    const REVIEW_REASONS = { idea: '还没想出办法', code: '写出来了，没通过', time: '时间不够', again: '想再独立做一次' }
    const REVIEW_STEPS = {
      learn: '重新读题', rewrite: '独立重写', oral: '隔周回想', variant: '换一道题',
      checking: '等待核对提交', told: '口述待确认', transfer: '等待家长选新题', done: '换题已讲清', skip: '这场先不选',
    }
    const rvName = pid => String(pid || '').replace('_', ' ').toUpperCase()
    const rvBtn = (label, fn, primary = false, off = false) => h('button', {
      type: 'button', className: primary ? 'oi-btn oi-btn-primary' : 'oi-btn',
      disabled: off || !!state.reviewBusy, onClick: fn,
    }, label)
    const rvRow = (...children) => h('div', { className: 'oi-rv-row' }, ...children)
    const rvNote = text => h('div', { className: 'oi-rv-note' }, text)
    const rvTitle = text => h('div', { style: { fontSize: 17, fontWeight: 750 } }, text)

    function openReview(view = 'list', props = {}) {
      setState({ reviewModal: view ? { view, ...props } : null, reviewError: '' })
    }

    function reviewForm(patch) {
      setState({ reviewModal: { ...state.reviewModal, ...patch }, reviewError: '' })
    }

    function pickContest(race) {
      const chosen = race?.suggested || race?.choices[0]?.pid || ''
      openReview('pick', { contest: race?.contest || '', letter: chosen.split('_')[1] || '', reason: '' })
    }

    function reviewLabel(it) {
      if (it.paused) return it.conflict ? '两端安排不同，请重新核对' : '暂时放一放'
      if (it.pendingEnd) return '已收藏，待确认比赛结束'
      if (it.step === 'checking' && it.proofDay) return '已收到新 AC，待核对是否独立'
      if (it.assisted) return '教练练习'
      return REVIEW_STEPS[it.step]
    }

    async function reviewRequest(action, item, fields = {}) {
      const verify = ['confirm', 'end', 'history', 'retry', 'assign', 'resolve'].includes(action)
      const pin = verify ? ensureParentPin('家长确认本次复习，请输入家长口令') : ''
      if (verify && !pin) throw new Error('已取消家长确认')
      try {
        return await fetchJson(API + '/review-center', {
          method: 'POST',
          headers: { 'content-type': 'application/json', ...(pin ? { 'x-oi-parent-pin': pin } : {}) },
          body: JSON.stringify({ action, id: item.id, contest: item.contest, ...fields }),
        })
      } catch (err) {
        if (verify) activeParentPin = ''
        throw err
      }
    }

    async function reviewDo(action, item, fields = {}) {
      if (state.reviewBusy) return
      setState({ reviewBusy: true, reviewError: '' })
      try {
        const res = await reviewRequest(action, item, fields)
        if (res.review) setState({ data: { ...state.data, reviewCenter: res.review } })
        if (action === 'start' || action === 'paper') {
          const current = res.review?.items.find(i => i.contest === item.contest) || item
          const result = res.paper ? res : await reviewRequest('paper', current)
          openReview('work', { id: current.id, paper: result.paper })
          return
        }
        if (action === 'help') {
          const current = res.review.items.find(i => i.contest === item.contest)
          if (current && !current.paused) {
            openReview('result', { text: '已结束独立尝试，接下来单独练习。', id: current.id })
            await reviewCoach(current, false)
            return
          }
        }
        const following = res.review.items.find(i => i.contest === item.contest)
        const messages = {
          pick: '已经留下 ' + rvName(fields.pid) + '。今天不用重写。',
          tell: '已经记下你讲过了，等家长听完确认。',
          submit: '已记录提交。等待同步和家长核对，无需重交。',
          stuck: '先停在这里，之前的独立记录会保留。',
          later: '已顺延，不算答错。', skip: '本场没有新增复习。', undo: '已撤回选择。',
          learned: '练习已记录。隔几天再自己试一次。', pause: '已暂停，可从全部安排里恢复。',
          confirm: item.step === 'checking' ? '已确认这次独立重写。' : '已确认这次口述。',
        }
        openReview('result', { text: messages[action] || '安排已更新。', id: following?.id })
      } catch (err) {
        const text = err?.message || '没有保存成功，请再试一次'
        if (state.reviewModal) setState({ reviewError: text })
        else setState({ error: text })
      } finally {
        setState({ reviewBusy: false })
      }
    }

    async function reviewCoach(it, strict) {
      if (state.agyChat?.sending || state.agyChat?.open && state.agyChat?.messages?.length) {
        setState({ reviewError: '请先回到当前对话，结束后再开启新会话。' })
        return
      }
      if (!state.useAgyBrain || !(state.data?.openai?.ready || state.data?.agy?.ready)) {
        setState({ reviewError: '当前没有直连教练，可先自己读题，或直接讲给家长听。' })
        return
      }
      const pid = it.variant || it.pid
      const sheet = state.reviewModal?.paper?.statement || ''
      const title = (strict ? '闭卷口述 · ' : '重新理解 · ') + rvName(pid)
      openReview(null)
      await launchCoachSession({
        title, displayText: title, previewQuery: pid, autoOpenPreview: false,
        ...(strict ? { inlinePreview: { pid, title, statement: sheet } } : {}),
        subMode: strict ? 'closed-book-retest' : '',
        returnNav: { tab: 'coach', closeChat: true, label: '↩ 返回复习', reviewId: it.id },
        prompt: strict
          ? '请对 AtCoder ' + pid + ' 进行严格闭卷口试。一次只问一步，不能提示做法、公式、代码或旧错因。'
          : '我想重新理解 AtCoder ' + pid + '。请从一个小例子开始，一次只问一步，保留上机前自检，让我自己调试。',
      })
    }

    function reviewEvidence(it) {
      const notes = []
      if (it.independent) notes.push(it.independent + ' 独立重写已确认')
      if (it.oral) notes.push(it.oral + ' 口述已确认')
      if (it.transfer) notes.push(it.transfer + ' 换题口述已确认')
      if (it.step === 'checking') notes.push(it.proofDay ? it.proofDay + ' 新 AC' : '等待本次开始后的新 AC，无需重新提交')
      if (it.step === 'told') notes.push(it.reported + ' 已自述讲完')
      if (it.due && !it.paused && !it.pendingEnd && !['checking', 'told'].includes(it.step)) notes.push(it.due + ' 起可安排')
      return notes.length ? rvNote(notes.join('　·　')) : null
    }

    function dailyRewriteCard(data) {
      const day = data?.dailyPlan?.today
      const it = data?.dailyPlan?.dueCodingRetest
      if (!it || !day || state.reviewRestDay === day) return null
      try {
        if (localStorage.getItem('oi-review-rest-day') === day) return null
      } catch { /* 本机存储不可用时仅在本次会话内生效 */ }
      const rest = () => {
        try { localStorage.setItem('oi-review-rest-day', day) } catch { /* 同上 */ }
        setState({ reviewRestDay: day })
      }
      return h('section', { className: 'oi-card oi-rv-card', 'aria-label': '今日独立重写' },
        rvRow(h('b', { className: 'oi-rv-kicker' }, '到期复习 · 选做一题'), rvBtn('今天先放一放', rest)),
        rvTitle(it.platform + ' #' + it.pid + ' ' + it.title),
        rvNote(it.reason),
        rvRow(
          rvBtn('打开原题独立重写', () => openOjUrl(it.url, it.title, true), true),
          !it.newAc ? rvBtn('拉取重写成绩', () => requestOjUnlockSync(it.pid, '重写成绩', [],
            { platform: it.platform, isProgramming: true }), false, !!state.busy) : null,
          !data?.isWindows && it.newAc ? rvBtn('家长确认独立重写', () =>
            updateRetestRecord(it.id, 'passed', { evidence: 'parent_verified', track: 'coding' })) : null,
        ))
    }

    // 已有复测继续使用原来的卡片与验收入口。此处只负责选一项，不写第二份进度。
    function existingReview(data, entries, renderCard) {
      const rc = data?.reviewCenter
      if (!rc || rc.unavailable || rc.blocked || rc.served || rc.mainId || rc.raceId) return null
      if (data?.dailyPlan?.dueCodingRetest) return dailyRewriteCard(data)
      const examPassed = Boolean(data?.gesp8?.summary?.examPassed)
      const gq = data.geoQuad
      const geo = gq?.retestDueNow && gq.retestCards?.find(c => c.id === gq.recommendedRetestId && !c.passed)
      const candidates = entries.filter(({ item: i }) => !i.delayedRewrite && i.dueNow && i.dueDate && !i.waitingAc &&
        !(examPassed && i.isObjective) &&
        (i.isObjective ? i.objSummary?.attempts && !i.objSummary?.wrongDetailPending : i.ojSolved && !rc.writes))
      candidates.sort((a, b) => a.item.dueDate.localeCompare(b.item.dueDate) || a.item.id.localeCompare(b.item.id))
      const next = candidates[0]
      const day = rc.today
      const isToday = value => value && new Date(Date.parse(value) + 8 * 3600000).toJSON()?.slice(0, 10) === day
      const touchedToday = Object.values(state.retestRecords || {}).some(r => isToday(r?.ts)) ||
        gq?.retestCards?.some(c => isToday(c.passedAt))
      if (touchedToday || (!next && !geo) || state.reviewRestDay === day) return null
      try {
        if (localStorage.getItem('oi-review-rest-day') === day) return null
      } catch { /* 无本机存储时仍在本次会话保留 */ }
      const rest = () => {
        try { localStorage.setItem('oi-review-rest-day', day) } catch { /* 仅本次会话 */ }
        setState({ reviewRestDay: day })
      }
      return h('section', { className: 'oi-card oi-rv-card' },
        rvRow(h('b', { className: 'oi-rv-kicker' }, '今日复习 · 只做一项'), rvBtn('今天先放一放', rest)),
        next ? renderCard(next, true) : rvRow(rvTitle('看图读式 · 换一张图'),
          rvBtn('打开换图复测', () => setState(
            data?.gesp8?.summary?.examPassed
              ? { tab: 'combinatorics', mathSubTab: 'geo', geoQuadOpen: true, geoQuadScope: 'retest', geoQuadCardId: geo.id }
              : { tab: 'gesp8', gesp8SubTab: 'objective', geoQuadOpen: true, geoQuadScope: 'retest', geoQuadCardId: geo.id },
          ), true)))
    }

    function ReviewHome({ data, library = false }) {
      const rc = data?.reviewCenter
      if (!rc || rc.blocked) return null
      if (rc.unavailable) return rvNote('复习记录暂时无法读取。请同步后刷新。')
      const it = rc.items.find(i => i.id === rc.mainId)
      const race = rc.races.find(r => r.contest === rc.raceId)
      const todo = rc.items.filter(i => i.actions.some(a => ['confirm', 'end', 'assign', 'resolve'].includes(a))).length
      const list = rvBtn(!data.isWindows && todo ? '家长回看 · ' + todo : '全部安排', () => openReview())
      const pick = rvBtn('ABC 赛后选题', () => pickContest(race))
      if (library || !it && !race) {
        return h('div', { className: 'oi-rv-row oi-rv-bar' },
          h('b', null, library ? '每周复习' : rc.served ? '今天先到这里' : '复习中心'),
          library ? rvNote('同一道题，只跟进下一步') : null, pick, list)
      }
      const speaking = ['oral', 'variant'].includes(it?.step)
      const title = race ? '这场想留下哪一题？' : reviewLabel(it) + ' · ' + rvName(it.variant || it.pid)
      const desc = race
        ? race.pendingDetails
          ? '已查到本场官方参赛记录，逐题提交待同步。可直接手选一道你想留下的题，也可以先不选。'
          : '本场有一道试过还没通过的题。只留一题，也可以不选。'
        : it.step === 'oral' ? it.independent + ' 已经独立通过。收起旧代码，今天只讲一遍。'
          : it.step === 'variant' ? '换个新题，先自己讲一遍。'
            : it.assisted ? '接着上次卡住的地方想。练完以后，再单独安排一次重写。'
              : it.step === 'rewrite' ? '用空白文件独立尝试，保留上机前自检。' : '先自己读一遍题。卡住时可以另开一轮教练练习。'
      return h('section', { className: 'oi-card oi-rv-card', 'aria-label': '今日复习' },
        rvRow(h('b', { className: 'oi-rv-kicker' }, race ? 'ABC 赛后选题' : '今日复习 · 只做一项'),
          h('span', { className: 'oi-rv-date' }, rc.today)),
        rvTitle(title), rvNote(desc),
        rvRow(race ? rvBtn('挑一题', () => pickContest(race), true)
          : rvBtn(it.opened ? '继续这一题' : speaking ? '开始回想' : '打开题面',
            () => reviewDo(it.opened ? 'paper' : 'start', it), true),
          race ? rvBtn('这场先不选', () => reviewDo('skip', race))
            : rvBtn('改天再做', () => reviewDo('later', it)),
          race ? null : pick, list))
    }

    function reviewPick(rc, m) {
      const race = rc.races.find(r => r.contest === m.contest)
      const pid = m.contest + '_' + m.letter
      const ref = { contest: m.contest, id: race?.id || rc.cleared[m.contest] || 'root' }
      const valid = /^abc\d{3,4}$/.test(m.contest)
      const choice = race?.choices.find(c => c.pid === pid)
      return h('div', { className: 'oi-rv-stack' },
        rvTitle('挑一道，留给下次'),
        rvNote('只选你读过或尝试过的题。没有提交记录也可以手动填写。'),
        rvRow(h('label', null, '场次　', h('input', {
          className: 'oi-rv-input', placeholder: 'ABC 场次号', maxLength: 7, value: m.contest.replace(/^abc/, ''),
          onChange: ev => reviewForm({ contest: 'abc' + ev.target.value.replace(/\D/g, '').slice(0, 4), letter: '', reason: '' }),
        })), h('label', null, '题号　', h('select', {
          className: 'oi-rv-input', value: m.letter, onChange: ev => reviewForm({ letter: ev.target.value }),
        }, h('option', { value: '' }, '请选择'), ...'abcdefgh'.split('').map(a => h('option', { key: a, value: a }, a.toUpperCase()))))),
        rc.races.length ? rvRow(...rc.races.slice(0, 5).map(r =>
          rvBtn(r.contest.toUpperCase(), () => pickContest(r), r.contest === m.contest))) : null,
        race && race.choices.length ? rvRow(...race.choices.map(c => rvBtn(rvName(c.pid) + (c.passed === true ? ' · 赛中已过' :
          c.pid === race.suggested ? ' · 推荐' : c.passed === false ? ' · 赛中未过' : ' · 有提交'),
          () => reviewForm({ letter: c.pid.split('_')[1] }), c.pid === pid))) : null,
        race?.pendingDetails ? rvNote('已参赛，逐题记录待同步。可直接手选本场一题，不会自动记为做错。') : null,
        valid && !race?.verified ? rvNote('未核对到本场时间。可以先收藏，赛程同步或家长确认结束后才能练习。') : null,
        valid && m.letter && !choice ? rvNote('手动选择的题不会自动记为做错。') : null,
        h('b', null, '当时卡在哪儿？'),
        rvRow(...Object.entries(REVIEW_REASONS).map(([key, text]) => rvBtn(text, () => reviewForm({ reason: key }), m.reason === key))),
        rvRow(rvBtn('留到下次', () => reviewDo('pick', ref, { pid, reason: m.reason }), true, !valid || !m.letter || !m.reason),
          rvBtn('这场先不选', () => reviewDo('skip', ref), false, !valid)))
    }


    function reviewList(rc, data) {
      const pending = rc.items.filter(it => !['skip', 'done'].includes(it.step))
      const completed = rc.items.filter(it => !pending.includes(it))
      function row(it) {
        const has = a => it.actions.includes(a)
        const edit = action => openReview('edit', { action, item: it, pid: action === 'history' ? it.pid : '',
          day: action === 'schedule' && it.due > rc.today ? it.due : rc.today })
        if (it.conflict) {
          const labels = { pick: '选题', history: '补录', skip: '跳过', retry: '重练', undo: '撤回',
            schedule: '改期', stuck: '想不起来', start: '开始', submit: '提交', confirm: '确认',
            learned: '弄懂', later: '延后', help: '求助', pause: '暂停', assign: '换题', tell: '口述', end: '已结束', recheck: '再口试' }
          return h('section', { key: it.id, className: 'oi-rv-item' },
            rvTitle(rvName(it.contest) + ' · 两端安排不同'),
            has('resolve') ? rvNote('核对后选择要继续的记录，另一份保留在历史中。') : rvNote('已暂停，等家长核对两边的安排。'),
            ...(it.choices || []).map(c => rvBtn('保留 ' + (c.side === 'mac' ? 'Mac' : 'Windows') + ' · ' +
              c.day + ' ' + rvName(c.pid) + ' ' + (labels[c.action] || '安排'), () => reviewDo('resolve', it, { choice: c.id }))))
        }
        return h('section', { key: it.id, className: 'oi-rv-item' },
          rvRow(h('b', null, rvName(it.variant || it.pid || it.contest)), h('span', { className: 'oi-pill' }, reviewLabel(it))),
          it.variant ? rvNote('原题 ' + rvName(it.pid)) : null,
          reviewEvidence(it),
          it.reason && !it.independent ? rvNote('当时的情况　' + REVIEW_REASONS[it.reason]) : null,
          !data.isWindows && has('confirm') ? rvNote(it.step === 'checking'
            ? '新 AC 只能证明程序通过。亲眼确认这次用空白文件独立完成、自检和调试后，再点确认。'
            : '听孩子自己讲清做法和理由，并用一个小例子说明。没有听到就先留空。') : null,
          rvRow(
            has('start') ? rvBtn('开始这一题', () => reviewDo('start', it), true) : null,
            it.opened && has('stuck') ? rvBtn('继续这一题', () => reviewDo('paper', it), true) : null,
            has('confirm') ? rvBtn(it.step === 'checking' ? '确认独立重写' : '听过了，讲清了', () => reviewDo('confirm', it), true) : null,
            has('recheck') ? rvBtn('重新口试', () => reviewDo('recheck', it)) : null,
            has('retry') ? rvBtn('还要再练一次', () => reviewDo('retry', it)) : null,
            has('end') ? rvBtn('已核对比赛结束', () => reviewDo('end', it), true) : null,
            has('history') ? rvBtn('补录独立通过', () => edit('history')) : null,
            has('assign') ? rvBtn('选一道新题', () => edit('assign'), true) : null,
            has('schedule') ? rvBtn(it.paused ? '重新安排' : '改日期', () => edit('schedule')) : null,
            has('pause') ? rvBtn('先放一放', () => reviewDo('pause', it)) : null,
            has('undo') ? rvBtn('撤回选择', () => reviewDo('undo', it)) : null,
            it.step === 'checking' && has('stuck') ? rvBtn('这次没通过', () => reviewDo('stuck', it)) : null))
      }
      return h('div', { className: 'oi-rv-stack' },
        rvRow(rvTitle('每周回头看一题'), rvBtn('ABC 赛后选题', () => pickContest(), true),
          !data.isWindows ? rvBtn('补录历史重写', () => openReview('edit', { action: 'history', pid: '', day: rc.today })) : null),
        !data.isWindows ? rvNote('家长回看　独立重写、隔周口述、换题口述分别确认。确认后请通过「立即双向同步」发给孩子。') : null,
        !pending.length ? rvNote('暂时没有进行中的题。没有合适的题就留空。') : null,
        ...pending.map(row),
        completed.length ? h('details', null, h('summary', null, '已完成或跳过 · ' + completed.length), ...completed.map(row)) : null)
    }

    function reviewEdit(rc, m) {
      const history = m.action === 'history'
      const schedule = m.action === 'schedule'
      const pid = m.pid.toLowerCase().replace(/[\s-]+/g, '_')
      const contest = pid.split('_')[0]
      const target = m.item || { contest, id: rc.cleared[contest] || 'root' }
      return h('div', { className: 'oi-rv-stack' },
        rvTitle(schedule ? '调整下次复习日期' : history ? '补录独立重写' : '选择一道新题'),
        rvNote(schedule ? '只能在开放日之后调整。顺延不算失败。' : history
          ? '请确认比赛已结束，孩子确实独立重写。系统还会核对当天的通过记录。'
          : '请确认该场比赛已经结束，题目适合迁移、孩子没有做过。只展示新题号和题面。'),
        !schedule ? h('label', null, 'ABC 题号　', h('input', { className: 'oi-rv-input',
          value: m.pid, disabled: history && !!m.item, placeholder: '如 abc487_c', maxLength: 12,
          onChange: e => reviewForm({ pid: e.target.value }) })) : null,
        schedule || history ? h('label', null, history ? '独立通过日期　' : '下次日期　', h('input', {
          className: 'oi-rv-input', type: 'date', value: m.day, max: history ? rc.today : undefined,
          min: schedule ? (m.item.due > rc.today ? m.item.due : rc.today) : undefined,
          onChange: e => reviewForm({ day: e.target.value }),
        })) : null,
        rvRow(rvBtn('保存安排', () => reviewDo(m.action, target, { pid, day: m.day }), true,
          !schedule && !/^abc\d{3,4}_[a-h]$/.test(pid)), rvBtn('返回', () => openReview())))
    }

    function reviewWork(it, m) {
      const pid = it.variant || it.pid
      const has = a => it.actions.includes(a)
      const oral = has('tell')
      const url = 'https://atcoder.jp/contests/' + pid.split('_')[0] + '/tasks/' + pid
      return h('div', { className: 'oi-rv-stack' },
        rvRow(h('b', { className: 'oi-rv-kicker' }, rvName(pid)), h('span', { className: 'oi-pill' }, reviewLabel(it))),
        rvTitle(oral ? '如果今天碰到这道题，你会怎么想？' : '先用自己的话说说，题目要你求什么？'),
        m.paper?.statement ? h('div', { className: 'oi-rv-paper' }, m.paper.statement) :
          rvNote('本地还没有题面。请打开 AtCoder 原题，回来后继续。'),
        rvRow(rvBtn('打开原题', () => openOjUrl(url, rvName(pid))),
          oral ? rvBtn('请闭卷考官提问', () => reviewCoach(it, true)) : null),
        oral ? rvNote('讲给家长听即可，不录音。“我讲完了”只记录自述。') :
          it.assisted ? rvNote('这是单独的教练练习，练完还要隔几天独立尝试。') :
            h('div', { className: 'oi-rv-stack' },
              h('b', null, '上机前先在纸上自检'),
              rvNote('不看旧代码。三个步骤都完成后，在自己的空白文件里独立完成并提交。'),
              ...['写清数组和每一格的含义', '用小数字手算核心过程', '列出分段打印和验收计划'].map((text, k) =>
                h('label', { key: k }, h('input', { type: 'checkbox', checked: !!m.checks?.[k],
                  onChange: ev => reviewForm({ checks: { ...m.checks, [k]: ev.target.checked } }) }), ' ', text))),
        rvRow(
          oral ? rvBtn('我讲完了', () => reviewDo('tell', it), true) : null,
          has('submit') ? rvBtn('已独立提交，等待核对', () => reviewDo('submit', it, { checked: true }), true,
            ![0, 1, 2].every(k => m.checks?.[k])) : null,
          has('learned') ? rvBtn('已弄懂，隔几天重写', () => reviewDo('learned', it), it.assisted) : null,
          has('help') ? rvBtn('结束独立尝试，找教练', () => reviewDo('help', it)) : null,
          it.assisted ? rvBtn('打开教练练习', () => reviewCoach(it, false)) : null,
          rvBtn('暂时想不起来', () => reviewDo('stuck', it)),
          rvBtn('改天再做', () => reviewDo('later', it))))
    }

    function ReviewModal({ data, st }) {
      const m = st.reviewModal
      const rc = data?.reviewCenter
      if (!m || !rc || rc.blocked || rc.unavailable) return null
      const it = rc.items.find(i => i.id === m.id)
      let content
      if (m.view === 'pick') content = reviewPick(rc, m)
      else if (m.view === 'edit') content = reviewEdit(rc, m)
      else if (m.view === 'work' && it?.opened && it.actions.includes('stuck')) content = reviewWork(it, m)
      else if (m.view === 'result') content = h('div', { className: 'oi-rv-stack', role: 'status' },
        rvTitle(m.text), it ? rvNote(rvName(it.variant || it.pid || it.contest) + ' · ' + reviewLabel(it)) : null,
        it ? reviewEvidence(it) : null,
        rvRow(rvBtn('知道了', () => openReview(null), true), rvBtn('全部安排', () => openReview())))
      else content = reviewList(rc, data)
      return h('div', { className: 'oi-modal-bg', onKeyDown: e => {
        if (e.key === 'Escape' && !st.reviewBusy) openReview(null)
      } }, h('section', { role: 'dialog', 'aria-modal': true, 'aria-label': '复习中心', className: 'oi-modal oi-rv-modal' },
        h('div', { className: 'oi-rv-row oi-rv-head' }, h('b', null, '复习中心'), rvBtn('关闭', () => openReview(null))),
        st.reviewError ? h('div', { role: 'alert', className: 'oi-rv-row oi-rv-error' },
          st.reviewError, rvBtn('刷新', async () => { await loadOverview(); openReview() })) : null,
        h('div', { className: 'oi-rv-body' }, content)))
    }

    function ProblemsTab({ data, st }) {
      const unsolved = data.unsolvedRecent || []
      const managedABC = new Set((data.reviewCenter?.items || []).map(i => i.pid).filter(Boolean))
      const retention = (data.retentionQueue || []).filter(it => !managedABC.has(it.pid))
      const platforms = ['ALL', ...Array.from(new Set(unsolved.map((p) => p.platform).filter(Boolean)))]
      const filtered =
        st.platformFilter === 'ALL'
          ? unsolved
          : unsolved.filter((p) => p.platform === st.platformFilter)

      return h(
        'div',
        { className: 'oi-scroll' },
        h(
          'div',
          { className: 'oi-container' },
          h(ReviewHome, { data, library: true }),
          // Sub-header & Filters
          h(
            'div',
            { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 } },
            h(
              'div',
              { className: 'oi-nav-seg' },
              h(
                'button',
                {
                  type: 'button',
                  className: `oi-nav-btn ${st.problemSubTab === 'unsolved' ? 'oi-nav-btn-active' : ''}`,
                  onClick: () => setState({ problemSubTab: 'unsolved' }),
                },
                `近期待补（${unsolved.length}）`,
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: `oi-nav-btn ${st.problemSubTab === 'retention' ? 'oi-nav-btn-active' : ''}`,
                  onClick: () => setState({ problemSubTab: 'retention' }),
                },
                `隔月旧题重斩（${retention.length}）`,
              ),
            ),
            h(
              'div',
              { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
              st.problemSubTab === 'unsolved'
                ? platforms.map((pl) =>
                    h(
                      'button',
                      {
                        key: pl,
                        type: 'button',
                        className: `oi-chip ${st.platformFilter === pl ? 'oi-chip-active' : ''}`,
                        onClick: () => setState({ platformFilter: pl }),
                      },
                      pl === 'ALL' ? '全部平台' : pl,
                    ),
                  )
                : h('span', { style: { fontSize: 12.5, color: C.sub } }, '挑出 1~5 个月前高摩擦旧题，3 分钟口述检验是否真记住'),
              h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn',
                  style: { padding: '5px 11px', fontSize: 12, borderColor: C.accent, color: C.accent },
                  disabled: Boolean(st.busy),
                  onClick: () => {
                    const plat = st.platformFilter && st.platformFilter !== 'ALL' ? st.platformFilter : 'all'
                    const lbl = plat === 'all' ? '全平台编程成绩' : `${plat}最新成绩`
                    void requestOjUnlockSync('', lbl, [], { platform: plat, isProgramming: true })
                  },
                },
                st.busy === 'sync:request-oj-sync' ? '⏳ 抓成绩中…' : '🔄 刚 AC？拉最新编程成绩',
              ),
            ),
          ),

          // Problem cards
          st.problemSubTab === 'unsolved'
            ? filtered.length === 0
              ? h('div', { className: 'oi-card-flat', style: { color: C.sub, textAlign: 'center', padding: '36px 20px' } }, '这个平台目前没有待补题啦！')
              : h(
                  'div',
                  { className: 'oi-grid-2' },
                  ...filtered.slice(0, 14).map((p, idx) =>
                    h(
                      'div',
                      {
                        key: `${p.platform}-${p.title}-${idx}`,
                        className: 'oi-card',
                        style: { display: 'grid', gap: 12 },
                      },
                      h(
                        'div',
                        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 } },
                        h('div', { style: { fontWeight: 700, fontSize: 14.5, lineHeight: 1.4 } }, p.title),
                        h(
                          'span',
                          {
                            className: 'oi-pill',
                            style: {
                              color: Number(p.bestScore) >= 60 ? C.warn : C.err,
                              whiteSpace: 'nowrap',
                            },
                          },
                          p.bestScore && p.bestScore !== '-' && p.bestScore !== '0' ? `最高 ${p.bestScore} 分` : `${p.attempts} 次未过`,
                        ),
                      ),
                      h(
                        'div',
                        { style: { fontSize: 12.5, color: C.sub, display: 'flex', gap: 12, flexWrap: 'wrap' } },
                        h('span', null, p.platform),
                        h('span', null, p.lastTry),
                        h('span', null, `轨迹：${p.trajectory}`),
                      ),
                      h(
                        'div',
                        { style: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', paddingTop: 2 } },
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-primary',
                            disabled: !!st.busy,
                            onClick: () => launchProblemAction(p, 'model'),
                          },
                          '🧮 开始建模',
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn',
                            disabled: !!st.busy,
                            onClick: () => launchProblemAction(p, 'debug'),
                          },
                          '🩺 排错',
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-ghost',
                            disabled: !!st.busy,
                            onClick: () => launchProblemAction(p, 'pm'),
                          },
                          '🃏 存秘籍',
                        ),
                      ),
                    ),
                  ),
                )
            : h(
                'div',
                { className: 'oi-grid-3' },
                ...retention.map((item, idx) =>
                  h(
                    'div',
                    {
                      key: `${item.platform}-${item.pid}-${idx}`,
                      className: 'oi-card',
                      style: { display: 'grid', gap: 10 },
                    },
                    h('div', { style: { fontWeight: 700, fontSize: 14, lineHeight: 1.4 } }, `${item.pid} ${item.title === item.pid ? '' : item.title}`),
                    h('div', { style: { fontSize: 12.5, color: C.sub } }, `${item.platform} · ${item.ageDays} 天前 · 当时 ${item.attempts} 交`),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn',
                        disabled: !!st.busy,
                        style: { justifySelf: 'start', marginTop: 2 },
                        onClick: () =>
                          launchCoachSession({
                            presetId: 'oi-coach',
                            title: `旧题重斩 · ${item.pid}`,
                            displayText: `旧题冷启动检验：${item.pid} ${item.title === item.pid ? '' : item.title}（${item.platform}）`,
                            previewQuery: item.pid,
                            prompt: `教练，我想做每周 3 分钟旧题冷启动重斩！题目是 ${item.platform} 的 ${item.pid} ${item.title}（我 ${item.ageDays} 天前交了 ${item.attempts} 次才过）。请不要剧透解法，用 1~2 个高含金量的 A/B/C 选择考考我：不看旧代码，我还记不记得它的核心数学模型和最容易错的边界？`,
                          }),
                      },
                      '⚡ 开始 3 分钟口述检验',
                    ),
                  ),
                ),
              ),
        ),
      )
    }

    function PracticeTab({ st }) {
      const primer = MATH_PRIMERS.find((p) => p.id === st.activePrimerId) || MATH_PRIMERS[0]
      const levels = [
        { id: 'basic', label: '热身 · 六年级基础' },
        { id: 'cspj', label: '进阶 · CSP-J 复赛' },
        { id: 'plus', label: '挑战 · 提高入门' },
      ]
      const activeLevel = levels.find((l) => l.id === st.drillLevel) || levels[1]

      const startModelingDrill = (drill) => {
        void launchCoachSession({
          presetId: 'oi-coach',
          title: `建模快练 · ${drill.title}`,
          displayText: `开始「${drill.title}」专题建模快练（${activeLevel.label}）`,
          previewQuery: '',
          skipProblemContext: true,
          prompt: `教练，我想做 1 道【${drill.title}】（重点：${drill.focus}）的 10 分钟演草本建模快练（难度：${activeLevel.label}，不用急着写代码）。请你先现编 1 道简短干净的原创或变式微题，给清楚题面和 1 组 N=3~4 具体小数字例子，**绝不一上来抛复杂字母式或剧透算法名**，然后按【实战探索 + 数学搭桥 5 步法】先带我手算 1 步，再扶着把数字翻译成数学式一步步推进！`,
        })
      }

      return h(
        'div',
        { className: 'oi-chat-room' },
        // Dedicated Practice Sub-bar
        h(
          'div',
          {
            style: {
              flexShrink: 0,
              borderBottom: `1px solid ${C.border}`,
              padding: '10px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              background: C.base,
            },
          },
          h(
            'div',
            { className: 'oi-nav-seg' },
            h(
              'button',
              {
                type: 'button',
                className: `oi-nav-btn ${st.practiceSubTab === 'lab' ? 'oi-nav-btn-active' : ''}`,
                onClick: () => setState({ practiceSubTab: 'lab' }),
              },
              '🧭 读题建模训练营（6 课）',
            ),
            h(
              'button',
              {
                type: 'button',
                className: `oi-nav-btn ${st.practiceSubTab === 'drills' ? 'oi-nav-btn-active' : ''}`,
                onClick: () => setState({ practiceSubTab: 'drills' }),
              },
              '⚡ 专题建模快练（基石 + 10法）',
            ),
            h(
              'button',
              {
                type: 'button',
                className: `oi-nav-btn ${st.practiceSubTab === 'primers' ? 'oi-nav-btn-active' : ''}`,
                onClick: () => setState({ practiceSubTab: 'primers' }),
              },
              '✏️ 手算微卡片（5 套）',
            ),
          ),
          st.practiceSubTab === 'lab'
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn',
                  onClick: () => openMathLabInBrowser(),
                },
                '🌐 在浏览器中打开 / 打印 A4 单',
              )
            : st.practiceSubTab === 'primers'
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn',
                    disabled: !!st.busy,
                    onClick: () =>
                      launchCoachSession({
                        presetId: 'oi-coach',
                        title: `变形手算 · ${primer.title.slice(6)}`,
                        displayText: `刚做完「${primer.title}」，请再出 1 道变形小手算考考我！`,
                        prompt: `教练，我刚在学习台做了「${primer.title}」（${primer.term}）。请再出 1 道六年级能用演草本 2 分钟手算完的小变形题考考我，只需让我报 1~2 个数字，不要长篇大论！`,
                      }),
                  },
                  '✨ 让教练出 1 道变形手算题',
                )
              : h(
                  'div',
                  { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                  ...levels.map((lv) =>
                    h(
                      'button',
                      {
                        key: lv.id,
                        type: 'button',
                        className: `oi-chip ${st.drillLevel === lv.id ? 'oi-chip-active' : ''}`,
                        onClick: () => setState({ drillLevel: lv.id }),
                      },
                      lv.label,
                    ),
                  ),
                ),
        ),

        st.practiceSubTab === 'lab'
          ? h('iframe', {
              src: '/dsh-oi-coach/math-lab',
              title: '麒麒的 OI 读题与建模训练营',
              style: {
                flex: 1,
                width: '100%',
                minHeight: 0,
                border: 'none',
                display: 'block',
                background: '#f6f8fc',
              },
            })
          : st.practiceSubTab === 'drills'
            ? h(
                'div',
                { className: 'oi-scroll' },
                h(
                  'div',
                  { className: 'oi-container' },
                  h(
                    'div',
                    { style: { display: 'grid', gap: 4 } },
                    h('div', { style: { fontSize: 18, fontWeight: 800 } }, '⚡ 每日 10 分钟 · 破冰搭桥 + 号家军十大建模快练'),
                    h('div', { style: { fontSize: 13.5, color: C.sub } }, '先从“人话译字母 / 手玩小数据打表”两块基石起步，再进阶到任衍硕老师 20 场讲义提炼的十大核心转化，每轮先算具体小数字、不甩吓人符号。'),
                  ),
                  h(
                    'div',
                    { className: 'oi-grid-2' },
                    ...MODELING_DRILLS.map((drill) =>
                      h(
                        'div',
                        {
                          key: drill.id,
                          className: 'oi-card',
                          style: { display: 'grid', gap: 10 },
                        },
                        h(
                          'div',
                          null,
                          h('div', { style: { fontWeight: 800, fontSize: 15.5 } }, drill.title),
                          h('div', { style: { fontSize: 12.5, color: C.sub, marginTop: 3 } }, drill.subtitle),
                        ),
                        h('div', { style: { fontSize: 13, lineHeight: 1.6 } }, `🔍 认题信号：${drill.signal}`),
                        h('div', { style: { fontSize: 12.5, color: C.sub, lineHeight: 1.6 } }, `🧭 训练重点：${drill.focus}`),
                        h(
                          'div',
                          { style: { paddingTop: 4 } },
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'oi-btn oi-btn-primary',
                              disabled: !!st.busy,
                              onClick: () => startModelingDrill(drill),
                            },
                            '开始 5 步建模快练 →',
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              )
            : h(
                'div',
                { className: 'oi-scroll' },
                h(
                  'div',
                  { style: { maxWidth: 860, margin: '0 auto', display: 'grid', gap: 18 } },
                  h(
                    'div',
                    { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                    ...MATH_PRIMERS.map((p) =>
                      h(
                        'button',
                        {
                          key: p.id,
                          type: 'button',
                          className: `oi-chip ${p.id === primer.id ? 'oi-chip-active' : ''}`,
                          onClick: () => setState({ activePrimerId: p.id }),
                        },
                        p.title.replace(/^微卡片 \d+ · /, ''),
                      ),
                    ),
                  ),
                  h(
                    'div',
                    { className: 'oi-card', style: { display: 'grid', gap: 18, padding: '22px 24px' } },
                    h(
                      'div',
                      null,
                      h('div', { style: { fontWeight: 800, fontSize: 16.5 } }, primer.title),
                      h('div', { style: { fontSize: 13, color: C.sub, marginTop: 4 } }, `${primer.tag} ｜ ${primer.term}`),
                    ),
                    ...primer.questions.map((item, qi) => {
                      const key = `${primer.id}:${qi}`
                      const picked = st.primerAnswers[key]
                      const answered = picked !== undefined
                      const isRight = picked === item.ans
                      return h(
                        'div',
                        {
                          key,
                          style: {
                            borderTop: qi > 0 ? `1px solid ${C.border}` : 'none',
                            paddingTop: qi > 0 ? 18 : 0,
                            display: 'grid',
                            gap: 12,
                          },
                        },
                        h('div', { style: { fontSize: 15, fontWeight: 600, lineHeight: 1.65 } }, `Q${qi + 1}. ${item.q}`),
                        h(
                          'div',
                          { style: { display: 'flex', gap: 10, flexWrap: 'wrap' } },
                          ...item.options.map((opt, oi) =>
                            h(
                              'button',
                              {
                                key: oi,
                                type: 'button',
                                className: 'oi-btn',
                                style:
                                  answered && oi === item.ans
                                    ? { borderColor: C.ok, color: C.ok, padding: '9px 16px', fontSize: 14 }
                                    : answered && oi === picked && !isRight
                                      ? { borderColor: C.err, color: C.err, padding: '9px 16px', fontSize: 14 }
                                      : { padding: '9px 16px', fontSize: 14 },
                                onClick: () =>
                                  setState({ primerAnswers: { ...st.primerAnswers, [key]: oi } }),
                              },
                              opt,
                            ),
                          ),
                        ),
                        answered
                          ? h(
                              'div',
                              {
                                style: {
                                  fontSize: 13.5,
                                  lineHeight: 1.7,
                                  padding: '10px 14px',
                                  borderRadius: 10,
                                  background: C.base,
                                  color: isRight ? C.ok : C.warn,
                                },
                              },
                              `${isRight ? '✅ 答对了！' : '💡 差一点！'} ${item.explain}`,
                            )
                          : null,
                      )
                    }),
                  ),
                ),
              ),
      )
    }

    function ArchiveTab({ data, st }) {
      const k = data.kpis30d
      const agyReady = Boolean(data.agy?.ready || data.openai?.ready)
      const notes = data.courseNotes || []

      return h(
        'div',
        { className: 'oi-scroll' },
        h(
          'div',
          { className: 'oi-container' },
          // Sub-tabs
          h(
            'div',
            { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 } },
            h(
              'div',
              { className: 'oi-nav-seg' },
              h(
                'button',
                {
                  type: 'button',
                  className: `oi-nav-btn ${st.archiveSubTab === 'mistakes' ? 'oi-nav-btn-active' : ''}`,
                  onClick: () => setState({ archiveSubTab: 'mistakes' }),
                },
                `🃏 我的通关秘籍（${data.mistakeCards.length}）`,
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: `oi-nav-btn ${st.archiveSubTab === 'habits' ? 'oi-nav-btn-active' : ''}`,
                  onClick: () => setState({ archiveSubTab: 'habits' }),
                },
                `🛡️ 防坑小习惯（${data.codingHabits?.total ?? 0}）`,
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: `oi-nav-btn ${st.archiveSubTab === 'notes' ? 'oi-nav-btn-active' : ''}`,
                  onClick: () => setState({ archiveSubTab: 'notes' }),
                },
                `📖 课程讲义（${notes.length}）`,
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: `oi-nav-btn ${st.archiveSubTab === 'localcpp' ? 'oi-nav-btn-active' : ''}`,
                  onClick: () => setState({ archiveSubTab: 'localcpp' }),
                },
                `📂 本地 C++ 资料库（${data.localCppCatalog?.totalIndexed || 0}）`,
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: `oi-nav-btn ${st.archiveSubTab === 'stats' ? 'oi-nav-btn-active' : ''}`,
                  onClick: () => setState({ archiveSubTab: 'stats' }),
                },
                data.isWindows ? '📊 成长与同步' : '📊 成长档案与家长教研',
              ),
            ),
            h(
              'div',
              { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
              h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn oi-btn-primary',
                  disabled: !!st.busy,
                  onClick: () => triggerSync('git-sync', 'Git 双机同步'),
                },
                st.busy === 'sync:git-sync' ? '同步中…' : '☁️ 一键同步进度',
              ),
            ),
          ),

          st.archiveSubTab === 'mistakes'
            ? data.mistakeCards.length === 0
              ? h(
                  'div',
                  { className: 'oi-card-flat', style: { textAlign: 'center', padding: '44px 24px', color: C.sub, fontSize: 14 } },
                  '还没有存入第一张通关秘籍卡！在教练室聊完一道题后，点顶部的「💾 存秘籍卡」就能一键归档到这里。',
                )
              : h(
                  'div',
                  { className: 'oi-grid-3' },
                  ...data.mistakeCards.map((c) =>
                    h(
                      'div',
                      {
                        key: c.file,
                        className: 'oi-card',
                        onClick: () => openDoc(c.file, c.title),
                        style: { cursor: 'pointer', display: 'grid', gap: 8 },
                      },
                      h(
                        'div',
                        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 } },
                        h('span', { style: { fontWeight: 700, fontSize: 14, lineHeight: 1.4 } }, c.title),
                        h('span', { className: 'oi-pill', style: { color: C.accent } }, c.dimension),
                      ),
                      c.motto ? h('div', { style: { fontSize: 13, color: C.sub, lineHeight: 1.55 } }, `口诀：${c.motto}`) : null,
                    ),
                  ),
                )
            : st.archiveSubTab === 'habits'
              ? (() => {
                  const habitsData = data.codingHabits || {}
                  const allHabits = Array.isArray(habitsData.items) ? habitsData.items : []
                  const habitCats = Array.isArray(habitsData.categories) ? habitsData.categories : []
                  const catLabelMap = Object.fromEntries(habitCats.map((c) => [c.id, c.label]))
                  const checksMap = st.habitChecks || {}
                  const mergedHabits = allHabits.map((it) => {
                    const chk = checksMap[it.id]
                    const checkCount = Math.max(Number(it.checkCount || 0), Number(chk?.count || 0))
                    return { ...it, checkCount }
                  })
                  const redHabits = mergedHabits.filter((it) => it.severity === 'red')
                  const filteredHabits = mergedHabits.filter((it) => {
                    if (st.habitCatFilter && st.habitCatFilter !== 'all' && it.category !== st.habitCatFilter) return false
                    if (st.habitSevFilter && st.habitSevFilter !== 'all' && it.severity !== st.habitSevFilter) return false
                    return true
                  })
                  const sevMeta = (sev) =>
                    sev === 'red'
                      ? { label: '🔴 近期高危', color: C.err }
                      : sev === 'green'
                        ? { label: '🟢 已养成', color: C.ok }
                        : { label: '🟡 留意巩固', color: C.warn }

                  return h(
                    'div',
                    { style: { display: 'grid', gap: 14 } },
                    h(
                      'div',
                      {
                        className: 'oi-card-flat',
                        style: {
                          padding: '14px 16px',
                          borderColor: redHabits.length > 0 ? C.warn : C.border,
                          display: 'grid',
                          gap: 10,
                        },
                      },
                      h(
                        'div',
                        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 } },
                        h(
                          'div',
                          null,
                          h('div', { style: { fontWeight: 800, fontSize: 15, color: C.text } }, `🎯 考前/交前 1 分钟重点盯防（🔴 ${redHabits.length} 条近期高危 · 共 ${mergedHabits.length} 条真实踩坑沉淀）`),
                          h('div', { style: { fontSize: 12.5, color: C.sub, marginTop: 3 } }, '每条都来自你自己的真实提交与复盘记录。写完代码先扫一遍，或点「10 秒找茬小测」当裁判抓虫！'),
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-primary',
                            onClick: () => void runStaticCheck(''),
                          },
                          '🧪 贴代码做 13 项静态体检',
                        ),
                      ),
                      redHabits.length > 0
                        ? h(
                            'div',
                            { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                            ...redHabits.map((rh) =>
                              h(
                                'button',
                                {
                                  key: `red-pill-${rh.id}`,
                                  type: 'button',
                                  className: 'oi-chip',
                                  style: { borderColor: C.err, color: C.text, fontSize: 12 },
                                  onClick: () => setState({ habitCatFilter: rh.category, habitSevFilter: 'red' }),
                                },
                                `🔴 ${rh.code} ${rh.title.slice(0, 18)}${rh.title.length > 18 ? '…' : ''}`,
                              ),
                            ),
                          )
                        : null,
                    ),
                    h(
                      'div',
                      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 } },
                      h(
                        'div',
                        { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                        h(
                          'button',
                          {
                            type: 'button',
                            className: `oi-chip ${st.habitCatFilter === 'all' ? 'oi-chip-active' : ''}`,
                            onClick: () => setState({ habitCatFilter: 'all' }),
                          },
                          `全部场景（${mergedHabits.length}）`,
                        ),
                        ...habitCats.map((cat) => {
                          const cnt = mergedHabits.filter((x) => x.category === cat.id).length
                          return h(
                            'button',
                            {
                              key: cat.id,
                              type: 'button',
                              className: `oi-chip ${st.habitCatFilter === cat.id ? 'oi-chip-active' : ''}`,
                              onClick: () => setState({ habitCatFilter: cat.id }),
                            },
                            `${cat.label}（${cnt}）`,
                          )
                        }),
                      ),
                      h(
                        'div',
                        { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                        ...[
                          { id: 'all', label: '全部状态' },
                          { id: 'red', label: `🔴 高危（${mergedHabits.filter((x) => x.severity === 'red').length}）` },
                          { id: 'yellow', label: `🟡 留意（${mergedHabits.filter((x) => x.severity === 'yellow').length}）` },
                          { id: 'green', label: `🟢 已养成（${mergedHabits.filter((x) => x.severity === 'green').length}）` },
                        ].map((opt) =>
                          h(
                            'button',
                            {
                              key: opt.id,
                              type: 'button',
                              className: `oi-chip ${st.habitSevFilter === opt.id ? 'oi-chip-active' : ''}`,
                              onClick: () => setState({ habitSevFilter: opt.id }),
                            },
                            opt.label,
                          ),
                        ),
                      ),
                    ),
                    filteredHabits.length === 0
                      ? h(
                          'div',
                          { className: 'oi-card-flat', style: { textAlign: 'center', padding: '36px 20px', color: C.sub, fontSize: 13.5 } },
                          '当前筛选条件下暂无防坑小习惯条目，点击「全部状态」查看全部记录。',
                        )
                      : h(
                          'div',
                          { style: { display: 'grid', gap: 12 } },
                          ...filteredHabits.map((hb) => {
                            const sm = sevMeta(hb.severity)
                            return h(
                              'div',
                              {
                                key: hb.id,
                                className: 'oi-card',
                                style: {
                                  display: 'grid',
                                  gap: 10,
                                  borderLeft: `4px solid ${sm.color}`,
                                },
                              },
                              h(
                                'div',
                                { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 } },
                                h(
                                  'div',
                                  { style: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' } },
                                  h('span', { className: 'oi-pill', style: { color: sm.color, borderColor: sm.color, fontWeight: 700 } }, `${hb.code} · ${sm.label}`),
                                  catLabelMap[hb.category]
                                    ? h('span', { className: 'oi-pill', style: { color: C.sub } }, catLabelMap[hb.category])
                                    : null,
                                  h('span', { style: { fontWeight: 800, fontSize: 14.5, color: C.text } }, hb.title),
                                ),
                                hb.checkCount > 0
                                  ? h('span', { className: 'oi-pill', style: { color: C.ok, borderColor: C.ok, fontWeight: 700 } }, `✅ 已自查 ${hb.checkCount} 次`)
                                  : null,
                              ),
                              hb.badCode || hb.goodCode
                                ? h(
                                    'div',
                                    { className: 'oi-grid-2', style: { gap: 10 } },
                                    h(
                                      'div',
                                      { style: { padding: '8px 10px', borderRadius: 8, background: C.base, border: `1px solid ${C.err}` } },
                                      h('div', { style: { fontSize: 11.5, fontWeight: 700, color: C.err, marginBottom: 4 } }, '❌ 易错写法'),
                                      h('pre', { style: { margin: 0, fontSize: 12, lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', color: C.text } }, hb.badCode),
                                    ),
                                    h(
                                      'div',
                                      { style: { padding: '8px 10px', borderRadius: 8, background: C.base, border: `1px solid ${C.ok}` } },
                                      h('div', { style: { fontSize: 11.5, fontWeight: 700, color: C.ok, marginBottom: 4 } }, '✅ 安全写法'),
                                      h('pre', { style: { margin: 0, fontSize: 12, lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', color: C.text } }, hb.goodCode),
                                    ),
                                  )
                                : null,
                              hb.why ? h('div', { style: { fontSize: 13, color: C.text, lineHeight: 1.55 } }, `💡 原因：${hb.why}`) : null,
                              hb.evidence ? h('div', { style: { fontSize: 12, color: C.sub } }, `📌 你的真实踩坑出处：${hb.evidence}`) : null,
                              h(
                                'div',
                                { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', paddingTop: 2 } },
                                h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-btn oi-btn-primary',
                                    style: { padding: '5px 11px', fontSize: 12.5 },
                                    onClick: () => launchHabitSpotBugDrill(hb),
                                  },
                                  '🧪 10 秒找茬小测',
                                ),
                                h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-btn',
                                    style: { padding: '5px 11px', fontSize: 12.5, borderColor: C.ok, color: C.ok },
                                    onClick: () => recordHabitCheck(hb.id, 'check'),
                                  },
                                  hb.checkCount > 0 ? `✅ 再记 1 次自查（当前 ${hb.checkCount} 次）` : '✅ 交前已自查',
                                ),
                                hb.checkCount > 0
                                  ? h(
                                      'button',
                                      {
                                        type: 'button',
                                        className: 'oi-btn oi-btn-ghost',
                                        style: { padding: '5px 9px', fontSize: 12, color: C.sub },
                                        onClick: () => recordHabitCheck(hb.id, 'reset'),
                                      },
                                      '↺ 归零',
                                    )
                                  : null,
                              ),
                            )
                          }),
                        ),
                  )
                })()
            : st.archiveSubTab === 'notes'
              ? notes.length === 0
                ? h(
                    'div',
                    { className: 'oi-card-flat', style: { textAlign: 'center', padding: '44px 24px', color: C.sub, fontSize: 14 } },
                    'courses/notes/ 目录下还没有整理好的课程讲义。',
                  )
                : h(
                    'div',
                    { className: 'oi-grid-2' },
                    ...notes.map((n) =>
                      h(
                        'div',
                        {
                          key: n.file,
                          className: 'oi-card',
                          style: { display: 'grid', gap: 10 },
                        },
                        h(
                          'div',
                          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 } },
                          h('div', { style: { fontWeight: 800, fontSize: 15, lineHeight: 1.4 } }, n.title),
                          n.date ? h('span', { className: 'oi-pill', style: { color: C.sub, whiteSpace: 'nowrap' } }, n.date) : null,
                        ),
                        n.summary ? h('div', { style: { fontSize: 13, color: C.sub, lineHeight: 1.6 } }, n.summary) : null,
                        h(
                          'div',
                          { style: { display: 'flex', gap: 8, flexWrap: 'wrap', paddingTop: 2 } },
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'oi-btn',
                              onClick: () => openDoc(n.file, n.title),
                            },
                            '📖 阅读讲义',
                          ),
                          !n.pinned && Array.isArray(n.problems) && n.problems.length > 0
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'oi-btn oi-btn-primary',
                                  disabled: !!st.busy,
                                  onClick: () => setState({ lectureDigestModal: n }),
                                },
                                '🧑‍🏫 带我读懂数学推导',
                              )
                            : null,
                          h(
                            'button',
                            {
                              type: 'button',
                              className: n.pinned ? 'oi-btn oi-btn-primary' : 'oi-btn',
                              disabled: !!st.busy,
                              onClick: () =>
                                launchCoachSession({
                                  presetId: 'oi-coach',
                                  title: `讲义变式 · ${n.title.slice(0, 14)}`,
                                  displayText: `基于讲义「${n.title}」出 1 道全新变式建模题练手`,
                                  previewQuery: '',
                                  skipProblemContext: true,
                                  prompt: `教练，我刚复习完课程讲义「${n.title}」（${n.summary || '建模专题'}）。请你基于同一类核心母模型，**新编 1 道变式建模微题**（附 1 组 N=3~4 具体小数字例子，不要照抄讲义原题结论，绝不剧透算法方向），按【实战探索 + 数学搭桥 5 步法】先带我手算 1 步再扶着翻译成数学式！`,
                                }),
                            },
                            '🎯 练 1 道变式建模题',
                          ),
                        ),
                      ),
                    ),
                  )
              : st.archiveSubTab === 'localcpp'
                ? (() => {
                    const sf = st.studyFoldersInfo || {}
                    const bound = Array.isArray(sf.boundFolders) ? sf.boundFolders : []
                    const cands = (Array.isArray(sf.candidates) ? sf.candidates : []).filter((c) => !c.alreadyBound)
                    const cat = sf.catalog || data.localCppCatalog || null
                    const displayFolders = data.isWindows ? bound : bound.length > 0 ? bound : cat?.folders || []
                    const recentFiles = Array.isArray(cat?.recentFiles) ? cat.recentFiles : []
                    return h(
                      'div',
                      { style: { display: 'grid', gap: 16 } },
                      h(
                        'div',
                        { className: 'oi-card', style: { display: 'grid', gap: 12 } },
                        h(
                          'div',
                          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                          h(
                            'div',
                            { style: { display: 'grid', gap: 3 } },
                            h('div', { style: { fontWeight: 800, fontSize: 15.5 } }, '📂 桥接本地「C++学习」工作区与历史代码库'),
                            h(
                              'div',
                              { style: { fontSize: 13, color: C.sub, lineHeight: 1.6 } },
                              data.isWindows
                                ? '自动识别并关联本机 DeepSeek Harness 里的「C++学习」主目录：你在原生窗口问的每一道题会自动归档进历史对话，以前的 .cpp 练习与笔记也能直接在这里查阅或发给教练（绝不上传 .exe 等大体积编译垃圾）。'
                                : '自动接收孩子 Windows 端关联的「C++学习」目录索引与最近修改的 .cpp 源码摘要（孩子端原生窗口提问已同步在教练室左侧历史对话中）。',
                            ),
                          ),
                          data.isWindows
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'oi-btn',
                                  disabled: !!st.busy,
                                  onClick: () => manageStudyFolder('rescan'),
                                },
                                st.busy === 'study:rescan' ? '扫描中…' : '🔄 立即扫描原生提问与代码',
                              )
                            : null,
                        ),
                        displayFolders.length > 0
                          ? h(
                              'div',
                              { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                              ...displayFolders.map((b) =>
                                h(
                                  'div',
                                  {
                                    key: b.label,
                                    style: {
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: 8,
                                      padding: '7px 12px',
                                      borderRadius: 9,
                                      border: `1px solid ${C.ok}`,
                                      background: C.layer,
                                      fontSize: 12.5,
                                    },
                                  },
                                  h('span', { style: { fontWeight: 700, color: C.ok } }, `✓ 已关联：${b.label}`),
                                  b.path ? h('span', { style: { color: C.sub } }, b.path) : null,
                                  b.cppCount !== undefined ? h('span', { style: { color: C.sub } }, `（${b.cppCount} 份代码 / ${b.docCount || 0} 份资料）`) : null,
                                  data.isWindows
                                    ? h(
                                        'button',
                                        {
                                          type: 'button',
                                          className: 'oi-btn oi-btn-ghost',
                                          style: { padding: '2px 6px', fontSize: 11.5 },
                                          onClick: () => manageStudyFolder('remove', { label: b.label, folderPath: b.path }),
                                        },
                                        '解除',
                                      )
                                    : null,
                                ),
                              ),
                            )
                          : h(
                              'div',
                              { style: { fontSize: 13, color: C.sub } },
                              data.isWindows
                                ? '暂未检测到关联目录，可从下方本机工作区一键点选或直接粘贴文件夹路径（如 D:\\C++学习）：'
                                : '等待孩子在 Windows 端打开一次学习台，系统将自动识别他的「C++学习」目录并同步目录清单过来。',
                            ),
                        data.isWindows && cands.length > 0
                          ? h(
                              'div',
                              { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                              h('span', { style: { fontSize: 12.5, color: C.sub, fontWeight: 600 } }, '发现本机工作区（点此一键接入）：'),
                              ...cands.map((c) =>
                                h(
                                  'button',
                                  {
                                    key: c.path,
                                    type: 'button',
                                    className: c.matchedByName ? 'oi-btn oi-btn-primary' : 'oi-btn',
                                    disabled: !!st.busy,
                                    onClick: () => manageStudyFolder('add', { folderPath: c.path, label: c.label }),
                                  },
                                  `+ 接入「${c.label}」`,
                                ),
                              ),
                            )
                          : null,
                        data.isWindows
                          ? h(
                              'div',
                              { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', paddingTop: 2 } },
                              h('input', {
                                type: 'text',
                                className: 'oi-input-sm',
                                style: { flex: '1 1 260px', maxWidth: 420 },
                                placeholder: '手动指定本地 C++ 资料夹路径（例如 D:\\C++学习）…',
                                value: st.studyPathDraft,
                                onChange: (e) => setState({ studyPathDraft: e.target.value }),
                              }),
                              h('input', {
                                type: 'text',
                                className: 'oi-input-sm',
                                style: { width: 150 },
                                placeholder: '别名（可选，如 C++学习）',
                                value: st.studyLabelDraft,
                                onChange: (e) => setState({ studyLabelDraft: e.target.value }),
                              }),
                              h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'oi-btn oi-btn-primary',
                                  disabled: !!st.busy || !st.studyPathDraft.trim(),
                                  onClick: () =>
                                    manageStudyFolder('add', {
                                      folderPath: st.studyPathDraft.trim(),
                                      label: st.studyLabelDraft.trim() || undefined,
                                    }),
                                },
                                '绑定目录',
                              ),
                            )
                          : null,
                      ),
                      recentFiles.length > 0
                        ? h(
                            'div',
                            { className: 'oi-card', style: { display: 'grid', gap: 10 } },
                            h(
                              'div',
                              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                              h('div', { style: { fontWeight: 800, fontSize: 15 } }, `📄 最近活跃的本地 C++ 源码与学习资料（共索引 ${cat?.totalIndexed || recentFiles.length} 份文件）`),
                              cat?.updatedAt ? h('span', { style: { fontSize: 12, color: C.sub } }, `索引时间：${fmtIsoShort(cat.updatedAt)}`) : null,
                            ),
                            h(
                              'div',
                              { className: 'oi-grid-2' },
                              ...recentFiles.map((f) =>
                                h(
                                  'div',
                                  {
                                    key: `${f.folderLabel}:${f.relPath}`,
                                    style: {
                                      padding: '11px 14px',
                                      borderRadius: 10,
                                      border: `1px solid ${C.border}`,
                                      background: C.layer,
                                      display: 'grid',
                                      gap: 7,
                                    },
                                  },
                                  h(
                                    'div',
                                    { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 } },
                                    h('div', { style: { fontWeight: 700, fontSize: 13.5, wordBreak: 'break-all' } }, f.relPath),
                                    h('span', { className: 'oi-pill', style: { color: C.accent, whiteSpace: 'nowrap' } }, f.folderLabel),
                                  ),
                                  h(
                                    'div',
                                    { style: { fontSize: 12, color: C.sub } },
                                    `更新：${fmtIsoShort(f.updatedAt)} · ${(Math.max(0.1, (f.sizeBytes || 0) / 1024)).toFixed(1)} KB`,
                                  ),
                                  f.ext !== '.pdf'
                                    ? h(
                                        'div',
                                        { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                                        h(
                                          'button',
                                          {
                                            type: 'button',
                                            className: 'oi-btn',
                                            onClick: () => openLocalCppFile(f.folderLabel, f.relPath, false),
                                          },
                                          '📖 查看内容',
                                        ),
                                        h(
                                          'button',
                                          {
                                            type: 'button',
                                            className: 'oi-btn oi-btn-primary',
                                            onClick: () => openLocalCppFile(f.folderLabel, f.relPath, true),
                                          },
                                          '💬 拿这份代码问教练',
                                        ),
                                      )
                                    : h('div', { style: { fontSize: 12, color: C.sub } }, 'PDF 资料（请在本地目录直接打开阅读）'),
                                ),
                              ),
                            ),
                          )
                        : null,
                    )
                  })()
              : h(
                  'div',
                  { style: { display: 'grid', gap: 18 } },
                  // Clean summary strip
                  h(
                    'div',
                    { className: 'oi-grid-3' },
                    h(
                      'div',
                      { className: 'oi-card', style: { display: 'grid', gap: 4 } },
                      h('div', { style: { fontSize: 12.5, color: C.sub, fontWeight: 600 } }, '四平台去重通过题数'),
                      h('div', { style: { fontSize: 28, fontWeight: 800, color: C.accent } }, `${data.totals.uniqueAc} 题`),
                      h('div', { style: { fontSize: 12.5, color: C.sub } }, `近 7 天新过 ${k.recent7Ac} 题 · 总提交 ${data.totals.submissions} 次`),
                    ),
                    h(
                      'div',
                      { className: 'oi-card', style: { display: 'grid', gap: 4 } },
                      h('div', { style: { fontSize: 12.5, color: C.sub, fontWeight: 600 } }, '近 30 天单题 ≥4 交占比'),
                      h('div', { style: { fontSize: 28, fontWeight: 800, color: k.runawayRate > 15 ? C.warn : C.ok } }, `${k.runawayRate}%`),
                      h(
                        'div',
                        { style: { fontSize: 12.5, color: C.sub } },
                        `${k.runawayProbs}/${k.probsAttempted} 道编程题 · 目标 ≤ 15%${k.objPapers30d > 0 ? `（另含 ${k.objPapers30d} 套客观卷）` : ''}`,
                      ),
                    ),
                    h(
                      'div',
                      { className: 'oi-card', style: { display: 'grid', gap: 4 } },
                      h('div', { style: { fontSize: 12.5, color: C.sub, fontWeight: 600 } }, 'AtCoder Rating / 近 30 天 CE'),
                      h('div', { style: { fontSize: 28, fontWeight: 800, color: C.text } }, `${data.student.atcoderRating ?? '--'} / ${k.ceCount} CE`),
                      h(
                        'div',
                        { style: { fontSize: 12.5, color: C.sub } },
                        `最高表现 ${data.student.atcoderPeakPerf ?? '--'}${data.student.atcoderLatestContest ? ` (${data.student.atcoderLatestContest})` : ''} · 同期 TLE ${k.tleCount} 次`,
                      ),
                    ),
                  ),

                  // Parent tools (macOS only)
                  !data.isWindows
                    ? h(
                        'div',
                        { className: 'oi-card', style: { display: 'grid', gap: 12 } },
                        h('div', { style: { fontWeight: 700, fontSize: 14.5 } }, '🛠️ 家长端教研与数据同步（仅 Mac 家长端显示）'),
                        h(
                          'div',
                          { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                          h('button', { type: 'button', className: 'oi-btn oi-btn-primary', disabled: !!st.busy, onClick: () => triggerSync('all-ojs', '四平台增量抓题') }, st.busy === 'sync:all-ojs' ? '四平台抓题中…' : '⚡ 一键同步四平台'),
                          h('button', { type: 'button', className: 'oi-btn', disabled: !!st.busy, onClick: () => triggerSync('oilibaitian', '同步信奥李拜天') }, st.busy === 'sync:oilibaitian' ? '同步中…' : '🔄 同步李拜天'),
                          h('button', { type: 'button', className: 'oi-btn', disabled: !!st.busy, onClick: () => triggerSync('atcoder', '同步 AtCoder') }, st.busy === 'sync:atcoder' ? '同步中…' : '🔄 同步 AtCoder'),
                          h('button', { type: 'button', className: 'oi-btn', disabled: !!st.busy, onClick: () => triggerSync('haoba', '同步号爸平台') }, st.busy === 'sync:haoba' ? '同步中…' : '🔄 同步号爸'),
                          h('button', { type: 'button', className: 'oi-btn', disabled: !!st.busy, onClick: () => triggerSync('timeline', '重建时间线') }, st.busy === 'sync:timeline' ? '重建中…' : '⏱️ 重建时间线'),
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'oi-btn',
                              disabled: !!st.busy,
                              onClick: () =>
                                launchCoachSession({
                                  presetId: 'oi-parent',
                                  title: '家长教研 · 周期诊断',
                                  displayText: '生成本周四维学习诊断与下周薄弱点建议',
                                  prompt: '请结合 profile/ 与 training/sync_logs/ 的最新四平台数据，按 parent-diagnosis 技能与核心习惯指标，帮我分析麒麒最近一周的进展与下周最该补的 2 个薄弱点。',
                                }),
                            },
                            '📊 呼叫家长教研官',
                          ),
                          agyReady
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'oi-btn',
                                  style: st.useAgyBrain ? { borderColor: C.ok, color: C.ok } : { color: C.sub },
                                  onClick: () => setState({ useAgyBrain: !st.useAgyBrain }),
                                },
                                st.useAgyBrain ? '🧠 外脑直连已开' : '🧠 外脑已关（仅 DSH 模型）',
                              )
                            : null,
                        ),
                      )
                    : null,

                  // Platform breakdown
                  h(
                    'div',
                    { className: 'oi-grid-2' },
                    ...(data.platforms || []).map((pl) =>
                      h(
                        'div',
                        {
                          key: pl.id,
                          className: 'oi-card',
                          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
                        },
                        h(
                          'div',
                          null,
                          h('div', { style: { fontWeight: 700, fontSize: 14 } }, `${pl.name}（${pl.account}）`),
                          h('div', { style: { fontSize: 12.5, color: C.sub, marginTop: 3 } }, `总提交 ${pl.submissions} 条 · AC ${pl.solved} 题`),
                        ),
                        h('span', { style: { fontSize: 12, color: C.sub } }, `更新：${fmtIsoShort(pl.updatedAt)}`),
                      ),
                    ),
                  ),

                  // Core docs reader
                  h(
                    'div',
                    { style: { display: 'grid', gap: 10 } },
                    h('div', { style: { fontWeight: 700, fontSize: 14.5 } }, '📚 学习档案直读'),
                    h(
                      'div',
                      { className: 'oi-grid-3' },
                      ...buildDocShortcuts(data).map((doc) =>
                        h(
                          'div',
                          {
                            key: doc.path,
                            className: 'oi-card',
                            onClick: () => openDoc(doc.path, doc.title),
                            style: { cursor: 'pointer', display: 'grid', gap: 5 },
                          },
                          h('div', { style: { fontWeight: 700, fontSize: 13.5 } }, doc.title),
                          h('div', { style: { fontSize: 12.5, color: C.sub, lineHeight: 1.5 } }, doc.desc),
                        ),
                      ),
                    ),
                  ),
                ),
        ),
      )
    }

    function normalizeMathLatex(raw) {
      let s = String(raw || '').trim()
      // Unwrap \text{...}, \mathrm{...}, \mathbf{...}, \texttt{...}, \mathbb{...}, \mathcal{...}
      for (let i = 0; i < 3; i++) {
        s = s.replace(/\\(?:text|mathrm|mathbf|mathit|texttt|textbf|textit|mathbb|mathcal|operatorname|mathsf)\{([^{}]*)\}/g, '$1')
        s = s.replace(/\\(?:binom|dbinom|tbinom)\{([^{}]+)\}\{([^{}]+)\}/g, 'C($1, $2)')
        s = s.replace(/\{([^{}]+)\s*\\choose\s*([^{}]+)\}/g, 'C($1, $2)')
        s = s.replace(/\\pmod\{([^{}]+)\}/g, ' (mod $1)')
        s = s.replace(/\\overline\{([^{}]+)\}/g, '$1')
      }
      // Convert \sqrt{a}
      s = s.replace(/\\sqrt\{([^{}]+)\}/g, (_m, inner) =>
        /^[a-zA-Z0-9]$/.test(inner.trim()) ? `√${inner.trim()}` : `√(${inner.trim()})`,
      )
      // Remove sizing/spacing macros
      s = s.replace(/\\(?:left|right|displaystyle|textstyle|big|Big|bigg|Bigg)\b/g, '')
      s = s.replace(/\\(?:,|;|!|quad|qquad|:)/g, ' ')
      // Common mathematical symbols
      const symMap = [
        [/\\(?:leqslant|leq?)(?![a-zA-Z])/g, ' ≤ '],
        [/\\(?:geqslant|geq?)(?![a-zA-Z])/g, ' ≥ '],
        [/\\lt(?![a-zA-Z])/g, ' < '],
        [/\\gt(?![a-zA-Z])/g, ' > '],
        [/\\neq?(?![a-zA-Z])/g, ' ≠ '],
        [/\\approx(?![a-zA-Z])/g, ' ≈ '],
        [/\\times(?![a-zA-Z])/g, ' × '],
        [/\\cdot(?![a-zA-Z])/g, ' · '],
        [/\\div(?![a-zA-Z])/g, ' ÷ '],
        [/\\pm(?![a-zA-Z])/g, ' ± '],
        [/\\(?:to|rightarrow)(?![a-zA-Z])/g, ' → '],
        [/\\leftarrow(?![a-zA-Z])/g, ' ← '],
        [/\\Rightarrow(?![a-zA-Z])/g, ' ⇒ '],
        [/\\Leftrightarrow(?![a-zA-Z])/g, ' ⇔ '],
        [/\\infty(?![a-zA-Z])/g, '∞'],
        [/\\(?:ldots|cdots|dots)(?![a-zA-Z])/g, '…'],
        [/\\sum(?![a-zA-Z])/g, '∑'],
        [/\\prod(?![a-zA-Z])/g, '∏'],
        [/\\lfloor(?![a-zA-Z])/g, '⌊'],
        [/\\rfloor(?![a-zA-Z])/g, '⌋'],
        [/\\lceil(?![a-zA-Z])/g, '⌈'],
        [/\\rceil(?![a-zA-Z])/g, '⌉'],
        [/\\(?:bmod|pmod)(?![a-zA-Z])/g, ' mod '],
        [/\\(log|min|max|gcd|lcm|sin|cos|abs)(?![a-zA-Z])/g, '$1'],
        [/\\mid(?![a-zA-Z])/g, ' | '],
        [/\\notin(?![a-zA-Z])/g, ' ∉ '],
        [/\\in(?![a-zA-Z])/g, ' ∈ '],
        [/\\subseteq(?![a-zA-Z])/g, ' ⊆ '],
        [/\\subset(?![a-zA-Z])/g, ' ⊂ '],
        [/\\cup(?![a-zA-Z])/g, ' ∪ '],
        [/\\cap(?![a-zA-Z])/g, ' ∩ '],
        [/\\emptyset(?![a-zA-Z])/g, '∅'],
        [/\\forall(?![a-zA-Z])/g, '∀'],
        [/\\exists(?![a-zA-Z])/g, '∃'],
        [/\\sim(?![a-zA-Z])/g, ' ~ '],
        [/\\\{/g, '{'],
        [/\\\}/g, '}'],
        [/\\%/g, '%'],
        [/\\_/g, '_'],
      ]
      for (const [re, rep] of symMap) s = s.replace(re, rep)
      return s.replace(/\s{2,}/g, ' ').trim()
    }

    function renderMathNodes(raw, keyPrefix, depth = 0) {
      const norm = depth === 0 ? normalizeMathLatex(raw) : String(raw || '').trim()
      // First handle \frac{num}{den} as true textbook stacked fraction
      if (depth < 3 && norm.includes('\\frac{')) {
        const out = []
        const fracRe = /\\frac\{([^{}]+)\}\{([^{}]+)\}/g
        let last = 0
        let idx = 0
        let m
        while ((m = fracRe.exec(norm)) !== null) {
          if (m.index > last) {
            out.push(...renderMathNodes(norm.slice(last, m.index), `${keyPrefix}-fp-${idx}`, depth + 1))
          }
          out.push(
            h(
              'span',
              { key: `${keyPrefix}-fr-${idx}`, className: 'oi-frac' },
              h('span', { className: 'oi-frac-num' }, ...renderMathNodes(m[1], `${keyPrefix}-fn-${idx}`, depth + 1)),
              h('span', { className: 'oi-frac-den' }, ...renderMathNodes(m[2], `${keyPrefix}-fd-${idx}`, depth + 1)),
            ),
          )
          idx++
          last = fracRe.lastIndex
        }
        if (last < norm.length) {
          out.push(...renderMathNodes(norm.slice(last), `${keyPrefix}-ft`, depth + 1))
        }
        if (out.length) return out
      }
      const nodes = []
      const scriptRe = /(\^|_)(?:\{([^{}]+)\}|([a-zA-Z0-9+-]))/g
      let last = 0
      let idx = 0
      let m
      while ((m = scriptRe.exec(norm)) !== null) {
        if (m.index > last) nodes.push(norm.slice(last, m.index))
        const tag = m[1] === '^' ? 'sup' : 'sub'
        const val = m[2] !== undefined ? m[2] : m[3]
        nodes.push(h(tag, { key: `${keyPrefix}-s-${idx++}` }, val))
        last = scriptRe.lastIndex
      }
      if (last < norm.length) nodes.push(norm.slice(last))
      return nodes.length ? nodes : [norm]
    }

    function isSafeMarkdownImageUrl(url) {
      const u = String(url || '').trim()
      if (!u) return false
      if (u.startsWith(`${API}/problem-image?`)) return true
      return /^https:\/\/(?:cdn\.luogu\.com\.cn|pic\.luogu\.com\.cn|img\.atcoder\.jp|www\.oilibaitian\.cn|oilibaitian\.cn|haoba\.vip)\//i.test(
        u,
      )
    }

    function renderInlineRich(line, keyPrefix) {
      // Protect escaped dollar signs (\$ -> placeholder)
      const ESC_DOLLAR = '\uE000'
      const src = String(line || '').replace(/\\\$/g, ESC_DOLLAR)
      const restore = (s) => s.replaceAll(ESC_DOLLAR, '$')
      // Match inline code, inline math ($...$ including OJ-style "$ n $" with inner spaces, or \(...\)), safe markdown images, safe https links, bold, strikethrough, or tight *italic*
      const tokenRe =
        /`([^`\n]+)`|\\\((.+?)\\\)|\$(?!\$)(?!\s*\$)([^$\n]+?)\$|!\[([^\]\n]*)\]\(([^\s)]+)\)|\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)|\*\*([^*\n]+?)\*\*|~~([^~\n]+?)~~|\*([^\s*](?:[^*\n]*?[^\s*])?)\*/g
      const out = []
      let last = 0
      let idx = 0
      let m
      while ((m = tokenRe.exec(src)) !== null) {
        if (m.index > last) out.push(restore(src.slice(last, m.index)))
        if (m[1] !== undefined) {
          out.push(h('code', { key: `${keyPrefix}-c-${idx++}`, className: 'oi-code-inline' }, restore(m[1])))
        } else if (m[2] !== undefined || m[3] !== undefined) {
          const expr = restore(m[2] !== undefined ? m[2] : m[3])
          // Guard against accidental prose span between two unrelated currency $ signs
          if (m[3] !== undefined && /^\s/.test(m[3]) && /[。！？；]/.test(expr)) {
            out.push(`$${expr}$`)
          } else if (expr.trim()) {
            out.push(
              h(
                'span',
                { key: `${keyPrefix}-m-${idx++}`, className: 'oi-math' },
                ...renderMathNodes(expr, `${keyPrefix}-mn-${idx}`),
              ),
            )
          } else {
            out.push(`$${expr}$`)
          }
        } else if (m[4] !== undefined && m[5] !== undefined) {
          const imgUrl = restore(m[5])
          if (isSafeMarkdownImageUrl(imgUrl)) {
            out.push(
              h(
                'span',
                {
                  key: `${keyPrefix}-imgw-${idx++}`,
                  style: {
                    display: 'block',
                    margin: '8px 0',
                    padding: 6,
                    borderRadius: 8,
                    background: '#ffffff',
                    border: `1px solid ${C.border}`,
                    maxWidth: '100%',
                    boxSizing: 'border-box',
                  },
                },
                h('img', {
                  src: imgUrl,
                  alt: restore(m[4]) || '题目配图',
                  loading: 'lazy',
                  referrerPolicy: 'no-referrer',
                  style: {
                    display: 'block',
                    maxWidth: '100%',
                    height: 'auto',
                    borderRadius: 4,
                  },
                }),
              ),
            )
          } else {
            out.push(restore(m[0]))
          }
        } else if (m[6] !== undefined && m[7] !== undefined) {
          out.push(
            h(
              'a',
              {
                key: `${keyPrefix}-a-${idx++}`,
                href: m[7],
                target: '_blank',
                rel: 'noopener noreferrer',
                style: { color: C.accent, textDecoration: 'underline' },
              },
              restore(m[6]),
            ),
          )
        } else if (m[8] !== undefined) {
          out.push(
            h(
              'strong',
              { key: `${keyPrefix}-b-${idx++}`, style: { fontWeight: 700 } },
              ...renderInlineRich(restore(m[8]), `${keyPrefix}-bi-${idx}`),
            ),
          )
        } else if (m[9] !== undefined) {
          out.push(
            h(
              'del',
              { key: `${keyPrefix}-s-${idx++}`, style: { opacity: 0.72 } },
              ...renderInlineRich(restore(m[9]), `${keyPrefix}-si-${idx}`),
            ),
          )
        } else if (m[10] !== undefined) {
          out.push(
            h(
              'em',
              { key: `${keyPrefix}-em-${idx++}`, style: { fontStyle: 'italic' } },
              ...renderInlineRich(restore(m[10]), `${keyPrefix}-emi-${idx}`),
            ),
          )
        }
        last = tokenRe.lastIndex
      }
      if (last < src.length) out.push(restore(src.slice(last)))
      return out.length ? out : ['']
    }

    function renderRichMessage(text, keyBase = 'r') {
      // 统一归一化 Windows CRLF (\r\n) 换行，防止 OJ 复制的 Markdown 样例代码块与行尾解析失效
      const raw = stripCoachControlTags(text).replace(/\r\n?/g, '\n')
      // 0. Split out <details><summary>...</summary>...</details> spoiler blocks
      const detRe = /<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi
      if (detRe.test(raw)) {
        detRe.lastIndex = 0
        const parts = []
        let last = 0
        let dm
        let idx = 0
        while ((dm = detRe.exec(raw)) !== null) {
          if (dm.index > last) {
            parts.push(...renderRichMessage(raw.slice(last, dm.index), `${keyBase}-pre-${idx}`))
          }
          parts.push(
            h(
              'details',
              { key: `${keyBase}-det-${idx}`, className: 'oi-details' },
              h('summary', null, ...renderInlineRich(dm[1].trim(), `${keyBase}-sum-${idx}`)),
              h('div', { style: { marginTop: 8 } }, ...renderRichMessage(dm[2].trim(), `${keyBase}-body-${idx}`)),
            ),
          )
          idx++
          last = detRe.lastIndex
        }
        if (last < raw.length) {
          parts.push(...renderRichMessage(raw.slice(last), `${keyBase}-tail`))
        }
        return parts
      }

      // 1. Split out fenced code blocks ```...```
      const codeSplitRe = /```[ \t]*([a-zA-Z0-9_+-]*)[ \t]*\n?([\s\S]*?)```/g
      const blocks = []
      let last = 0
      let m
      while ((m = codeSplitRe.exec(raw)) !== null) {
        if (m.index > last) blocks.push({ type: 'md', text: raw.slice(last, m.index) })
        blocks.push({ type: 'code', lang: m[1] || '', text: m[2].replace(/\n$/, '') })
        last = codeSplitRe.lastIndex
      }
      if (last < raw.length) blocks.push({ type: 'md', text: raw.slice(last) })

      const elements = []
      blocks.forEach((blk, bIdx) => {
        if (blk.type === 'code') {
          const codeLines = blk.text.split('\n')
          const hasLineNums = codeLines.length > 0 && codeLines.every((ln) => /^\s*\d+\s\|\s?/.test(ln))
          if (hasLineNums) {
            elements.push(
              h(
                'div',
                {
                  key: `${keyBase}-cb-${bIdx}`,
                  className: 'oi-code-block oi-code-numbered',
                  ...(blk.lang ? { 'data-lang': blk.lang } : {}),
                },
                ...codeLines.map((ln, li) => {
                  const mLn = /^\s*(\d+)\s\|\s?(.*)$/.exec(ln)
                  const num = mLn ? mLn[1] : String(li + 1)
                  const body = mLn ? mLn[2] : ln
                  return h(
                    'div',
                    { key: `${keyBase}-cb-${bIdx}-l-${li}`, className: 'oi-code-line' },
                    h('span', { className: 'oi-code-ln', 'aria-hidden': 'true' }, num),
                    h('span', { className: 'oi-code-src' }, body || ' '),
                  )
                }),
              ),
            )
            return
          }
          elements.push(
            h(
              'pre',
              {
                key: `${keyBase}-cb-${bIdx}`,
                className: 'oi-code-block',
                ...(blk.lang ? { 'data-lang': blk.lang } : {}),
              },
              blk.text,
            ),
          )
          return
        }
        // 对非代码块区域轻清洗网页拖选复制的 KaTeX 重复拆行
        const cleanedBlkText = cleanKatexPlainPaste(blk.text)
        // 2. Split out display math blocks $$...$$ or \[...\]
        const dispRe = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]/g
        let dLast = 0
        let dm
        let segIdx = 0
        const pushLines = (chunk) => {
          const lines = chunk.split('\n')
          let i = 0
          while (i < lines.length) {
            const ln = lines[i]
            const trimmed = ln.trim()
            // 独立成行的常见 OJ 中文段落标题自动渲染为小标题（方便直接网页拖选复制后预览）
            if (
              /^(?:题目描述|题目背景|输入格式|输出格式|数据范围|说明\/提示|提示|约束条件|样例(?:\s*\d+)?(?:\s*解释)?|输入数据(?:\s*\d+)?|输出数据(?:\s*\d+)?)$/.test(
                trimmed,
              )
            ) {
              elements.push(
                h(
                  'div',
                  { key: `${keyBase}-ojh-${bIdx}-${segIdx}-${i}`, style: { fontWeight: 800, fontSize: 15, margin: '8px 0 4px', color: C.accent } },
                  trimmed,
                ),
              )
              i++
              continue
            }
            // Markdown table detection
            if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|?$/.test(lines[i + 1].trim())) {
              const tableStart = i
              const parseRow = (row) =>
                row
                  .trim()
                  .replace(/^\|/, '')
                  .replace(/\|$/, '')
                  .split('|')
                  .map((c) => c.trim())
              const headers = parseRow(ln)
              i += 2
              const rows = []
              while (i < lines.length && lines[i].trim().startsWith('|')) {
                rows.push(parseRow(lines[i]))
                i++
              }
              elements.push(
                h(
                  'table',
                  { key: `${keyBase}-tbl-${bIdx}-${segIdx}-${tableStart}`, className: 'oi-md-table' },
                  h(
                    'thead',
                    null,
                    h(
                      'tr',
                      null,
                      ...headers.map((cell, ci) =>
                        h('th', { key: ci }, ...renderInlineRich(cell, `${keyBase}-th-${bIdx}-${tableStart}-${ci}`)),
                      ),
                    ),
                  ),
                  h(
                    'tbody',
                    null,
                    ...rows.map((r, ri) =>
                      h(
                        'tr',
                        { key: ri },
                        ...r.map((cell, ci) =>
                          h('td', { key: ci }, ...renderInlineRich(cell, `${keyBase}-td-${bIdx}-${i}-${ri}-${ci}`)),
                        ),
                      ),
                    ),
                  ),
                ),
              )
              continue
            }
            if (/^---+$/.test(trimmed)) {
              elements.push(
                h('hr', { key: `${keyBase}-hr-${bIdx}-${segIdx}-${i}`, style: { border: 'none', borderTop: `1px solid ${C.border}`, margin: '10px 0' } }),
              )
            } else if (/^>\s?/.test(trimmed)) {
              const qText = trimmed.replace(/^>\s?/, '')
              elements.push(
                h(
                  'div',
                  { key: `${keyBase}-q-${bIdx}-${segIdx}-${i}`, className: 'oi-quote' },
                  ...renderInlineRich(qText, `${keyBase}-qi-${bIdx}-${segIdx}-${i}`),
                ),
              )
            } else if (/^(#{1,6})\s+(.+)$/.test(trimmed) || /^(#{2,6})([^\s#\d].*)$/.test(trimmed)) {
              const hm = /^(#{1,6})\s+(.+)$/.exec(trimmed) || /^(#{2,6})([^\s#\d].*)$/.exec(trimmed)
              const lvl = hm[1].length
              const fSize = lvl === 1 ? 17.5 : lvl === 2 ? 16 : lvl === 3 ? 15 : 14.5
              elements.push(
                h(
                  'div',
                  { key: `${keyBase}-h-${bIdx}-${segIdx}-${i}`, style: { fontWeight: 800, fontSize: fSize, margin: '8px 0 4px' } },
                  ...renderInlineRich(hm[2], `${keyBase}-hi-${bIdx}-${segIdx}-${i}`),
                ),
              )
            } else if (/^[-*+]\s+(.+)$/.test(trimmed)) {
              const lm = /^[-*+]\s+(.+)$/.exec(trimmed)
              elements.push(
                h(
                  'div',
                  { key: `${keyBase}-ul-${bIdx}-${segIdx}-${i}`, className: 'oi-list-item' },
                  h('span', { style: { color: C.accent, fontWeight: 700, flexShrink: 0 } }, '•'),
                  h('div', { style: { flex: 1 } }, ...renderInlineRich(lm[1], `${keyBase}-uli-${bIdx}-${segIdx}-${i}`)),
                ),
              )
            } else if (/^(\d+)\.\s+(.+)$/.test(trimmed)) {
              const om = /^(\d+)\.\s+(.+)$/.exec(trimmed)
              elements.push(
                h(
                  'div',
                  { key: `${keyBase}-ol-${bIdx}-${segIdx}-${i}`, className: 'oi-list-item' },
                  h('span', { style: { color: C.accent, fontWeight: 700, flexShrink: 0 } }, `${om[1]}.`),
                  h('div', { style: { flex: 1 } }, ...renderInlineRich(om[2], `${keyBase}-oli-${bIdx}-${segIdx}-${i}`)),
                ),
              )
            } else {
              elements.push(
                h(
                  'div',
                  { key: `${keyBase}-l-${bIdx}-${segIdx}-${i}`, style: { minHeight: trimmed ? undefined : 6 } },
                  ...renderInlineRich(ln, `${keyBase}-li-${bIdx}-${segIdx}-${i}`),
                ),
              )
            }
            i++
          }
        }
        while ((dm = dispRe.exec(cleanedBlkText)) !== null) {
          if (dm.index > dLast) {
            pushLines(cleanedBlkText.slice(dLast, dm.index))
            segIdx++
          }
          const expr = dm[1] !== undefined ? dm[1] : dm[2]
          elements.push(
            h(
              'div',
              { key: `${keyBase}-dm-${bIdx}-${segIdx++}`, className: 'oi-math-block' },
              ...renderMathNodes(expr, `${keyBase}-dmn-${bIdx}-${segIdx}`),
            ),
          )
          dLast = dispRe.lastIndex
        }
        if (dLast < cleanedBlkText.length) pushLines(cleanedBlkText.slice(dLast))
      })
      return elements
    }

    function HistorySidebar({ st }) {
      const all = st.chatHistory || []
      const oiChats = all.filter((c) => c.source !== 'dsh-native')
      const nativeChats = all.filter((c) => c.source === 'dsh-native')
      const q = String(st.historyQuery || '').trim().toLowerCase()
      const basePool = q || st.showNativeHistory ? all : oiChats
      const filtered = q
        ? basePool.filter((c) => `${c.title} ${c.lastPreview}`.toLowerCase().includes(q))
        : basePool

      return h(
        'div',
        { className: 'oi-history-rail' },
        h(
          'div',
          { style: { padding: '12px 12px 8px', display: 'grid', gap: 8, borderBottom: `1px solid ${C.border}` } },
          h(
            'div',
            { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 } },
            h('span', { style: { fontSize: 12.5, fontWeight: 700, color: C.sub } }, `刷题历史（${oiChats.length}）`),
            h(
              'button',
              {
                type: 'button',
                className: 'oi-btn oi-btn-primary',
                style: { padding: '4px 10px', fontSize: 12 },
                onClick: () => cancelAgyRequest(true),
              },
              '+ 新题',
            ),
          ),
          all.length > 3
            ? h('input', {
                type: 'text',
                className: 'oi-input-sm',
                value: st.historyQuery,
                placeholder: '搜索题号或关键词…',
                onChange: (e) => setState({ historyQuery: e.target.value }),
              })
            : null,
        ),
        h(
          'div',
          { className: 'oi-history-list' },
          filtered.length === 0
            ? h(
                'div',
                { style: { fontSize: 12.5, color: C.sub, padding: '20px 8px', textAlign: 'center', lineHeight: 1.6 } },
                oiChats.length === 0 ? '聊完任意一道题后，记录会自动保存在这里，随时可以回看或继续推。' : '没有找到匹配的历史对话',
              )
            : filtered.map((item) => {
                const active = st.agyChat?.open && st.agyChat?.chatId === item.id
                return h(
                  'div',
                  {
                    key: item.id,
                    className: `oi-history-item ${active ? 'oi-history-item-active' : ''}`,
                    onClick: () => openChatFromHistory(item.id),
                  },
                  h(
                    'div',
                    { style: { minWidth: 0, flex: 1, display: 'grid', gap: 3 } },
                    h(
                      'div',
                      {
                        style: {
                          fontSize: 13,
                          fontWeight: 700,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        },
                      },
                      item.title,
                    ),
                    h(
                      'div',
                      { style: { fontSize: 11.5, color: C.sub, display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                      item.source === 'dsh-native'
                        ? h('span', { className: 'oi-pill', style: { fontSize: 10.5, padding: '1px 6px', color: C.accent, borderColor: C.accent } }, '原生窗口')
                        : null,
                      h('span', null, `${item.turns || 1} 轮`),
                      h('span', null, fmtIsoShort(item.updatedAt)),
                    ),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn oi-btn-ghost',
                      title: '删除这条历史记录',
                      style: { padding: '2px 6px', fontSize: 12, flexShrink: 0 },
                      onClick: (e) => {
                        e.stopPropagation()
                        void deleteChatFromHistory(item.id)
                      },
                    },
                    '×',
                  ),
                )
              }),
          !q && nativeChats.length > 0
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn oi-btn-ghost',
                  style: { width: '100%', fontSize: 11.5, marginTop: 6, color: C.sub },
                  onClick: () => setState({ showNativeHistory: !st.showNativeHistory }),
                },
                st.showNativeHistory ? '收起其他原生窗口记录' : `显示其他原生窗口记录（${nativeChats.length}）`,
              )
            : null,
        ),
      )
    }

    function SaveCardModal({ modal }) {
      if (!modal) return null
      const update = (patch) => setState({ saveCardModal: { ...modal, ...patch } })
      const dims = [
        { id: 'math', label: '数学建模 (math)' },
        { id: 'algorithm', label: '算法思路 (algorithm)' },
        { id: 'coding', label: '编程实现 (coding)' },
        { id: 'habit', label: '习惯策略 (habit)' },
      ]
      return h(
        'div',
        { className: 'oi-modal-bg', onClick: () => setState({ saveCardModal: null }) },
        h(
          'div',
          { className: 'oi-modal', style: { width: 'min(580px, 95vw)' }, onClick: (e) => e.stopPropagation() },
          h(
            'div',
            {
              style: {
                padding: '14px 20px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              },
            },
            h('div', { style: { fontWeight: 800, fontSize: 15 } }, '💾 保存 3 行通关秘籍卡到 mistakes/'),
            h('button', { type: 'button', className: 'oi-btn oi-btn-ghost', onClick: () => setState({ saveCardModal: null }) }, '关闭'),
          ),
          h(
            'div',
            { style: { padding: '18px 20px', display: 'grid', gap: 14, overflowY: 'auto' } },
            h(
              'div',
              { style: { display: 'grid', gridTemplateColumns: '1fr 130px', gap: 10 } },
              h(
                'div',
                null,
                h('label', { className: 'oi-field-label' }, '题目名称'),
                h('input', {
                  type: 'text',
                  className: 'oi-input-sm',
                  value: modal.title,
                  onChange: (e) => update({ title: e.target.value }),
                }),
              ),
              h(
                'div',
                null,
                h('label', { className: 'oi-field-label' }, '平台'),
                h(
                  'select',
                  {
                    className: 'oi-input-sm',
                    value: modal.platform,
                    onChange: (e) => update({ platform: e.target.value }),
                  },
                  h('option', { value: 'atcoder' }, 'AtCoder'),
                  h('option', { value: 'haoba' }, '号爸平台'),
                  h('option', { value: 'oilibaitian' }, '信奥李拜天'),
                  h('option', { value: 'luogu' }, '洛谷'),
                  h('option', { value: 'drill' }, '建模快练'),
                  h('option', { value: 'oj' }, '其他 OJ'),
                ),
              ),
            ),
            h(
              'div',
              null,
              h('label', { className: 'oi-field-label' }, '四维核心根因'),
              h(
                'div',
                { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                ...dims.map((d) =>
                  h(
                    'button',
                    {
                      key: d.id,
                      type: 'button',
                      className: `oi-chip ${modal.dimension === d.id ? 'oi-chip-active' : ''}`,
                      onClick: () => update({ dimension: d.id }),
                    },
                    d.label,
                  ),
                ),
              ),
            ),
            h(
              'div',
              null,
              h('label', { className: 'oi-field-label' }, '1. 刚才掉进的坑'),
              h('input', {
                type: 'text',
                className: 'oi-input-sm',
                placeholder: '例如：没去绝对值直接两重枚举，N=30万超时',
                value: modal.pitfall,
                onChange: (e) => update({ pitfall: e.target.value }),
              }),
            ),
            h(
              'div',
              null,
              h('label', { className: 'oi-field-label' }, '2. 破局的数学变形 / 极小反例'),
              h('input', {
                type: 'text',
                className: 'oi-input-sm',
                placeholder: '例如：按 j<i 和 j>i 去绝对值后分离变量，同色时候选集合一致',
                value: modal.breakthrough,
                onChange: (e) => update({ breakthrough: e.target.value }),
              }),
            ),
            h(
              'div',
              null,
              h('label', { className: 'oi-field-label' }, '3. 下次交前一句防坑口诀'),
              h('input', {
                type: 'text',
                className: 'oi-input-sm',
                placeholder: '例如：见 |i-j| 先去绝对值分左右，无解初值设 10⁹ 不设 INT_MAX',
                value: modal.motto,
                onChange: (e) => update({ motto: e.target.value }),
              }),
            ),
            h(
              'div',
              { style: { display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 4 } },
              h('button', { type: 'button', className: 'oi-btn', onClick: () => setState({ saveCardModal: null }) }, '取消'),
              h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn oi-btn-primary',
                  disabled: modal.saving || (!modal.pitfall.trim() && !modal.breakthrough.trim() && !modal.motto.trim()),
                  onClick: () => submitSaveCard(),
                },
                modal.saving ? '保存中…' : '确认存入 mistakes/',
              ),
            ),
          ),
        ),
      )
    }

    function StaticCheckModal({ modal }) {
      if (!modal) return null
      return h(
        'div',
        { className: 'oi-modal-bg', onClick: () => { staticCheckSeq++; setState({ staticCheckModal: null }) } },
        h(
          'div',
          { className: 'oi-modal', style: { width: 'min(640px, 95vw)' }, onClick: (e) => e.stopPropagation() },
          h(
            'div',
            {
              style: {
                padding: '14px 20px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              },
            },
            h('div', { style: { fontWeight: 800, fontSize: 15 } }, '🛡️ 交前 10 秒 C++ 工程暗雷自检（仅查语法坑，不剧透思路）'),
            h('button', { type: 'button', className: 'oi-btn oi-btn-ghost', onClick: () => { staticCheckSeq++; setState({ staticCheckModal: null }) } }, '关闭'),
          ),
          h(
            'div',
            { style: { padding: '16px 20px', display: 'grid', gap: 12, overflowY: 'auto' } },
            h('textarea', {
              className: 'oi-textarea',
              style: { minHeight: 150, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12.5 },
              placeholder: '把你的 C++ 代码贴到这里，立刻排查 multiset.erase(val)、快速幂漏取模、减法取模漏加模、并查集连错父节点等 13 大工程暗雷…',
              value: modal.code || '',
              onChange: (e) => {
                staticCheckSeq++
                setState({
                  staticCheckModal: {
                    ...modal,
                    code: e.target.value,
                    loading: false,
                    traps: null,
                    error: null,
                    checkedChars: 0,
                  },
                })
              },
              onKeyDown: (e) => {
                handleTextareaSelectAll(e)
              },
            }),
            h(
              'div',
              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
              h('span', { style: { fontSize: 12, color: C.sub } }, '注：只排查高频工程暗雷，业务下标与逻辑仍需自己拿 N≤4 样例验证'),
              h(
                'div',
                { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn',
                    onClick: () => {
                      staticCheckSeq++
                      setState({ staticCheckModal: null, tab: 'archive', archiveSubTab: 'habits' })
                    },
                  },
                  '🛡️ 查看防坑小习惯库',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn oi-btn-primary',
                    disabled: Boolean(modal.loading) || !String(modal.code || '').trim(),
                    onClick: () => void runStaticCheck(modal.code),
                  },
                  modal.loading ? '扫描中…' : '🔍 立即体检',
                ),
              ),
            ),
            modal.error
              ? h('div', { style: { fontSize: 12.5, color: C.err, fontWeight: 600 } }, modal.error)
              : Array.isArray(modal.traps)
                ? modal.traps.length === 0
                  ? h(
                      'div',
                      {
                        style: {
                          padding: '12px 14px',
                          borderRadius: 10,
                          border: `1px solid ${C.ok}`,
                          background: C.layer,
                          color: C.ok,
                          fontSize: 13,
                          fontWeight: 700,
                        },
                      },
                      '✅ 未检出常见 13 大 C++ 工程暗雷！记得在本地编译并自造一组极小数据跑通再提交。',
                    )
                  : h(
                      'div',
                      { style: { display: 'grid', gap: 8 } },
                      h('div', { style: { fontSize: 13, fontWeight: 700, color: C.warn } }, `⚠️ 发现 ${modal.traps.length} 处疑似高频工程暗雷：`),
                      ...modal.traps.map((t) =>
                        h(
                          'div',
                          {
                            key: t.id,
                            style: {
                              padding: '10px 12px',
                              borderRadius: 9,
                              border: `1px solid ${C.warn}`,
                              background: C.layer,
                              display: 'grid',
                              gap: 4,
                            },
                          },
                          h('div', { style: { fontWeight: 700, fontSize: 13, color: C.text } }, t.title),
                          h('div', { style: { fontSize: 12.5, color: C.sub } }, ...renderInlineRich(t.fix, `trap-${t.id}`)),
                        ),
                      ),
                    )
                : null,
          ),
        ),
      )
    }

    function startGesp8ProbSession(p, returnNav = null) {
      const canon = CLIENT_GESP8_PROG.find((x) => x.pid === String(p?.pid || ''))
      const sessVal = p.session && p.session !== '模考复盘' ? p.session : canon?.session || p.session || ''
      const sessionStr = sessVal ? `[GESP${sessVal} 八级] ` : ''
      const titleVal = p.title || canon?.title || ''
      const luoguVal = p.luoguPid || canon?.luoguPid || '-'
      const label = `${p.pid} ${sessionStr}${titleVal}`
      const arch = p.archetype || canon?.archetype || 'B'
      const unsolvedDisplay =
        arch === 'A'
          ? `按【⚡ A型·套模板直通】攻克【${label}】`
          : arch === 'C'
            ? `按【🔍 C型·画小图找规律】攻克【${label}】`
            : `按【🪜 B型·子任务原位升级】攻克【${label}】`
      const unsolvedPrompt =
        arch === 'A'
          ? `教练，我在完成李拜天老师作业并冲刺 12月26日 GESP C++ 八级（目标 80+ 分免初赛），现在做历年真题【${label}】（洛谷 ${luoguVal}，属于 A型·标准模板微变形）。第 1 轮请先拿 1 组不同物理量不撞数的具体小图带我顺着题意手算 1 步（严禁首轮剧透算法名、严禁在提问句里预埋反方向或改写后的新目标、绝不给代码）；等我自己看清数据规模瓶颈并独立想通建图/方向转化后，写代码阶段别让我绕弯多写废暴力，再引导我套熟模板冲满分！`
          : arch === 'C'
            ? `教练，我在完成李拜天老师作业并冲刺 12月26日 GESP C++ 八级（目标 80+ 分免初赛），现在做历年真题【${label}】（洛谷 ${luoguVal}，属于 C型·小图找规律计数）。请别让我先写全删重来的暴搜代码！第 1 轮先给 N = 3~4 极小图带我在演草纸数清合法方案（严禁首轮直接给结论或代码），再用 [ ? ] 挖空带我填出计数规律！`
            : `教练，我在完成李拜天老师作业并冲刺 12月26日 GESP C++ 八级（目标 80+ 分免初赛），现在做历年真题【${label}】（洛谷 ${luoguVal}，属于 B型·子任务阶梯原位升级）。第 1 轮先拿 N = 3~4 具体小数字带我手算破冰（严禁首轮剧透算法名或给代码）；摸清题意后先带我花几分钟写稳 40%~60% 子任务简短代码保底拿稳 15 分，再指着慢循环原位换零件升级 100% 满分！`
      void launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'gesp8-coach',
        title: `八级冲刺 · ${p.pid} ${titleVal}`,
        displayText: p.solved ? `口述重温八级真题【${label}】的核心建模与防坑点` : unsolvedDisplay,
        previewQuery: p.pid,
        ...(returnNav ? { returnNav } : {}),
        prompt: p.solved
          ? `教练，这道 GESP 八级真题【${label}】我之前做过了，现在冲刺 12.26 八级 80+ 分做防遗忘抽查：请别直接告诉我做法，考我 1 个关键建模步骤或边界坑点，看我还记不记得！`
          : unsolvedPrompt,
      })
    }

    function buildObjReviewPromptHint(paper, clearedMap = {}) {
      const wrongList = Array.isArray(paper?.wrongQuestions) ? paper.wrongQuestions : []
      const nextQ = wrongList.find((q) => !clearedMap[String(q)]) ?? wrongList[0] ?? null
      const clearedCnt = wrongList.filter((q) => Boolean(clearedMap[String(q)])).length
      const nextChoice =
        nextQ && paper?.wrongChoices?.[String(nextQ)] ? formatObjChoiceLabel(nextQ, paper.wrongChoices[String(nextQ)]) : ''
      return nextQ
        ? `系统已定位我答错的 ${wrongList.length} 道题（已清零 ${clearedCnt} 题）。本轮请先从第 ${nextQ} 题切入${nextChoice ? `（我当时误选了 ${nextChoice}）` : ''}！`
        : '如果系统已识别出我答错的题号，请先挑第 1 道错题用六年级具体小数字带我推算；如果没有识别到具体错题号，请先问我想先复盘第几题！'
    }

    function launchHomeworkItem(p) {
      if (p.isObjective) {
        if (!p.attempts) {
          openOjUrl(p.url, `${p.pid} ${p.displayTitle || p.title}`)
          return
        }
        const rawNum = p.bestScore !== null && p.bestScore !== undefined ? Number(p.bestScore) : null
        const scaled =
          p.scaledBest ??
          (rawNum !== null
            ? p.maxScore === 100 || rawNum > 50
              ? Math.round(rawNum * 5) / 10
              : Math.round(rawNum * 10) / 10
            : '--')
        const clearedMap = getObjClearedMapForPaper(p)
        const wrongList = Array.isArray(p.wrongQuestions) ? p.wrongQuestions : []
        const firstObjQ = wrongList.find((q) => !clearedMap[String(q)]) ?? wrongList[0] ?? null
        const nextHint = buildObjReviewPromptHint(p, clearedMap)
        return launchCoachSession({
          presetId: 'oi-coach',
          subMode: 'gesp8-obj-review',
          title: `八级客观复盘 · ${p.session || p.pid}`,
          displayText: `慢放复盘作业客观卷【${p.displayTitle || p.title}】（${firstObjQ ? `先从第 ${firstObjQ} 题切入，` : ''}当前最高折算 ${scaled}/50 分）`,
          previewQuery: p.pid,
          autoOpenPreview: true,
          prompt: `教练，我刚在信奥李拜天交了老师布置的【${p.displayTitle || p.title}】（题号 ${p.pid}，折算得分 ${scaled}/50 分，目标 ≥ 44/50 分）。请开启【GESP 八级客观卷错题慢放清零模式】，千万别一次性列出整套卷答案！${nextHint}`,
        })
      }
      if (p.isGesp8) {
        startGesp8ProbSession(p, null)
        return
      }
      const label = `#${p.pid} ${p.displayTitle || p.title}`
      void launchCoachSession({
        presetId: 'oi-coach',
        title: `课堂作业 · ${p.pid} ${p.title}`,
        displayText: `攻克李拜天老师作业【${label}】`,
        previewQuery: p.pid,
        prompt: buildQuickPrompt('hint', `信奥李拜天作业 ${label}`),
      })
    }

    async function launchObjReview(
      paper,
      returnNav = { tab: 'gesp8', gesp8SubTab: 'objective', label: '↩ 返回八级客观真题卷' },
    ) {
      const pidStr = String(paper?.pid || '').trim()
      const sessionStr = String(paper?.session || '').trim()
      const paperSubKey = String(paper?.submissionKey || '').trim()
      const paperLatestIso = String(paper?.latestAt || paper?.latestJudgeAt || '').trim()
      const paperLatestMs = paperLatestIso ? Date.parse(paperLatestIso) : NaN
      const expectedTitle = sessionStr ? `八级客观复盘 · ${sessionStr}` : ''
      const isSameSubmissionBatch = (c) => {
        const cSubKey = String(c?.objSubmissionKey || '').trim()
        if (paperSubKey && cSubKey) return cSubKey === paperSubKey
        if (Number.isFinite(paperLatestMs)) {
          const cTimeMs = Date.parse(String(c?.updatedAt || c?.createdAt || ''))
          if (Number.isFinite(cTimeMs) && cTimeMs < paperLatestMs) return false
        }
        return true
      }
      const isSamePaperOnly = (c) => {
        if (!c || c.mode === 'parent' || c.subMode !== 'gesp8-obj-review') return false
        const cPid = String(c.previewQuery || '').trim()
        return pidStr && cPid
          ? cPid === pidStr
          : Boolean(expectedTitle && String(c.title || '').trim().startsWith(expectedTitle))
      }
      const isSameObjSession = (c) => isSamePaperOnly(c) && isSameSubmissionBatch(c)
      if (state.agyChat?.open && isSameObjSession(state.agyChat)) {
        setState({
          tab: 'coach',
          returnNav,
          showHistoryRail: false,
          ...(state.problemPreview ? { showProblemPreview: true } : {}),
        })
        if (pidStr && (!state.problemPreview || String(state.problemPreview.submissionKey || '') !== paperSubKey)) {
          void fetchProblemPreview(pidStr, true)
        }
        return
      }
      const existingHit = (state.chatHistory || [])
        .slice()
        .sort((a, b) => String(b?.updatedAt || '').localeCompare(String(a?.updatedAt || '')))
        .find(isSameObjSession)
      if (existingHit) {
        await openChatFromHistory(existingHit.id)
        if (state.agyChat?.open && state.agyChat?.chatId === existingHit.id) {
          setState({ returnNav, showHistoryRail: false })
        }
        return
      }
      const hasOlderSamePaperChat = (state.chatHistory || []).some(isSamePaperOnly)
      const clearedMap = getObjClearedMapForPaper(paper)
      const wrongList = Array.isArray(paper.wrongQuestions) ? paper.wrongQuestions : []
      const firstObjQ = wrongList.find((q) => !clearedMap[String(q)]) ?? wrongList[0] ?? null
      const nextHint = buildObjReviewPromptHint(paper, clearedMap)
      const latestScore = paper.latestScaled ?? paper.scaledBest ?? '--'
      const attemptTag = hasOlderSamePaperChat && Number(paper.attempts || 0) >= 2 ? `（第${paper.attempts}交 · ${latestScore}分）` : ''
      return launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'gesp8-obj-review',
        objSubmissionKey: paperSubKey,
        title: sessionStr
          ? `八级客观复盘 · ${sessionStr}${attemptTag}`
          : `八级客观复盘 · #${pidStr || '客观卷'}${attemptTag}`,
        displayText: `慢放复盘【${paper.title}】最新一交的错题（${firstObjQ ? `先从第 ${firstObjQ} 题切入，` : ''}本次折算 ${latestScore}/50 分）`,
        previewQuery: paper.pid,
        autoOpenPreview: true,
        returnNav,
        prompt: `教练，我刚在信奥李拜天交了【${paper.title}】（题号 ${paper.pid}，本次折算得分 ${latestScore}/50 分，目标 ≥ 44/50 分）。请开启【GESP 八级客观卷错题慢放清零模式】，千万别一次性列出整套卷答案！${nextHint}`,
      })
    }

    function launchQuizDrill(groupTitle, q, pickedIdx, navBack) {
      const hasPicked = pickedIdx !== undefined && q.options[pickedIdx]
      const pickedStr = hasPicked ? q.options[pickedIdx] : ''
      void launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'gesp8-quiz-drill',
        title: `八级闯关 · ${q.id}`,
        displayText: hasPicked
          ? `这道闯关题我选了「${pickedStr}」，请先别报答案，拿极小例子带我推清楚【${q.q.slice(0, 32)}…】`
          : `这道八级闯关题我有点卡壳，请别直接报答案，拿小例子带我推【${q.q.slice(0, 32)}…】`,
        previewQuery: '',
        skipProblemContext: true,
        inlinePreview: buildGesp8QuizPreview(groupTitle, q, pickedStr),
        autoOpenPreview: true,
        returnNav: navBack,
        prompt: [
          `教练，我在做八级冲刺【${groupTitle}】的这道题：`,
          `- 题目：${q.q}`,
          `- 选项：${q.options.join(' ｜ ')}`,
          hasPicked
            ? `- 我刚才选了：「${pickedStr}」（系统只提示还没选对，没有告诉我正确答案），我不想靠蒙，想先把算理推透。`
            : `- 我还没选，不想乱蒙，想先把算理搞懂。`,
          `请绝对不要直接报出正确选项或照念解析结论！分两步走：① 先拿 1 个 N = 3~4 的极小具体例子（或 3 行数字小表）或 \`[ ? ]\` 挖空带我推穿原题；② 等我答对原题后，立刻换个极小数字再出 1 道可手算核验的同考点变式题考我过关！`,
        ].join('\n'),
      })
    }

    function launchQuizVariantCheck(groupTitle, q, navBack) {
      void launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'gesp8-quiz-drill',
        title: `变式验真 · ${q.id}`,
        displayText: `🧪 母题我已改对，请换小数字再出 1 道同考点变式题考我【${q.q.slice(0, 28)}…】`,
        previewQuery: '',
        skipProblemContext: true,
        inlinePreview: buildGesp8QuizPreview(groupTitle, q, ''),
        autoOpenPreview: false,
        returnNav: navBack,
        prompt: [
          `教练，我刚才做【${groupTitle}】里的母题：`,
          `- 原题：${q.q}`,
          `- 原选项：${q.options.join(' ｜ ')}`,
          `我已经把这道母题选对了，为了防止我是靠排除法蒙对的，请不要重复原题、也不要给任何公式提示，立刻在内部手算确认 4 个选项互斥且唯一正确后，出 **1 道换小数字或微调 1 个条件的同考点客观变式题** 闭卷考我！`,
        ].join('\n'),
      })
    }

    function launchHabitSpotBugDrill(habit) {
      if (!habit || !habit.title) return
      const focusLine = habit.checkQuestion ? `- 建议先考我的小检验问题：${habit.checkQuestion}` : ''
      void launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'concept-learn',
        title: `防坑找茬 · ${habit.code} ${habit.title}`,
        displayText: `请针对【${habit.code} ${habit.title}】出一段 3~5 行含暗雷的极小示例，让我当裁判 10 秒找虫！`,
        previewQuery: '',
        skipProblemContext: true,
        returnNav: { tab: 'archive', archiveSubTab: 'habits', label: '↩ 返回防坑小习惯' },
        prompt: [
          `教练，我要针对自己历史踩过的小习惯【${habit.code}：${habit.title}】做一次 10 秒“找茬小测”（严禁涉及任何具体竞赛题解或剧透原题）：`,
          `- 易错模式参考：${habit.badCode || habit.why || habit.title}`,
          focusLine,
          '请你先写出一段 **3~5 行的独立极小玩具 C++ 代码或 4 个小数字算式**，里面故意埋进这 1 个同类暗雷（不要先点破哪里错），只问我 1 个具体问题“第几行或哪一步会在什么极小输入下出问题”，让我自己把虫找出来！',
        ]
          .filter(Boolean)
          .join('\n'),
      })
    }

    function numberFencedCodeLines(mdText) {
      return String(mdText || '').replace(/```([a-zA-Z0-9_+-]*)[ \t]*\n([\s\S]*?)```/g, (_m, lang, code) => {
        const lines = String(code || '').replace(/\n$/, '').split('\n')
        const width = String(lines.length).length
        const numbered = lines.map((ln, idx) => `${String(idx + 1).padStart(width, ' ')} | ${ln}`).join('\n')
        return `\`\`\`${lang}\n${numbered}\n\`\`\``
      })
    }

    function buildDailyModelingPreviewDoc(card) {
      if (!card || !card.id) return null
      const formattedPrompt = numberFencedCodeLines(card.prompt)
      return {
        pid: card.id,
        platform: '5分钟建模打卡',
        title: `Day ${card.day} · ${card.title}`,
        statement: [
          formattedPrompt,
          '',
          '---',
          '💡 **纸笔双关验真**：演草纸算完直接报出**具体数值/算式 + 1 句理由**，再答对 **1 个防蒙陷阱数**自动亮星 ⭐（满 5 分钟卡住点上方「⏸️ 满 5 分钟先留白」）。',
        ].join('\n'),
      }
    }

    function launchDailyModelingCard(card, returnNav = { tab: 'coach', closeChat: true, label: '↩ 返回今日首页' }) {
      if (!card || !card.id) return
      setState({ dailyModelingModal: false })
      const previewDoc = buildDailyModelingPreviewDoc(card)
      void launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'daily-modeling',
        dailyModelingId: card.id,
        title: `5 分钟建模 · Day ${card.day} ${card.title}`,
        displayText: `开始 5 分钟无代码建模打卡【Day ${card.day} · ${card.title}】：请直接把这道纸笔题摊开，我用演草纸算完报出算式和理由（不写代码）！`,
        previewQuery: '',
        skipProblemContext: true,
        inlinePreview: previewDoc,
        autoOpenPreview: true,
        returnNav,
        prompt: [
          `教练，我来挑战每日 5 分钟无代码建模打卡【${card.id} · Day ${card.day} ${card.title}】：`,
          `- 题目：${card.prompt}`,
          '请不要直接给参考答案，也不要替我设新变量（严禁写 C++ 代码）。请先简短邀请我拿出演草纸直接作答第 1 关（要求报出具体数值/算式 + 1 句理由），不要提前放出第 2 关防蒙陷阱题！',
        ].join('\n'),
      })
    }

    function launchAcCodeAudit(
      p,
      returnNav = { tab: 'gesp8', gesp8SubTab: 'board', label: '↩ 返回八级冲刺棋盘' },
    ) {
      const label = `${p.pid} [GESP${p.session} 八级] ${p.title}`
      void launchCoachSession({
        presetId: 'oi-coach',
        subMode: 'gesp8-code-audit',
        title: `暗雷排毒 · ${p.pid} ${p.title}`,
        displayText: `我刚花 ${p.attempts} 次提交 AC 了【${label}】，请帮我 30 秒扫描代码里的潜在考场暗雷并存秘籍卡`,
        previewQuery: p.pid,
        returnNav,
        prompt: `教练，我刚在信奥李拜天经过 ${p.attempts} 次提交 AC 了八级真题【${label}】！请读取我刚交的 .cpp 源码，开启【刚 AC 真题 30 秒考场暗雷排毒】：先帮我看看代码里有没有侥幸逃过但正式考场容易挂的隐患（比如 double sqrt 浮点精度比较、long long 溢出、边界特判），用 1 个小问题考考我，排完雷带我存一张 3 行通关秘籍卡！`,
      })
    }

    async function confirmDailyPlanItem(itemId, confirmed) {
      if (!itemId || state.dailyPlanBusy || state.data?.isWindows) return
      const pin = ensureParentPin(confirmed ? '确认孩子已通过口述抽查，请输入家长口令：' : '取消该项家长确认，请输入家长口令：')
      if (!pin) return
      const dpEpoch = ++dailyPlanEpoch
      setState({ dailyPlanBusy: itemId, error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/daily-plan`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-oi-parent-pin': pin },
          body: JSON.stringify({ action: 'confirm_item', itemId, confirmed }),
        })
        setState({
          dailyPlanBusy: '',
          ...(res?.dailyPlan && state.data && dpEpoch === dailyPlanEpoch ? { data: { ...state.data, dailyPlan: res.dailyPlan } } : {}),
          notice: {
            text: confirmed
              ? '✅ 已保存家长确认（请点右上角「☁️ 自动同步 → 立即双向同步」发给孩子）'
              : '↩ 已撤销该项家长确认（请点「立即双向同步」发给孩子）',
          },
        })
      } catch (err) {
        activeParentPin = ''
        setState({
          dailyPlanBusy: '',
          error: `操作失败：${err?.message || String(err)}`,
        })
      }
    }

    async function updatePaperDrillStatus(drillId, status) {
      if (!drillId || state.paperDrillBusy || state.data?.isWindows) return
      const pin = ensureParentPin('更新七次纸笔短练家长验收状态，请输入家长口令：')
      if (!pin) return
      const dpEpoch = ++dailyPlanEpoch
      setState({ paperDrillBusy: String(drillId), error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/daily-plan`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-oi-parent-pin': pin },
          body: JSON.stringify({ action: 'set_paper_drill', drillId: String(drillId), status }),
        })
        const labelMap = { independent: '独立讲清', assisted: '提示后讲清', retry: '还需再试' }
        setState({
          paperDrillBusy: '',
          ...(state.data && dpEpoch === dailyPlanEpoch && (res?.dailyPlan || res?.rewards)
            ? {
                data: {
                  ...state.data,
                  ...(res?.dailyPlan ? { dailyPlan: res.dailyPlan } : {}),
                  ...(res?.rewards ? { rewards: res.rewards } : {}),
                },
              }
            : {}),
          notice: {
            text:
              status === 'clear'
                ? `↩ 已清除第 ${drillId} 张纸笔短练验收记录`
                : `✅ 第 ${drillId} 张纸笔短练已记录为「${labelMap[status] || status}」（与每日建模共用今日短练名额）`,
          },
        })
      } catch (err) {
        activeParentPin = ''
        setState({ paperDrillBusy: '', error: `保存失败：${err?.message || String(err)}` })
      }
    }

    async function submitRewardAction(payload, okText) {
      if (state.rewardsBusy || state.data?.isWindows) return
      const pin = ensureParentPin('管理演草纸奖励账本，请输入家长口令：')
      if (!pin) return
      const dpEpoch = ++dailyPlanEpoch
      setState({ rewardsBusy: true, error: null, notice: null })
      try {
        const res = await fetchJson(`${API}/daily-plan`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-oi-parent-pin': pin },
          body: JSON.stringify(payload),
        })
        const act = payload?.action
        setState({
          rewardsBusy: false,
          ...(act === 'reward_grant' ? { rewardGrantStamps: 1, rewardGrantNote: '' } : {}),
          ...(act === 'reward_redeem' ? { rewardRedeemStamps: 1, rewardRedeemMinutes: '', rewardRedeemNote: '' } : {}),
          ...(state.data && dpEpoch === dailyPlanEpoch && (res?.rewards || res?.dailyPlan)
            ? {
                data: {
                  ...state.data,
                  ...(res?.rewards ? { rewards: res.rewards } : {}),
                  ...(res?.dailyPlan ? { dailyPlan: res.dailyPlan } : {}),
                },
              }
            : {}),
          notice: { text: okText },
        })
      } catch (err) {
        activeParentPin = ''
        setState({ rewardsBusy: false, error: `奖励操作失败：${err?.message || String(err)}` })
      }
    }

    async function compressScratchImageFile(file) {
      if (!file) return null
      const rawDataUrl = await new Promise((resolve, reject) => {
        const fr = new FileReader()
        fr.onload = () => resolve(String(fr.result || ''))
        fr.onerror = () => reject(new Error('读取草稿图片失败'))
        fr.readAsDataURL(file)
      })
      try {
        if (typeof document !== 'undefined' && typeof Image !== 'undefined' && rawDataUrl.length > 350 * 1024) {
          const compressed = await new Promise((resolve) => {
            const img = new Image()
            img.onload = () => {
              try {
                const maxDim = 1280
                const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1))
                const w = Math.max(1, Math.round((img.width || 1) * scale))
                const hPx = Math.max(1, Math.round((img.height || 1) * scale))
                const canvas = document.createElement('canvas')
                canvas.width = w
                canvas.height = hPx
                const ctx = canvas.getContext('2d')
                ctx.fillStyle = '#ffffff'
                ctx.fillRect(0, 0, w, hPx)
                ctx.drawImage(img, 0, 0, w, hPx)
                resolve(canvas.toDataURL('image/jpeg', 0.78))
              } catch {
                resolve(rawDataUrl)
              }
            }
            img.onerror = () => resolve(rawDataUrl)
            img.src = rawDataUrl
          })
          return { dataUrl: compressed, label: String(file.name || '演草纸照片').slice(0, 48) }
        }
      } catch {
        // fallback to rawDataUrl
      }
      return { dataUrl: rawDataUrl, label: String(file.name || '演草纸照片').slice(0, 48) }
    }

    async function handleScratchPhotoFiles(fileList) {
      const files = Array.from(fileList || []).filter((f) => f && /^image\/(png|jpeg|webp)$/i.test(f.type || ''))
      if (files.length === 0) {
        setState({ scratchVerifyError: '请上传或粘贴 PNG / JPG / WEBP 格式的手写草稿照片' })
        return
      }
      if (files[0].size > 10 * 1024 * 1024) {
        setState({ scratchVerifyError: '草稿照片原图超过 10MB，请压缩或裁剪后再上传' })
        return
      }
      try {
        const img = await compressScratchImageFile(files[0])
        if (!img?.dataUrl || img.dataUrl.length > 3.5 * 1024 * 1024) {
          setState({ scratchVerifyError: '压缩后的草稿照片仍过大（超过 2.5MB），请缩小分辨率后重试' })
          return
        }
        setState({ scratchVerifyImage: img, scratchVerifyError: '', scratchVerifyResult: null })
      } catch (err) {
        setState({ scratchVerifyError: err?.message || '读取草稿照片失败' })
      }
    }

    async function submitScratchVerify() {
      if (state.scratchVerifyBusy) return
      const label = String(state.scratchVerifyLabel || '').trim()
      if (label.length < 2) {
        setState({ scratchVerifyError: '请先点选今天的一道任务，或填清题号 / 题名（至少 2 个字）' })
        return
      }
      if (!state.scratchVerifyImage?.dataUrl) {
        setState({ scratchVerifyError: '请先拍照上传或 Ctrl+V 粘贴一张手写演草纸照片' })
        return
      }
      if (state.qrUpload?.target === 'scratch') {
        void closeQrUploadSession()
      }
      const dpEpoch = ++dailyPlanEpoch
      setState({ scratchVerifyBusy: true, scratchVerifyError: '', scratchVerifyResult: null })
      try {
        const res = await fetchJson(`${API}/scratch-verify`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            problemLabel: label,
            problemCategory: state.scratchVerifyCategory || 'sim',
            image: state.scratchVerifyImage,
          }),
        })
        setState({
          scratchVerifyBusy: false,
          scratchVerifyResult: res,
          ...(res?.passed ? { scratchVerifyImage: null, scratchVerifyLabel: '' } : {}),
          ...(state.data && dpEpoch === dailyPlanEpoch && res?.rewards
            ? { data: { ...state.data, rewards: res.rewards } }
            : {}),
          ...(res?.passed && res?.awarded
            ? {
                notice: {
                  text: `🏆 演草纸高标准验真过关！已自动 +1 枚草稿章（+${res.rewards?.minutesPerStamp || 2} 分钟，今日 ${res.rewards?.todayAutoEarned || 0}/${res.rewards?.dailyCapStamps || 10} 枚）`,
                },
              }
            : {}),
        })
      } catch (err) {
        setState({
          scratchVerifyBusy: false,
          scratchVerifyError: err?.message || String(err),
        })
      }
    }

    let qrPollTimer = null
    let qrSessionSeq = 0

    function stopQrPolling() {
      if (qrPollTimer) {
        clearInterval(qrPollTimer)
        qrPollTimer = null
      }
    }

    async function closeQrUploadSession(silent = false) {
      qrSessionSeq += 1
      stopQrPolling()
      const sid = state.qrUpload?.sessionId || ''
      if (!silent && state.qrUpload) {
        setState({ qrUpload: null })
      }
      if (sid) {
        try {
          await fetchJson(`${API}/qr-upload/close`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId: sid }),
          })
        } catch {
          // best-effort close
        }
      }
    }

    async function pollQrUploadOnce(sessionId, seq) {
      if (!sessionId || seq !== qrSessionSeq || state.qrUpload?.sessionId !== sessionId) return
      try {
        const res = await fetchJson(`${API}/qr-upload/poll?sessionId=${encodeURIComponent(sessionId)}`)
        if (seq !== qrSessionSeq || state.qrUpload?.sessionId !== sessionId) return
        const cur = state.qrUpload
        if (!cur) return
        if (!res.active || res.expired) {
          stopQrPolling()
          setState({ qrUpload: { ...cur, expired: true } })
          return
        }
        const files = Array.isArray(res.files) ? res.files : []
        const seen = { ...(cur.seenIds || {}) }
        const fresh = files.filter((f) => f && f.id && f.dataUrl && !seen[f.id])
        if (fresh.length === 0) return
        for (const f of fresh) seen[f.id] = true

        if (cur.target === 'scratch') {
          const picked = fresh[fresh.length - 1]
          setState({
            scratchVerifyImage: { dataUrl: picked.dataUrl, label: picked.label || '手机拍草稿' },
            scratchVerifyError: '',
            scratchVerifyResult: null,
            qrUpload: { ...cur, seenIds: seen, uploadedCount: files.length },
            notice: { text: '📱 已收到手机拍的草稿照片！直接点「✨ 提交 AI 高标准验草稿」即可。' },
          })
          if (files.length >= cur.maxFiles) {
            void closeQrUploadSession()
          }
        } else if (cur.target === 'code_gate') {
          if (state.agyChat?.chatId !== cur.targetChatId || state.agyChat?.codeGate?.status === 'passed') {
            void closeQrUploadSession()
            return
          }
          const prevPhotos = Array.isArray(state.codeGatePhotos) ? state.codeGatePhotos : []
          const nextPhotos = [
            ...prevPhotos,
            ...fresh.map((f) => ({ dataUrl: f.dataUrl, label: f.label || '手机拍草稿' })),
          ].slice(0, 3)
          setState({
            codeGatePhotos: nextPhotos,
            qrUpload: { ...cur, seenIds: seen, uploadedCount: files.length },
            notice: { text: `📱 已收到手机拍的演草纸照片（当前 ${nextPhotos.length}/3 张）！` },
          })
          if (nextPhotos.length >= 3 || files.length >= cur.maxFiles) {
            void closeQrUploadSession()
          }
        }
      } catch {
        // ignore transient poll error
      }
    }

    async function startQrUpload(target = 'scratch', maxFiles = 1) {
      const seq = ++qrSessionSeq
      stopQrPolling()
      const prevSid = state.qrUpload?.sessionId || ''
      const targetChatId = target === 'code_gate' ? String(state.agyChat?.chatId || '') : ''
      setState({
        qrUpload: {
          target,
          targetChatId,
          busy: true,
          error: '',
          expired: false,
          sessionId: '',
          maxFiles,
          lanFound: true,
          selectedIp: '',
          candidates: [],
          uploadedCount: 0,
          seenIds: {},
        },
      })
      if (prevSid) {
        void fetchJson(`${API}/qr-upload/close`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ sessionId: prevSid }),
        }).catch(() => {})
      }
      try {
        const res = await fetchJson(`${API}/qr-upload/session`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ purpose: target, maxFiles }),
        })
        if (seq !== qrSessionSeq) {
          if (res?.sessionId) {
            void fetchJson(`${API}/qr-upload/close`, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ sessionId: res.sessionId }),
            }).catch(() => {})
          }
          return
        }
        setState({
          qrUpload: {
            target,
            targetChatId,
            busy: false,
            error: '',
            expired: false,
            sessionId: res.sessionId,
            port: res.port,
            maxFiles: res.maxFiles || maxFiles,
            expiresAt: res.expiresAt,
            lanFound: Boolean(res.lanFound),
            selectedIp: res.defaultIp || res.candidates?.[0]?.ip || '',
            candidates: Array.isArray(res.candidates) ? res.candidates : [],
            uploadedCount: 0,
            seenIds: {},
          },
        })
        stopQrPolling()
        qrPollTimer = setInterval(() => {
          void pollQrUploadOnce(res.sessionId, seq)
        }, 1200)
      } catch (err) {
        if (seq !== qrSessionSeq) return
        setState({
          qrUpload: {
            target,
            targetChatId,
            busy: false,
            error: err?.message || String(err),
            expired: false,
            sessionId: '',
            maxFiles,
            lanFound: false,
            selectedIp: '',
            candidates: [],
            uploadedCount: 0,
            seenIds: {},
          },
        })
      }
    }

    function renderQrSvg(qr, pxSize = 172) {
      if (!qr || !Array.isArray(qr.rows) || qr.rows.length === 0) return null
      const n = qr.rows.length
      const quiet = 4
      const total = n + quiet * 2
      const rects = []
      for (let y = 0; y < n; y += 1) {
        const row = String(qr.rows[y] || '')
        let runStart = -1
        for (let x = 0; x <= n; x += 1) {
          const dark = x < n && row[x] === '1'
          if (dark && runStart === -1) runStart = x
          else if (!dark && runStart !== -1) {
            rects.push(
              h('rect', {
                key: `${y}-${runStart}`,
                x: runStart + quiet,
                y: y + quiet,
                width: x - runStart,
                height: 1,
                fill: '#0f172a',
              }),
            )
            runStart = -1
          }
        }
      }
      return h(
        'svg',
        {
          viewBox: `0 0 ${total} ${total}`,
          width: pxSize,
          height: pxSize,
          shapeRendering: 'crispEdges',
          style: {
            display: 'block',
            background: '#ffffff',
            borderRadius: 10,
            border: '1px solid #cbd5e1',
            flexShrink: 0,
          },
        },
        h('rect', { x: 0, y: 0, width: total, height: total, fill: '#ffffff' }),
        ...rects,
      )
    }

    function renderQrUploadPanel(qrSt) {
      if (!qrSt) return null
      const cands = Array.isArray(qrSt.candidates) ? qrSt.candidates : []
      const activeCand = cands.find((c) => c.ip === qrSt.selectedIp) || cands[0] || null
      return h(
        'div',
        {
          className: 'oi-card-flat',
          style: {
            padding: '12px 14px',
            borderColor: C.accent,
            background: C.panel || C.bg,
            display: 'grid',
            gap: 10,
          },
        },
        h(
          'div',
          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 } },
          h('strong', { style: { fontSize: 13, color: C.accent } }, '📱 手机微信 / 相机扫码拍草稿（局域网直传）'),
          h(
            'div',
            { style: { display: 'flex', gap: 6 } },
            h(
              'button',
              {
                type: 'button',
                className: 'oi-btn',
                style: { fontSize: 11.5, padding: '2px 8px' },
                disabled: Boolean(qrSt.busy),
                onClick: () => void startQrUpload(qrSt.target, qrSt.maxFiles || 1),
              },
              '🔄 刷新二维码',
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'oi-btn oi-btn-ghost',
                style: { fontSize: 11.5, padding: '2px 8px' },
                onClick: () => void closeQrUploadSession(),
              },
              '关闭',
            ),
          ),
        ),
        qrSt.busy
          ? h('div', { style: { fontSize: 12.5, color: C.sub, padding: '12px 0' } }, '⏳ 正在开启临时扫码收图通道...')
          : qrSt.error
            ? h('div', { style: { fontSize: 12.5, color: '#dc2626' } }, `⚠️ ${qrSt.error}`)
            : qrSt.expired
              ? h(
                  'div',
                  { style: { fontSize: 12.5, color: '#b45309' } },
                  '⏳ 本次二维码已超过 5 分钟自动关闭，点右上角「🔄 刷新二维码」即可重新生成。',
                )
              : h(
                  'div',
                  { style: { display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' } },
                  activeCand?.qr ? renderQrSvg(activeCand.qr, 172) : null,
                  h(
                    'div',
                    { style: { flex: '1 1 220px', display: 'grid', gap: 6, fontSize: 12.5, lineHeight: 1.55 } },
                    !qrSt.lanFound
                      ? h(
                          'div',
                          { style: { color: '#dc2626', fontWeight: 700 } },
                          '⚠️ 暂未检测到 Wi-Fi 局域网 IP，请先让电脑和手机连上同一个家庭 Wi-Fi，再点「🔄 刷新二维码」。',
                        )
                      : h(
                          'div',
                          { style: { fontWeight: 700, color: C.ok } },
                          `⏳ 等待手机扫码上传（已收到 ${qrSt.uploadedCount || 0}/${qrSt.maxFiles || 1} 张 · 5 分钟有效）`,
                        ),
                    h('div', { style: { color: C.text } }, '1. 手机打开微信扫一扫或系统相机，对准左侧二维码；'),
                    h('div', { style: { color: C.text } }, '2. 点击手机页面「📷 打开摄像头拍草稿」拍清演草纸，1 秒自动传回电脑；'),
                    h('div', { style: { fontSize: 11.5, color: C.sub } }, '提示：手机和电脑需连同一 Wi-Fi；Windows 首次使用若弹防火墙请勾选允许「专用网络」。传完后通道自动关闭，安全不暴露任何本地文件。'),
                    cands.length > 1
                      ? h(
                          'div',
                          { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginTop: 2 } },
                          h('span', { style: { fontSize: 11.5, color: C.sub } }, '切换网卡 IP：'),
                          ...cands.map((c) =>
                            h(
                              'button',
                              {
                                key: `lan-${c.ip}`,
                                type: 'button',
                                className: activeCand?.ip === c.ip ? 'oi-chip oi-chip-active' : 'oi-chip',
                                style: { fontSize: 11 },
                                onClick: () => setState({ qrUpload: { ...qrSt, selectedIp: c.ip } }),
                              },
                              `${c.name} · ${c.ip}`,
                            ),
                          ),
                        )
                      : activeCand
                        ? h('div', { style: { fontSize: 11, color: C.sub, fontFamily: 'monospace' } }, `局域网地址：${activeCand.ip}:${qrSt.port}`)
                        : null,
                  ),
                ),
      )
    }

    async function launchDailyPlanAction(item, data) {
      const act = item?.action || {}
      const kind = String(act.kind || 'none')
      const dailyReturnNav = { tab: 'daily', label: '↩ 返回今日任务' }
      if (kind === 'review_center') {
        const rcItems = Array.isArray(data?.reviewCenter?.items) ? data.reviewCenter.items : []
        const targetIt = rcItems.find(
          (x) =>
            (act.itemId && String(x?.id || '') === String(act.itemId)) ||
            (act.contest && String(x?.contest || '') === String(act.contest)),
        )
        setState({ tab: 'coach' })
        if (targetIt?.opened && targetIt.actions?.includes('stuck')) {
          void reviewDo('paper', targetIt)
        } else {
          openReview('list', targetIt ? { id: targetIt.id } : {})
        }
        return
      }
      if (kind === 'geo_quad') {
        if (data?.gesp8?.summary?.examPassed) {
          setState({
            tab: 'combinatorics',
            mathSubTab: 'geo',
            geoQuadOpen: true,
            geoQuadScope: act.scope === 'retest' ? 'retest' : 'pilot',
          })
        } else {
          setState({
            tab: 'gesp8',
            gesp8SubTab: 'objective',
            geoQuadOpen: true,
            geoQuadScope: act.scope === 'retest' ? 'retest' : 'pilot',
          })
        }
        return
      }
      if (kind === 'combinatorics') {
        const stId = act.stage === 'exam' ? 'exam' : `s${Math.max(1, Math.min(6, Number(act.stage || 1) || 1))}`
        setState({
          tab: 'combinatorics',
          mathSubTab: 'combo',
          comboStageId: stId,
          comboExamActive: false,
        })
        return
      }
      if (kind === 'obj_review' || kind === 'obj_oj') {
        const pid = String(act.pid || '').trim()
        const papers = Array.isArray(data?.gesp8?.objectivePapers) ? data.gesp8.objectivePapers : []
        const paper = papers.find((p) => String(p.pid) === pid)
        if (!paper) {
          setState({ tab: 'gesp8', gesp8SubTab: 'objective' })
          return
        }
        if (kind === 'obj_oj' || Number(paper.attempts || 0) === 0) {
          if (paper.url) {
            void openOjUrl(paper.url, `${paper.pid} ${paper.title}`)
          } else {
            setState({ tab: 'gesp8', gesp8SubTab: 'objective' })
          }
          return
        }
        if (paper.wrongDetailPending) {
          void requestOjUnlockSync(paper.pid, paper.title)
          return
        }
        void launchObjReview(paper, dailyReturnNav)
        return
      }
      if (kind === 'coach_problem') {
        const pid = String(act.pid || '').trim()
        const pidRe = pid ? new RegExp(`(^|[^a-zA-Z0-9_])${pid.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-zA-Z0-9_]|$)`, 'i') : null
        const existingHit = pid
          ? (state.chatHistory || []).find((c) => {
              if (!c || c.mode === 'parent') return false
              if (String(c.previewQuery || '').trim().toLowerCase() === pid.toLowerCase()) return true
              return Boolean(pidRe && pidRe.test(String(c.title || '')))
            })
          : null
        if (existingHit) {
          await openChatFromHistory(existingHit.id)
          if (state.agyChat?.open && state.agyChat?.chatId === existingHit.id) {
            setState({ returnNav: dailyReturnNav })
          }
          return
        }
        const title = String(act.title || item.title || (pid ? `攻克 #${pid}` : '每日任务教练室'))
        const prompt = String(act.prompt || buildQuickPrompt('hint', pid ? `信奥李拜天作业 #${pid} ${title}` : title))
        void launchCoachSession({
          presetId: 'oi-coach',
          title,
          displayText: String(act.displayText || `今日任务：${item.title}`),
          previewQuery: pid,
          returnNav: dailyReturnNav,
          prompt,
        })
        return
      }
      if (kind === 'daily_modeling') {
        const dm = data?.dailyModeling || {}
        const items = Array.isArray(dm.items) ? dm.items : []
        const targetId = String(act.cardId || '').trim()
        const nextCard =
          (targetId ? items.find((x) => x.id === targetId) : null) ||
          items.find((x) => x.id === dm.recommendedId && x.status !== 'passed') ||
          items.find((x) => x.status !== 'passed') ||
          items[0]
        if (nextCard) {
          launchDailyModelingCard(nextCard, dailyReturnNav)
        } else {
          setState({ tab: 'coach' })
        }
        return
      }
      if (kind === 'gesp8_tab') {
        setState({ tab: 'gesp8', gesp8SubTab: String(act.subTab || 'board') })
        return
      }
      if (kind === 'oj_url' && act.url) {
        void openOjUrl(act.url, item.title || '题目页')
        return
      }
      setState({ tab: 'coach' })
    }

    function DailyPlanTab({ data, st }) {
      const dp = data?.dailyPlan || null
      const plans = Array.isArray(dp?.plans) ? dp.plans : []
      const selectedDate = st.dailyPlanDate && plans.some((p) => p.date === st.dailyPlanDate) ? st.dailyPlanDate : dp?.activeDate || ''
      const activePlan = plans.find((p) => p.date === selectedDate) || dp?.activePlan || null
      const objPapers = Array.isArray(data?.gesp8?.objectivePapers) ? data.gesp8.objectivePapers : []
      const objPaperByPid = new Map(objPapers.map((p) => [String(p.pid), p]))

      const CAT_META = {
        geo: { icon: '📐', label: '几何试水', color: C.accent },
        objective: { icon: '📝', label: '八级客观卷', color: C.warn },
        combinatorics: { icon: '🎲', label: '排列组合', color: C.accent },
        coding: { icon: '💻', label: '编程作业', color: C.ok },
        modeling: { icon: '⏱️', label: '无代码建模', color: C.accent },
        review: { icon: '🔁', label: '延迟复习', color: C.accent },
        parent_check: { icon: '👨‍👦', label: '家长口述抽查', color: C.sub },
        general: { icon: '📌', label: '专项任务', color: C.sub },
      }

      if (!activePlan) {
        const postGesp8Empty = Boolean(data?.gesp8?.summary?.examPassed)
        return h(
          'div',
          { className: 'oi-scroll', style: { display: 'flex', justifyContent: 'center', padding: '24px 18px 40px' } },
          h(
            'div',
            { className: 'oi-card', style: { width: '100%', maxWidth: 760, padding: '28px 24px', textAlign: 'center', display: 'grid', gap: 12 } },
            h('div', { style: { fontSize: 20, fontWeight: 800 } }, '📅 今天暂无指定任务单'),
            dailyRewriteCard(data),
            h(
              'div',
              { style: { fontSize: 13.5, color: C.sub } },
              postGesp8Empty
                ? '家长尚未排定今日清单，可以自由去「💬 教练室」「📐 数学短练」或「📚 题单与归档」按自己的节奏练习！'
                : '家长尚未排定今日清单，可以自由去「💬 教练室」「🎯 八级冲刺」或「🎲 排列组合」按自己的节奏练习！',
            ),
            h(
              'div',
              { style: { display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 4 } },
              h('button', { type: 'button', className: 'oi-btn oi-btn-primary', onClick: () => setState({ tab: 'coach' }) }, '💬 去教练室'),
              postGesp8Empty
                ? h('button', { type: 'button', className: 'oi-btn', onClick: () => setState({ tab: 'combinatorics', mathSubTab: 'geo', geoQuadOpen: true }) }, '📐 去数学短练')
                : h('button', { type: 'button', className: 'oi-btn', onClick: () => setState({ tab: 'gesp8', gesp8SubTab: 'objective' }) }, '🎯 去八级冲刺'),
              postGesp8Empty
                ? h('button', { type: 'button', className: 'oi-btn', onClick: () => setState({ tab: 'problems', lastLibraryTab: 'problems' }) }, '📚 去题单与归档')
                : h('button', { type: 'button', className: 'oi-btn', onClick: () => setState({ tab: 'combinatorics' }) }, '🎲 去排列组合'),
            ),
          ),
        )
      }

      const sum = activePlan.summary || {}
      const reqTotal = Number(sum.requiredTotal || 0)
      const reqDone = Number(sum.requiredDone || 0)
      const pct = reqTotal > 0 ? Math.min(100, Math.round((reqDone / reqTotal) * 100)) : 0
      const isToday = activePlan.date === dp?.today
      const isFuture = dp?.today && activePlan.date > dp.today
      const modeBadge = isToday ? '📅 今日任务' : isFuture ? `📅 预告 · ${activePlan.date}` : `📅 历史任务 · ${activePlan.date}`
      const allPlanItems = Array.isArray(activePlan.items) ? activePlan.items : []
      const requiredPlanItems = allPlanItems.filter((it) => it.required)
      const optionalPlanItems = allPlanItems.filter((it) => !it.required)
      const optionalMinutes = optionalPlanItems.reduce((acc, it) => acc + (Number(it.estMinutes || 0) || 0), 0)
      const upcomingPreview = dp?.upcomingPreview && dp.upcomingPreview.date !== activePlan.date ? dp.upcomingPreview : null
      const drillItems = Array.isArray(dp?.paperDrills?.items) ? dp.paperDrills.items : []
      const DRILL_STATUS_META = {
        '': { next: 'independent', label: '未练', color: C.sub, border: C.border },
        independent: { next: 'assisted', label: '独立讲清', color: C.ok, border: C.ok },
        assisted: { next: 'retry', label: '提示后讲清', color: C.accent, border: C.accent },
        retry: { next: 'clear', label: '还需再试', color: C.warn, border: C.warn },
      }

      const renderPlanItemCard = (item, idx) => {
        const cat = CAT_META[item.category] || CAT_META.general
        const act = item.action || {}
        const isParentCheck = item.checkType === 'parent_confirm' || act.kind === 'parent_confirm'
        const linkedPaper = (act.kind === 'obj_review' || act.kind === 'obj_oj') && act.pid ? objPaperByPid.get(String(act.pid)) : null
        const isBusy = st.dailyPlanBusy === item.id
        const statusColor = item.done ? C.ok : item.statusTag === 'in_progress' || item.statusTag === 'syncing' ? C.accent : C.sub

        return h(
          'div',
          {
            key: item.id,
            className: 'oi-card',
            style: {
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              flexWrap: 'wrap',
              borderColor: item.done ? C.ok : C.border,
              opacity: !item.required && !item.done ? 0.94 : 1,
            },
          },
          h(
            'div',
            { style: { display: 'flex', gap: 12, alignItems: 'flex-start', flex: '1 1 360px', minWidth: 240 } },
            h(
              'div',
              {
                style: {
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  flexShrink: 0,
                  marginTop: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 13.5,
                  background: item.done ? C.ok : C.base,
                  color: item.done ? '#fff' : item.required ? C.accent : C.sub,
                  border: `2px solid ${item.done ? C.ok : item.required ? C.accent : C.border}`,
                },
              },
              item.done ? '✓' : String(item.order || idx + 1),
            ),
            h(
              'div',
              { style: { display: 'grid', gap: 5, minWidth: 0, flex: 1 } },
              h(
                'div',
                { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                h(
                  'span',
                  { className: 'oi-pill', style: { fontSize: 11, color: cat.color, borderColor: cat.color, fontWeight: 700 } },
                  `${cat.icon} ${cat.label}`,
                ),
                !item.required
                  ? h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.sub } }, item.budgetOverflow ? '有精力再做' : '选做加餐')
                  : null,
                item.carriedFrom
                  ? h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.warn, borderColor: C.warn } }, `顺延自 ${String(item.carriedFrom).slice(5)}`)
                  : null,
                item.estMinutes > 0
                  ? h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.sub } }, `约 ${item.estMinutes} 分钟`)
                  : null,
              ),
              h(
                'div',
                {
                  style: {
                    fontSize: 15,
                    fontWeight: 800,
                    color: C.text,
                    textDecoration: item.done ? 'line-through' : 'none',
                    opacity: item.done ? 0.78 : 1,
                  },
                },
                item.title,
              ),
              item.subtitle
                ? h('div', { style: { fontSize: 12.5, color: C.sub, lineHeight: 1.5 } }, item.subtitle)
                : null,
              h(
                'div',
                { style: { fontSize: 12.5, fontWeight: 700, color: statusColor } },
                item.progressText,
              ),
              item.weakTrackText
                ? h(
                    'div',
                    { style: { fontSize: 12, color: C.sub, lineHeight: 1.4 } },
                    `🎯 ${item.weakTrackText}`,
                  )
                : null,
              !data?.isWindows && item.parentNote
                ? h(
                    'div',
                    {
                      style: {
                        fontSize: 11.5,
                        color: C.sub,
                        background: C.layer,
                        border: `1px dashed ${C.border}`,
                        borderRadius: 7,
                        padding: '5px 8px',
                        lineHeight: 1.45,
                      },
                    },
                    `🔒 家长验收要点：${item.parentNote}`,
                  )
                : null,
            ),
          ),
          h(
            'div',
            { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
            isParentCheck
              ? data?.isWindows || !item.canParentConfirm
                ? h(
                    'span',
                    {
                      className: 'oi-pill',
                      style: {
                        fontSize: 12,
                        padding: '5px 10px',
                        color: item.done ? C.ok : C.sub,
                        borderColor: item.done ? C.ok : C.border,
                        fontWeight: 700,
                      },
                    },
                    item.done ? '✅ 爸爸已确认' : '👨‍👦 完成后找爸爸抽查',
                  )
                : h(
                    'button',
                    {
                      type: 'button',
                      className: item.done ? 'oi-btn' : 'oi-btn oi-btn-primary',
                      style: { padding: '6px 12px', fontSize: 12.5 },
                      disabled: isBusy,
                      onClick: () => void confirmDailyPlanItem(item.id, !item.done),
                    },
                    isBusy ? '保存中…' : item.done ? '↩ 取消家长确认' : '✅ 家长确认已通过',
                  )
              : h(
                  React.Fragment,
                  null,
                  act.kind && act.kind !== 'none'
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: item.done ? 'oi-btn' : 'oi-btn oi-btn-primary',
                          style: { padding: '7px 14px', fontSize: 12.5, fontWeight: 700 },
                          disabled: Boolean(st.busy),
                          onClick: () => void launchDailyPlanAction(item, data),
                        },
                        linkedPaper?.wrongDetailPending
                          ? '🔄 同步错题明细'
                          : act.label || (item.done ? '查看详情 →' : '立即开始 →'),
                      )
                    : null,
                  linkedPaper?.url && act.kind === 'obj_review'
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-btn',
                          style: { padding: '6px 10px', fontSize: 12 },
                          onClick: () => void openOjUrl(linkedPaper.url, `${linkedPaper.pid} ${linkedPaper.title}`),
                        },
                        '🔗 去 OJ 原卷',
                      )
                    : null,
                  linkedPaper && act.kind === 'obj_oj' && !item.done
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-btn',
                          style: { padding: '6px 10px', fontSize: 12 },
                          disabled: Boolean(st.busy),
                          onClick: () => void requestOjUnlockSync(linkedPaper.pid, linkedPaper.title),
                        },
                        '🔄 刚交完卷？拉最新分',
                      )
                    : null,
                  item.checkType === 'oj_ac' && !item.done
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-btn',
                          style: { padding: '6px 10px', fontSize: 12, borderColor: C.accent, color: C.accent },
                          disabled: Boolean(st.busy),
                          onClick: () => {
                            const progPid = String(item.checkPid || act.pid || '').trim()
                            const progPlat = item.checkPlatform || inferOjSyncPlatform(item.title, progPid)
                            void requestOjUnlockSync(progPid, item.title || `#${progPid}`, [], {
                              platform: progPlat,
                              isProgramming: true,
                            })
                          },
                        },
                        st.busy === 'sync:request-oj-sync' ? '⏳ 拉成绩中…' : '🔄 刚交完？拉成绩',
                      )
                    : null,
                ),
          ),
        )
      }

      return h(
        'div',
        { className: 'oi-scroll', style: { display: 'flex', justifyContent: 'center', padding: '18px 18px 44px' } },
        h(
          'div',
          { style: { width: '100%', maxWidth: 840, display: 'grid', gap: 14, alignContent: 'start' } },
          // 顶部总览进度卡
          h(
            'div',
            {
              className: 'oi-card',
              style: {
                padding: '18px 20px',
                display: 'grid',
                gap: 12,
                borderColor: sum.allRequiredDone ? C.ok : C.accent,
              },
            },
            h(
              'div',
              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' } },
              h(
                'div',
                { style: { display: 'grid', gap: 6, minWidth: 240, flex: 1 } },
                h(
                  'div',
                  { style: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' } },
                  h(
                    'span',
                    {
                      className: 'oi-pill',
                      style: {
                        fontSize: 12,
                        fontWeight: 800,
                        color: sum.allRequiredDone ? C.ok : C.accent,
                        borderColor: sum.allRequiredDone ? C.ok : C.accent,
                      },
                    },
                    modeBadge,
                  ),
                  h('span', { className: 'oi-pill', style: { fontSize: 12, color: C.sub } }, activePlan.date),
                  activePlan.autoGenerated
                    ? h('span', { className: 'oi-pill', style: { fontSize: 11.5, color: C.accent, borderColor: C.accent } }, '🔄 自动更新日期')
                    : null,
                  activePlan.timeWindow
                    ? h('span', { className: 'oi-pill', style: { fontSize: 12, color: C.warn, borderColor: C.warn } }, `⏰ ${activePlan.timeWindow}`)
                    : null,
                  sum.totalMinutes > 0
                    ? h('span', { className: 'oi-pill', style: { fontSize: 12, color: C.sub } }, `必做约 ${sum.totalMinutes} 分钟`)
                    : null,
                ),
                h('div', { style: { fontSize: 19, fontWeight: 800, letterSpacing: '-0.01em' } }, activePlan.title),
                activePlan.subtitle
                  ? h('div', { style: { fontSize: 13, color: C.sub, lineHeight: 1.5 } }, activePlan.subtitle)
                  : null,
                activePlan.targetNote
                  ? h(
                      'div',
                      {
                        style: {
                          fontSize: 12.5,
                          color: C.text,
                          background: C.layer,
                          border: `1px solid ${C.border}`,
                          borderRadius: 8,
                          padding: '7px 10px',
                        },
                      },
                      `🎯 今日重点：${activePlan.targetNote}`,
                    )
                  : null,
              ),
              h(
                'div',
                { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                (() => {
                  const pendingProgItems = (activePlan.items || []).filter((it) => it?.checkType === 'oj_ac' && !it.done)
                  if (pendingProgItems.length === 0) return null
                  const progPids = pendingProgItems.map((it) => String(it.checkPid || it.action?.pid || '').trim()).filter(Boolean)
                  const progPlats = [...new Set(pendingProgItems.map((it) => inferOjSyncPlatform(it.checkPlatform || it.title, it.checkPid || it.action?.pid)))]
                  const batchPlat = progPlats.length === 1 ? progPlats[0] : 'all'
                  return h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      style: { fontSize: 12.5, padding: '6px 11px', borderColor: C.accent, color: C.accent },
                      disabled: Boolean(st.loading || st.busy),
                      onClick: () =>
                        void requestOjUnlockSync(progPids[0] || '', '今日编程成绩', progPids.slice(1), {
                          platform: batchPlat,
                          isProgramming: true,
                        }),
                    },
                    st.busy === 'sync:request-oj-sync' ? '⏳ 拉成绩中…' : '🔄 拉取今日编程成绩',
                  )
                })(),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn',
                    style: { fontSize: 12.5, padding: '6px 11px' },
                    onClick: () => void openPaperDrillsInBrowser(),
                  },
                  '📝 七次纸笔短练（打印/离线）',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn',
                    style: { fontSize: 12.5, padding: '6px 11px' },
                    disabled: Boolean(st.loading || st.busy),
                    onClick: () => void loadOverview(),
                  },
                  '🔄 刷新最新进度',
                ),
              ),
            ),
            // 进度条
            h(
              'div',
              { style: { display: 'grid', gap: 6 } },
              h(
                'div',
                { style: { display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700 } },
                h(
                  'span',
                  { style: { color: sum.allRequiredDone ? C.ok : C.text } },
                  sum.allRequiredDone
                    ? `🎉 今日必做全部通关（${reqDone}/${reqTotal}）！`
                    : `必做进度：${reqDone} / ${reqTotal} 项${sum.optionalTotal > 0 ? `（另有 ${sum.optionalTotal} 项选做加餐）` : ''}`,
                ),
                h('span', { style: { color: sum.allRequiredDone ? C.ok : C.accent } }, `${pct}%`),
              ),
              h(
                'div',
                { style: { height: 8, borderRadius: 999, background: C.layer, border: `1px solid ${C.border}`, overflow: 'hidden' } },
                h('div', {
                  style: {
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: sum.allRequiredDone ? C.ok : C.accent,
                    transition: 'width 0.25s ease',
                  },
                }),
              ),
            ),
            plans.length > 1
              ? h(
                  'div',
                  { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                  h('span', { style: { fontSize: 12, color: C.sub } }, '切换日期：'),
                  ...plans.map((p) => {
                    const active = p.date === activePlan.date
                    const ps = p.summary || {}
                    return h(
                      'button',
                      {
                        key: p.date,
                        type: 'button',
                        className: `oi-chip ${active ? 'oi-chip-active' : ''}`,
                        style: { fontSize: 12 },
                        onClick: () => setState({ dailyPlanDate: p.date }),
                      },
                      `${p.date}${p.date === dp?.today ? '（今）' : ''} · ${ps.requiredDone || 0}/${ps.requiredTotal || 0}`,
                    )
                  }),
                )
              : null,
          ),
          activePlan.date === dp.today ? dailyRewriteCard(data) : null,
          // 长期周复习到期轻量入口（手排考前计划不丢失到期复习，且绝不额外堆积孩子今日必做）
          dp?.dueReviewReminder
            ? h(
                'div',
                {
                  className: 'oi-card',
                  style: {
                    padding: '11px 15px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap',
                    borderColor: C.warn,
                    background: C.layer,
                  },
                },
                h(
                  'div',
                  { style: { display: 'grid', gap: 2, minWidth: 220, flex: 1 } },
                  h(
                    'div',
                    { style: { fontSize: 13, fontWeight: 800, color: C.text } },
                    `🔁 长期周复习到期提醒：${dp.dueReviewReminder.stepLabel} ${dp.dueReviewReminder.pid}`,
                  ),
                  h(
                    'div',
                    { style: { fontSize: 12, color: C.sub } },
                    `原定 ${dp.dueReviewReminder.due} 到期${dp.dueReviewReminder.overdueDays > 0 ? `（已逾期 ${dp.dueReviewReminder.overdueDays} 天）` : ''}${dp.dueReviewReminder.manualPlanActive ? ' · 当前手排计划优先，不计入今日必做项；可随时查看或明确延期至考后' : ' · 可随时进入复习中心处理或由家长明确延期至考后'}`,
                  ),
                ),
                h(
                  'div',
                  { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      style: { fontSize: 12, padding: '5px 10px' },
                      onClick: () => openReview('list'),
                    },
                    '🔁 去复习中心 →',
                  ),
                  !data?.isWindows && dp.dueReviewReminder.canSchedule !== false && dp.dueReviewReminder.suggestedPostExamDate
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-btn',
                          style: { fontSize: 12, padding: '5px 10px' },
                          disabled: Boolean(st.reviewBusy || st.busy),
                          onClick: async () => {
                            try {
                              await reviewDo(
                                'schedule',
                                { id: dp.dueReviewReminder.itemId, contest: dp.dueReviewReminder.contest },
                                { day: dp.dueReviewReminder.suggestedPostExamDate },
                              )
                              await loadOverview()
                            } catch {
                              // handled by reviewDo
                            }
                          },
                        },
                        `📅 延期至 ${dp.dueReviewReminder.suggestedPostExamDate}`,
                      )
                    : null,
                ),
              )
            : null,

          // 演草纸奖励账本轻量入口条
          data?.rewards
            ? h(
                'div',
                {
                  className: 'oi-card-flat',
                  style: {
                    padding: '10px 14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                  },
                },
                h(
                  'div',
                  { style: { display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', fontSize: 13 } },
                  h('span', { style: { fontWeight: 800, color: C.ok } }, `🏆 草稿章 ${data.rewards.availableStamps} 枚（可换 ${data.rewards.availableMinutes} 分钟）`),
                  h('span', { style: { color: C.sub, fontSize: 12 } }, `本周新赚 ${data.rewards.weekEarned} 枚 · 累计已兑 ${data.rewards.totalRedeemedMinutes} 分钟`),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn',
                    style: { fontSize: 12, padding: '4px 12px', fontWeight: 700 },
                    onClick: () => setState({ showRewardsModal: true }),
                  },
                  data.isWindows ? '查看奖励账本 →' : '🏆 奖励账本 / 兑换 →',
                ),
              )
            : null,

          // 未来预排计划独立预告条（不遮盖今日自动任务）
          upcomingPreview
            ? h(
                'div',
                {
                  className: 'oi-card-flat',
                  style: {
                    padding: '10px 14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                  },
                },
                h(
                  'span',
                  { style: { fontSize: 12.5, color: C.sub } },
                  `📅 未来计划预告：${upcomingPreview.date} · ${upcomingPreview.title}`,
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn',
                    style: { fontSize: 12, padding: '4px 10px' },
                    onClick: () => setState({ dailyPlanDate: upcomingPreview.date }),
                  },
                  '查看预告 →',
                ),
              )
            : null,

          // 任务逐项清单（默认只展开必做「1 短练 + 1 主任务」）
          ...requiredPlanItems.map((item, idx) => renderPlanItemCard(item, idx)),

          // 其余可选项 / 有精力再做（默认折叠降低心理压迫）
          optionalPlanItems.length > 0
            ? h(
                'div',
                { style: { display: 'grid', gap: 10 } },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn',
                    style: {
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      fontSize: 13,
                      color: C.sub,
                    },
                    onClick: () => setState({ dailyPlanShowOptional: !st.dailyPlanShowOptional }),
                  },
                  `✨ 其余可选项 / 有精力再做（${optionalPlanItems.length} 项${optionalMinutes > 0 ? ` · 约 ${optionalMinutes} 分钟` : ''}）`,
                  h('span', null, st.dailyPlanShowOptional ? '收起 ▲' : '点击展开 ▼'),
                ),
                st.dailyPlanShowOptional
                  ? h(
                      'div',
                      { style: { display: 'grid', gap: 10 } },
                      ...optionalPlanItems.map((item, idx) => renderPlanItemCard(item, requiredPlanItems.length + idx)),
                    )
                  : null,
              )
            : null,

          // 仅 Mac 家长端：七次纸笔短练 3 态验收条（口令保护，与每日建模共用今日短练名额）
          !data?.isWindows && drillItems.length > 0
            ? h(
                'div',
                {
                  className: 'oi-card-flat',
                  style: { padding: '12px 14px', display: 'grid', gap: 8 },
                },
                h(
                  'div',
                  { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                  h(
                    'span',
                    { style: { fontSize: 12.5, fontWeight: 700, color: C.text } },
                    '📝 七次纸笔短练 · 家长 3 态验收记录（仅 Mac 可见，与每日建模二选一）',
                  ),
                  h(
                    'span',
                    { style: { fontSize: 11.5, color: C.sub } },
                    '点击循环切换：未练 → 独立讲清 → 提示后讲清 → 还需再试',
                  ),
                ),
                h(
                  'div',
                  { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                  ...drillItems.map((d) => {
                    const meta = DRILL_STATUS_META[d.status || ''] || DRILL_STATUS_META['']
                    const busy = st.paperDrillBusy === String(d.id)
                    return h(
                      'button',
                      {
                        key: d.id,
                        type: 'button',
                        className: 'oi-chip',
                        disabled: busy,
                        style: {
                          fontSize: 12,
                          color: meta.color,
                          borderColor: meta.border,
                          fontWeight: d.status ? 700 : 500,
                        },
                        title: d.date ? `${d.title}（${d.date}）` : d.title,
                        onClick: () => void updatePaperDrillStatus(d.id, meta.next),
                      },
                      `${String(d.id).padStart(2, '0')} ${d.title} · ${busy ? '保存中…' : meta.label}`,
                    )
                  }),
                ),
              )
            : null,

          // 底部说明条（真实联动防虚勾原则）
          h(
            'div',
            { style: { fontSize: 12, color: C.sub, textAlign: 'center', paddingTop: 4 } },
            '💡 所有刷题与变式任务均由系统按真实通关/OJ 成绩自动点亮绿勾；做完新卷后点「🔄 刷新最新进度」即可实时更新。',
          ),
        ),
      )
    }

    function CoachRoomTab({ data, st }) {
      const chat = st.agyChat
      const scrollRef = React.useRef(null)
      const replyInputRef = React.useRef(null)
      const intakeImgInputRef = React.useRef(null)
      const intakeFileInputRef = React.useRef(null)
      const intakeVideoInputRef = React.useRef(null)
      const replyImgInputRef = React.useRef(null)
      const replyFileInputRef = React.useRef(null)
      const replyVideoInputRef = React.useRef(null)
      const gatePhotoInputRef = React.useRef(null)
      const isActive = Boolean(chat?.open && (chat.messages.length > 0 || chat.sending))

      const userScrolledUpRef = React.useRef(false)
      const [showScrollBottomBtn, setShowScrollBottomBtn] = React.useState(false)
      const prevScrollChatIdRef = React.useRef(chat.chatId || '')
      const prevUserMsgCountRef = React.useRef(0)
      const userMsgCount = (Array.isArray(chat.messages) ? chat.messages : []).filter((m) => m?.role === 'user').length
      const lastMsgLen = chat.messages.length > 0 ? String(chat.messages[chat.messages.length - 1]?.text || '').length : 0
      React.useEffect(() => {
        const el = scrollRef.current
        const switchedChat = prevScrollChatIdRef.current !== (chat.chatId || '')
        const sentNewUserMsg = userMsgCount > prevUserMsgCountRef.current
        prevScrollChatIdRef.current = chat.chatId || ''
        prevUserMsgCountRef.current = userMsgCount
        if (switchedChat || sentNewUserMsg) {
          userScrolledUpRef.current = false
          setShowScrollBottomBtn(false)
          if (el) el.scrollTop = el.scrollHeight
          return
        }
        // 流式输出期间遵循「粘底滚动」：孩子手动上滑回看历史消息时绝不强行拽回底部
        if (el && !userScrolledUpRef.current) {
          el.scrollTop = el.scrollHeight
        }
      }, [chat.chatId, chat.messages.length, userMsgCount, lastMsgLen, chat.sending])

      const renderAttachmentStrip = (items, { removable = false, onRemove = null, keyPrefix = 'att' } = {}) => {
        if (!Array.isArray(items) || items.length === 0) return null
        return h(
          'div',
          { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
          ...items.map((att, idx) => {
            const isVideo = att.kind === 'video' || /^video\//i.test(att.mime || '')
            if (isVideo) {
              const vSrc = att.id ? `${API}/chat-video?id=${encodeURIComponent(att.id)}` : ''
              return h(
                'div',
                {
                  key: att.id || `${keyPrefix}-vid-${idx}`,
                  style: {
                    display: 'grid',
                    gap: 4,
                    padding: 6,
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    background: C.layer,
                  },
                },
                vSrc
                  ? h('video', {
                      controls: true,
                      preload: 'metadata',
                      src: vSrc,
                      style: { maxWidth: 360, maxHeight: 220, borderRadius: 6, background: '#000', display: 'block' },
                    })
                  : null,
                h('span', { style: { fontSize: 11.5, color: C.sub } }, `🎬 ${att.label || '课堂录屏'}`),
              )
            }
            const src = att.dataUrl || (att.id ? `${API}/chat-image?id=${encodeURIComponent(att.id)}` : '')
            return h(
              'div',
              {
                key: att.localId || att.id || `${keyPrefix}-${idx}`,
                style: {
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: src ? 3 : '4px 9px',
                  borderRadius: 8,
                  border: `1px solid ${C.border}`,
                  background: C.layer,
                },
              },
              src
                ? h('img', {
                    src,
                    alt: att.label || `截图 ${idx + 1}`,
                    title: att.label || `截图 ${idx + 1}`,
                    style: {
                      maxWidth: removable ? 76 : 220,
                      maxHeight: removable ? 56 : 160,
                      borderRadius: 6,
                      objectFit: 'cover',
                      display: 'block',
                    },
                    onError: (e) => {
                      try {
                        e.currentTarget.style.display = 'none'
                      } catch {
                        // ignore
                      }
                    },
                  })
                : null,
              !src || !removable
                ? h('span', { style: { fontSize: 11.5, color: C.sub } }, `📷 ${att.label || `截图 ${idx + 1}`}`)
                : null,
              removable && onRemove
                ? h(
                    'button',
                    {
                      type: 'button',
                      title: '移除截图',
                      onClick: () => onRemove(idx),
                      style: {
                        position: 'absolute',
                        top: -6,
                        right: -6,
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        border: `1px solid ${C.border}`,
                        background: C.base,
                        color: C.text,
                        fontSize: 11,
                        lineHeight: 1,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                    },
                    '×',
                  )
                : null,
            )
          }),
        )
      }

      const handleStartNew = () => {
        if (st.videoUploading) {
          setState({ notice: { text: '录屏还在上传中，请稍等 1~2 秒再发送哦！' } })
          return
        }
        const raw = st.intakeText.trim()
        const imgs = Array.isArray(st.intakeImages) ? st.intakeImages : []
        const vids = Array.isArray(st.intakeVideos) ? st.intakeVideos : []
        const files = Array.isArray(st.intakeFiles) ? st.intakeFiles : []
        if (!raw && imgs.length === 0 && vids.length === 0 && files.length === 0) {
          setState({ error: '先输入问题、粘贴 OJ 题目链接、贴 1 张截图、传录屏，或附带代码/文本文件哦！' })
          return
        }
        const filesMd = formatAttachedFilesForMessage(files)
        const combined = [raw, filesMd].filter(Boolean).join('\n\n')
        const mode = st.intakeMode || 'hint'
        const isConcept = mode === 'concept'
        const labels = { hint: '探索建模', concept: '听课学知识点', wa: 'WA 排错', tle: 'TLE 重拆', re: 'RE/CE 排查', pm: 'AC 存秘籍' }
        const snippet = raw
          ? raw.slice(0, 18).replace(/\s+/g, ' ')
          : vids.length > 0
            ? `🎬 ${String(vids[0]?.label || '课堂录屏').slice(0, 16)}`
            : files.length > 0
              ? `📎 ${files.map((f) => f.name).join(', ').slice(0, 18)}`
              : `📷 ${imgs.length} 张截图`
        void launchCoachSession({
          presetId: 'oi-coach',
          intakeMode: mode,
          subMode: isConcept ? 'concept-learn' : '',
          skipProblemContext: isConcept && !/https?:\/\//i.test(raw),
          title: `${labels[mode] || '探索建模'} · ${snippet}`,
          displayText:
            combined ||
            (vids.length > 0
              ? '🎬 [课堂录屏] 请帮我分析这段老师讲课视频'
              : `📷 [${imgs.length} 张截图] 请帮我看看图里的问题`),
          previewQuery: raw,
          images: imgs,
          videos: vids,
          prompt: buildQuickPrompt(mode, combined),
        })
      }

      const oiHistoryCount = (st.chatHistory || []).filter((c) => c.source !== 'dsh-native').length
      const historyToggleBtn = h(
        'button',
        {
          type: 'button',
          className: `oi-btn oi-btn-ghost`,
          title: st.showHistoryRail ? '收起历史对话栏' : '展开历史对话栏',
          onClick: () => setState({ showHistoryRail: !st.showHistoryRail }),
        },
        st.showHistoryRail ? '◧ 收起历史' : `☰ 历史（${oiHistoryCount}）`,
      )

      let mainArea
      if (!isActive) {
        const quickProblems = (data?.unsolvedRecent || []).slice(0, 3)
        const hw = data?.latestHomework || null
        const hwPending = Array.isArray(hw?.pendingProblems) ? hw.pendingProblems : []
        const hwSolvedNames = (Array.isArray(hw?.problems) ? hw.problems : [])
          .filter((x) => x.solved)
          .map((x) => `#${x.pid} ${x.title}`)
        const g = data?.gesp8 || buildClientFallbackGesp8(st.fallbackSolvedPids)
        const examPassed = Boolean(g?.summary?.examPassed)
        const recGespProbs = (Array.isArray(g?.recommendedNext) ? g.recommendedNext : []).slice(0, 3)
        const ansMap = st.gesp8QuizAnswers || {}
        const sessionAnsMap = st.homeBlindSessionAnswers || {}
        const allBlindQs = GESP8_BLIND_PACKS.flatMap((pk) =>
          pk.questions.map((q) => ({ ...q, packId: pk.id, packTitle: pk.title })),
        )
        const allBlindIds = allBlindQs.map((q) => q.id)
        const blindCorrect = allBlindQs.filter((q) => ansMap[q.id] === q.ans).length
        const blindById = new Map(allBlindQs.map((q) => [q.id, q]))
        const lockedDeckQs = (Array.isArray(st.homeBlindDeckIds) ? st.homeBlindDeckIds : [])
          .map((id) => blindById.get(id))
          .filter(Boolean)
        const unattemptedBlind = allBlindQs.filter((q) => ansMap[q.id] === undefined)
        const wrongBlind = allBlindQs.filter((q) => ansMap[q.id] !== undefined && ansMap[q.id] !== q.ans)
        const blindDeck = lockedDeckQs.length > 0 ? lockedDeckQs : [...wrongBlind, ...unattemptedBlind].slice(0, 3)
        const blindDeckIdList = blindDeck.map((q) => q.id)
        const blindDeckIds = new Set(blindDeckIdList)
        const hasMoreBlindPool = allBlindQs.some(
          (q) => !blindDeckIds.has(q.id) && (ansMap[q.id] === undefined || ansMap[q.id] !== q.ans),
        )
        const blindDeckLeft = blindDeck.filter((q) => sessionAnsMap[q.id] !== q.ans).length
        const blindDeckCleared = blindDeck.length === 0 || blindDeckLeft === 0
        const nextBlindPack =
          GESP8_BLIND_PACKS.find((pk) => pk.questions.some((q) => ansMap[q.id] === undefined)) || GESP8_BLIND_PACKS[0]

        const solvedGesp8Pids = new Set([
          ...(g.quadrants || []).flatMap((qd) => qd.items || []).filter((p) => p.solved).map((p) => String(p.pid)),
          ...(Array.isArray(hw?.problems) ? hw.problems : []).filter((p) => p.solved).map((p) => String(p.pid)),
        ])

        const objPaperReviewItems = (g.objectivePapers || [])
          .filter((p) => p.attempts > 0)
          .map((p) => {
            const wrongList = Array.isArray(p.wrongQuestions) ? p.wrongQuestions : []
            const clearedMap = getObjClearedMapForPaper(p, st.gesp8ObjCleared, st.gesp8ObjClearedAttempts)
            const remainingWrong = p.wrongDetailPending
              ? 0
              : wrongList.filter((q) => !clearedMap[String(q)]).length
            return { kind: 'obj-paper', paper: p, wrongList, remainingWrong }
          })
          .filter(
            (x) =>
              x.remainingWrong > 0 ||
              x.paper.wrongDetailPending ||
              (x.wrongList.length === 0 && x.paper.scaledBest !== null && x.paper.scaledBest < 44),
          )
          .sort((a, b) => {
            const mockDiff = (a.paper.isMock ? 1 : 0) - (b.paper.isMock ? 1 : 0)
            if (mockDiff !== 0) return mockDiff
            if (b.remainingWrong !== a.remainingWrong) return b.remainingWrong - a.remainingWrong
            return String(b.paper.session || '').localeCompare(String(a.paper.session || ''))
          })

        const nextUnattemptedObjPaper = (g.objectivePapers || []).find((p) => !p.isMock && p.attempts === 0) || null

        const managedABC = new Set((data?.reviewCenter?.items || []).map(i => i.pid).filter(Boolean))
        const rawRetest = (data?.retestAlarm?.items || []).filter(it => !managedABC.has(it.pid))
        const mergedRetest = rawRetest.map((it) => {
          const ov = st.retestRecords?.[it.id]
          const rawStVal = ov?.status === 'passed' || ov?.status === 'retry' ? ov.status : 'pending'
          const stVal = it.waitingAc && rawStVal === 'passed' ? 'pending' : rawStVal
          const evidence = stVal === 'passed' ? String(ov?.evidence || it.evidence || 'self_report') : ''
          const isOralOnlyTask = it.taskType === 'oral_retest'
          const oralPassed = Boolean(stVal === 'passed' && evidence === 'oral_passed')
          // 编程复测（coding_retest）仅在家长确认或空白重写通过时闭环，仅口述通过不取消编程复测
          const verifiedPassed =
            stVal === 'passed' &&
            (isOralOnlyTask
              ? evidence === 'parent_verified' || evidence === 'oral_passed'
              : evidence === 'parent_verified' || evidence === 'rewrite_passed')
          const effectiveStatus = !isOralOnlyTask && oralPassed && !verifiedPassed ? 'pending' : stVal
          if (it.delayedRewrite) return it
          const ojSolved = Boolean(it.ojSolved || (!/客观/.test(it.title) && solvedGesp8Pids.has(String(it.pid))))
          return { ...it, status: effectiveStatus, evidence, oralPassed, verifiedPassed, ojSolved }
        })
        const pendingRetestItems = mergedRetest
          .filter((x) => x.status !== 'passed')
          .sort((a, b) => {
            const dueDiff = (a.dueNow ? 0 : 1) - (b.dueNow ? 0 : 1)
            if (dueDiff !== 0) return dueDiff
            return (a.ojSolved ? 1 : 0) - (b.ojSolved ? 1 : 0)
          })
          .map((it) => ({ kind: 'retest', item: it }))
        const passedRetestItems = mergedRetest
          .filter((x) => x.status === 'passed')
          .map((it) => ({ kind: 'retest', item: it }))
        const pendingRetestPids = new Set(pendingRetestItems.map((x) => String(x.item.pid)))

        const objRetestItems = pendingRetestItems.filter((x) => Boolean(x.item.isObjective || /客观/.test(x.item.title)))
        const progRetestItems = pendingRetestItems.filter((x) => !Boolean(x.item.isObjective || /客观/.test(x.item.title)))

        const codeAuditReviewItems = (Array.isArray(g.needsPostMortem) ? g.needsPostMortem : [])
          .filter((p) => !pendingRetestPids.has(String(p.pid)))
          .map((p) => ({ kind: 'code-audit', prob: p }))

        const step1PrimaryQueue = [
          ...objPaperReviewItems,
          ...objRetestItems,
          ...(nextUnattemptedObjPaper ? [{ kind: 'obj-paper-todo', paper: nextUnattemptedObjPaper }] : []),
        ]
        const topReviewItem = step1PrimaryQueue[0] || null
        const extraPendingReviews = [
          ...step1PrimaryQueue.slice(1),
          ...progRetestItems,
          ...codeAuditReviewItems,
        ]
        const extraReviewItems = [...extraPendingReviews, ...passedRetestItems]
        const step1Cleared = blindDeckCleared && objPaperReviewItems.length === 0 && objRetestItems.length === 0

        const renderReviewCard = (entry, isPrimary = false) => {
          if (!entry) return null
          if (entry.kind === 'obj-paper') {
            const { paper, remainingWrong } = entry
            const focusSuffix = paper.focus ? ` · ${paper.focus}` : ''
            return h(
              'div',
              {
                key: `rev-obj-${paper.pid}`,
                style: {
                  padding: '11px 13px',
                  borderRadius: 10,
                  border: `1px solid ${isPrimary ? C.warn : C.border}`,
                  background: C.layer,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                },
              },
              h(
                'div',
                { style: { display: 'grid', gap: 3, minWidth: 210, flex: 1 } },
                h(
                  'div',
                  { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                  h(
                    'span',
                    { className: 'oi-pill', style: { fontSize: 11, color: C.warn, borderColor: C.warn } },
                    `📝 八级客观卷 · ${paper.scaledBest ?? '--'}/50 分`,
                  ),
                  h('span', { style: { fontWeight: 700, fontSize: 13.5 } }, `#${paper.pid} ${paper.title}`),
                ),
                h(
                  'div',
                  { style: { fontSize: 12, color: paper.wrongDetailPending ? C.accent : C.sub } },
                  paper.wrongDetailPending
                    ? '⏳ 成绩已到，错题明细同步中（稍后自动刷新，也可去八级客观卷点「重拉最新分」）'
                    : remainingWrong > 0
                      ? `还剩 ${remainingWrong} 道错题未清零（逐道拆原题 + 变式验真 · 目标 ≥ 44/50）${focusSuffix}`
                      : `未达到 44/50 稳过线${focusSuffix}`,
                ),
              ),
              h(
                'div',
                { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn oi-btn-primary',
                    style: { padding: '5px 12px', fontSize: 12 },
                    disabled: Boolean(st.busy),
                    onClick: () =>
                      paper.wrongDetailPending
                        ? void requestOjUnlockSync(paper.pid, paper.title)
                        : launchObjReview(paper, { tab: 'coach', closeChat: true, label: '↩ 返回今日清单' }),
                  },
                  paper.wrongDetailPending
                    ? '🔄 同步错题明细'
                    : remainingWrong > 0
                      ? `🩺 慢放清零 + 变式验真（剩 ${remainingWrong} 题）`
                      : '🩺 慢放复盘真题卷',
                ),
                paper.url
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn',
                        style: { padding: '5px 10px', fontSize: 12 },
                        onClick: () => openOjUrl(paper.url, `${paper.pid} ${paper.title}`),
                      },
                      '🔗 去 OJ 重交',
                    )
                  : null,
              ),
            )
          }

          if (entry.kind === 'obj-paper-todo') {
            const { paper } = entry
            const focusSuffix = paper.focus ? ` · ${paper.focus}` : ''
            return h(
              'div',
              {
                key: `rev-obj-todo-${paper.pid}`,
                style: {
                  padding: '11px 13px',
                  borderRadius: 10,
                  border: `1px solid ${isPrimary ? C.accent : C.border}`,
                  background: C.layer,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                },
              },
              h(
                'div',
                { style: { display: 'grid', gap: 3, minWidth: 210, flex: 1 } },
                h(
                  'div',
                  { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                  h(
                    'span',
                    { className: 'oi-pill', style: { fontSize: 11, color: C.accent, borderColor: C.accent } },
                    '⏱️ 待首刷客观卷 · 30分钟限时',
                  ),
                  h('span', { style: { fontWeight: 700, fontSize: 13.5 } }, `#${paper.pid} ${paper.title}`),
                ),
                h(
                  'div',
                  { style: { fontSize: 12, color: C.sub } },
                  `目标首刷稳冲 44/50 分（交完后自动抓出错题号配变式验真）${focusSuffix}`,
                ),
              ),
              paper.url
                ? h(
                    'div',
                    { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn oi-btn-primary',
                        style: { padding: '5px 12px', fontSize: 12 },
                        onClick: () => openOjUrl(paper.url, `${paper.pid} ${paper.title}`),
                      },
                      '🔗 去李拜天限时 30 分钟首刷 →',
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn',
                        style: { padding: '5px 10px', fontSize: 12 },
                        disabled: !!st.busy,
                        onClick: () => void requestOjUnlockSync(paper.pid, paper.title),
                      },
                      st.busy === 'sync:request-oj-sync' ? '正在拉成绩…' : '🔄 刚交完卷？拉成绩解锁',
                    ),
                  )
                : null,
            )
          }

          if (entry.kind === 'code-audit') {
            const p = entry.prob
            return h(
              'div',
              {
                key: `rev-audit-${p.pid}`,
                style: {
                  padding: '11px 13px',
                  borderRadius: 10,
                  border: `1px solid ${isPrimary ? C.accent : C.border}`,
                  background: C.layer,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                },
              },
              h(
                'div',
                { style: { display: 'grid', gap: 3, minWidth: 210, flex: 1 } },
                h(
                  'div',
                  { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                  h(
                    'span',
                    { className: 'oi-pill', style: { fontSize: 11, color: C.ok, borderColor: C.ok } },
                    `🎉 ${p.attempts} 交 AC · 待存秘籍卡`,
                  ),
                  h('span', { style: { fontWeight: 700, fontSize: 13.5 } }, `#${p.pid} [GESP${p.session} 八级] ${p.title}`),
                ),
                h(
                  'div',
                  { style: { fontSize: 12, color: C.sub } },
                  '刚调试攻克尚未存卡——花 30 秒让教练扫一眼 AC 代码里的精度与边界暗雷',
                ),
              ),
              h(
                'div',
                { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn oi-btn-primary',
                    style: { padding: '5px 12px', fontSize: 12 },
                    disabled: Boolean(st.busy),
                    onClick: () =>
                      launchAcCodeAudit(p, { tab: 'coach', closeChat: true, label: '↩ 返回今日清单' }),
                  },
                  `🩺 30秒排暗雷 · #${p.pid}`,
                ),
              ),
            )
          }

          const it = entry.item
          const isPassed = it.status === 'passed'
          return h(
            'div',
            {
              key: `retest-${it.id}`,
              style: {
                padding: '10px 12px',
                borderRadius: 10,
                border: `1px solid ${isPassed ? C.ok : it.dueNow ? C.warn : C.border}`,
                background: C.layer,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
              },
            },
            h(
              'div',
              { style: { display: 'grid', gap: 3, minWidth: 210, flex: 1 } },
              h(
                'div',
                { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                h(
                  'span',
                  {
                    className: 'oi-pill',
                    style: {
                      fontSize: 11,
                      color: isPassed ? C.ok : it.dueNow ? C.warn : C.accent,
                      borderColor: isPassed ? C.ok : it.dueNow ? C.warn : C.accent,
                    },
                  },
                  isPassed
                    ? it.evidence === 'parent_verified' || it.evidence === 'rewrite_passed'
                      ? '✅ 已确认独立重写通过'
                      : it.evidence === 'oral_passed'
                        ? '🎙️ 闭卷口述通过'
                        : '📝 自报已完成（待核验）'
                    : it.oralPassed
                      ? '🗣️ 口述已过 · 待空白重写 AC'
                      : it.waitingAc
                        ? '⏳ 待先首 AC'
                        : it.scheduleStatus === 'unscheduled'
                          ? '🗓️ 待安排'
                          : it.dueNow
                            ? '🔥 到期必查'
                            : `📅 ${it.dueDate} 到期`,
                ),
                it.ojSolved && !isPassed
                  ? h(
                      'span',
                      { className: 'oi-pill', style: { fontSize: 11, color: C.ok, borderColor: C.ok } },
                      '✓ OJ已AC100 · 待闭卷验收',
                    )
                  : null,
                h('span', { style: { fontWeight: 700, fontSize: 13 } }, `${it.platform} #${it.pid} ${it.title}`),
              ),
              h('div', { style: { fontSize: 12, color: C.sub } }, it.reason),
            ),
            h(
              'div',
              { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
              h(
                'button',
                {
                  type: 'button',
                  className: isPassed ? 'oi-btn' : 'oi-btn oi-btn-primary',
                  style: { padding: '4px 10px', fontSize: 12 },
                  disabled: Boolean(st.busy),
                  onClick: () =>
                    void launchCoachSession({
                      presetId: 'oi-coach',
                      subMode: 'closed-book-retest',
                      title: `闭卷复测 · ${it.pid} ${it.title}`,
                      displayText: `申请闭卷回炉检验【${it.platform} #${it.pid} ${it.title}】（请严格考我，绝不给提示！）`,
                      previewQuery: it.pid,
                      autoOpenPreview: true,
                      returnNav: { tab: 'coach', closeChat: true, label: '↩ 返回今日清单' },
                      prompt: `考官好，我来对【${it.platform} #${it.pid} ${it.title}】做闭卷独立回炉检验！请开启最严【闭卷回炉考官】模式：绝不要给我任何算法、公式或选项提示，直接出第 1 关考我！`,
                    }),
                },
                '🔒 闭卷口述考官',
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn',
                  style: { padding: '4px 10px', fontSize: 12 },
                  onClick: () => openOjUrl(it.url, `${it.pid} ${it.title}`, it.delayedRewrite),
                },
                it.isObjective || /客观/.test(it.title) ? '🔗 去 OJ 闭卷重交' : '🔗 去 OJ 空白重写',
              ),
              it.delayedRewrite && (!it.dueNow || it.verifiedPassed)
                ? null
                : it.waitingAc
                ? h(
                    'span',
                    { className: 'oi-pill', style: { fontSize: 11.5, color: C.sub, borderColor: C.border } },
                    '⏳ 需先完成首次 OJ AC',
                  )
                : h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      style: {
                        padding: '4px 10px',
                        fontSize: 12,
                        borderColor: isPassed ? C.sub : C.ok,
                        color: isPassed ? C.sub : C.ok,
                      },
                      onClick: () =>
                        void updateRetestRecord(it.id, isPassed ? 'pending' : 'passed', {
                          evidence: isPassed ? '' : 'self_report',
                        }),
                    },
                    isPassed ? '↩ 重置' : '📝 自报已完成',
                  ),
              !it.waitingAc && !data?.isWindows && !it.verifiedPassed && (!it.delayedRewrite || it.newAc)
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      style: { padding: '4px 10px', fontSize: 12, borderColor: C.accent, color: C.accent },
                      onClick: () =>
                        void updateRetestRecord(it.id, 'passed', {
                          evidence: 'parent_verified',
                          track: it.taskType === 'oral_retest' ? 'oral' : it.taskType === 'objective_retest' ? 'objective' : 'coding',
                        }),
                    },
                    '✅ 家长确认独立通过',
                  )
                : null,
            ),
          )
        }

        const modes = [
          { id: 'hint', label: '🧮 探索建模' },
          { id: 'concept', label: '📖 听课学知识点' },
          { id: 'wa', label: '🩺 排错 / TLE' },
        ]
        const gs = g.summary || {}
        const blindDoneCount = allBlindIds.filter((id) => ansMap[id] !== undefined).length
        const allTplIds = GESP8_TEMPLATE_PACKS.flatMap((pk) => pk.questions.map((q) => q.id))
        const tplDoneCount = allTplIds.filter((id) => ansMap[id] !== undefined).length
        const finishedMocks = (g.mockSuites || []).filter((m) => m.completedAll3 && m.totalScore !== null)
        const bestMockScore = finishedMocks.length > 0 ? Math.max(...finishedMocks.map((m) => m.totalScore)) : null
        const quickGespBlocks = [
          { sub: 'objective', icon: '📝', title: '客观题 44+ 特训', stat: `微卡 ${blindDoneCount}/${allBlindIds.length} · 平时卷 ${gs.objRegularDone || 0}/${gs.objRegularTotal || 0}`, accent: step1Cleared ? C.ok : C.accent },
          { sub: 'board', icon: '🗺️', title: '编程真题棋盘', stat: `已攻克 ${gs.progSolved || 0}/${gs.progTotal || 26} 题`, accent: C.accent },
          { sub: 'mock', icon: '🏆', title: '100分全真模考舱', stat: bestMockScore !== null ? `合卷最高 ${bestMockScore}/100` : '限时合卷演练', accent: C.warn },
          { sub: 'templates', icon: '🛡️', title: '四大模板排雷卡', stat: `模板卡 ${tplDoneCount}/${allTplIds.length}`, accent: C.sub },
        ]
        const isConceptSelected = st.intakeMode === 'concept'
        mainArea = h(
          'div',
          { className: 'oi-chat-room' },
          h(
            'div',
            { style: { flexShrink: 0, padding: '8px 18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
            historyToggleBtn,
            h('span', null),
          ),
          h(
            'div',
            {
              className: 'oi-scroll',
              style: { display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 10 },
            },
            h(
              'div',
              {
                style: {
                  width: '100%',
                  maxWidth: 760,
                  display: 'grid',
                  gap: 16,
                  justifyItems: 'center',
                  paddingBottom: 24,
                },
              },
              h(ReviewHome, { data }),
              existingReview(data, pendingRetestItems, renderReviewCard),
              h(
                'div',
                { style: { textAlign: 'center', display: 'grid', gap: 6 } },
                h(
                  'div',
                  { style: { fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' } },
                  examPassed ? '今天想攻克哪道题？' : '今日八级 2 步清单 · 先攻客观 44+，再练编程',
                ),
                h(
                  'div',
                  { style: { fontSize: 13.5, color: C.sub } },
                  examPassed
                    ? '独立做题用「🧮 探索建模」，上课听概念用「📖 听课学知识点」，卡代码用「🩺 排错 / TLE」；支持贴图、录屏与四大 OJ 链接！'
                    : '先把八级客观题打稳到 44/50 以上（不泄答案 + 变式验真），不懂概念可点「📖 听课学知识点」痛快讲透，支持贴图与四大 OJ 题目链接！',
                ),
              ),
              h(
                'div',
                { className: 'oi-composer' },
                h('input', {
                  ref: intakeImgInputRef,
                  type: 'file',
                  accept: 'image/png,image/jpeg,image/webp',
                  multiple: true,
                  style: { display: 'none' },
                  onChange: async (e) => {
                    const files = e.target?.files
                    const nextImgs = await readAndCompressImages(files, st.intakeImages || [])
                    setState({ intakeImages: nextImgs })
                    try { e.target.value = '' } catch { /* ignore */ }
                  },
                }),
                h('input', {
                  ref: intakeFileInputRef,
                  type: 'file',
                  accept: TEXT_FILE_ACCEPT,
                  multiple: true,
                  style: { display: 'none' },
                  onChange: async (e) => {
                    const files = e.target?.files
                    const nextFiles = await readTextAttachments(files, st.intakeFiles || [])
                    setState({ intakeFiles: nextFiles })
                    try { e.target.value = '' } catch { /* ignore */ }
                  },
                }),
                h('input', {
                  ref: intakeVideoInputRef,
                  type: 'file',
                  accept: VIDEO_FILE_ACCEPT,
                  style: { display: 'none' },
                  onChange: async (e) => {
                    const files = e.target?.files
                    const uploaded = await uploadChatVideoFiles(files)
                    if (uploaded) setState({ intakeVideos: uploaded })
                    try { e.target.value = '' } catch { /* ignore */ }
                  },
                }),
                st.intakePreviewMd
                  ? h(
                      'div',
                      { className: 'oi-md-preview', style: { minHeight: 62, maxHeight: 280, overflowY: 'auto' } },
                      st.intakeText.trim()
                        ? h(
                            React.Fragment,
                            null,
                            !/(?:^#{1,6}\s|^#{2,6}[^\s#\d]|```|\$[^$\n]+\$|\\\(.+?\\\)|\*\*|^\s*[-*+]\s|^\s*\d+\.\s|^\s*\|.+\|)/m.test(
                              st.intakeText,
                            )
                              ? h(
                                  'div',
                                  {
                                    style: {
                                      fontSize: 12,
                                      color: C.sub,
                                      padding: '6px 9px',
                                      marginBottom: 8,
                                      borderRadius: 8,
                                      background: C.layer,
                                      border: `1px solid ${C.border}`,
                                    },
                                  },
                                  '💡 检测到纯文本（直接从网页拖选复制不含 Markdown 标记）。想看漂亮排版，可点 OJ 页面上的「复制 Markdown」再粘贴，或直接贴题目网址自动抓取原题！',
                                )
                              : null,
                            ...renderRichMessage(st.intakeText, 'intake-md-prev'),
                          )
                        : h('span', { style: { color: C.sub, fontSize: 13 } }, '（空内容 · 点下方「✏️ 继续编辑」或先粘贴 Markdown / 代码 / 数学公式）'),
                    )
                  : h('textarea', {
                      className: 'oi-textarea',
                      style: { minHeight: 62 },
                      placeholder: isConceptSelected
                        ? '问任何没听懂的概念或原理（支持完整 Markdown / 代码块 / 表格 / Ctrl+V 贴图）…（Ctrl/Cmd+Enter 发送）'
                        : '输入题号（790/abc485_c）、贴洛谷/李拜天/AtCoder/号爸题目链接、Ctrl+V 贴截图，或用 Markdown 写题目/代码…（Ctrl/Cmd+Enter 发送）',
                      value: st.intakeText,
                      onChange: (e) => setState({ intakeText: e.target.value }),
                      onPaste: async (e) => {
                        const imgs = extractClipboardImages(e)
                        if (imgs.length > 0) {
                          e.preventDefault()
                          const nextImgs = await readAndCompressImages(imgs, st.intakeImages || [])
                          setState({ intakeImages: nextImgs })
                          return
                        }
                        applyCleanedOjPaste(e, st.intakeText, (nextVal) => setState({ intakeText: nextVal }))
                      },
                      onKeyDown: (e) => {
                        if (handleTextareaSelectAll(e)) return
                        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                          e.preventDefault()
                          handleStartNew()
                        }
                      },
                    }),
                renderAttachmentStrip(st.intakeImages || [], {
                  removable: true,
                  keyPrefix: 'intake',
                  onRemove: (rmIdx) =>
                    setState({
                      intakeImages: (st.intakeImages || []).filter((_, i) => i !== rmIdx),
                    }),
                }),
                renderFileAttachmentStrip(st.intakeFiles || [], {
                  keyPrefix: 'intake-file',
                  onRemove: (rmIdx) =>
                    setState({
                      intakeFiles: (st.intakeFiles || []).filter((_, i) => i !== rmIdx),
                    }),
                }),
                renderVideoAttachmentStrip(st.intakeVideos || [], {
                  keyPrefix: 'intake-vid',
                  onRemove: () => setState({ intakeVideos: [] }),
                }),
                h(
                  'div',
                  { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 } },
                  h(
                    'div',
                    { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                    ...modes.map((m) =>
                      h(
                        'button',
                        {
                          key: m.id,
                          type: 'button',
                          className: `oi-chip ${st.intakeMode === m.id ? 'oi-chip-active' : ''}`,
                          onClick: () => setState({ intakeMode: m.id }),
                        },
                        m.label,
                      ),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-chip',
                        title: '选择截图或演草纸照片（也支持输入框内 Ctrl+V 直接粘贴）',
                        onClick: () => intakeImgInputRef.current?.click?.(),
                      },
                      (st.intakeImages || []).length > 0 ? `🖼️ 加图 (${st.intakeImages.length}/3)` : '🖼️ 加图',
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-chip',
                        title: '附带本地 .cpp / .h / .txt / .md / .py 代码或题目文本文件（最多 2 个，≤ 32KB）',
                        onClick: () => intakeFileInputRef.current?.click?.(),
                      },
                      (st.intakeFiles || []).length > 0 ? `📎 传文件 (${st.intakeFiles.length}/2)` : '📎 传文件',
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-chip',
                        disabled: Boolean(st.videoUploading),
                        title: '上传老师讲课录屏片段（MP4/MOV/WEBM，上限 50MB，建议 1~3 分钟）',
                        onClick: () => intakeVideoInputRef.current?.click?.(),
                      },
                      st.videoUploading
                        ? '🎬 上传中…'
                        : (st.intakeVideos || []).length > 0
                          ? `🎬 已选录屏 (1/1)`
                          : '🎬 传录屏',
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: `oi-chip ${st.intakePreviewMd ? 'oi-chip-active' : ''}`,
                        title: '预览你写的 Markdown 排版效果',
                        onClick: () => setState({ intakePreviewMd: !st.intakePreviewMd }),
                      },
                      st.intakePreviewMd ? '✏️ 继续编辑' : '👁️ 预览 Markdown',
                    ),
                  ),
                  h(
                    'div',
                    { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                    /#include\s*<|\bint\s+main\s*\(/.test(st.intakeText || '')
                      ? h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn',
                            style: { padding: '7px 12px', fontSize: 12.5, borderColor: C.warn, color: C.warn },
                            onClick: () => void runStaticCheck(st.intakeText),
                          },
                          '🛡️ 先做 10 秒暗雷自检',
                        )
                      : null,
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn oi-btn-primary',
                        disabled:
                          !!st.busy ||
                          Boolean(st.videoUploading) ||
                          (!st.intakeText.trim() &&
                            (st.intakeImages || []).length === 0 &&
                            (st.intakeVideos || []).length === 0 &&
                            (st.intakeFiles || []).length === 0),
                        style: { padding: '8px 18px', fontSize: 13.5 },
                        onClick: handleStartNew,
                      },
                      isConceptSelected ? '开讲知识点 →' : '开始辅导 →',
                    ),
                  ),
                ),
              ),

              // 后八级阶段展示 3 张低压力日常入口卡；考前仍保留八级冲刺四大专区卡
              data?.gesp8?.summary?.examPassed
                ? h(
                    'div',
                    {
                      style: {
                        width: '100%',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                        gap: 8,
                      },
                    },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn',
                        style: {
                          display: 'grid',
                          gap: 3,
                          textAlign: 'left',
                          padding: '10px 12px',
                          borderRadius: 10,
                          borderColor: C.border,
                          background: C.layer,
                          alignItems: 'start',
                          justifyContent: 'start',
                        },
                        onClick: () => setState({ tab: 'daily' }),
                      },
                      h('div', { style: { fontSize: 13, fontWeight: 800, color: C.text } }, '🔁 独立再试一次'),
                      h('div', { style: { fontSize: 11.5, color: C.accent, fontWeight: 600 } }, '去今日主训看延迟盲重做与复习'),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn',
                        style: {
                          display: 'grid',
                          gap: 3,
                          textAlign: 'left',
                          padding: '10px 12px',
                          borderRadius: 10,
                          borderColor: C.border,
                          background: C.layer,
                          alignItems: 'start',
                          justifyContent: 'start',
                        },
                        onClick: () =>
                          setState({
                            tab: 'combinatorics',
                            mathSubTab: 'geo',
                            geoQuadOpen: true,
                            geoQuadScope: data?.geoQuad?.retestDueNow ? 'retest' : 'pilot',
                          }),
                      },
                      h('div', { style: { fontSize: 13, fontWeight: 800, color: C.text } }, '📐 数学短练'),
                      h(
                        'div',
                        { style: { fontSize: 11.5, color: C.ok, fontWeight: 600 } },
                        `几何换图复测 ${data?.geoQuad?.summary?.retestPassedCount || 0}/${data?.geoQuad?.summary?.retestTotal || 3} · 排列组合`,
                      ),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn',
                        style: {
                          display: 'grid',
                          gap: 3,
                          textAlign: 'left',
                          padding: '10px 12px',
                          borderRadius: 10,
                          borderColor: C.border,
                          background: C.layer,
                          alignItems: 'start',
                          justifyContent: 'start',
                        },
                        onClick: () => setState({ tab: 'problems', lastLibraryTab: 'problems' }),
                      },
                      h('div', { style: { fontSize: 13, fontWeight: 800, color: C.text } }, '📋 好吧消化与待补题'),
                      h('div', { style: { fontSize: 11.5, color: C.sub, fontWeight: 600 } }, '周六 T4/T5 消化 · 题单与八级归档'),
                    ),
                  )
                : h(
                    'div',
                    {
                      style: {
                        width: '100%',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                        gap: 8,
                      },
                    },
                    ...quickGespBlocks.map((b) =>
                      h(
                        'button',
                        {
                          key: b.sub,
                          type: 'button',
                          className: 'oi-btn',
                          style: {
                            display: 'grid',
                            gap: 3,
                            textAlign: 'left',
                            padding: '9px 11px',
                            borderRadius: 10,
                            borderColor: C.border,
                            background: C.layer,
                            alignItems: 'start',
                            justifyContent: 'start',
                          },
                          onClick: () => setState({ tab: 'gesp8', gesp8SubTab: b.sub }),
                        },
                        h('div', { style: { fontSize: 12.5, fontWeight: 800, color: C.text } }, `${b.icon} ${b.title}`),
                        h('div', { style: { fontSize: 11, color: b.accent, fontWeight: 600 } }, b.stat),
                      ),
                    ),
                  ),

              // ⏱️ 每日 5 分钟无代码建模打卡（12 关四阶 · 纸笔推算式）
              data.dailyModeling && data.dailyModeling.total > 0
                ? (() => {
                    const dm = data.dailyModeling
                    const dmList = Array.isArray(dm.items) ? dm.items : []
                    const dmRecMap = st.dailyModelingRecords || {}
                    const mergedDm = dmList.map((it) => {
                      const rec = dmRecMap[it.id]
                      return rec?.status ? { ...it, status: rec.status, date: rec.date || it.date } : it
                    })
                    const passedCnt = mergedDm.filter((x) => x.status === 'passed').length
                    const nextCard = mergedDm.find((x) => x.id === dm.recommendedId && x.status !== 'passed') || mergedDm.find((x) => x.status !== 'passed') || mergedDm[0]
                    return h(
                      'div',
                      {
                        className: 'oi-card-flat',
                        style: {
                          width: '100%',
                          padding: '12px 16px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 10,
                          borderColor: dm.todayPassed ? C.ok : C.accent,
                        },
                      },
                      h(
                        'div',
                        { style: { display: 'grid', gap: 3, minWidth: 0, flex: '1 1 280px' } },
                        h(
                          'div',
                          { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                          h('span', { style: { fontWeight: 800, fontSize: 13.5, color: C.text } }, '⏱️ 每日 5 分钟无代码建模打卡'),
                          h(
                            'span',
                            {
                              className: 'oi-pill',
                              style: {
                                color: dm.todayPassed ? C.ok : C.accent,
                                borderColor: dm.todayPassed ? C.ok : C.accent,
                                fontWeight: 700,
                                fontSize: 11.5,
                              },
                            },
                            dm.todayPassed
                              ? Array.isArray(dm.todayPassedTitles) && dm.todayPassedTitles.length > 0
                                ? `⭐ 今日已打卡：${dm.todayPassedTitles.join('、')}`
                                : '⭐ 今日已打卡'
                              : `已过 ${passedCnt}/${dm.total} 关`,
                          ),
                          dm.streakDays > 0
                            ? h('span', { className: 'oi-pill', style: { color: C.warn, borderColor: C.warn, fontWeight: 700, fontSize: 11.5 } }, `🔥 连胜 ${dm.streakDays} 天`)
                            : null,
                        ),
                        dm.weakSummary && dm.weakSummary.total > 0
                          ? h(
                              'div',
                              { style: { fontSize: 12, color: C.sub } },
                              `🎯 Stage 5/6 弱项专项：${dm.weakSummary.passedCount}/${dm.weakSummary.total}${dm.weakSummary.nextTitle ? `（下一张：${dm.weakSummary.nextTitle}）` : '（全部通关）'}`,
                            )
                          : null,
                        nextCard
                          ? h(
                              'div',
                              { style: { fontSize: 12.5, color: C.sub } },
                              `今日推荐：Day ${nextCard.day} · ${nextCard.title}${nextCard.status === 'paused' ? '（⏸️ 上次先留白，今天回看！）' : ''}`,
                            )
                          : null,
                      ),
                      h(
                        'div',
                        { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                        nextCard
                          ? h(
                              'button',
                              {
                                type: 'button',
                                className: 'oi-btn oi-btn-primary',
                                style: { padding: '6px 12px', fontSize: 12.5 },
                                disabled: chat.sending,
                                onClick: () => launchDailyModelingCard(nextCard),
                              },
                              passedCnt >= dm.total ? '🔄 重温建模打卡' : '✏️ 5 分钟闯关（不写代码）',
                            )
                          : null,
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn',
                            style: { padding: '6px 12px', fontSize: 12.5 },
                            onClick: () => void openPaperDrillsInBrowser(),
                          },
                          '📝 七次纸笔短练',
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn',
                            style: { padding: '6px 12px', fontSize: 12.5 },
                            onClick: () => setState({ dailyModelingModal: true }),
                          },
                          `📋 全部 ${dm.total} 关阶梯`,
                        ),
                      ),
                    )
                  })()
                : null,

              // Step 1 · 📝 八级客观题攻坚（仅考前展示；考后已归档至「题单与归档 → 🏛️ 八级归档」）
              !examPassed
                ? h(
                    'div',
                    {
                      className: 'oi-card',
                      style: {
                        width: '100%',
                        padding: '15px 16px',
                        display: 'grid',
                        gap: 14,
                        borderColor: step1Cleared ? C.ok : C.accent,
                      },
                    },
                h(
                  'div',
                  { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                  h(
                    'div',
                    { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                    h(
                      'span',
                      {
                        className: 'oi-pill',
                        style: {
                          fontSize: 11.5,
                          fontWeight: 800,
                          color: step1Cleared ? C.ok : C.accent,
                          borderColor: step1Cleared ? C.ok : C.accent,
                        },
                      },
                      step1Cleared ? 'Step 1 · ✓ 客观线已清' : 'Step 1 · 📝 八级客观题攻坚',
                    ),
                    h('span', { style: { fontWeight: 800, fontSize: 14 } }, '当前主线（目标稳拿 44/50+ · 答错不泄答案 + 变式验真）'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn oi-btn-ghost',
                      style: { fontSize: 12 },
                      onClick: () => setState({ tab: 'gesp8', gesp8SubTab: 'objective', gesp8PackId: nextBlindPack.id }),
                    },
                    '去八级客观特训营 →',
                  ),
                ),

                // 1A. 原位八级客观微卡热身（最多 3 题，直接首页点选项，答错绝不泄答案）
                h(
                  'div',
                  { style: { display: 'grid', gap: 8 } },
                  h(
                    'div',
                    { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                    h(
                      'span',
                      { style: { fontSize: 13, fontWeight: 700, color: C.text } },
                      `① 原位客观微卡热身（已通关 ${blindCorrect}/${allBlindIds.length} 题 · 点错不给答案）`,
                    ),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                      h(
                        'span',
                        {
                          className: 'oi-pill',
                          style: {
                            fontSize: 11,
                            color: blindDeckCleared ? C.ok : C.warn,
                            borderColor: blindDeckCleared ? C.ok : C.warn,
                          },
                        },
                        blindDeckCleared ? '✓ 本批微卡全对' : `本批剩 ${blindDeckLeft} 题`,
                      ),
                      blindDeckCleared && hasMoreBlindPool
                        ? h(
                            'button',
                            {
                              type: 'button',
                              className: 'oi-btn',
                              style: { fontSize: 11.5, padding: '3px 9px' },
                              onClick: () => setState({ homeBlindDeckIds: [], homeBlindSessionAnswers: {} }),
                            },
                            '换下一批 3 题 →',
                          )
                        : null,
                    ),
                  ),
                  blindDeck.length === 0
                    ? h(
                        'div',
                        {
                          style: {
                            padding: '10px 12px',
                            borderRadius: 10,
                            border: `1px solid ${C.ok}`,
                            background: C.layer,
                            fontSize: 12.5,
                            color: C.ok,
                            fontWeight: 700,
                          },
                        },
                        `✓ ${allBlindIds.length}/${allBlindIds.length} 八级客观扫盲微卡已全部通关！可去「八级冲刺」刷新真题卷。`,
                      )
                    : h(
                        'div',
                        { style: { display: 'grid', gap: 8 } },
                        ...blindDeck.map((q, idx) => {
                          const picked = sessionAnsMap[q.id]
                          const answered = picked !== undefined
                          const isRight = picked === q.ans
                          const isHistoryRetry = ansMap[q.id] !== undefined && ansMap[q.id] !== q.ans
                          const wasMissedBefore = isHistoryRetry || Boolean(st.quizEverWrongIds?.[q.id])
                          const packBadge = q.packTitle.replace(/^盲区\s*\S+\s*·\s*/, '')
                          return h(
                            'div',
                            {
                              key: `home-quiz-${q.id}`,
                              style: {
                                padding: '10px 12px',
                                borderRadius: 10,
                                border: `1px solid ${answered ? (isRight ? C.ok : C.warn) : C.border}`,
                                background: C.layer,
                                display: 'grid',
                                gap: 8,
                              },
                            },
                            h(
                              'div',
                              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                              h(
                                'div',
                                { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                                h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.accent, borderColor: C.accent } }, packBadge),
                                isHistoryRetry && !answered
                                  ? h(
                                      'span',
                                      { className: 'oi-pill', style: { fontSize: 11, color: C.warn, borderColor: C.warn } },
                                      '🔁 错题回炉重测',
                                    )
                                  : null,
                              ),
                              h('span', { style: { fontSize: 11, color: C.sub } }, `第 ${idx + 1}/${blindDeck.length} 张`),
                            ),
                            h('div', { style: { fontWeight: 700, fontSize: 13, lineHeight: 1.45 } }, q.q),
                            h(
                              'div',
                              { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                              ...q.options.map((opt, oIdx) => {
                                const isChosen = picked === oIdx
                                const showCorrect = answered && isRight && oIdx === q.ans
                                return h(
                                  'button',
                                  {
                                    key: oIdx,
                                    type: 'button',
                                    className: 'oi-btn',
                                    style: showCorrect
                                      ? { borderColor: C.ok, color: C.ok, fontWeight: 700, padding: '4px 10px', fontSize: 12.5 }
                                      : isChosen
                                        ? { borderColor: C.err, color: C.err, padding: '4px 10px', fontSize: 12.5 }
                                        : { padding: '4px 10px', fontSize: 12.5 },
                                    onClick: () =>
                                      answerHomeBlindQuiz(q.id, oIdx, oIdx === q.ans, blindDeckIdList, isHistoryRetry),
                                  },
                                  opt,
                                )
                              }),
                            ),
                            answered
                              ? h(
                                  'div',
                                  {
                                    style: {
                                      fontSize: 12,
                                      lineHeight: 1.55,
                                      padding: '7px 10px',
                                      borderRadius: 8,
                                      background: C.base,
                                      color: isRight ? C.ok : C.text,
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      alignItems: 'center',
                                      flexWrap: 'wrap',
                                      gap: 8,
                                    },
                                  },
                                  h(
                                    'span',
                                    { style: { flex: 1, minWidth: 200 } },
                                    isRight
                                      ? `✅ 稳准狠！${q.explain}`
                                      : '❌ 还没选对！先在演草纸上重新推一推再选，或点右侧让教练拿小例子带你拆透（绝不直接给答案）',
                                  ),
                                  isRight
                                    ? h(
                                        'button',
                                        {
                                          type: 'button',
                                          className: wasMissedBefore ? 'oi-btn oi-btn-primary' : 'oi-btn',
                                          style: { fontSize: 11.5, padding: '4px 10px' },
                                          disabled: !!st.busy,
                                          onClick: () =>
                                            launchQuizVariantCheck(q.packTitle, q, {
                                              tab: 'coach',
                                              closeChat: true,
                                              label: '↩ 返回今日清单',
                                            }),
                                        },
                                        wasMissedBefore
                                          ? '🧪 刚才试错过，出 1 道同考点变式验真 →'
                                          : '🧪 出 1 道同考点变式验真 →',
                                      )
                                    : h(
                                        'button',
                                        {
                                          type: 'button',
                                          className: 'oi-btn oi-btn-primary',
                                          style: { fontSize: 11.5, padding: '4px 10px' },
                                          disabled: !!st.busy,
                                          onClick: () =>
                                            launchQuizDrill(q.packTitle, q, picked, {
                                              tab: 'coach',
                                              closeChat: true,
                                              label: '↩ 返回今日清单',
                                            }),
                                        },
                                        '💬 没透？让教练拿小例子带我推 →',
                                      ),
                                )
                              : null,
                          )
                        }),
                      ),
                ),

                // 1B. 今日最急 1 项客观真题卷（已交错题清零 ＞ 客观回炉 ＞ 下套待首刷客观卷；编程回炉与其余项折叠）
                h(
                  'div',
                  { style: { display: 'grid', gap: 8 } },
                  h(
                    'div',
                    { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                    h(
                      'span',
                      { style: { fontSize: 13, fontWeight: 700, color: C.text } },
                      '② 今日最急 1 项客观真题卷（错题清零 + 变式验真 ＞ 下套 30 分钟首刷）',
                    ),
                    h('span', { style: { fontSize: 11.5, color: C.sub } }, '一次只攻 1 张卷，其余与编程回炉折叠不抢镜'),
                  ),
                  topReviewItem
                    ? renderReviewCard(topReviewItem, true)
                    : h(
                        'div',
                        {
                          style: {
                            padding: '10px 12px',
                            borderRadius: 10,
                            border: `1px solid ${C.ok}`,
                            background: C.layer,
                            fontSize: 12.5,
                            color: C.ok,
                            fontWeight: 700,
                          },
                        },
                        '✓ 全部八级客观真题卷已刷完并清零错题！',
                      ),
                  extraReviewItems.length > 0
                    ? h(
                        'div',
                        { style: { display: 'grid', gap: 8 } },
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-ghost',
                            style: { justifySelf: 'start', fontSize: 12, color: C.sub, padding: '2px 6px' },
                            onClick: () => setState({ expandAllReviews: !st.expandAllReviews }),
                          },
                          st.expandAllReviews
                            ? '收起全部待复盘与闭卷回炉闹钟 ▴'
                            : `查看全部待复盘与闭卷回炉闹钟（还有 ${extraPendingReviews.length} 项待办${passedRetestItems.length > 0 ? ` · ${passedRetestItems.length} 项已过` : ''}）▾`,
                        ),
                        st.expandAllReviews
                          ? h(
                              'div',
                              { style: { display: 'grid', gap: 8 } },
                              ...extraReviewItems.map((entry) => renderReviewCard(entry, false)),
                            )
                          : null,
                      )
                    : null,
                ),
                  )
                : null,

              // Step 2 · 课堂作业与编程巩固（考后直接作为清爽编程入口，不再提八级冲刺/客观主线）
              h(
                'div',
                {
                  className: 'oi-card',
                  style: {
                    width: '100%',
                    padding: '15px 16px',
                    display: 'grid',
                    gap: 12,
                    borderColor: C.border,
                  },
                },
                h(
                  'div',
                  { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                  h(
                    'div',
                    { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                    h(
                      'span',
                      { className: 'oi-pill', style: { fontSize: 11.5, fontWeight: 800, color: C.accent, borderColor: C.accent } },
                      examPassed ? '💻 近期编程与待补题' : 'Step 2 · 💻 选做 · 课堂作业与编程巩固',
                    ),
                    examPassed
                      ? h('span', { style: { fontSize: 12, color: C.sub } }, '挑 1 道编程题先独立演草纸手模 10 分钟，卡住再进教练室')
                      : !step1Cleared
                        ? h('span', { style: { fontSize: 12, color: C.sub } }, '当前以 Step 1 客观题冲 44+/50 为核心，编程题跟着网课巩固即可（随时可点）')
                        : h('span', { style: { fontSize: 12, color: C.ok, fontWeight: 700 } }, '✓ 客观主线已清，稳步拿下今天的编程题吧！'),
                  ),
                  h(
                    'div',
                    { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                    !examPassed
                      ? h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-ghost',
                            style: { fontSize: 12 },
                            onClick: () => setState({ tab: 'gesp8', gesp8SubTab: 'board' }),
                          },
                          '🎯 八级冲刺总览 →',
                        )
                      : null,
                    (data?.unsolvedRecent || []).length > 0
                      ? h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-ghost',
                            style: { fontSize: 12 },
                            onClick: () => setState({ tab: 'problems' }),
                          },
                          examPassed
                            ? `全部待补题单（${(data?.unsolvedRecent || []).length}）→`
                            : `其他平台待补（${(data?.unsolvedRecent || []).length}）→`,
                        )
                      : null,
                  ),
                ),

                hwPending.length > 0
                  ? h(
                      'div',
                      { style: { width: '100%', display: 'grid', gap: 10 } },
                      h(
                        'div',
                        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                        h(
                          'span',
                          { style: { fontSize: 13.5, color: C.text, fontWeight: 700 } },
                          `📋 优先完成李拜天老师本期作业 · ${hw.title}（已过 ${hw.solvedCount}/${hw.total} 题）`,
                        ),
                        hw.url
                          ? h(
                              'button',
                              {
                                type: 'button',
                                className: 'oi-btn oi-btn-ghost',
                                style: { fontSize: 12 },
                                onClick: () => openOjUrl(hw.url, hw.title),
                              },
                              '🔗 打开李拜天作业单',
                            )
                          : null,
                      ),
                      hwSolvedNames.length > 0
                        ? h(
                            'div',
                            { style: { fontSize: 12, color: C.ok, fontWeight: 600 } },
                            `✓ 本期已攻克：${hwSolvedNames.join('、')}`,
                          )
                        : null,
                      h(
                        'div',
                        { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))', gap: 10 } },
                        ...hwPending.map((p) =>
                          h(
                            'button',
                            {
                              key: `hw-pend-${p.pid}`,
                              type: 'button',
                              className: 'oi-card',
                              disabled: !!st.busy,
                              onClick: () => launchHomeworkItem(p),
                              style: {
                                textAlign: 'left',
                                cursor: 'pointer',
                                padding: '12px 14px',
                                display: 'grid',
                                gap: 6,
                                color: C.text,
                                borderColor: C.accent,
                              },
                            },
                            h(
                              'div',
                              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 } },
                              h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.accent, borderColor: C.accent } }, p.archBadge || '📋 课堂作业'),
                              h('span', { style: { fontSize: 11.5, color: C.sub } }, `#${p.pid}${p.luoguPid ? ` / ${p.luoguPid}` : ''}`),
                            ),
                            h('div', { style: { fontWeight: 700, fontSize: 13.5, lineHeight: 1.35 } }, p.displayTitle || p.title),
                            h(
                              'div',
                              { style: { fontSize: 12, color: C.sub } },
                              p.isObjective
                                ? `${p.tag} · ${p.attempts > 0 ? `已交 ${p.attempts} 次（点此慢放清零错题）` : '🔗 点此去李拜天交首遍卷 →'}`
                                : `${p.solved ? p.tag : '🔒 AC 后解锁考点标签'} · ${p.attempts > 0 ? `已试 ${p.attempts} 次（最高 ${p.bestScore ?? 0} 分）` : '点此手算破冰'}`,
                            ),
                          ),
                        ),
                      ),
                    )
                  : !examPassed && recGespProbs.length > 0
                    ? h(
                        'div',
                        { style: { width: '100%', display: 'grid', gap: 10 } },
                        hw?.allDone
                          ? h(
                              'div',
                              { style: { fontSize: 12.5, color: C.ok, fontWeight: 700 } },
                              `🎉 李拜天老师本期作业（${hw.title}，${hw.total}/${hw.total} 题）已全部清零！`,
                            )
                          : null,
                        h('span', { style: { fontSize: 13.5, color: C.text, fontWeight: 700 } }, '🎯 12.26 八级 80+ 今日轻装推荐（⚡ A型套模板优先）'),
                        h(
                          'div',
                          { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))', gap: 10 } },
                          ...recGespProbs.map((p) =>
                            h(
                              'button',
                              {
                                key: `rec-g8-${p.pid}`,
                                type: 'button',
                                className: 'oi-card',
                                disabled: !!st.busy,
                                onClick: () => startGesp8ProbSession(p, null),
                                style: { textAlign: 'left', cursor: 'pointer', padding: '12px 14px', display: 'grid', gap: 6, color: C.text },
                              },
                              h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.accent, borderColor: C.accent, justifySelf: 'start' } }, p.archBadge),
                              h('div', { style: { fontWeight: 700, fontSize: 13.5 } }, `[${p.session}] ${p.title} #${p.pid}`),
                              h('div', { style: { fontSize: 12, color: C.sub } }, p.solved ? `考点：${p.tag}` : '🔒 AC 后解锁考点标签'),
                            ),
                          ),
                        ),
                      )
                    : !examPassed && g?.summary?.allRemainingReservedForMock
                      ? h(
                          'div',
                          {
                            className: 'oi-card',
                            style: {
                              width: '100%',
                              padding: '12px 16px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 10,
                              flexWrap: 'wrap',
                              borderColor: C.accent,
                            },
                          },
                          h(
                            'div',
                            { style: { display: 'grid', gap: 4 } },
                            h('div', { style: { fontSize: 13.5, fontWeight: 700, color: C.text } }, '🔒 剩余八级编程真题已全部预留给全真模考（不提前剧透）'),
                            h('div', { style: { fontSize: 12, color: C.sub } }, '今天无需另开新编程题，建议去「📅 今日任务」做复习巩固，或好好休息养足精神！'),
                          ),
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'oi-btn oi-btn-primary',
                              onClick: () => setState({ tab: 'daily' }),
                            },
                            '📅 看今日任务 →',
                          ),
                        )
                      : quickProblems.length > 0
                      ? h(
                          'div',
                          { style: { width: '100%', display: 'grid', gap: 10 } },
                          h('span', { style: { fontSize: 13, color: C.sub, fontWeight: 600 } }, '接着补近期卡住的题'),
                          h(
                            'div',
                            { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 } },
                            ...quickProblems.map((p, idx) =>
                              h(
                                'button',
                                {
                                  key: `quick-${p.platform}-${p.title}-${idx}`,
                                  type: 'button',
                                  className: 'oi-card',
                                  disabled: !!st.busy,
                                  onClick: () => launchProblemAction(p, 'model'),
                                  style: {
                                    textAlign: 'left',
                                    cursor: 'pointer',
                                    padding: '12px 14px',
                                    display: 'grid',
                                    gap: 5,
                                    color: C.text,
                                  },
                                },
                                h('div', { style: { fontWeight: 700, fontSize: 13.5, lineHeight: 1.35 } }, p.title),
                                h('div', { style: { fontSize: 12, color: C.sub } }, `${p.platform} · ${p.trajectory}`),
                              ),
                            ),
                          ),
                        )
                      : null,
              ),
            ),
          ),
        )
      } else {
        const pv = st.problemPreview
        const isRetestMode = chat.subMode === 'closed-book-retest'
        const placardScopeKey = isRetestMode ? 'exam-' + chat.chatId : String(pv?.pid || chat.previewQuery || chat.chatId || chat.title || '_default').toLowerCase()
        const placardList = Array.isArray(st.symbolPlacards?.[placardScopeKey]) ? st.symbolPlacards[placardScopeKey] : []
        const hasObjWrong = Boolean(pv && pv.statement && pv.isObjective && Array.isArray(pv.wrongQuestions) && pv.wrongQuestions.length > 0)
        const isDailyModelingPreview = Boolean(chat.subMode === 'daily-modeling' && pv && pv.statement)
        const isObjSplitLayout = Boolean((hasObjWrong || isDailyModelingPreview) && st.showProblemPreview)
        const problemPreviewCard =
          pv && pv.statement && st.showProblemPreview
            ? (() => {
                const objWrong = hasObjWrong ? pv.wrongQuestions : []
                const clearedMap = hasObjWrong ? getObjClearedMapForPaper(pv, st.gesp8ObjCleared, st.gesp8ObjClearedAttempts) : {}
                const clearedCount = objWrong.filter((q) => Boolean(clearedMap[String(q)])).length
                const allCleared = hasObjWrong && clearedCount >= objWrong.length
                const activeObjQ = hasObjWrong
                  ? objWrong.includes(Number(st.objFocusQid))
                    ? Number(st.objFocusQid)
                    : objWrong.find((q) => !clearedMap[String(q)]) ?? objWrong[0]
                  : null
                const parsedObjBlocks = hasObjWrong ? parseObjectiveQuestionBlocks(pv.statement) : null
                const focusedBlockMd = activeObjQ && parsedObjBlocks?.[activeObjQ] ? parsedObjBlocks[activeObjQ] : ''
                const activePickedRaw = activeObjQ ? pv.wrongChoices?.[String(activeObjQ)] : ''
                const activePickedLabel = activePickedRaw ? formatObjChoiceLabel(activeObjQ, activePickedRaw) : ''
                const isActiveCleared = Boolean(activeObjQ && clearedMap[String(activeObjQ)])

                return h(
                  'div',
                  {
                    className: 'oi-preview-card',
                    style: isObjSplitLayout
                      ? {
                          padding: '12px 14px',
                          borderRadius: 12,
                          background: C.layer,
                          border: `1px solid ${C.border}`,
                          fontSize: 13.5,
                          lineHeight: 1.7,
                          display: 'grid',
                          gap: 8,
                        }
                      : {
                          width: 'calc(100% - 24px)',
                          maxWidth: pv.statementZh ? 960 : 840,
                          boxSizing: 'border-box',
                          flexShrink: 0,
                          margin: '10px auto 2px',
                          padding: '12px 16px',
                          borderRadius: 12,
                          background: C.layer,
                          border: `1px solid ${C.border}`,
                          maxHeight: chat.subMode === 'daily-modeling' ? 'min(56vh, 520px)' : 'min(42vh, 340px)',
                          overflowY: 'auto',
                          fontSize: 13.5,
                          lineHeight: 1.7,
                          display: 'grid',
                          gap: 8,
                        },
                  },
                  h(
                    'div',
                    { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                    h('div', { style: { fontWeight: 800, fontSize: 13.5 } }, `${pv.title}（${pv.platform}）`),
                    pv.statementZh
                      ? h(
                          'div',
                          { className: 'oi-nav-seg', style: { padding: 2 } },
                          ...[
                            { id: 'bi', label: '🌐 中英对照' },
                            { id: 'zh', label: '🇨🇳 中文题意' },
                            { id: 'en', label: '🇬🇧 英文原卷' },
                          ].map((opt) =>
                            h(
                              'button',
                              {
                                key: opt.id,
                                type: 'button',
                                className: `oi-nav-btn ${st.previewLang === opt.id ? 'oi-nav-btn-active' : ''}`,
                                style: { padding: '3px 9px', fontSize: 12 },
                                onClick: () => setState({ previewLang: opt.id }),
                              },
                              opt.label,
                            ),
                          ),
                        )
                      : null,
                  ),
                  hasObjWrong
                    ? h(
                        'div',
                        {
                          style: {
                            padding: '10px 12px',
                            borderRadius: 10,
                            background: C.base,
                            border: `1px solid ${allCleared ? C.ok : C.border}`,
                            display: 'grid',
                            gap: 8,
                          },
                        },
                        h(
                          'div',
                          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                          h(
                            'div',
                            { style: { fontSize: 12.5, fontWeight: 700, color: allCleared ? C.ok : C.text } },
                            allCleared
                              ? `🎉 全部 ${objWrong.length} 道错题已吃透！建议回李拜天闭卷重交冲 44+ 分`
                              : `🎯 本卷错题清零进度：已吃透 ${clearedCount} / ${objWrong.length} 题`,
                          ),
                          h(
                            'div',
                            { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                            allCleared
                              ? h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-chip',
                                    style: { borderColor: C.ok, color: C.ok, fontWeight: 700 },
                                    onClick: () => openOjUrl(`https://www.oilibaitian.cn/p/${pv.pid}`, pv.title),
                                  },
                                  '🔗 回李拜天闭卷重交冲 44+',
                                )
                              : null,
                            h(
                              'button',
                              {
                                type: 'button',
                                className: `oi-chip ${st.objAutoStartNext ? 'oi-chip-active' : ''}`,
                                title: st.objAutoStartNext ? '每题通关打绿勾后自动切下一题并让教练开讲' : '每题通关后只切到下一题，等你手动点开讲',
                                onClick: () => toggleObjAutoStartNext(),
                              },
                              st.objAutoStartNext ? '⚡ 过关自动讲下题' : '⏸️ 过关手动切题',
                            ),
                            focusedBlockMd
                              ? h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-chip',
                                    onClick: () => setState({ objShowFullPaper: !st.objShowFullPaper }),
                                  },
                                  st.objShowFullPaper ? `🔍 只看第 ${activeObjQ} 题` : '📄 查看整卷 25 题',
                                )
                              : null,
                          ),
                        ),
                        h(
                          'div',
                          { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                          ...objWrong.map((qNum) => {
                            const qCleared = Boolean(clearedMap[String(qNum)])
                            const isActive = qNum === activeObjQ
                            const qWrongRaw = pv.wrongChoices?.[String(qNum)]
                            const qWrongLbl = qWrongRaw ? formatObjChoiceLabel(qNum, qWrongRaw) : ''
                            return h(
                              'button',
                              {
                                key: `obj-cap-${qNum}`,
                                type: 'button',
                                title: qWrongLbl ? `第 ${qNum} 题 · 当时误选 ${qWrongLbl}` : `第 ${qNum} 题`,
                                className: 'oi-chip',
                                style: {
                                  padding: '3px 9px',
                                  fontSize: 12,
                                  fontWeight: isActive ? 800 : 600,
                                  borderColor: isActive ? C.accent : qCleared ? C.ok : C.warn,
                                  color: qCleared ? C.ok : isActive ? C.accent : C.text,
                                  background: isActive ? C.layer : 'transparent',
                                },
                                onClick: () => setState({ objFocusQid: qNum, objShowFullPaper: false, confirmObjClearQid: null }),
                              },
                              `${qCleared ? '✓ ' : ''}#${qNum}`,
                            )
                          }),
                        ),
                        activeObjQ
                          ? h(
                              'div',
                              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, paddingTop: 2 } },
                              h(
                                'div',
                                { style: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', fontSize: 12.5 } },
                                h('span', { style: { fontWeight: 700, color: C.accent } }, `当前聚焦：第 ${activeObjQ} 题`),
                                activePickedLabel
                                  ? h(
                                      'span',
                                      { className: 'oi-pill', style: { color: C.warn, borderColor: C.warn, fontSize: 11.5 } },
                                      `你当时误选：${activePickedLabel}`,
                                    )
                                  : null,
                              ),
                              h(
                                'div',
                                { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                                chat.mode !== 'parent'
                                  ? h(
                                      'button',
                                      {
                                        type: 'button',
                                        className: isActiveCleared ? 'oi-btn' : 'oi-btn oi-btn-primary',
                                        style: isActiveCleared
                                          ? { padding: '4px 10px', fontSize: 12, opacity: 0.65 }
                                          : { padding: '4px 10px', fontSize: 12 },
                                        disabled: Boolean(chat.sending || isActiveCleared),
                                        onClick: () => {
                                          if (isActiveCleared) return
                                          void triggerObjQuestionReview(pv, activeObjQ)
                                        },
                                      },
                                      `🩺 让教练带我过第 ${activeObjQ} 题`,
                                    )
                                  : null,
                                chat.mode !== 'parent'
                                  ? h(
                                      'button',
                                      {
                                        type: 'button',
                                        className: 'oi-btn',
                                        style: isActiveCleared
                                          ? { padding: '4px 10px', fontSize: 12, borderColor: C.border, color: C.sub, opacity: 0.65 }
                                          : { padding: '4px 10px', fontSize: 12, borderColor: C.accent, color: C.accent },
                                        disabled: Boolean(chat.sending || isActiveCleared),
                                        onClick: () => {
                                          if (isActiveCleared) return
                                          void sendAgyMessage(
                                            `教练，请针对【${pv.title}】第 ${activeObjQ} 题的同一个考点，不要给任何提示，直接在内部手算核对 4 个选项互斥且唯一正确后，出 **1 道换小数字或微调条件的同考点客观变式题** 考我过关！`,
                                            {
                                              subMode: 'gesp8-obj-review',
                                              displayText: `🧪 请针对第 ${activeObjQ} 题考点出 1 道变式题考我`,
                                            },
                                          )
                                        },
                                      },
                                      '🧪 出 1 道变式题考我',
                                    )
                                  : null,
                                (() => {
                                  const gate = computeObjQuestionGate(chat.messages || [], activeObjQ, {
                                    submissionKey: pv?.submissionKey || '',
                                    latestAt: pv?.latestAt || '',
                                  })
                                  const isJudgmentQ = activeObjQ >= 16
                                  const choiceBtns = isJudgmentQ
                                    ? [
                                        { label: '正确', val: 'A（正确）' },
                                        { label: '错误', val: 'B（错误）' },
                                      ]
                                    : ['A', 'B', 'C', 'D'].map((c) => ({ label: c, val: c }))
                                  if (isActiveCleared) {
                                    return h(
                                      'div',
                                      { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                                      h('span', { className: 'oi-pill', style: { color: C.ok, borderColor: C.ok, fontSize: 11.5, fontWeight: 700 } }, '✓ 本题已吃透'),
                                      h(
                                        'button',
                                        {
                                          type: 'button',
                                          className: 'oi-btn',
                                          style: { padding: '4px 10px', fontSize: 12, borderColor: C.sub, color: C.sub },
                                          onClick: () => toggleObjWrongCleared(pv.pid, activeObjQ, objWrong, pv),
                                        },
                                        '↩ 取消绿勾',
                                      ),
                                    )
                                  }
                                  if (gate.answerUnlocked) {
                                    return h(
                                      'div',
                                      {
                                        style: {
                                          display: 'flex',
                                          gap: 6,
                                          alignItems: 'center',
                                          flexWrap: 'wrap',
                                          padding: '3px 8px',
                                          borderRadius: 8,
                                          border: `1px solid ${C.ok}`,
                                          background: C.base,
                                        },
                                      },
                                      h('span', { style: { fontSize: 11.5, color: C.ok, fontWeight: 700 } }, '🔓 提交原题最终答案：'),
                                      ...choiceBtns.map((opt) =>
                                        h(
                                          'button',
                                          {
                                            key: `obj-ans-${activeObjQ}-${opt.label}`,
                                            type: 'button',
                                            className: 'oi-chip',
                                            style: { padding: '2px 10px', fontSize: 12, fontWeight: 700, borderColor: C.ok, color: C.ok },
                                            disabled: Boolean(chat.sending || isActiveCleared),
                                            onClick: () => {
                                              if (isActiveCleared) return
                                              void sendAgyMessage(
                                                `教练，我已完成第 ${activeObjQ} 题的拆解和变式验真，现在正式提交【${pv.title}】第 ${activeObjQ} 题的原题最终答案：**${opt.val}**。请按原题严格手算核对：如果完全选对，请在简短肯定并附 1 句防坑口诀后，于回复最后一行单独附上 [[OBJ_CLEARED:${activeObjQ}]] 自动帮我打绿勾；如果选错了，千万不要告诉我正确选项，点出我这一步错在哪让我重新在上方点选！`,
                                                {
                                                  subMode: 'gesp8-obj-review',
                                                  displayText: `🎯 提交第 ${activeObjQ} 题原题最终答案：${opt.label}`,
                                                },
                                              )
                                            },
                                          },
                                          opt.label,
                                        ),
                                      ),
                                    )
                                  }
                                  return h(
                                    'span',
                                    {
                                      className: 'oi-pill',
                                      title: '需先由教练带过本题并做对 1 道同考点变式题后，才会解锁原题答题入口',
                                      style: {
                                        padding: '4px 10px',
                                        fontSize: 11.5,
                                        color: C.sub,
                                        borderColor: C.border,
                                      },
                                    },
                                    `🔒 ${gate.reviewDone ? '✓ ①过原题' : '① 过原题'} → ${gate.variantPassed ? '✓ ②过变式' : '② 过变式'} → ③ 解锁选答吃透`,
                                  )
                                })(),
                              ),
                            )
                          : null,
                      )
                    : null,
                  Array.isArray(pv.vocab) && pv.vocab.length > 0
                    ? h(
                        'div',
                        { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                        h('span', { style: { fontSize: 12, color: C.accent, fontWeight: 700 } }, '📖 本题竞赛英语词卡：'),
                        ...pv.vocab.map((v, vi) =>
                          h('span', { key: vi, className: 'oi-pill', style: { fontSize: 11.5, color: C.text } }, v),
                        ),
                      )
                    : null,
                  hasObjWrong && !st.objShowFullPaper && focusedBlockMd
                    ? h('div', null, ...renderRichMessage(focusedBlockMd, `pv-obj-${activeObjQ}`))
                    : pv.statementZh && st.previewLang === 'bi'
                      ? h(
                          'div',
                          { className: 'oi-grid-2', style: { alignItems: 'start', gap: 14 } },
                          h(
                            'div',
                            { style: { paddingRight: 6, borderRight: `1px solid ${C.border}` } },
                            h('div', { style: { fontSize: 12, fontWeight: 800, color: C.ok, marginBottom: 4 } }, '🇨🇳 中文题意与数据范围'),
                            ...renderRichMessage(pv.statementZh, 'pv-zh'),
                          ),
                          h(
                            'div',
                            null,
                            h('div', { style: { fontSize: 12, fontWeight: 800, color: C.sub, marginBottom: 4 } }, '🇬🇧 AtCoder 英文原题对照'),
                            ...renderRichMessage(pv.statement, 'pv-en'),
                          ),
                        )
                      : pv.statementZh && st.previewLang === 'zh'
                        ? h('div', null, ...renderRichMessage(pv.statementZh, 'pv-zh-only'))
                        : pv.geoQuadCard
                          ? h(
                              'div',
                              {
                                style: {
                                  display: 'flex',
                                  gap: 14,
                                  alignItems: 'flex-start',
                                  flexWrap: 'wrap',
                                },
                              },
                              h(
                                'div',
                                { style: { flexShrink: 0, maxWidth: 230 } },
                                renderGeoGridSvg(pv.geoQuadCard, pv.geoQuadDraft || { points: [] }, null),
                              ),
                              h('div', { style: { flex: '1 1 260px', minWidth: 0 } }, ...renderRichMessage(pv.statement, 'pv-gq')),
                            )
                          : h('div', { style: { minWidth: 0 } }, ...renderRichMessage(pv.statement, 'pv')),
                )
              })()
            : null

        const messagesEl = h(
          'div',
          {
            ref: scrollRef,
            className: 'oi-chat-messages',
            onScroll: (e) => {
              const el = e?.currentTarget
              if (!el) return
              const distToBottom = (el.scrollHeight || 0) - (el.scrollTop || 0) - (el.clientHeight || 0)
              const isAway = distToBottom > 64
              userScrolledUpRef.current = isAway
              setShowScrollBottomBtn((prev) => (prev === isAway ? prev : isAway))
            },
          },
          h(
            'div',
            { className: 'oi-chat-stream' },
            isDailyModelingPreview && !st.showProblemPreview
              ? h(
                  'div',
                  {
                    style: {
                      padding: '8px 12px',
                      borderRadius: 10,
                      border: `1px dashed ${C.accent}`,
                      background: C.layer,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      fontSize: 12.5,
                    },
                  },
                  h('span', { style: { color: C.sub } }, '📄 左侧题目与代码栏已收起'),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-chip oi-chip-active',
                      onClick: () => setState({ showProblemPreview: true }),
                    },
                    '📄 展开左侧题面与代码',
                  ),
                )
              : null,
            ...chat.messages.map((m, idx) =>
              m.role === 'user'
                ? h(
                    'div',
                    { key: idx, className: 'oi-msg-user', style: { display: 'grid', gap: 8 } },
                    ...renderRichMessage(m.text, `u-${idx}`),
                    renderAttachmentStrip(m.attachments, { removable: false, keyPrefix: `msg-${idx}` }),
                  )
                : h(
                    'div',
                    { key: idx, className: 'oi-msg-assistant' },
                    h(
                      'div',
                      { style: { fontSize: 12, color: C.sub, marginBottom: 6, display: 'flex', justifyContent: 'space-between', gap: 8 } },
                      h(
                        'span',
                        { style: { fontWeight: 600 } },
                        chat.mode === 'parent'
                          ? '📊 家长教研官'
                          : chat.subMode === 'concept-learn'
                            ? '👨‍🏫 知识点讲师'
                            : '🧭 OI 教练',
                      ),
                      m.duration ? h('span', null, `${Number(m.duration).toFixed(1)}s`) : null,
                    ),
                    ...renderRichMessage(m.text, `a-${idx}`),
                  ),
            ),
            chat.sending
              ? h(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      padding: '12px 16px',
                      borderRadius: 12,
                      background: C.layer,
                      fontSize: 13.5,
                      color: C.accent,
                      fontWeight: 600,
                    },
                  },
                  h(
                    'span',
                    null,
                    chat.messages[chat.messages.length - 1]?.streaming
                      ? `⚡ 正在输出… ${chat.elapsed || 0}s`
                      : chat.activeModel === 'gpt-6.3-astra'
                        ? `🧠 GPT-6.3 Astra (High) 深度思考中… ${chat.elapsed || 0}s`
                        : chat.activeModel === 'gpt-6.3-astra-medium'
                          ? `⚡ GPT-6.3 Astra (Medium) 思考中… ${chat.elapsed || 0}s`
                          : chat.activeModel === 'gemini-helium-high'
                            ? `🎬 Gemini Helium (High) 深度分析中… ${chat.elapsed || 0}s`
                            : chat.activeModel === 'gemini-helium-medium'
                              ? `⚡ Gemini Helium (Medium) 思考中… ${chat.elapsed || 0}s`
                              : chat.activeModel === 'gemini-helium-low'
                                ? `⚡ Gemini Helium (Low) 快答中… ${chat.elapsed || 0}s`
                                : `⚡ 思考中… ${chat.elapsed || 0}s`,
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      style: { borderColor: C.err, color: C.err, padding: '4px 10px', fontSize: 12 },
                      onClick: () => cancelAgyRequest(false),
                    },
                    '停止',
                  ),
                )
              : null,
          ),
        )

        const composerEl = h(
          'div',
          { className: 'oi-chat-dock' },
          h(
            'div',
            { className: 'oi-chat-dock-inner' },
            showScrollBottomBtn
              ? h(
                  'div',
                  { style: { display: 'flex', justifyContent: 'flex-end', marginBottom: 2 } },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-chip oi-chip-active',
                      style: { fontSize: 12, padding: '3px 10px' },
                      onClick: () => {
                        userScrolledUpRef.current = false
                        setShowScrollBottomBtn(false)
                        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
                      },
                    },
                    '↓ 回到底部',
                  ),
                )
              : null,
            renderCodeGateCard(chat, st, { gatePhotoInputRef, renderAttachmentStrip }),
            isCodeGateEligibleChat(chat) && chat.chatId && chat.codeGate?.status === 'passed'
              ? h(
                  'div',
                  { style: { fontSize: 12, color: C.ok, fontWeight: 700 } },
                  chat.codeGate?.passedByPhoto
                    ? '✅ 演草纸验卡过关！已自动记入 +1 枚「草稿章」（点顶栏 🏆 查看可兑游戏时间）；分段写先打印验收'
                    : '✅ 已过上机前自检卡：分段写，先把中间表打印出来用小数据验收',
                )
              : null,
            h(
              'div',
              { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
              ...(isRetestMode
                ? [
                    '我的第 1 关思路：',
                    '我的第 2 关关系式：',
                    '我的第 3 关边界坑：',
                    '先暂停，我明天画图再独立想',
                  ]
                : chat.subMode === 'concept-learn'
                  ? [
                      '听懂了！再出 1 个小例子考我',
                      '这一步还有点晕，换个大白话比喻讲',
                      '这个点在八级客观题里常怎么挖坑？',
                      '帮我总结成 3 句考场口诀',
                    ]
                  : chat.subMode === 'combo-lab-drill'
                    ? [
                        'A',
                        'B',
                        'C',
                        'D',
                        '这一步还有点晕，换个大白话比喻讲',
                        '听懂了！再出 1 个小例子考我',
                        '帮我总结成 3 句防坑口诀',
                      ]
                    : [
                      'A',
                      'B',
                      'C',
                      'D',
                      '✅ 这步听懂了，继续',
                      '✏️ 没听懂，撤掉字母退回小数字/画图',
                      '🏷️ 帮我核对符号标牌（编号/位置/时间）',
                      '给我一组 N≤4 的小反例',
                      '请按 3 行通关秘籍卡帮我总结这道题',
                      ...(isCodeGateEligibleChat(chat) && chat.chatId && chat.codeGate?.status !== 'passed'
                        ? [CODE_GATE_CHIP_LABEL]
                        : []),
                    ]
              ).map((quick) =>
                h(
                  'button',
                  {
                    key: quick,
                    type: 'button',
                    className: 'oi-chip',
                    disabled: chat.sending,
                    onClick: () => {
                      if (quick === CODE_GATE_CHIP_LABEL) {
                        setState({ codeGateOpen: true, codeGateCollapsed: false })
                        return
                      }
                      if (isRetestMode && /思路：|关系式：|边界坑：/.test(quick)) {
                        setState({ agyChat: { ...chat, draft: quick } })
                        replyInputRef.current?.focus?.()
                        return
                      }
                      void sendAgyMessage(quick)
                    },
                  },
                  quick,
                ),
              ),
            ),
            renderAttachmentStrip(st.replyImages || [], {
              removable: true,
              keyPrefix: 'reply',
              onRemove: (rmIdx) =>
                setState({
                  replyImages: (st.replyImages || []).filter((_, i) => i !== rmIdx),
                }),
            }),
            isCodeGateEligibleChat(chat) && chat.codeGate?.status === 'requested' && st.replyImages?.length
              ? h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: 12, color: C.sub } },
                  h('button', { type: 'button', className: 'oi-btn', disabled: chat.sending, onClick: () => moveReplyPhotosToGate(chat) },
                    `📷 将这 ${st.replyImages.length} 张图移到自检卡`),
                  '补拍验卡请先移图。直接发送只会提问。')
              : null,
            renderFileAttachmentStrip(st.replyFiles || [], {
              keyPrefix: 'reply-file',
              onRemove: (rmIdx) =>
                setState({
                  replyFiles: (st.replyFiles || []).filter((_, i) => i !== rmIdx),
                }),
            }),
            renderVideoAttachmentStrip(st.replyVideos || [], {
              keyPrefix: 'reply-vid',
              onRemove: () => setState({ replyVideos: [] }),
            }),
            h('input', {
              ref: replyImgInputRef,
              type: 'file',
              accept: 'image/png,image/jpeg,image/webp',
              multiple: true,
              style: { display: 'none' },
              onChange: async (e) => {
                const files = e.target?.files
                await attachChatPhotos(chat, files, false)
                try { e.target.value = '' } catch { /* ignore */ }
              },
            }),
            h('input', {
              ref: replyFileInputRef,
              type: 'file',
              accept: TEXT_FILE_ACCEPT,
              multiple: true,
              style: { display: 'none' },
              onChange: async (e) => {
                const files = e.target?.files
                const nextFiles = await readTextAttachments(files, st.replyFiles || [])
                setState({ replyFiles: nextFiles })
                try { e.target.value = '' } catch { /* ignore */ }
              },
            }),
            h('input', {
              ref: replyVideoInputRef,
              type: 'file',
              accept: VIDEO_FILE_ACCEPT,
              style: { display: 'none' },
              onChange: async (e) => {
                const files = e.target?.files
                const uploaded = await uploadChatVideoFiles(files)
                if (uploaded) setState({ replyVideos: uploaded })
                try { e.target.value = '' } catch { /* ignore */ }
              },
            }),
            h(
              'div',
              { style: { display: 'flex', gap: 8, alignItems: 'flex-end' } },
              h(
                'div',
                { style: { display: 'grid', gap: 5, flexShrink: 0 } },
                h(
                  'div',
                  { style: { display: 'flex', gap: 4 } },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      title: '上传或 Ctrl+V 粘贴截图',
                      disabled: chat.sending,
                      style: { padding: '6px 9px', fontSize: 12 },
                      onClick: () => replyImgInputRef.current?.click?.(),
                    },
                    (st.replyImages || []).length > 0 ? `🖼️ ${st.replyImages.length}/3` : '🖼️ 加图',
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      title: '附带 .cpp / .h / .txt / .md / .py 代码或文本文件（最多 2 个，≤ 32KB）',
                      disabled: chat.sending,
                      style: { padding: '6px 9px', fontSize: 12 },
                      onClick: () => replyFileInputRef.current?.click?.(),
                    },
                    (st.replyFiles || []).length > 0 ? `📎 ${st.replyFiles.length}/2` : '📎 文件',
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      title: '上传老师讲课录屏片段（MP4/MOV/WEBM，上限 50MB，建议 1~3 分钟）',
                      disabled: chat.sending || Boolean(st.videoUploading),
                      style: { padding: '6px 9px', fontSize: 12 },
                      onClick: () => replyVideoInputRef.current?.click?.(),
                    },
                    st.videoUploading
                      ? '🎬…'
                      : (st.replyVideos || []).length > 0
                        ? '🎬 1/1'
                        : '🎬 录屏',
                  ),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: `oi-btn ${st.replyPreviewMd ? 'oi-chip-active' : ''}`,
                    title: '预览输入内容的 Markdown 排版效果',
                    style: { padding: '5px 10px', fontSize: 12 },
                    onClick: () => setState({ replyPreviewMd: !st.replyPreviewMd }),
                  },
                  st.replyPreviewMd ? '✏️ 编辑' : '👁️ 预览 Markdown',
                ),
              ),
              st.replyPreviewMd
                ? h(
                    'div',
                    { className: 'oi-md-preview', style: { flex: 1, minHeight: 44, maxHeight: 150, overflowY: 'auto' } },
                    chat.draft.trim()
                      ? renderRichMessage(chat.draft, 'reply-md-prev')
                      : h('span', { style: { color: C.sub, fontSize: 13 } }, '（空内容 · 点左侧「✏️ 编辑」继续写 Markdown）'),
                  )
                : h('textarea', {
                    ref: replyInputRef,
                    className: 'oi-reply-textarea',
                    rows: 2,
                    value: chat.draft,
                    disabled: chat.sending,
                    placeholder: chat.subMode === 'concept-learn'
                      ? '支持多行 Markdown / 代码块 / Ctrl+V 贴图，Enter 发送，Shift+Enter 换行…'
                      : '回复 A/B/C、贴多行 Markdown/代码，或 Ctrl+V 贴截图（Enter 发送，Shift+Enter 换行）…',
                    onChange: (e) => setState({ agyChat: { ...chat, draft: e.target.value } }),
                    onPaste: async (e) => {
                      const imgs = extractClipboardImages(e)
                      if (imgs.length > 0) {
                        e.preventDefault()
                        await attachChatPhotos(chat, imgs, false)
                        return
                      }
                      applyCleanedOjPaste(e, chat.draft, (nextVal) => setState({ agyChat: { ...chat, draft: nextVal } }))
                    },
                    onKeyDown: (e) => {
                      if (handleTextareaSelectAll(e)) return
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        if (st.videoUploading || chat.sending) return
                        const rFilesMd = formatAttachedFilesForMessage(st.replyFiles || [])
                        const composedReply = [chat.draft.trim(), rFilesMd].filter(Boolean).join('\n\n')
                        void sendAgyMessage(composedReply, { images: st.replyImages || [], videos: st.replyVideos || [] })
                      }
                    },
                  }),
              h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn oi-btn-primary',
                  style: { padding: '11px 20px', fontSize: 14 },
                  disabled:
                    chat.sending ||
                    Boolean(st.videoUploading) ||
                    (!chat.draft.trim() &&
                      (st.replyImages || []).length === 0 &&
                      (st.replyVideos || []).length === 0 &&
                      (st.replyFiles || []).length === 0),
                  onClick: () => {
                    const rFilesMd = formatAttachedFilesForMessage(st.replyFiles || [])
                    const composedReply = [chat.draft.trim(), rFilesMd].filter(Boolean).join('\n\n')
                    return sendAgyMessage(composedReply, { images: st.replyImages || [], videos: st.replyVideos || [] })
                  },
                },
                chat.sending ? '思考中…' : '发送',
              ),
            ),
          ),
        )

        mainArea = h(
          'div',
          { className: 'oi-chat-room' },
          h(
            'div',
            { className: 'oi-chat-head' },
            h(
              'div',
              { className: 'oi-chat-head-inner' },
              h(
                'div',
                { style: { display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 } },
                isRetestMode ? null : historyToggleBtn,
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn oi-btn-ghost',
                    onClick: () => cancelAgyRequest(true),
                  },
                  '← 新题',
                ),
                st.returnNav
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn',
                        style: { borderColor: C.accent, color: C.accent, fontWeight: 700, padding: '4px 10px', fontSize: 12.5 },
                        onClick: () => {
                          const nav = st.returnNav
                          if (nav.closeChat || nav.tab === 'coach') cancelAgyRequest(true)
                          if (nav.reviewId) {
                            const item = state.data?.reviewCenter?.items?.find(i => i.id === nav.reviewId)
                            if (item?.opened) void reviewDo('paper', item)
                            else openReview()
                          }
                          setState({
                            tab: nav.tab || 'gesp8',
                            ...(nav.tab === 'coach' || nav.tab === 'daily' ? { returnNav: null } : {}),
                            ...(nav.gesp8SubTab ? { gesp8SubTab: nav.gesp8SubTab } : {}),
                            ...(nav.gesp8PackId ? { gesp8PackId: nav.gesp8PackId } : {}),
                            ...(nav.gesp8TplId ? { gesp8TplId: nav.gesp8TplId } : {}),
                            ...(nav.mathSubTab ? { mathSubTab: nav.mathSubTab } : {}),
                            ...(nav.comboStageId ? { comboStageId: nav.comboStageId, comboExamActive: false } : {}),
                            ...(nav.openGeoQuad ? { geoQuadOpen: true, ...(nav.geoQuadScope ? { geoQuadScope: nav.geoQuadScope } : {}), ...(nav.geoQuadCardId ? { geoQuadCardId: nav.geoQuadCardId } : {}) } : {}),
                            ...(nav.archiveSubTab ? { archiveSubTab: nav.archiveSubTab } : {}),
                          })
                          if (nav.tab === 'daily') void loadOverview()
                        },
                      },
                      st.returnNav.label || '↩ 返回原题',
                    )
                  : null,
                h(
                  'div',
                  { style: { display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 } },
                  chat.subMode === 'concept-learn'
                    ? h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.accent, borderColor: C.accent, flexShrink: 0 } }, '📖 听课讲透')
                    : chat.subMode === 'daily-modeling'
                      ? h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.ok, borderColor: C.ok, flexShrink: 0, fontWeight: 700 } }, '⏱️ 5分钟建模打卡')
                      : chat.subMode === 'combo-lab-drill'
                        ? h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.accent, borderColor: C.accent, flexShrink: 0, fontWeight: 700 } }, '🎲 排列组合拆题')
                        : chat.subMode === 'geo-quad-drill'
                          ? h('span', { className: 'oi-pill', style: { fontSize: 11, color: C.ok, borderColor: C.ok, flexShrink: 0, fontWeight: 700 } }, '📐 看图读式拆题')
                        : null,
                  h(
                    'div',
                    { style: { fontWeight: 700, fontSize: 14.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } },
                    chat.title || '教练对话',
                  ),
                ),
              ),
              h(
                'div',
                { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                pv && pv.statement
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: `oi-chip ${st.showProblemPreview ? 'oi-chip-active' : ''}`,
                        onClick: () => setState({ showProblemPreview: !st.showProblemPreview }),
                      },
                      st.showProblemPreview
                        ? hasObjWrong
                          ? '📄 收起客观栏'
                          : isDailyModelingPreview
                            ? '📄 收起题面栏'
                            : '📄 收起原题'
                        : hasObjWrong
                          ? '📄 展开客观栏'
                          : isDailyModelingPreview
                            ? '📄 展开题面栏'
                            : '📄 看原题',
                    )
                  : null,
                chat.mode !== 'parent'
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: `oi-chip ${st.showSymbolBoard || placardList.length > 0 ? 'oi-chip-active' : ''}`,
                        onClick: () => setState({ showSymbolBoard: !st.showSymbolBoard }),
                      },
                      placardList.length > 0 ? `🏷️ 符号标牌 (${placardList.length})` : '🏷️ 符号标牌',
                    )
                  : null,
                chat.messages.length >= 2 && chat.mode !== 'parent'
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-chip',
                        onClick: () => openSaveCardModal(),
                      },
                      '💾 存秘籍卡',
                    )
                  : null,
                chat.subMode === 'daily-modeling' && chat.dailyModelingId && st.dailyModelingRecords?.[chat.dailyModelingId]?.status !== 'passed'
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-chip',
                        style: { borderColor: C.warn, color: C.warn, fontWeight: 700 },
                        onClick: () => updateDailyModelingRecord(chat.dailyModelingId, 'paused'),
                      },
                      '⏸️ 满 5 分钟先留白',
                    )
                  : null,
                !isRetestMode && chat.mode !== 'parent'
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: `oi-chip ${st.showCoachToolbox ? 'oi-chip-active' : ''}`,
                        onClick: () => setState({ showCoachToolbox: !st.showCoachToolbox }),
                      },
                      st.showCoachToolbox ? '🧰 工具箱 ▴' : '🧰 工具箱 ▾',
                    )
                  : null,
                Boolean(data)
                  ? h(
                      'select',
                      {
                        'aria-label': '选择教练模型',
                        title: '选择教练模型（所有模型均遵守相同教学护栏）',
                        value: st.agyModel,
                        onChange: (e) => setState({ agyModel: e.target.value }),
                        style: {
                          borderRadius: 8,
                          border: `1px solid ${C.border}`,
                          background: C.base,
                          color: C.text,
                          padding: '5px 8px',
                          fontSize: 12,
                          fontWeight: 600,
                        },
                      },
                      h(
                        'option',
                        { value: 'auto' },
                        st.data?.openai?.ready ? '⚡ 智能主力（GPT-6.3 Astra 线程复用双档 / 录屏切 Helium）' : '⚡ 智能双档（Gemini Helium 自适应）',
                      ),
                      h('option', { value: 'gpt-6.3-astra' }, 'GPT-6.3 Astra (High · 深度思考)'),
                      h('option', { value: 'gpt-6.3-astra-medium' }, 'GPT-6.3 Astra (Medium · 极速)'),
                      h('option', { value: 'gemini-helium-high' }, 'Gemini Helium (High · 看录屏/深查)'),
                      h('option', { value: 'gemini-helium-medium' }, 'Gemini Helium (Medium · 快答)'),
                      h('option', { value: 'gemini-helium-low' }, 'Gemini Helium (Low · 闪电)'),
                    )
                  : null,
              ),
            ),
            st.showCoachToolbox && !isRetestMode && chat.mode !== 'parent'
              ? h(
                  'div',
                  {
                    style: {
                      maxWidth: 960,
                      margin: '8px auto 0',
                      padding: '8px 12px',
                      borderRadius: 10,
                      border: `1px solid ${C.border}`,
                      background: C.layer,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      flexWrap: 'wrap',
                    },
                  },
                  h('span', { style: { fontSize: 11.5, color: C.sub, fontWeight: 700 } }, '辅助工具：'),
                  pv && pv.lectureNote && pv.lectureNote.file
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-chip',
                          onClick: () => {
                            setState({ showCoachToolbox: false })
                            openDoc(pv.lectureNote.file, pv.lectureNote.title)
                          },
                        },
                        '📚 对应讲义',
                      )
                    : null,
                  pv && pv.lectureNote && pv.lectureNote.file && !chat.sending
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-chip',
                          onClick: () => {
                            setState({ showCoachToolbox: false })
                            void sendAgyMessage(
                              '教练，任老师讲义里这一步的数学式子我有点看晕，能先拿两组具体小数字（比如 N=3~4 或边界数）代进去慢放算给我看，再告诉我怎么变成那个字母式子吗？',
                              { subMode: 'lecture-digest', displayText: '🧑‍🏫 请用具体小数字帮我慢放拆解这一步数学式子' },
                            )
                          },
                        },
                        '🧑‍🏫 慢放拆解数学式',
                      )
                    : null,
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-chip',
                      onClick: () => {
                        setState({ showCoachToolbox: false })
                        void runStaticCheck(chat.draft || '')
                      },
                    },
                    '🛡️ 暗雷自检',
                  ),
                  (pv?.pid || chat.previewQuery) && !chat.sending && chat.subMode !== 'gesp8-obj-review'
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-chip',
                          onClick: () => {
                            setState({ showCoachToolbox: false })
                            void sendAgyMessage(
                              `请只根据这道题的输入格式，帮我写一个 N=2~5 的超小随机造数器 gen.cpp 与本地对拍命令（绝不要写正解代码！）`,
                              {
                                subMode: 'stress-gen',
                                displayText: '🧪 请只生成 N≤5 的随机造数器 gen.cpp 与本地对拍命令（绝不给正解）',
                              },
                            )
                          },
                        },
                        '🧪 造 N≤5 对拍器',
                      )
                    : null,
                )
              : null,
            !isObjSplitLayout ? problemPreviewCard : null,
            chat.mode !== 'parent' && (st.showSymbolBoard || placardList.length > 0)
              ? h(
                  'div',
                  {
                    style: {
                      maxWidth: 840,
                      margin: '8px auto 0',
                      padding: '8px 12px',
                      borderRadius: 10,
                      background: C.layer,
                      border: `1px solid ${C.accent}`,
                      display: 'grid',
                      gap: 7,
                    },
                  },
                  h(
                    'div',
                    { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 } },
                    h('span', { style: { fontSize: 12, fontWeight: 700, color: C.accent } }, '🏷️ 本题符号标牌钉板（始终置顶防编号/位置/时间串台）'),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 6, alignItems: 'center' } },
                      placardList.length > 0 && !chat.sending
                        ? h(
                            'button',
                            {
                              type: 'button',
                              className: 'oi-chip',
                              style: { fontSize: 11.5, padding: '2px 8px' },
                              onClick: () => {
                                const summary = placardList.map((p) => `${p.sym} = ${p.meaning}[${p.unit}]`).join('；')
                                void sendAgyMessage(`教练，这是我钉在本题的符号标牌，请帮我核对量纲和单位有没有混：${summary}`)
                              },
                            },
                            '📤 发给教练核对量纲',
                          )
                        : null,
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-chip',
                          style: { fontSize: 11.5, padding: '2px 8px' },
                          onClick: () => setState({ showSymbolBoard: !st.showSymbolBoard }),
                        },
                        st.showSymbolBoard ? '收起输入' : '+ 添标牌',
                      ),
                    ),
                  ),
                  placardList.length > 0
                    ? h(
                        'div',
                        { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                        ...placardList.map((pl) =>
                          h(
                            'span',
                            {
                              key: `plac-${pl.sym}`,
                              className: 'oi-pill',
                              style: { fontSize: 12, color: C.text, borderColor: C.accent, display: 'inline-flex', alignItems: 'center', gap: 5 },
                            },
                            h('strong', null, pl.sym),
                            h('span', null, `= ${pl.meaning}`),
                            pl.unit && pl.unit !== '无'
                              ? h('span', { style: { color: C.accent, fontWeight: 700 } }, `[${pl.unit}]`)
                              : null,
                            h(
                              'button',
                              {
                                type: 'button',
                                title: '移除标牌',
                                onClick: () => removeSymbolPlacard(placardScopeKey, pl.sym),
                                style: {
                                  border: 'none',
                                  background: 'transparent',
                                  color: C.sub,
                                  cursor: 'pointer',
                                  fontSize: 12,
                                  padding: 0,
                                  lineHeight: 1,
                                },
                              },
                              '×',
                            ),
                          ),
                        ),
                      )
                    : null,
                  st.showSymbolBoard
                    ? h(
                        'div',
                        { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                        h('input', {
                          type: 'text',
                          className: 'oi-input-sm',
                          style: { width: 110, padding: '4px 8px', fontSize: 12 },
                          placeholder: '符号如 f[i]',
                          value: st.placardSymDraft || '',
                          onChange: (e) => setState({ placardSymDraft: e.target.value }),
                        }),
                        h('input', {
                          type: 'text',
                          className: 'oi-input-sm',
                          style: { width: 170, padding: '4px 8px', fontSize: 12 },
                          placeholder: '中文含义如 最短耗时',
                          value: st.placardMeanDraft || '',
                          onChange: (e) => setState({ placardMeanDraft: e.target.value }),
                        }),
                        h(
                          'select',
                          {
                            value: st.placardUnitDraft || '格',
                            onChange: (e) => setState({ placardUnitDraft: e.target.value }),
                            style: {
                              borderRadius: 8,
                              border: `1px solid ${C.border}`,
                              background: C.base,
                              color: C.text,
                              padding: '4px 6px',
                              fontSize: 12,
                            },
                          },
                          ...['格', '秒', '个', '元', '分', '编号', '无'].map((u) => h('option', { key: u, value: u }, u === '无' ? '单位:无' : `单位:${u}`)),
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-primary',
                            style: { padding: '4px 10px', fontSize: 12 },
                            onClick: () => addSymbolPlacard(placardScopeKey),
                          },
                          '+ 钉上',
                        ),
                      )
                    : null,
                )
              : null,
          ),
          isObjSplitLayout
            ? h(
                'div',
                { className: 'oi-chat-workspace' },
                h('div', { className: 'oi-obj-side-pane' }, problemPreviewCard),
                h('div', { className: 'oi-chat-col' }, messagesEl, composerEl),
              )
            : messagesEl,
          !isObjSplitLayout ? composerEl : null,
        )
      }

      return h(
        'div',
        { className: 'oi-coach-layout' },
        st.showHistoryRail && !(isActive && chat.subMode === 'closed-book-retest') ? h(HistorySidebar, { st }) : null,
        mainArea,
      )
    }

    function DocModal({ modal }) {
      const [rawView, setRawView] = React.useState(false)
      React.useEffect(() => {
        setRawView(false)
      }, [modal?.path])
      if (!modal) return null
      const isMd = /\.md$/i.test(String(modal.path || ''))
      const showRich = isMd && !rawView
      return h(
        'div',
        { className: 'oi-modal-bg', onClick: () => closeDocModal() },
        h(
          'div',
          { className: 'oi-modal', onClick: (e) => e.stopPropagation() },
          h(
            'div',
            {
              style: {
                padding: '14px 18px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
              },
            },
            h('div', { style: { fontWeight: 700, fontSize: 14 } }, `${modal.title}（${modal.path}）`),
            h(
              'div',
              { style: { display: 'flex', gap: 6, alignItems: 'center' } },
              isMd
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      onClick: () => setRawView((v) => !v),
                    },
                    rawView ? '📖 易读数学排版' : '📄 查看原文',
                  )
                : null,
              h('button', { type: 'button', className: 'oi-btn', onClick: () => closeDocModal() }, '关闭'),
            ),
          ),
          h(
            'div',
            { style: { padding: '16px 20px', overflowY: 'auto', flex: 1 } },
            modal.loading
              ? h('div', { style: { color: C.sub } }, '加载中…')
              : modal.error
                ? h('div', { style: { color: C.err } }, modal.error)
                : showRich
                  ? h(
                      'div',
                      { style: { fontSize: 13.5, lineHeight: 1.75, wordBreak: 'break-word' } },
                      ...renderRichMessage(modal.content, 'doc'),
                    )
                  : h(
                      'pre',
                      {
                        style: {
                          margin: 0,
                          whiteSpace: 'pre-wrap',
                          wordBreak: 'break-word',
                          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                          fontSize: 12.5,
                          lineHeight: 1.65,
                        },
                      },
                      modal.content,
                    ),
          ),
        ),
      )
    }

    function LectureDigestModal({ modal }) {
      if (!modal) return null
      const probs = Array.isArray(modal.problems) ? modal.problems : []
      const pickProblem = (p) => {
        const label = [p.slot, p.pid, p.title && p.title !== p.pid ? p.title : ''].filter(Boolean).join(' ')
        setState({ lectureDigestModal: null })
        void launchCoachSession({
          presetId: 'oi-coach',
          subMode: 'lecture-digest',
          title: `讲义慢放 · ${label}`,
          displayText: `请帮我慢放拆解讲义《${modal.title}》里的【${label}】的数学推导`,
          previewQuery: p.pid,
          prompt: `教练，我在看任衍硕老师讲义《${modal.title}》里的题目【${label}】时，对课堂上的数学公式推导有点接受不了。请开启【课后讲义数学慢放拆解模式】，千万别一口气把公式倒给我，先拿 1 组 N=3~4 的具体小数字带我算 1 步，再一帧帧把数字翻译成讲义里的字母推导（严禁给完整 AC 代码）！`,
        })
      }
      return h(
        'div',
        { className: 'oi-modal-bg', onClick: () => setState({ lectureDigestModal: null }) },
        h(
          'div',
          { className: 'oi-modal', style: { width: 'min(560px, 94vw)' }, onClick: (e) => e.stopPropagation() },
          h(
            'div',
            {
              style: {
                padding: '14px 20px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
              },
            },
            h('div', { style: { fontWeight: 800, fontSize: 15 } }, '🧑‍🏫 点选哪道题的数学推导没听懂（零打字直达）'),
            h('button', { type: 'button', className: 'oi-btn oi-btn-ghost', onClick: () => setState({ lectureDigestModal: null }) }, '关闭'),
          ),
          h(
            'div',
            { style: { padding: '16px 20px', display: 'grid', gap: 14, overflowY: 'auto' } },
            h('div', { style: { fontSize: 13, color: C.sub, lineHeight: 1.6 } }, `当前讲义：${modal.title}。点下面任意一道题，教练会先用 N = 3~4 具体小数字带你算清楚，再一步步翻译成任老师的数学式子：`),
            h(
              'div',
              { style: { display: 'grid', gap: 8 } },
              ...probs.map((p) => {
                const label = [p.slot, p.pid, p.title && p.title !== p.pid ? p.title : ''].filter(Boolean).join(' · ')
                return h(
                  'button',
                  {
                    key: p.pid,
                    type: 'button',
                    className: 'oi-btn',
                    style: {
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      textAlign: 'left',
                    },
                    onClick: () => pickProblem(p),
                  },
                  h('span', { style: { fontWeight: 700, fontSize: 13.5 } }, label),
                  h(
                    'span',
                    {
                      className: 'oi-pill',
                      style: {
                        color: p.solved ? C.ok : C.warn,
                        borderColor: p.solved ? C.ok : C.warn,
                      },
                    },
                    p.solved ? '✓ 已 AC · 巩固推导' : '🔒 待补 · 慢放拆解',
                  ),
                )
              }),
            ),
          ),
        ),
      )
    }

    function SyncStatusModal({ open, sync, isWindows, busy, ojCreds, ojCredForm }) {
      if (!open) return null
      const ojMeta = sync?.lastOjSync || null
      const f = ojCredForm || {}
      const hbOk = Boolean(ojCreds?.haoba?.configured)
      const oiOk = Boolean(ojCreds?.oilibaitian?.configured)
      const oaOk = Boolean(ojCreds?.openai?.configured)
      const codexCliOk = Boolean(ojCreds?.openai?.codexCliReady || state.data?.openai?.codexCliReady)
      const updateForm = (patch) => setState({ ojCredForm: { ...f, ...patch } })
      return h(
        'div',
        { className: 'oi-modal-bg', onClick: () => setState({ showSyncModal: false }) },
        h(
          'div',
          { className: 'oi-modal', style: { width: 'min(520px, 94vw)' }, onClick: (e) => e.stopPropagation() },
          h(
            'div',
            {
              style: {
                padding: '14px 20px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
              },
            },
            h('div', { style: { fontWeight: 800, fontSize: 15 } }, '☁️ 云端无感自动同步中心'),
            h('button', { type: 'button', className: 'oi-btn oi-btn-ghost', onClick: () => setState({ showSyncModal: false }) }, '关闭'),
          ),
          h(
            'div',
            { style: { padding: '16px 20px', display: 'grid', gap: 12 } },
            h(
              'div',
              {
                style: {
                  padding: '12px 14px',
                  borderRadius: 10,
                  background: C.layer,
                  border: `1px solid ${C.border}`,
                  fontSize: 13,
                  lineHeight: 1.65,
                  color: C.text,
                },
              },
              isWindows
                ? '✅ 后台自动同步已守护中：存通关秘籍卡 3 秒自动上云 · 对话停笔 45 秒自动备份 · 每 5 分钟自动收新讲义与新题单（断网静默重试，平时完全无需手动点击）。'
                : '✅ 家长中枢守护中：每 3 分钟自动接收孩子端新对话与错题卡 · 每 2 小时后台定时增量抓取四平台刷题记录并推送更新。',
            ),
            h(
              'div',
              { style: { display: 'grid', gap: 6, fontSize: 12.5, color: C.sub } },
              h('div', null, `最近云端同步：${formatSyncTime(sync?.lastSyncAt)} · ${sync?.lastMessage || '后台自动守护已就绪'}`),
              ojMeta?.updatedAt
                ? h(
                    'div',
                    null,
                    `最近四平台抓题：${formatSyncTime(ojMeta.updatedAt)}${ojMeta.hasNewSubmissions ? '（抓到新提交并已同步）' : '（四平台已是最新）'}`,
                  )
                : null,
            ),
            h(
              'div',
              { style: { display: 'flex', gap: 8, flexWrap: 'wrap', paddingTop: 4 } },
              h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn oi-btn-primary',
                  disabled: !!busy,
                  onClick: () => {
                    setState({ showSyncModal: false })
                    void triggerSync('git-sync', '云端双向同步')
                  },
                },
                busy === 'sync:git-sync' ? '同步中…' : '🔄 立即双向同步',
              ),
              !isWindows
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      disabled: !!busy,
                      onClick: () => {
                        setState({ showSyncModal: false })
                        void triggerSync('all-ojs', '四平台增量抓题')
                      },
                    },
                    busy === 'sync:all-ojs' ? '抓题中…' : '⚡ 立即抓四平台新题',
                  )
                : null,
            ),
            h(
              'div',
              { style: { borderTop: `1px solid ${C.border}`, paddingTop: 12, display: 'grid', gap: 8 } },
              h(
                'div',
                { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                h('span', { style: { fontSize: 13, fontWeight: 700, color: C.text } }, '🔑 账号与模型 Key（仅存本机 .env.local，绝不上传）'),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-chip',
                    onClick: () => updateForm({ open: !f.open }),
                  },
                  f.open
                    ? '收起'
                    : `${oaOk || codexCliOk ? '✅GPT-6.3' : '未配GPT-6.3'} · ${hbOk ? '✅号爸' : '未绑号爸'} · ${oiOk ? '✅李拜天' : '未绑李拜天'} ▾`,
                ),
              ),
              f.open
                ? h(
                    'div',
                    { style: { display: 'grid', gap: 10, padding: '10px 12px', borderRadius: 10, background: C.layer, border: `1px solid ${C.border}` } },
                    h(
                      'div',
                      { style: { display: 'grid', gap: 6, paddingBottom: 8, borderBottom: `1px dashed ${C.border}` } },
                      h(
                        'div',
                        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 } },
                        h('strong', null, 'OpenAI GPT-6.3 Astra（Codex CLI / API Key 主力通道）'),
                        h(
                          'span',
                          { style: { color: oaOk || codexCliOk ? C.ok : C.sub, fontWeight: 600 } },
                          (() => {
                            const customBase = Boolean(
                              oaOk &&
                                ojCreds?.openai?.baseUrl &&
                                !/^https:\/\/api\.openai\.com\/v1\/?$/i.test(String(ojCreds.openai.baseUrl).trim()),
                            )
                            if (customBase) return `✅ 自定义 API 优先（${ojCreds?.openai?.keyHint || '已保存'}）`
                            if (codexCliOk) {
                              return oaOk
                                ? `✅ 本机 Codex CLI 优先（另备 API Key ${ojCreds?.openai?.keyHint || ''}）`
                                : '✅ 本机 Codex CLI 已就绪（免 API 余额）'
                            }
                            return oaOk ? `✅ 已配置（${ojCreds?.openai?.keyHint || '已保存'}）` : '未配置（当前走 agy）'
                          })(),
                        ),
                      ),
                      h(
                        'div',
                        { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                        h('input', {
                          type: 'password',
                          className: 'oi-input-sm',
                          style: { flex: 1, minWidth: 180, padding: '5px 8px', fontSize: 12 },
                          placeholder: oaOk ? '新 API Key（sk-...，不改可留空）' : 'OpenAI API Key（sk-...）',
                          value: f.openaiKey || '',
                          onChange: (e) => updateForm({ openaiKey: e.target.value }),
                        }),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-primary',
                            style: { padding: '5px 10px', fontSize: 12 },
                            disabled: f.saving === 'openai' || !String(f.openaiKey || '').trim(),
                            onClick: () => void saveOjCredentials('openai', false),
                          },
                          f.saving === 'openai' ? '验证中…' : '保存并验证',
                        ),
                        oaOk
                          ? h(
                              'button',
                              {
                                type: 'button',
                                className: 'oi-btn oi-btn-ghost',
                                style: { padding: '5px 8px', fontSize: 12 },
                                disabled: f.saving === 'openai',
                                onClick: () => void saveOjCredentials('openai', true),
                              },
                              '解绑',
                            )
                          : null,
                      ),
                    ),
                    ...[
                      { key: 'haoba', title: '号爸平台 (haoba.vip)', ok: hbOk, curUser: ojCreds?.haoba?.username, uVal: f.haobaUser || '', pVal: f.haobaPass || '', uKey: 'haobaUser', pKey: 'haobaPass' },
                      { key: 'oilibaitian', title: '信奥李拜天 (oilibaitian.cn)', ok: oiOk, curUser: ojCreds?.oilibaitian?.username, uVal: f.oiliUser || '', pVal: f.oiliPass || '', uKey: 'oiliUser', pKey: 'oiliPass' },
                    ].map((row) =>
                      h(
                        'div',
                        { key: row.key, style: { display: 'grid', gap: 6 } },
                        h(
                          'div',
                          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 } },
                          h('strong', null, row.title),
                          h('span', { style: { color: row.ok ? C.ok : C.sub, fontWeight: 600 } }, row.ok ? `✅ 已绑定（${row.curUser}）` : '未绑定'),
                        ),
                        h(
                          'div',
                          { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                          h('input', {
                            type: 'text',
                            className: 'oi-input-sm',
                            style: { flex: 1, minWidth: 110, padding: '5px 8px', fontSize: 12 },
                            placeholder: '用户名',
                            value: row.uVal,
                            onChange: (e) => updateForm({ [row.uKey]: e.target.value }),
                          }),
                          h('input', {
                            type: 'password',
                            className: 'oi-input-sm',
                            style: { flex: 1, minWidth: 110, padding: '5px 8px', fontSize: 12 },
                            placeholder: row.ok ? '新密码（不改可留空）' : '密码',
                            value: row.pVal,
                            onChange: (e) => updateForm({ [row.pKey]: e.target.value }),
                          }),
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'oi-btn oi-btn-primary',
                              style: { padding: '5px 10px', fontSize: 12 },
                              disabled: f.saving === row.key || !row.uVal.trim() || !row.pVal.trim(),
                              onClick: () => void saveOjCredentials(row.key, false),
                            },
                            f.saving === row.key ? '验证中…' : '保存并验证',
                          ),
                          row.ok
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'oi-btn oi-btn-ghost',
                                  style: { padding: '5px 8px', fontSize: 12 },
                                  disabled: f.saving === row.key,
                                  onClick: () => void saveOjCredentials(row.key, true),
                                },
                                '解绑',
                              )
                            : null,
                        ),
                      ),
                    ),
                  )
                : null,
            ),
          ),
        ),
      )
    }

    const SCRATCH_DEMO_PRESETS = {
      dp: {
        tab: 'DP / 表格',
        title: 'DP / 递推题规范草稿示范（无关迷你例子：N=3 小表）',
        zones: {
          topLeft: '题号 + 状态标牌：f[i]=前 i 格最优值（写清下标含义与单位）',
          center: '画 3~4 列手算表：标出 i=0,1,2,3 每格数值，用箭头画出从哪格转移来',
          bottomRight: '写转移式 + 边界初值（f[0]=0 还是 -INF）+ N=1 特例复核',
        },
      },
      graph: {
        tab: '图论 / 树',
        title: '图论 / 树题规范草稿示范（无关迷你例子：4 点小图）',
        zones: {
          topLeft: '题号 + 已知：n=4 点，标清有向/无向、边权含义与 d[u] 定义',
          center: '画 4 个圆圈 1~4 + 箭头与边权，旁边手算 1 轮出队更新表',
          bottomRight: '核对双向边 2 倍空间 + 起点 d[1]=0 + 不可达 INF 初值',
        },
      },
      combo: {
        tab: '排列组合',
        title: '排列组合 / 计数题规范草稿示范（无关迷你例子：3 个空位）',
        zones: {
          topLeft: '题号 + 约束清单：有序还是无序？可否重复？总数 n 与选数 k',
          center: '画 3 个槽位框 [ ][ ][ ] 或分支树，每步写“几种选法”及相乘/相加理由',
          bottomRight: '代 N=2,3 逐个枚举对拍 + 检查是否需要除以 k! 或减反面',
        },
      },
      sim: {
        tab: '数轴 / 建模',
        title: '数轴 / 建模 / 模拟题规范草稿示范（无关迷你例子：N=3）',
        zones: {
          topLeft: '题号 + 符号标牌：每行 1 个数组/变量 + 中文含义与单位',
          center: '画数轴标出关键点坐标，或列 3 行 t=1,2,3 状态变化轨迹',
          bottomRight: '写出 1 句核心规律 + 检查 N=1 / 全等 / 1LL 防溢出',
        },
      },
    }

    function renderScratchDemoBoard(demoType, customTitle, customZones) {
      const kind = SCRATCH_DEMO_PRESETS[demoType] ? demoType : 'sim'
      const preset = SCRATCH_DEMO_PRESETS[kind]
      const title = customTitle || preset.title
      const z = {
        topLeft: customZones?.topLeft || preset.zones.topLeft,
        center: customZones?.center || preset.zones.center,
        bottomRight: customZones?.bottomRight || preset.zones.bottomRight,
      }
      let sketchNodes = null
      if (kind === 'graph') {
        sketchNodes = [
          h('circle', { key: 'n1', cx: 66, cy: 52, r: 15, fill: '#fff', stroke: '#2563eb', strokeWidth: 2 }),
          h('text', { key: 't1', x: 66, y: 57, textAnchor: 'middle', fontSize: 12, fontWeight: 700, fill: '#1e3a8a' }, '1'),
          h('circle', { key: 'n2', cx: 162, cy: 36, r: 15, fill: '#fff', stroke: '#2563eb', strokeWidth: 2 }),
          h('text', { key: 't2', x: 162, y: 41, textAnchor: 'middle', fontSize: 12, fontWeight: 700, fill: '#1e3a8a' }, '2'),
          h('circle', { key: 'n3', cx: 162, cy: 96, r: 15, fill: '#fff', stroke: '#2563eb', strokeWidth: 2 }),
          h('text', { key: 't3', x: 162, y: 101, textAnchor: 'middle', fontSize: 12, fontWeight: 700, fill: '#1e3a8a' }, '3'),
          h('circle', { key: 'n4', cx: 266, cy: 66, r: 15, fill: '#ecfdf5', stroke: '#059669', strokeWidth: 2 }),
          h('text', { key: 't4', x: 266, y: 71, textAnchor: 'middle', fontSize: 12, fontWeight: 700, fill: '#065f46' }, '4'),
          h('line', { key: 'e12', x1: 81, y1: 49, x2: 146, y2: 39, stroke: '#475569', strokeWidth: 1.8 }),
          h('text', { key: 'w12', x: 112, y: 36, fontSize: 10, fill: '#b45309', fontWeight: 700 }, 'w=3'),
          h('line', { key: 'e13', x1: 80, y1: 58, x2: 146, y2: 90, stroke: '#475569', strokeWidth: 1.8 }),
          h('text', { key: 'w13', x: 102, y: 86, fontSize: 10, fill: '#b45309', fontWeight: 700 }, 'w=5'),
          h('line', { key: 'e24', x1: 177, y1: 40, x2: 251, y2: 62, stroke: '#059669', strokeWidth: 2 }),
          h('text', { key: 'w24', x: 214, y: 43, fontSize: 10, fill: '#059669', fontWeight: 700 }, 'w=2'),
          h('line', { key: 'e34', x1: 177, y1: 92, x2: 251, y2: 71, stroke: '#475569', strokeWidth: 1.8 }),
          h('text', { key: 'w34', x: 214, y: 96, fontSize: 10, fill: '#b45309', fontWeight: 700 }, 'w=1'),
          h('text', { key: 'tb', x: 304, y: 42, fontSize: 10.5, fill: '#334155', fontWeight: 700 }, '手算 dist 更新：'),
          h('text', { key: 'tb1', x: 304, y: 60, fontSize: 10, fill: '#475569' }, 'd[1]=0 → d[2]=3'),
          h('text', { key: 'tb2', x: 304, y: 78, fontSize: 10, fill: '#475569' }, 'd[3]=5 → d[4]=min(3+2,5+1)=5'),
          h('text', { key: 'tb3', x: 304, y: 96, fontSize: 10, fill: '#059669', fontWeight: 700 }, '✓ 检查：双向边 2M / INF'),
        ]
      } else if (kind === 'dp') {
        sketchNodes = [
          h('rect', { key: 'box', x: 24, y: 26, width: 240, height: 78, rx: 6, fill: '#fff', stroke: '#94a3b8', strokeWidth: 1.2 }),
          h('line', { key: 'h1', x1: 24, y1: 52, x2: 264, y2: 52, stroke: '#cbd5e1', strokeWidth: 1 }),
          h('line', { key: 'h2', x1: 24, y1: 78, x2: 264, y2: 78, stroke: '#cbd5e1', strokeWidth: 1 }),
          h('line', { key: 'v1', x1: 84, y1: 26, x2: 84, y2: 104, stroke: '#cbd5e1', strokeWidth: 1 }),
          h('line', { key: 'v2', x1: 144, y1: 26, x2: 144, y2: 104, stroke: '#cbd5e1', strokeWidth: 1 }),
          h('line', { key: 'v3', x1: 204, y1: 26, x2: 204, y2: 104, stroke: '#cbd5e1', strokeWidth: 1 }),
          h('text', { key: 'r0', x: 34, y: 43, fontSize: 10.5, fontWeight: 700, fill: '#1e293b' }, '下标 i'),
          h('text', { key: 'r01', x: 106, y: 43, fontSize: 10.5, fill: '#334155' }, '0'),
          h('text', { key: 'r02', x: 166, y: 43, fontSize: 10.5, fill: '#334155' }, '1'),
          h('text', { key: 'r03', x: 226, y: 43, fontSize: 10.5, fill: '#334155' }, '2'),
          h('text', { key: 'r1', x: 34, y: 69, fontSize: 10.5, fontWeight: 700, fill: '#2563eb' }, '样例 a[i]'),
          h('text', { key: 'r11', x: 106, y: 69, fontSize: 10.5, fill: '#475569' }, '-'),
          h('text', { key: 'r12', x: 166, y: 69, fontSize: 10.5, fill: '#475569' }, '3'),
          h('text', { key: 'r13', x: 226, y: 69, fontSize: 10.5, fill: '#475569' }, '5'),
          h('text', { key: 'r2', x: 34, y: 95, fontSize: 10.5, fontWeight: 700, fill: '#059669' }, '状态 f[i]'),
          h('text', { key: 'r21', x: 106, y: 95, fontSize: 10.5, fill: '#059669', fontWeight: 700 }, '0'),
          h('text', { key: 'r22', x: 166, y: 95, fontSize: 10.5, fill: '#059669', fontWeight: 700 }, '3'),
          h('text', { key: 'r23', x: 226, y: 95, fontSize: 10.5, fill: '#059669', fontWeight: 700 }, '8'),
          h('path', { key: 'ar', d: 'M 176 92 Q 198 112 222 96', fill: 'none', stroke: '#d97706', strokeWidth: 1.6 }),
          h('text', { key: 'arT', x: 282, y: 44, fontSize: 10.5, fill: '#334155', fontWeight: 700 }, '标出箭头转移：'),
          h('text', { key: 'arT1', x: 282, y: 64, fontSize: 10, fill: '#475569' }, 'f[2] 由 f[1] + a[2] 推来'),
          h('text', { key: 'arT2', x: 282, y: 84, fontSize: 10, fill: '#059669', fontWeight: 700 }, '✓ 标清 f[0] 初值与 N=1'),
        ]
      } else if (kind === 'combo') {
        sketchNodes = [
          h('rect', { key: 's1', x: 32, y: 34, width: 64, height: 34, rx: 6, fill: '#fff', stroke: '#2563eb', strokeWidth: 1.8 }),
          h('text', { key: 'st1', x: 64, y: 55, textAnchor: 'middle', fontSize: 11, fontWeight: 700, fill: '#1e3a8a' }, '第 1 位'),
          h('text', { key: 'sm1', x: 64, y: 84, textAnchor: 'middle', fontSize: 10.5, fill: '#b45309', fontWeight: 700 }, '3 种选法'),
          h('text', { key: 'x1', x: 112, y: 56, textAnchor: 'middle', fontSize: 14, fontWeight: 800, fill: '#475569' }, '×'),
          h('rect', { key: 's2', x: 128, y: 34, width: 64, height: 34, rx: 6, fill: '#fff', stroke: '#2563eb', strokeWidth: 1.8 }),
          h('text', { key: 'st2', x: 160, y: 55, textAnchor: 'middle', fontSize: 11, fontWeight: 700, fill: '#1e3a8a' }, '第 2 位'),
          h('text', { key: 'sm2', x: 160, y: 84, textAnchor: 'middle', fontSize: 10.5, fill: '#b45309', fontWeight: 700 }, '2 种选法'),
          h('text', { key: 'x2', x: 208, y: 56, textAnchor: 'middle', fontSize: 14, fontWeight: 800, fill: '#475569' }, '×'),
          h('rect', { key: 's3', x: 224, y: 34, width: 64, height: 34, rx: 6, fill: '#ecfdf5', stroke: '#059669', strokeWidth: 1.8 }),
          h('text', { key: 'st3', x: 256, y: 55, textAnchor: 'middle', fontSize: 11, fontWeight: 700, fill: '#065f46' }, '第 3 位'),
          h('text', { key: 'sm3', x: 256, y: 84, textAnchor: 'middle', fontSize: 10.5, fill: '#059669', fontWeight: 700 }, '1 种选法'),
          h('text', { key: 'c1', x: 306, y: 46, fontSize: 10.5, fontWeight: 700, fill: '#334155' }, '小例子枚举对拍：'),
          h('text', { key: 'c2', x: 306, y: 65, fontSize: 10, fill: '#475569' }, 'ABC, ACB, BAC, BCA, CAB, CBA'),
          h('text', { key: 'c3', x: 306, y: 84, fontSize: 10, fill: '#059669', fontWeight: 700 }, '✓ 3×2×1 = 6 种（核对有序/去重）'),
        ]
      } else {
        sketchNodes = [
          h('line', { key: 'ax', x1: 30, y1: 68, x2: 274, y2: 68, stroke: '#334155', strokeWidth: 2 }),
          ...[
            [52, '0'],
            [116, '2'],
            [180, '5'],
            [248, '9'],
          ].flatMap(([x, lbl], i) => [
            h('circle', { key: `p${i}`, cx: x, cy: 68, r: 5, fill: '#2563eb' }),
            h('text', { key: `pl${i}`, x, y: 88, textAnchor: 'middle', fontSize: 10.5, fontWeight: 700, fill: '#1e293b' }, `x=${lbl}`),
          ]),
          h('path', { key: 'j1', d: 'M 54 62 Q 84 32 114 62', fill: 'none', stroke: '#d97706', strokeWidth: 1.6 }),
          h('text', { key: 'jl1', x: 84, y: 40, textAnchor: 'middle', fontSize: 10, fill: '#b45309', fontWeight: 700 }, '+2'),
          h('path', { key: 'j2', d: 'M 118 62 Q 148 32 178 62', fill: 'none', stroke: '#d97706', strokeWidth: 1.6 }),
          h('text', { key: 'jl2', x: 148, y: 40, textAnchor: 'middle', fontSize: 10, fill: '#b45309', fontWeight: 700 }, '+3'),
          h('path', { key: 'j3', d: 'M 182 62 Q 214 32 246 62', fill: 'none', stroke: '#059669', strokeWidth: 1.8 }),
          h('text', { key: 'jl3', x: 214, y: 40, textAnchor: 'middle', fontSize: 10, fill: '#059669', fontWeight: 700 }, '+4'),
          h('text', { key: 's1', x: 294, y: 44, fontSize: 10.5, fontWeight: 700, fill: '#334155' }, '每步标注差值：'),
          h('text', { key: 's2', x: 294, y: 64, fontSize: 10, fill: '#475569' }, '第 k 步增量 = x[k] - x[k-1]'),
          h('text', { key: 's3', x: 294, y: 84, fontSize: 10, fill: '#059669', fontWeight: 700 }, '✓ 核对 N=1 / 1LL 溢出'),
        ]
      }
      return h(
        'div',
        {
          style: {
            borderRadius: 10,
            border: '1px dashed #d97706',
            background: '#fffbeb',
            padding: '10px 12px',
            display: 'grid',
            gap: 8,
          },
        },
        h('div', { style: { fontSize: 12.5, fontWeight: 800, color: '#92400e' } }, `✏️ ${title}`),
        h(
          'svg',
          {
            viewBox: '0 0 470 116',
            style: { width: '100%', height: 'auto', borderRadius: 8, background: '#fffef7', border: '1px solid #fde68a', display: 'block' },
          },
          h('line', { x1: 0, y1: 29, x2: 470, y2: 29, stroke: '#fef3c7', strokeWidth: 1 }),
          h('line', { x1: 0, y1: 58, x2: 470, y2: 58, stroke: '#fef3c7', strokeWidth: 1 }),
          h('line', { x1: 0, y1: 87, x2: 470, y2: 87, stroke: '#fef3c7', strokeWidth: 1 }),
          ...sketchNodes,
        ),
        h(
          'div',
          { style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 6, fontSize: 11.5 } },
          h(
            'div',
            { style: { padding: '6px 8px', borderRadius: 7, background: '#fff', border: '1px solid #fde68a', color: '#451a03' } },
            h('div', { style: { fontWeight: 800, color: '#b45309', marginBottom: 2 } }, '① 左上角 · 标牌'),
            z.topLeft,
          ),
          h(
            'div',
            { style: { padding: '6px 8px', borderRadius: 7, background: '#fff', border: '1px solid #fde68a', color: '#451a03' } },
            h('div', { style: { fontWeight: 800, color: '#b45309', marginBottom: 2 } }, '② 中间 · 画图/手算表'),
            z.center,
          ),
          h(
            'div',
            { style: { padding: '6px 8px', borderRadius: 7, background: '#fff', border: '1px solid #fde68a', color: '#451a03' } },
            h('div', { style: { fontWeight: 800, color: '#b45309', marginBottom: 2 } }, '③ 右下角 · 规律+边界'),
            z.bottomRight,
          ),
        ),
      )
    }

    function RewardsModal({ open, rewards, dailyPlan, isWindows, st }) {
      if (!open) return null
      const r = rewards || {
        minutesPerStamp: 2,
        dailyCapStamps: 10,
        dailyCapMinutes: 20,
        todayAutoEarned: 0,
        todayAutoMinutes: 0,
        todayAutoRemaining: 10,
        availableStamps: 0,
        availableMinutes: 0,
        totalEarned: 0,
        totalRedeemedStamps: 0,
        totalRedeemedMinutes: 0,
        weekEarned: 0,
        photoPassedCount: 0,
        scratchPassedCount: 0,
        drillEarnedStamps: 0,
        manualEarnedStamps: 0,
        ledger: [],
      }
      const dailyCapStamps = Number(r.dailyCapStamps || 10)
      const dailyCapMinutes = Number(r.dailyCapMinutes || dailyCapStamps * r.minutesPerStamp)
      const todayAutoEarned = Number(r.todayAutoEarned || 0)
      const todayAutoMinutes = Number(r.todayAutoMinutes || todayAutoEarned * r.minutesPerStamp)
      const busy = Boolean(st.rewardsBusy)
      const verifyBusy = Boolean(st.scratchVerifyBusy)
      const ledger = Array.isArray(r.ledger) ? r.ledger : []
      const grantStamps = Math.max(1, Math.min(10, Math.round(Number(st.rewardGrantStamps) || 1)))
      const redeemStamps = Math.max(1, Math.min(50, Math.round(Number(st.rewardRedeemStamps) || 1)))
      const SOURCE_ICON = { photo_gate: '📷', scratch_paper: '📝', paper_drill: '✏️', manual: '🎁', redeem: '🎮' }
      const quickPlanTitles = (Array.isArray(dailyPlan?.todayPlan?.items) ? dailyPlan.todayPlan.items : [])
        .map((it) => String(it?.title || '').trim())
        .filter(Boolean)
        .slice(0, 6)
      const verifyRes = st.scratchVerifyResult

      return h(
        'div',
        {
          className: 'oi-modal-bg',
          onClick: () => {
            if (state.qrUpload?.target === 'scratch') void closeQrUploadSession()
            setState({ showRewardsModal: false, scratchPreviewUrl: '' })
          },
        },
        h(
          'div',
          {
            className: 'oi-modal',
            style: { width: 'min(740px, 95vw)', maxHeight: '88vh', display: 'flex', flexDirection: 'column' },
            onClick: (e) => e.stopPropagation(),
          },
          h(
            'div',
            {
              style: {
                padding: '14px 20px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
              },
            },
            h('div', { style: { fontWeight: 800, fontSize: 15.5 } }, '🏆 演草纸奖励账本（草稿章兑换游戏时间）'),
            h(
              'button',
              {
                type: 'button',
                className: 'oi-btn oi-btn-ghost',
                onClick: () => {
                  if (state.qrUpload?.target === 'scratch') void closeQrUploadSession()
                  setState({ showRewardsModal: false, scratchPreviewUrl: '' })
                },
              },
              '关闭',
            ),
          ),
          h(
            'div',
            { style: { padding: 18, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 14, overflowY: 'auto' } },
            h(
              'div',
              { style: { display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10 } },
              h(
                'div',
                { className: 'oi-card-flat', style: { padding: '10px 12px', borderColor: C.ok } },
                h('div', { style: { fontSize: 11.5, color: C.sub } }, '当前可用'),
                h('div', { style: { fontSize: 20, fontWeight: 800, color: C.ok, marginTop: 2 } }, `${r.availableStamps} 枚`),
                h('div', { style: { fontSize: 11.5, color: C.text, marginTop: 2 } }, `可换 ${r.availableMinutes} 分钟`),
              ),
              h(
                'div',
                { className: 'oi-card-flat', style: { padding: '10px 12px', borderColor: todayAutoEarned >= dailyCapStamps ? C.warn : C.border } },
                h('div', { style: { fontSize: 11.5, color: C.sub } }, '今日草稿进度'),
                h('div', { style: { fontSize: 20, fontWeight: 800, color: todayAutoEarned >= dailyCapStamps ? C.warn : C.accent, marginTop: 2 } }, `${todayAutoEarned}/${dailyCapStamps} 枚`),
                h('div', { style: { fontSize: 11.5, color: C.sub, marginTop: 2 } }, `${todayAutoMinutes}/${dailyCapMinutes} 分钟封顶`),
              ),
              h(
                'div',
                { className: 'oi-card-flat', style: { padding: '10px 12px' } },
                h('div', { style: { fontSize: 11.5, color: C.sub } }, '本周新赚'),
                h('div', { style: { fontSize: 20, fontWeight: 800, color: C.accent, marginTop: 2 } }, `${r.weekEarned} 枚`),
                h('div', { style: { fontSize: 11.5, color: C.sub, marginTop: 2 } }, `累计共赚 ${r.totalEarned} 枚`),
              ),
              h(
                'div',
                { className: 'oi-card-flat', style: { padding: '10px 12px' } },
                h('div', { style: { fontSize: 11.5, color: C.sub } }, '累计已兑换'),
                h('div', { style: { fontSize: 20, fontWeight: 800, color: C.text, marginTop: 2 } }, `${r.totalRedeemedMinutes} 分`),
                h('div', { style: { fontSize: 11.5, color: C.sub, marginTop: 2 } }, `已核销 ${r.totalRedeemedStamps} 枚`),
              ),
            ),
            h(
              'div',
              { style: { fontSize: 12, color: C.sub, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: '8px 12px', lineHeight: 1.6 } },
              `攒章规则（1 枚 = ${r.minutesPerStamp} 分钟游戏，每日拍草稿封顶 ${dailyCapStamps} 枚 = ${dailyCapMinutes} 分钟）：`,
              h('br'),
              '• 📝 在下方「拍今日草稿换章」或 📷 编程自检卡拍演草纸，通过 AI 4 项高标准验真 → +1 枚（同题每日限 1 枚，原图防重复）；',
              h('br'),
              '• ✏️ 纸笔短练 = 线下拿草稿纸口述讲题给爸爸听，爸爸在 Mac 端确认：独立讲清 +2 枚 / 提示后讲清 +1 枚 · 🎁 爸爸也可额外加奖。',
            ),
            // 拍今日草稿换章卡片（孩子端 & 家长端均可用）
            h(
              'div',
              {
                className: 'oi-card-flat',
                style: { padding: '12px 14px', display: 'grid', gap: 10, borderColor: C.ok, background: 'rgba(16,185,129,0.03)' },
                onPaste: (e) => {
                  const files = e.clipboardData?.files
                  if (files && files.length > 0) {
                    e.preventDefault()
                    void handleScratchPhotoFiles(files)
                  }
                },
              },
              h(
                'div',
                { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                h('div', { style: { fontWeight: 800, fontSize: 13.5, color: C.ok } }, `📷 拍今日草稿换章（AI 高标准验真 · 过关 +1 枚 = ${r.minutesPerStamp} 分钟）`),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-chip',
                    style: { fontSize: 11.5 },
                    onClick: () => setState({ scratchDemoOpen: !st.scratchDemoOpen }),
                  },
                  st.scratchDemoOpen ? '收起示范 ▲' : '👀 看看满分草稿长啥样 ▼',
                ),
              ),
              st.scratchDemoOpen
                ? h(
                    'div',
                    { style: { display: 'grid', gap: 8 } },
                    h(
                      'div',
                      { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                      ...Object.entries(SCRATCH_DEMO_PRESETS).map(([k, info]) =>
                        h(
                          'button',
                          {
                            key: `demo-tab-${k}`,
                            type: 'button',
                            className: (st.scratchDemoTab || 'dp') === k ? 'oi-chip oi-chip-active' : 'oi-chip',
                            style: { fontSize: 11.5 },
                            onClick: () => setState({ scratchDemoTab: k }),
                          },
                          info.tab,
                        ),
                      ),
                    ),
                    renderScratchDemoBoard(st.scratchDemoTab || 'dp'),
                  )
                : null,
              quickPlanTitles.length > 0
                ? h(
                    'div',
                    { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                    h('span', { style: { fontSize: 11.5, color: C.sub } }, '点选今日任务：'),
                    ...quickPlanTitles.map((t, idx) =>
                      h(
                        'button',
                        {
                          key: `qp-${idx}`,
                          type: 'button',
                          className: st.scratchVerifyLabel === t ? 'oi-chip oi-chip-active' : 'oi-chip',
                          style: { fontSize: 11, maxWidth: 210, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
                          disabled: verifyBusy,
                          onClick: () => setState({ scratchVerifyLabel: t, scratchVerifyError: '' }),
                          title: t,
                        },
                        t,
                      ),
                    ),
                  )
                : null,
              h(
                'div',
                { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                h('input', {
                  type: 'text',
                  className: 'oi-input',
                  style: { flex: '1 1 220px', padding: '6px 10px', fontSize: 12.5 },
                  placeholder: '填写对应题号或题名（如：5分钟建模 Day 13 / #1694 第 8 题 / #1800）',
                  value: String(st.scratchVerifyLabel || ''),
                  disabled: verifyBusy,
                  onChange: (e) => setState({ scratchVerifyLabel: e.target.value, scratchVerifyError: '' }),
                }),
                h(
                  'div',
                  { style: { display: 'flex', gap: 4, flexWrap: 'wrap' } },
                  ...[
                    ['sim', '建模/数轴'],
                    ['dp', 'DP/表格'],
                    ['graph', '图论/树'],
                    ['combo', '排列组合'],
                  ].map(([k, lbl]) =>
                    h(
                      'button',
                      {
                        key: `cat-${k}`,
                        type: 'button',
                        className: (st.scratchVerifyCategory || 'sim') === k ? 'oi-chip oi-chip-active' : 'oi-chip',
                        style: { fontSize: 11.5 },
                        disabled: verifyBusy,
                        onClick: () => setState({ scratchVerifyCategory: k }),
                      },
                      lbl,
                    ),
                  ),
                ),
              ),
              h(
                'div',
                { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                h(
                  'label',
                  {
                    className: 'oi-btn',
                    style: { fontSize: 12, padding: '6px 12px', cursor: verifyBusy ? 'not-allowed' : 'pointer' },
                  },
                  st.scratchVerifyImage ? '🔄 换一张草稿照' : '📷 电脑选图 / Ctrl+V',
                  h('input', {
                    type: 'file',
                    accept: 'image/png,image/jpeg,image/webp',
                    style: { display: 'none' },
                    disabled: verifyBusy,
                    onChange: (e) => {
                      void handleScratchPhotoFiles(e.target.files)
                      e.target.value = ''
                    },
                  }),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: st.qrUpload?.target === 'scratch' ? 'oi-btn oi-btn-primary' : 'oi-btn',
                    style: { fontSize: 12, padding: '6px 12px' },
                    disabled: verifyBusy,
                    onClick: () => {
                      if (st.qrUpload?.target === 'scratch') {
                        void closeQrUploadSession()
                      } else {
                        void startQrUpload('scratch', 1)
                      }
                    },
                  },
                  st.qrUpload?.target === 'scratch' ? '📱 收起手机扫码' : '📱 手机扫码拍草稿',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn oi-btn-primary',
                    style: { fontSize: 12.5, padding: '6px 14px', fontWeight: 700 },
                    disabled: verifyBusy || !st.scratchVerifyImage || String(st.scratchVerifyLabel || '').trim().length < 2,
                    onClick: () => void submitScratchVerify(),
                  },
                  verifyBusy ? '⏳ AI 教练正在逐项严审草稿...' : '✨ 提交 AI 高标准验草稿',
                ),
                st.scratchVerifyImage
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn oi-btn-ghost',
                        style: { fontSize: 11.5, padding: '4px 8px' },
                        disabled: verifyBusy,
                        onClick: () => setState({ scratchVerifyImage: null, scratchVerifyResult: null }),
                      },
                      '清空照片',
                    )
                  : null,
              ),
              st.qrUpload?.target === 'scratch' ? renderQrUploadPanel(st.qrUpload) : null,
              st.scratchVerifyImage?.dataUrl
                ? h(
                    'div',
                    { style: { display: 'flex', alignItems: 'center', gap: 10 } },
                    h('img', {
                      src: st.scratchVerifyImage.dataUrl,
                      alt: '待验草稿预览',
                      style: { maxHeight: 110, maxWidth: 200, borderRadius: 8, border: `1px solid ${C.border}`, objectFit: 'contain' },
                    }),
                    h('span', { style: { fontSize: 11.5, color: C.sub } }, `已选：${st.scratchVerifyImage.label || '手写草稿照'}（4 项硬门槛：标牌 · 画图/小样例推演 · 清晰链条 · 题目对应）`),
                  )
                : null,
              st.scratchVerifyError
                ? h('div', { style: { fontSize: 12, color: '#dc2626', fontWeight: 600 } }, `⚠️ ${st.scratchVerifyError}`)
                : null,
              verifyRes
                ? h(
                    'div',
                    {
                      style: {
                        padding: '10px 12px',
                        borderRadius: 10,
                        border: `1px solid ${verifyRes.passed ? C.ok : C.warn}`,
                        background: verifyRes.passed ? 'rgba(16,185,129,0.08)' : 'rgba(245,158,11,0.07)',
                        display: 'grid',
                        gap: 8,
                      },
                    },
                    h(
                      'div',
                      { style: { fontWeight: 800, fontSize: 13, color: verifyRes.passed ? C.ok : '#b45309' } },
                      verifyRes.passed
                        ? verifyRes.awarded
                          ? `🎉 4 项高标准全过！已自动记入 +1 枚草稿章（+${r.minutesPerStamp} 分钟游戏时间）`
                          : `🎉 4 项高标准全过！（今日已满 ${dailyCapStamps} 枚 / ${dailyCapMinutes} 分钟封顶，本次点评不额外加章）`
                        : '📝 还差一点达标，这次先不发章！照着下面的规范示范补齐再拍一张：',
                    ),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 8, flexWrap: 'wrap', fontSize: 12 } },
                      ...[
                        ['hasLabel', '标清题号与标牌'],
                        ['hasStructure', '画图或小样例推演'],
                        ['hasClearChain', '字迹清晰链条完整'],
                        ['matchesProblem', '与所填题目匹配'],
                      ].map(([k, txt]) => {
                        const okFlag = Boolean(verifyRes.checks?.[k])
                        return h(
                          'span',
                          {
                            key: `chk-${k}`,
                            style: {
                              padding: '2px 8px',
                              borderRadius: 999,
                              background: okFlag ? 'rgba(16,185,129,0.14)' : 'rgba(239,68,68,0.12)',
                              color: okFlag ? '#047857' : '#b91c1c',
                              fontWeight: 700,
                            },
                          },
                          `${okFlag ? '✅' : '❌'} ${txt}`,
                        )
                      }),
                    ),
                    verifyRes.strengths ? h('div', { style: { fontSize: 12, color: C.text } }, `👍 亮点：${verifyRes.strengths}`) : null,
                    !verifyRes.passed && verifyRes.missing ? h('div', { style: { fontSize: 12, color: '#b91c1c' } }, `🔍 缺项：${verifyRes.missing}`) : null,
                    !verifyRes.passed && verifyRes.nextTip ? h('div', { style: { fontSize: 12, color: '#92400e', fontWeight: 600 } }, `💡 重画建议：${verifyRes.nextTip}`) : null,
                    !verifyRes.passed ? renderScratchDemoBoard(verifyRes.demoType, verifyRes.demoTitle, verifyRes.demoZones) : null,
                  )
                : null,
            ),
            /^\/dsh-oi-coach\/api\/scratch-image\?id=scratch-[a-z0-9._-]+$/i.test(String(st.scratchPreviewUrl || ''))
              ? h(
                  'div',
                  { className: 'oi-card-flat', style: { padding: '10px 12px', display: 'grid', gap: 8, borderColor: C.accent } },
                  h(
                    'div',
                    { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                    h('strong', { style: { fontSize: 12.5 } }, '🖼️ 草稿照片抽查预览'),
                    h('button', { type: 'button', className: 'oi-btn oi-btn-ghost', style: { fontSize: 11.5, padding: '2px 8px' }, onClick: () => setState({ scratchPreviewUrl: '' }) }, '收起图片'),
                  ),
                  h('img', {
                    src: st.scratchPreviewUrl,
                    alt: '历史草稿抽查图',
                    style: { maxHeight: 320, maxWidth: '100%', objectFit: 'contain', borderRadius: 8, border: `1px solid ${C.border}` },
                  }),
                )
              : null,
            !isWindows
              ? h(
                  'div',
                  { className: 'oi-card-flat', style: { padding: '12px 14px', display: 'grid', gap: 10, borderColor: C.accent } },
                  h('div', { style: { fontWeight: 800, fontSize: 13.5, color: C.accent } }, '🔒 家长管理区（Mac 端凭口令操作，自动同步给孩子）'),
                  // 快捷兑换游戏时间
                  h(
                    'div',
                    { style: { display: 'grid', gap: 6 } },
                    h('div', { style: { fontSize: 12.5, fontWeight: 700 } }, '🎮 核销兑换游戏时间'),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                      ...[1, 2, 3].map((n) =>
                        h(
                          'button',
                          {
                            key: `redeem-${n}`,
                            type: 'button',
                            className: 'oi-btn oi-btn-primary',
                            style: { fontSize: 12, padding: '4px 10px' },
                            disabled: busy || r.availableStamps < n,
                            onClick: () =>
                              void submitRewardAction(
                                { action: 'reward_redeem', stamps: n, minutes: n * r.minutesPerStamp, note: `兑换 ${n * r.minutesPerStamp} 分钟游戏时间` },
                                `🎮 已核销 ${n} 枚草稿章，兑换 ${n * r.minutesPerStamp} 分钟游戏时间`,
                              ),
                          },
                          `兑 ${n} 章 → ${n * r.minutesPerStamp} 分`,
                        ),
                      ),
                    ),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                      h('input', {
                        type: 'number',
                        min: 1,
                        max: 50,
                        className: 'oi-input',
                        style: { width: 66, padding: '4px 8px', fontSize: 12 },
                        value: String(st.rewardRedeemStamps ?? 1),
                        disabled: busy,
                        onChange: (e) => setState({ rewardRedeemStamps: e.target.value }),
                        title: '兑换章数',
                      }),
                      h('input', {
                        type: 'number',
                        min: 1,
                        max: 300,
                        className: 'oi-input',
                        style: { width: 92, padding: '4px 8px', fontSize: 12 },
                        placeholder: `默认 ${redeemStamps * r.minutesPerStamp} 分`,
                        value: String(st.rewardRedeemMinutes || ''),
                        disabled: busy,
                        onChange: (e) => setState({ rewardRedeemMinutes: e.target.value }),
                        title: '分钟数（留空按汇率计算）',
                      }),
                      h('input', {
                        type: 'text',
                        className: 'oi-input',
                        style: { flex: '1 1 140px', padding: '4px 8px', fontSize: 12 },
                        placeholder: '备注（如：周末打塞尔达）',
                        value: String(st.rewardRedeemNote || ''),
                        disabled: busy,
                        onChange: (e) => setState({ rewardRedeemNote: e.target.value }),
                      }),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-btn',
                          style: { fontSize: 12, padding: '4px 10px' },
                          disabled: busy || r.availableStamps < redeemStamps,
                          onClick: () =>
                            void submitRewardAction(
                              {
                                action: 'reward_redeem',
                                stamps: redeemStamps,
                                ...(String(st.rewardRedeemMinutes || '').trim() ? { minutes: Number(st.rewardRedeemMinutes) } : {}),
                                note: String(st.rewardRedeemNote || '').trim(),
                              },
                              `🎮 已核销 ${redeemStamps} 枚草稿章`,
                            ),
                        },
                        '自定义核销',
                      ),
                    ),
                  ),
                  // 手动加奖
                  h(
                    'div',
                    { style: { display: 'grid', gap: 6 } },
                    h('div', { style: { fontSize: 12.5, fontWeight: 700 } }, '🎁 手动加奖'),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                      ...[1, 2].map((n) =>
                        h(
                          'button',
                          {
                            key: `grant-${n}`,
                            type: 'button',
                            className: 'oi-chip',
                            style: { fontSize: 12 },
                            disabled: busy,
                            onClick: () =>
                              void submitRewardAction(
                                { action: 'reward_grant', stamps: n, note: String(st.rewardGrantNote || '').trim() || `认真动笔动纸加奖 +${n}` },
                                `🎁 已加奖 +${n} 枚草稿章`,
                              ),
                          },
                          `+${n} 章`,
                        ),
                      ),
                      h('input', {
                        type: 'text',
                        className: 'oi-input',
                        style: { flex: '1 1 160px', padding: '4px 8px', fontSize: 12 },
                        placeholder: '加奖原因（选填，如：主动画图想出思路）',
                        value: String(st.rewardGrantNote || ''),
                        disabled: busy,
                        onChange: (e) => setState({ rewardGrantNote: e.target.value }),
                      }),
                      h('input', {
                        type: 'number',
                        min: 1,
                        max: 10,
                        className: 'oi-input',
                        style: { width: 58, padding: '4px 8px', fontSize: 12 },
                        value: String(st.rewardGrantStamps ?? 1),
                        disabled: busy,
                        onChange: (e) => setState({ rewardGrantStamps: e.target.value }),
                        title: '自定义加奖章数',
                      }),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-btn',
                          style: { fontSize: 12, padding: '4px 10px' },
                          disabled: busy,
                          onClick: () =>
                            void submitRewardAction(
                              { action: 'reward_grant', stamps: grantStamps, note: String(st.rewardGrantNote || '').trim() },
                              `🎁 已加奖 +${grantStamps} 枚草稿章`,
                            ),
                        },
                        '确认加奖',
                      ),
                    ),
                  ),
                  // 汇率与每日上限设置
                  h(
                    'div',
                    { style: { display: 'grid', gap: 6 } },
                    h(
                      'div',
                      { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', fontSize: 12.5 } },
                      h('span', { style: { fontWeight: 700 } }, '⏱️ 每枚兑换分钟：'),
                      ...[2, 5, 10, 15].map((m) =>
                        h(
                          'button',
                          {
                            key: `rate-${m}`,
                            type: 'button',
                            className: r.minutesPerStamp === m ? 'oi-chip oi-chip-active' : 'oi-chip',
                            style: { fontSize: 12 },
                            disabled: busy,
                            onClick: () =>
                              void submitRewardAction(
                                { action: 'reward_set_rate', minutesPerStamp: m },
                                `⏱️ 已更新兑换比例：1 枚 = ${m} 分钟游戏时间`,
                              ),
                          },
                          `${m} 分`,
                        ),
                      ),
                    ),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', fontSize: 12.5 } },
                      h('span', { style: { fontWeight: 700 } }, '🛡️ 每日拍草稿上限：'),
                      ...[5, 8, 10, 15].map((cap) =>
                        h(
                          'button',
                          {
                            key: `cap-${cap}`,
                            type: 'button',
                            className: dailyCapStamps === cap ? 'oi-chip oi-chip-active' : 'oi-chip',
                            style: { fontSize: 12 },
                            disabled: busy,
                            onClick: () =>
                              void submitRewardAction(
                                { action: 'reward_set_cap', dailyCapStamps: cap },
                                `🛡️ 已更新每日拍草稿上限：${cap} 枚（${cap * r.minutesPerStamp} 分钟）`,
                              ),
                          },
                          `${cap} 枚（${cap * r.minutesPerStamp}分）`,
                        ),
                      ),
                    ),
                  ),
                )
              : null,
            // 流水明细
            h(
              'div',
              { style: { display: 'grid', gap: 8 } },
              h('div', { style: { fontWeight: 800, fontSize: 13.5 } }, `📜 最近流水明细（共 ${ledger.length} 条）`),
              ledger.length === 0
                ? h('div', { style: { fontSize: 13, color: C.sub, padding: '14px 0', textAlign: 'center' } }, '还没有草稿章记录。下次用「📷 拍演草纸直交」过关，就会自动记入这里！')
                : h(
                    'div',
                    { style: { display: 'grid', gap: 6 } },
                    ...ledger.map((item) => {
                      const isRedeem = item.source === 'redeem'
                      const isRevoked = Boolean(item.revoked)
                      const deltaText = isRedeem ? `-${item.redeemedStamps} 章（${item.minutes} 分）` : `+${item.stamps} 章`
                      return h(
                        'div',
                        {
                          key: item.id,
                          style: {
                            padding: '8px 12px',
                            borderRadius: 8,
                            background: C.layer,
                            border: `1px solid ${C.border}`,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 10,
                            opacity: isRevoked ? 0.55 : 1,
                          },
                        },
                        h(
                          'div',
                          { style: { display: 'grid', gap: 2, minWidth: 0, flex: 1 } },
                          h(
                            'div',
                            {
                              style: {
                                fontSize: 12.5,
                                color: C.text,
                                textDecoration: isRevoked ? 'line-through' : 'none',
                                overflowWrap: 'anywhere',
                              },
                            },
                            `${SOURCE_ICON[item.source] || '🏅'} ${item.label}`,
                          ),
                          h(
                            'div',
                            { style: { fontSize: 11.5, color: C.sub } },
                            `${item.date || ''}${item.capped ? ' · 已达当日上限未计章' : ''}${isRevoked ? ` · 已撤销${item.revokeReason ? `（${item.revokeReason}）` : ''}` : ''}`,
                          ),
                        ),
                        h(
                          'div',
                          { style: { display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 } },
                          item.photoUrl
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'oi-btn',
                                  style: { fontSize: 11, padding: '2px 8px' },
                                  onClick: () => setState({ scratchPreviewUrl: st.scratchPreviewUrl === item.photoUrl ? '' : item.photoUrl }),
                                },
                                '🖼️ 看草稿',
                              )
                            : null,
                          h(
                            'span',
                            {
                              style: {
                                fontWeight: 800,
                                fontSize: 12.5,
                                color: isRevoked || item.capped ? C.sub : isRedeem ? C.warn : C.ok,
                              },
                            },
                            item.capped ? '0 章(封顶)' : deltaText,
                          ),
                          !isWindows && (item.source === 'photo_gate' || item.source === 'scratch_paper')
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'oi-btn',
                                  style: { fontSize: 11, padding: '2px 8px' },
                                  disabled: busy,
                                  onClick: () =>
                                    void submitRewardAction(
                                      { action: 'reward_revoke', entryId: item.id, revoked: !isRevoked },
                                      isRevoked ? '↩ 已恢复该枚草稿章' : '已撤销该枚草稿章',
                                    ),
                                },
                                isRevoked ? '恢复' : '撤销',
                              )
                            : null,
                        ),
                      )
                    }),
                  ),
            ),
          ),
        ),
      )
    }

    function ChangelogModal({ open }) {
      if (!open) return null
      return h(
        'div',
        { className: 'oi-modal-bg', onClick: () => setState({ showChangelogModal: false }) },
        h(
          'div',
          { className: 'oi-modal', style: { width: 'min(560px, 94vw)', maxHeight: '82vh', display: 'flex', flexDirection: 'column' }, onClick: (e) => e.stopPropagation() },
          h(
            'div',
            {
              style: {
                padding: '14px 20px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
              },
            },
            h('div', { style: { fontWeight: 800, fontSize: 15 } }, `📋 麒麒 OI 学习台更新日志（当前 v${APP_VERSION}）`),
            h('button', { type: 'button', className: 'oi-btn oi-btn-ghost', onClick: () => setState({ showChangelogModal: false }) }, '关闭'),
          ),
          h(
            'div',
            { style: { padding: 18, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 12, overflowY: 'auto', overflowX: 'hidden' } },
            ...CHANGELOG_ENTRIES.map((entry) =>
              h(
                'div',
                {
                  key: entry.version,
                  style: {
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: C.layer,
                    border: `1px solid ${C.border}`,
                    display: 'grid',
                    gap: 6,
                  },
                },
                h(
                  'div',
                  { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 } },
                  h('strong', { style: { fontSize: 14, color: C.accent } }, entry.version),
                  h('span', { style: { fontSize: 12, color: C.sub } }, entry.date),
                ),
                ...entry.items.map((line, li) =>
                  h('div', { key: li, style: { fontSize: 13, color: C.text, lineHeight: 1.5 } }, line),
                ),
              ),
            ),
          ),
        ),
      )
    }

    function UpgradeRestartModal({ open, sync }) {
      if (!open) return null
      return h(
        'div',
        { className: 'oi-modal-bg', onClick: () => setState({ showUpgradeRestartModal: false }) },
        h(
          'div',
          {
            className: 'oi-modal',
            style: { width: 'min(480px, 92vw)', display: 'grid', gap: 0 },
            onClick: (e) => e.stopPropagation(),
          },
          h(
            'div',
            {
              style: {
                padding: '14px 18px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
              },
            },
            h('div', { style: { fontWeight: 800, fontSize: 15 } }, '✨ 新版本已下载完成（重启生效）'),
            h(
              'button',
              { type: 'button', className: 'oi-btn oi-btn-ghost', onClick: () => setState({ showUpgradeRestartModal: false }) },
              '关闭',
            ),
          ),
          h(
            'div',
            { style: { padding: 18, display: 'grid', gap: 12, fontSize: 13.5, lineHeight: 1.65, color: C.text } },
            h(
              'div',
              null,
              '最新版的 OI 学习台已经自动同步到你电脑里啦！本次升级包含教练服务后端更新，',
              h('strong', { style: { color: C.accent } }, '关闭并重新打开一次 DeepSeek Harness'),
              ' 就能完整生效。',
            ),
            h(
              'div',
              {
                style: {
                  padding: '10px 12px',
                  borderRadius: 9,
                  background: C.layer,
                  border: `1px solid ${C.border}`,
                  fontSize: 12.5,
                  color: C.sub,
                  display: 'grid',
                  gap: 4,
                },
              },
              h('div', null, '✅ 不会丢失当前的聊天记录、错题进度和任务单'),
              h('div', null, '✅ 现在不会强行把你踢出学习台，可以把手头这题做完再重启'),
            ),
            h(
              'div',
              { style: { display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 4 } },
              sync?.pluginUpdated
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'oi-btn',
                      onClick: () => {
                        setState({ showUpgradeRestartModal: false })
                        saveReloadReopenState(state.tab)
                        if (typeof window !== 'undefined' && typeof window.location?.reload === 'function') {
                          window.location.reload()
                        }
                      },
                    },
                    '先刷新界面并留在学习台',
                  )
                : null,
              h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn oi-btn-primary',
                  onClick: () => setState({ showUpgradeRestartModal: false }),
                },
                '知道了，继续学习（稍后重启）',
              ),
            ),
          ),
        ),
      )
    }

    function FeedbackModal({ modal, items }) {
      if (!modal) return null
      const busy = Boolean(modal.submitting || modal.verifyingId || modal.withdrawingId)
      const cats = [
        { id: 'feature', label: '🛠️ 功能建议' },
        { id: 'bug', label: '🐛 遇到问题' },
        { id: 'coach', label: '🤖 教练节奏' },
        { id: 'praise', label: '✨ 想保留/夸一夸' },
      ]
      const catNames = Object.fromEntries(cats.map((c) => [c.id, c.label]))
      const statusBadges = {
        new: { label: '📬 已收到', color: C.accent },
        adopted: { label: '✅ 已采纳', color: C.ok },
        replied: { label: '💬 已回复', color: C.warn },
        reviewed: { label: '💬 已查看', color: C.warn },
      }
      const cutoffMs = Date.now() - 90 * 24 * 3600 * 1000
      const list = Array.isArray(items)
        ? items.filter((it) => {
            const t = Date.parse(it?.ts || '')
            return !Number.isFinite(t) || t >= cutoffMs || Date.parse(lastFeedbackCheck(it)?.ts || '') >= cutoffMs
          })
        : []
      if (!state.data?.isWindows) {
        const needsReview = it => Number(lastFeedbackCheck(it)?.result === 'still_open')
        list.sort((a, b) => needsReview(b) - needsReview(a))
      }
      return h(
        'div',
        { className: 'oi-modal-bg', onClick: () => closeFeedbackModal() },
        h(
          'div',
          { className: 'oi-modal', style: { width: 'min(540px, 94vw)' }, onClick: (e) => e.stopPropagation() },
          h(
            'div',
            {
              style: {
                padding: '14px 20px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
              },
            },
            h('div', { style: { fontWeight: 800, fontSize: 15 } }, '💡 给爸爸和教练提建议'),
            h('button', { type: 'button', className: 'oi-btn oi-btn-ghost', onClick: () => closeFeedbackModal() }, '关闭'),
          ),
          h(
            'div',
            { style: { padding: 18, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 12, overflowY: 'auto', overflowX: 'hidden' } },
            modal.justSent
              ? h(
                  'div',
                  {
                    style: {
                      padding: '8px 12px',
                      borderRadius: 8,
                      border: `1px solid ${C.ok}`,
                      color: C.ok,
                      fontSize: 12.5,
                      fontWeight: 700,
                      background: C.layer,
                    },
                  },
                  '✅ 已发给爸爸！可以继续写下一条建议，或点右上角「关闭」。',
                )
              : null,
            h(
              'div',
              { style: { fontSize: 13, color: C.sub, lineHeight: 1.5 } },
              '用着哪里不顺手、希望加什么功能，或觉得教练哪里讲得太快/太慢，都可以直接写下来——合理的好点子很快就会改上来看得见！',
            ),
            h(
              'div',
              { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
              ...cats.map((c) =>
                h(
                  'button',
                  {
                    key: c.id,
                    type: 'button',
                    className: `oi-chip ${modal.category === c.id ? 'oi-chip-active' : ''}`,
                    onClick: () => setState({ feedbackModal: { ...modal, category: c.id } }),
                  },
                  c.label,
                ),
              ),
            ),
            h('textarea', {
              className: 'oi-textarea',
              style: {
                width: '100%',
                maxWidth: '100%',
                boxSizing: 'border-box',
                minHeight: 88,
                border: `1px solid ${C.border}`,
                borderRadius: 10,
                padding: '10px 12px',
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
              },
              maxLength: 600,
              placeholder: '说说哪里不顺手、想要什么新功能，或希望教练怎么讲…（Ctrl/Cmd + Enter 发送）',
              value: modal.text || '',
              onChange: (e) => setState({ feedbackModal: { ...modal, text: e.target.value } }),
              onKeyDown: (e) => {
                if (handleTextareaSelectAll(e)) return
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault()
                  void submitStudentFeedback()
                }
              },
            }),
            h(
              'div',
              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 } },
              h('span', { style: { fontSize: 12, color: C.sub } }, `${String(modal.text || '').trim().length}/600 字 · 发送后自动同步给爸爸`),
              h(
                'button',
                {
                  type: 'button',
                  className: 'oi-btn oi-btn-primary',
                  disabled: busy || !String(modal.text || '').trim(),
                  onClick: () => void submitStudentFeedback(),
                },
                modal.submitting ? '发送中…' : '📨 发给爸爸',
              ),
            ),
            list.length > 0
              ? h(
                  'div',
                  { style: { borderTop: `1px solid ${C.border}`, paddingTop: 12, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 8, minWidth: 0 } },
                  h('div', { style: { fontSize: 12.5, fontWeight: 700, color: C.sub } }, `我提过的建议（近 3 个月共 ${list.length} 条）`),
                  ...list.map((it) => {
                    const sb = statusBadges[it.status] || statusBadges.new
                    const check = lastFeedbackCheck(it)
                    return h(
                      'div',
                      {
                        key: it.id,
                        style: {
                          padding: '8px 10px',
                          borderRadius: 8,
                          border: `1px solid ${C.border}`,
                          background: C.layer,
                          display: 'grid',
                          gridTemplateColumns: 'minmax(0, 1fr)',
                          gap: 4,
                          fontSize: 12.5,
                          minWidth: 0,
                        },
                      },
                      h(
                        'div',
                        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap', minWidth: 0 } },
                        h('span', { style: { fontSize: 11.5, color: C.sub } }, `${catNames[it.category] || '💡 建议'} · ${String(it.ts || '').slice(0, 10)}`),
                        h(
                          'div',
                          { style: { display: 'flex', alignItems: 'center', gap: 6 } },
                          it.status === 'new'
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'oi-btn oi-btn-ghost',
                                  style: { fontSize: 11, padding: '1px 7px', color: C.err },
                                  disabled: busy,
                                  onClick: () => void withdrawStudentFeedback(it.id),
                                },
                                modal.withdrawingId === it.id ? '撤回中…' : '撤回',
                              )
                            : null,
                          h('span', { className: 'oi-pill', style: { fontSize: 11, color: sb.color, borderColor: sb.color } }, sb.label),
                        ),
                      ),
                      h(
                        'div',
                        { style: { color: C.text, lineHeight: 1.5, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', wordBreak: 'break-word', minWidth: 0 } },
                        it.text,
                      ),
                      it.reply
                        ? h(
                            'div',
                            {
                              style: {
                                fontSize: 12,
                                lineHeight: 1.5,
                                color: C.ok,
                                paddingTop: 4,
                                borderTop: `1px dashed ${C.border}`,
                                overflowWrap: 'anywhere',
                                wordBreak: 'break-word',
                                minWidth: 0,
                              },
                            },
                            `👨 爸爸回复：${it.reply}`,
                          )
                        : null,
                      ['adopted', 'replied', 'reviewed'].includes(it.status)
                        ? h(
                            'div',
                            { style: { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6, paddingTop: 4 } },
                            h('span', {
                              style: { fontSize: 12, color: check?.result === 'still_open' ? C.warn : C.sub },
                              role: 'status',
                            }, modal.verifyingId === it.id
                              ? '正在保存…'
                              : check
                                ? `${String(check.ts || '').slice(0, 10)} · v${check.version} · ${check.result === 'resolved' ? '已解决' : '还有问题'}`
                                : '试过了吗？'),
                            ...[['resolved', '解决了'], ['still_open', '还有问题']].map(([result, label]) =>
                              h('button', {
                                key: result,
                                type: 'button',
                                className: check?.result === result ? 'oi-chip oi-chip-active' : 'oi-chip',
                                'aria-pressed': check?.result === result,
                                disabled: busy || (check?.result === result && check.version === APP_VERSION),
                                onClick: () => verifyStudentFeedback(it.id, result),
                              }, label)),
                            modal.verifyError?.id === it.id
                              ? h('span', { role: 'alert', style: { color: C.err } }, `复验保存失败，请重试。${modal.verifyError.text}`)
                              : null,
                          )
                        : null,
                    )
                  }),
                )
              : null,
          ),
        ),
      )
    }

    function DailyModelingModal({ open, dmData, recMap }) {
      if (!open || !dmData) return null
      const stages = Array.isArray(dmData.stages) ? dmData.stages : []
      const items = (Array.isArray(dmData.items) ? dmData.items : []).map((it) => {
        const rec = recMap?.[it.id]
        return rec?.status ? { ...it, status: rec.status, date: rec.date || it.date } : it
      })
      const passedCnt = items.filter((x) => x.status === 'passed').length
      return h(
        'div',
        { className: 'oi-modal-bg', onClick: () => setState({ dailyModelingModal: false }) },
        h(
          'div',
          { className: 'oi-modal', style: { width: 'min(740px, 95vw)' }, onClick: (e) => e.stopPropagation() },
          h(
            'div',
            {
              style: {
                padding: '14px 20px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
              },
            },
            h('div', { style: { fontWeight: 800, fontSize: 15 } }, `⏱️ 每日 5 分钟无代码建模阶梯（已过 ${passedCnt} / ${items.length} 关）`),
            h('button', { type: 'button', className: 'oi-btn oi-btn-ghost', onClick: () => setState({ dailyModelingModal: false }) }, '关闭'),
          ),
          h(
            'div',
            { style: { padding: 18, display: 'grid', gap: 14, overflowY: 'auto' } },
            h(
              'div',
              { style: { fontSize: 12.5, color: C.sub, lineHeight: 1.55 } },
              '只用演草纸推算式，不写代码！每关必须先报出「具体数值/算式 + 1 句理由」，再答对教练追问的「防蒙陷阱题」才自动点亮星星 ⭐；满 5 分钟卡住随时点留白，绝不硬塞答案。',
            ),
            ...stages.map((sg) => {
              const sgItems = items.filter((it) => it.stage === sg.id)
              return h(
                'div',
                { key: sg.id, style: { display: 'grid', gap: 8 } },
                h('div', { style: { fontWeight: 800, fontSize: 13.5, color: C.accent } }, sg.label),
                ...sgItems.map((it) => {
                  const isPass = it.status === 'passed'
                  const isPause = it.status === 'paused'
                  return h(
                    'div',
                    {
                      key: it.id,
                      style: {
                        padding: '10px 12px',
                        borderRadius: 10,
                        border: `1px solid ${isPass ? C.ok : isPause ? C.warn : C.border}`,
                        background: C.base,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 8,
                      },
                    },
                    h(
                      'div',
                      { style: { display: 'grid', gap: 3, flex: '1 1 320px' } },
                      h(
                        'div',
                        { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                        h('span', { className: 'oi-pill', style: { color: isPass ? C.ok : isPause ? C.warn : C.sub, borderColor: isPass ? C.ok : isPause ? C.warn : C.border, fontWeight: 700 } }, isPass ? '⭐ 已过关' : isPause ? '⏸️ 先留白' : `Day ${it.day}`),
                        h('span', { style: { fontWeight: 700, fontSize: 13.5, color: C.text } }, it.title),
                      ),
                      h('div', { style: { fontSize: 12, color: C.sub, lineHeight: 1.45 } }, it.prompt.slice(0, 72) + (it.prompt.length > 72 ? '…' : '')),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: isPass ? 'oi-btn' : 'oi-btn oi-btn-primary',
                        style: { padding: '5px 11px', fontSize: 12 },
                        onClick: () => launchDailyModelingCard(it),
                      },
                      isPass ? '🔄 再练一次' : isPause ? '▶ 继续挑战' : '✏️ 开始 5 分钟打卡',
                    ),
                  )
                }),
              )
            }),
          ),
        ),
      )
    }

    const GESP8_BLIND_PACKS = [
      {
        id: 'oop',
        title: '盲区 ① · C++ 类、继承与虚函数多态',
        badge: '稳拿 6~8 分语法送分题',
        summary: '平时打算法赛只写全局数组和 struct，考八级客观题前必须把 class 权限、构造析构顺序与 virtual 多态这 6 个固定考点一次焊牢！',
        questions: [
          {
            id: 'oop-1',
            q: '在 C++ 中定义 class Box { int x; }; 与 struct Node { int x; }; 时，如果不写访问修饰符，x 的默认访问权限分别是？',
            options: ['A. 都是 private', 'B. class 默认 private，struct 默认 public', 'C. class 默认 public，struct 默认 private'],
            ans: 1,
            explain: 'C++ 唯一核心区别：class 不写标签默认全是 private（类外不能直接点出来），而 struct 默认全是 public！',
          },
          {
            id: 'oop-2',
            q: '派生类 Derived 继承自基类 Base。创建一个 Derived 对象并在作用域结束销毁时，构造函数与析构函数的调用顺序是？',
            options: [
              'A. 构造：先 Base 后 Derived；析构：先 ~Derived 后 ~Base',
              'B. 构造：先 Derived 后 Base；析构：先 ~Base 后 ~Derived',
              'C. 构造和析构都是先 Base 后 Derived',
            ],
            ans: 0,
            explain: '口诀「穿衣先穿里面（先父后子），脱衣先脱外面（先子后父）」：先有地基 Base 才能盖楼 Derived，拆楼时反过来先拆顶楼 ~Derived 再拆地基 ~Base！',
          },
          {
            id: 'oop-3',
            q: '若 class Son : public Dad，Dad 里有 protected int money; 和 private int secret;，在 Son 的成员函数内部能直接读写哪个变量？',
            options: ['A. money 和 secret 都能直接读写', 'B. 只能直接读写 protected 的 money，不能直接碰 private 的 secret', 'C. 两个都不能直接读写'],
            ans: 1,
            explain: 'protected 叫「传家宝」——外部路人不能碰，但亲儿子（派生类内部）可以直接用；private 是「私房钱」，连亲儿子也不能直接访问！',
          },
          {
            id: 'oop-4',
            q: '基类 Animal 有 virtual void cry() { cout << 1; }，子类 Cat 重写 void cry() { cout << 2; }。执行 Animal* p = new Cat(); p->cry(); 会输出什么？',
            options: ['A. 输出 1（看指针类型 Animal*）', 'B. 输出 2（加了 virtual 触发动态多态，看真实对象 Cat）', 'C. 编译报错'],
            ans: 1,
            explain: '基类函数加了 virtual 就像装了「自动识别雷达」：哪怕用父类指针指着，运行时也会认出底下其实是只真猫（Cat），输出 2！若没写 virtual 才会输出 1。',
          },
          {
            id: 'oop-5',
            q: '【高频判断题】在多态继承体系中，关于「虚构造函数」与「虚析构函数」，哪句话是正确的？',
            options: [
              'A. 构造函数可以是 virtual，析构函数不能是 virtual',
              'B. 构造函数绝不能是 virtual，而多态基类的析构函数应该声明为 virtual',
              'C. 构造函数和析构函数都可以声明为 virtual',
            ],
            ans: 1,
            explain: 'delete 父类指针时，若基类析构不是 virtual，就只会调父类析构而漏掉子类析构造成内存泄漏！反过来，构造时对象还没诞生、虚函数表还没建好，所以构造函数绝不能是 virtual！',
          },
          {
            id: 'oop-6',
            q: '类中包含纯虚函数 virtual double area() = 0; 时，这个类叫「抽象类」。下面哪个操作是非法（会编译报错）的？',
            options: ['A. 定义指向该抽象类的指针 Shape* p;', 'B. 直接创建该抽象类的对象 Shape s;', 'C. 子类 Circle 实现 area() 后创建 Circle c;'],
            ans: 1,
            explain: '纯虚函数 = 0 说明「图纸还没画完」，不能直接造出实体对象 Shape s；但可以定义指针 Shape* p 指向已经实现好 area() 的子类对象！',
          },
        ],
      },
      {
        id: 'combo',
        title: '盲区 ② · 排列组合、圆排列与杨辉三角',
        badge: '决胜 10~12 分计数大户',
        summary: '对标 2025~2026 真题最高频计数题：从 0 编号的杨辉三角、整除三位数、圆桌捆绑法、二项式系数与正难则反概率！',
        questions: [
          {
            id: 'cb-1',
            q: '【真题原味坑】杨辉三角中，行号和列号均从 0 开始计数（第 0 行只有 1 个数 1），那么第 6 行第 2 个数是多少？',
            options: ['A. 10', 'B. 15', 'C. 20'],
            ans: 1,
            explain: '从 0 开始数时，第 n 行第 m 列直接对应组合数 C(n, m)！所以第 6 行第 2 列就是 C(6, 2) = (6×5) ÷ (2×1) = 15（若误减 1 算成 C(5,1)=5 或 C(6,1)=6 就掉坑啦）！',
          },
          {
            id: 'cb-2',
            q: '用数字 0、1、2、3 组成「没有重复数字」且「能被 3 整除」的三位数，一共有多少个？',
            options: ['A. 10 个', 'B. 12 个', 'C. 18 个'],
            ans: 0,
            explain: '能被 3 整除看各位数字之和！四个数里选 3 个和是 3 的倍数只有两组：{0,1,2}（和=3）与 {1,2,3}（和=6）。{1,2,3} 随便排有 3×2×1 = 6 个；{0,1,2} 百位不能放 0，百位 2 种×十位 2 种×个位 1 种 = 4 个。合计 6 + 4 = 10 个！',
          },
          {
            id: 'cb-3',
            q: '5 个人围着圆桌坐一圈（座位不编号，整体旋转后一样算同一种坐法，但区分顺逆时针），要求甲和乙必须相邻，共有几种坐法？',
            options: ['A. 12 种', 'B. 24 种', 'C. 48 种'],
            ans: 0,
            explain: '两步秒杀：① 把甲乙绑成一个「双人包」，和另外 3 人共 4 个单位围圆桌：固定 1 个单位当参照物，剩下 3 个全排列有 (4-1)! = 6 种；② 包内甲左乙右或乙左甲右有 2 种，共 6 × 2 = 12 种！',
          },
          {
            id: 'cb-4',
            q: '二项式 (2x - 1)⁴ 展开合并同类项后，x² 项的系数是多少？',
            options: ['A. 6', 'B. -24', 'C. 24'],
            ans: 2,
            explain: '4 个括号里选 2 个贡献 2x、剩下 2 个贡献 -1：选括号有 C(4, 2) = 6 种，每个乘积是 (2x)² × (-1)² = 4x² × 1 = 4x²，合起来 6 × 4 = 24！别漏乘 2²！',
          },
          {
            id: 'cb-5',
            q: '把 7 个完全相同的苹果分给 3 个小朋友，要求每个小朋友至少分到 1 个，共有多少种分法？',
            options: ['A. 15 种', 'B. 21 种', 'C. 36 种'],
            ans: 0,
            explain: '经典「隔板法」：7 个苹果排一排，中间有 7 - 1 = 6 个空隙；往 6 个空隙里插 2 块板子就能分成非空的三份，所以是 C(6, 2) = 6×5÷2 = 15 种！',
          },
          {
            id: 'cb-6',
            q: '袋中有 3 个红球、2 个白球，从中随机一次摸出 2 个球，「至少摸到 1 个红球」的概率是？',
            options: ['A. 3/5', 'B. 7/10', 'C. 9/10'],
            ans: 2,
            explain: '遇到「至少 1 个」立刻想「正难则反（总概率减一个都没有）」！5 个球摸 2 个共 C(5,2) = 10 种等可能结果，2 个全是白球只有 C(2,2) = 1 种，所以概率是 1 - 1/10 = 9/10！',
          },
          {
            id: 'cb-7',
            q: '【复盘加练】7 个人围着圆桌坐一圈（座位不编号，整体旋转相同算同一种坐法，但区分顺逆时针），要求甲和乙必须相邻，共有几种坐法？',
            options: ['A. 120 种', 'B. 240 种', 'C. 720 种'],
            ans: 1,
            explain: '先把甲乙捆成一个「乐乐块」，桌上共剩 6 个东西；把「乐乐块」钉死在 12 点钟不动（千万别忘了圆排列要减 1！），剩下 5 个空位全排列有 5! = 120 种，再乘上甲乙内部左右互换 2 种，共 120 × 2 = 240 种！',
          },
        ],
      },
      {
        id: 'graph',
        title: '盲区 ③ · 最短路、生成树、倍增与树遍历坑',
        badge: '专治判断题概念翻车',
        summary: '八级判断题最爱设文字陷阱：负权边、最小生成树唯一性、哈夫曼合并果子、先中后序还原二叉树一次排雷！',
        questions: [
          {
            id: 'gr-1',
            q: '【高频判断】「只要有向图中不存在负权环，使用堆优化 Dijkstra 算法就一定能求出正确的单源最短路径」——这句话对吗？',
            options: ['A. 正确', 'B. 错误（只要有负权边，Dijkstra 就可能算错，哪怕没有负环！）'],
            ans: 1,
            explain: '造个 3 点极小反例：1→2 权 5，1→3 权 6，3→2 权 -3。Dijkstra 先弹出距离 5 的 2 号点锁死，结果绕道 1→3→2 总长其实只要 6 - 3 = 3！有负权边必须用 Bellman-Ford / SPFA。',
          },
          {
            id: 'gr-2',
            q: '【高频判断】「若连通无向图中存在多条权值相同的边，则该图的最小生成树一定不唯一」——这句话对吗？',
            options: ['A. 正确', 'B. 错误（就算边权全部相同，只要原图本身就是一棵树，最小生成树依然唯一！）'],
            ans: 1,
            explain: '反例一秒证伪：3 个点连成一条线 1—2—3，两条边权都是 5。要让 3 个点连通这两条边全得选，只有唯一这 1 棵生成树！反过来「最小生成树不唯一 → 必有相同权值边」才是对的。',
          },
          {
            id: 'gr-3',
            q: '4 堆石子数量分别为 1、2、4、5，每次可以选「任意两堆」合并，代价为两堆石子数之和。合为一堆的最小总代价是多少？',
            options: ['A. 22', 'B. 24', 'C. 27'],
            ans: 0,
            explain: '任意两堆可合 = 哈夫曼树贪心（每次挑最小的两堆合）：① 1+2=3（代价3，剩 3,4,5）→ ② 3+4=7（代价7，剩 5,7）→ ③ 5+7=12（代价12）。总代价 3 + 7 + 12 = 22！（注意：若限定只能合相邻两堆才是区间 DP！）',
          },
          {
            id: 'gr-4',
            q: '某二叉树的先序遍历为 A B D E C F，中序遍历为 D B E A F C，则它的后序遍历序列是？',
            options: ['A. D E B F C A', 'B. D B E F C A', 'C. D E B C F A'],
            ans: 0,
            explain: '先序第一个字母 A 必是整棵树的根（后序最后一个必是 A）；去中序里找 A，左边 D B E 是左子树，右边 F C 是右子树；递归按「左右根」拼出左子树 D E B、右子树 F C，总后序就是 D E B F C A！',
          },
          {
            id: 'gr-5',
            q: '对于点数 V = 2000、边数 E ≈ 200万 的稠密无向图求最小生成树，对比朴素 Prim 算法 O(V²) 与 Kruskal 算法 O(E log E)，哪个更优？',
            options: ['A. 朴素 Prim 更优（约 400 万次操作，不需存 200 万条边排序）', 'B. Kruskal 更优'],
            ans: 0,
            explain: '口诀「稀疏图用 Kruskal（并查集 + 边排序），稠密图用朴素 Prim O(V²)」：V=2000 时 V² 才 400 万，而 200 万条边排序 E log E 要四千多万次！',
          },
          {
            id: 'gr-6',
            q: '树上倍增数组 fa[u][k] 记录从节点 u 往上跳 2^k 步到达的祖先。想从 u 往上精确跳 11 步，需要依次使用哪几个 k？',
            options: ['A. k = 3, 1, 0（因为 11 = 8 + 2 + 1 = 2³ + 2¹ + 2⁰）', 'B. k = 3, 2（8 + 4 = 12）', 'C. 只能一步步跳 11 次'],
            ans: 0,
            explain: '任意正整数都能唯一拆成二进制 2 的幂之和：11 = 8 + 2 + 1，所以只需跳 2³、2¹、2⁰ 三步就能走完 11 步，查询复杂度从 O(N) 降为 O(log N)！',
          },
          {
            id: 'gr-7',
            q: '【复盘加练】下列排序算法中，全部都是「不稳定排序」（相同大小的数排完后原本的前后顺序可能被打乱）的是哪一组？',
            options: ['A. 归并排序、冒泡排序、插入排序', 'B. 堆排序、快速排序、选择排序', 'C. 堆排序、归并排序、计数排序'],
            ans: 1,
            explain: '拿 [2ₐ, 2ᵦ, 1] 跑一遍堆排序：堆顶 2ₐ 直接和队尾 1 隔空交换，结果变成 [1, 2ᵦ, 2ₐ]，顺序翻了！记住口诀「隔空交换不讲武德：堆排、快排、选择、希尔全都不稳定」，而归并/冒泡/插入是稳定的！',
          },
        ],
      },
      {
        id: 'geom',
        title: '盲区 ④ · 初等代数几何与递推复杂度速算',
        badge: '补齐最后 6 分超纲公式',
        summary: '八级大纲明确要求的平面几何（距离、海伦公式、圆扇形、叉积）与分治递推式复杂度，记住具体算例就绝不丢分！',
        questions: [
          {
            id: 'gm-1',
            q: '归并排序把长度为 N 的区间分成两半分别递归，再用线性时间合并，递推式 T(N) = 2T(N/2) + O(N)，它的总时间复杂度是？',
            options: ['A. O(N)', 'B. O(N log N)', 'C. O(N²)'],
            ans: 1,
            explain: '画递归树：每次对半砍一共有 log₂N 层；第 0 层干 N 活，第 1 层 2 个 N/2 合起来还是干 N 活……每层总账都是 N，乘上层数就是 O(N log N)！（若合并只花 O(1)，即 T(N)=2T(N/2)+1，总复杂度才是 O(N)）。',
          },
          {
            id: 'gm-2',
            q: '已知三角形三边长分别为 3、4、5（半周长 p = (3+4+5)÷2 = 6），用海伦公式 S = √(p(p-a)(p-b)(p-c)) 求面积：',
            options: ['A. 6', 'B. 10', 'C. 12'],
            ans: 0,
            explain: '代入公式：p=6，p-a=3，p-b=2，p-c=1，乘积 6×3×2×1 = 36，开根号 √36 = 6（正好和直角三角形 3×4÷2 = 6 对上！遇到非直角一般三角形全靠海伦公式）！',
          },
          {
            id: 'gm-3',
            q: '平面直角坐标系中，点 A(-1, 2) 与点 B(3, -1) 之间的欧氏（直线）距离是多少？',
            options: ['A. 5', 'B. 7', 'C. 25'],
            ans: 0,
            explain: '横坐标差 |3 - (-1)| = 4，纵坐标差 |-1 - 2| = 3，勾股定理 √(4² + 3²) = √25 = 5！（写代码给边长排序时，尽量先存距离平方 d² = dx*dx + dy*dy 防浮点误差）。',
          },
          {
            id: 'gm-4',
            q: '【真题代数巧算】若实数满足 x + y = 9，x - y = 3，则 x × y 的值为？',
            options: ['A. 15', 'B. 18', 'C. 21'],
            ans: 1,
            explain: '两式相加得 2x = 12 → x = 6，代回得 y = 3，所以 x × y = 18！（也可以用完全平方差：(x+y)² - (x-y)² = 4xy → (81 - 9) ÷ 4 = 18）。',
          },
          {
            id: 'gm-5',
            q: '半径为 6 的圆中，圆心角为 120° 的扇形面积是多少？',
            options: ['A. 6π', 'B. 12π', 'C. 24π'],
            ans: 1,
            explain: '整圆面积 πr² = 36π；120° 占整圈 360° 的 120/360 = 1/3，所以扇形面积 = 36π × 1/3 = 12π！',
          },
          {
            id: 'gm-6',
            q: '从原点出发的两个二维向量 u = (3, 0) 与 v = (3, 4)，计算二维叉积 u × v = x₁y₂ - y₁x₂ = 3×4 - 0×3 = 12 > 0，几何意义是？',
            options: ['A. v 在 u 的逆时针方向，且以 u, v 为邻边的平行四边形面积为 12', 'B. u 与 v 互相垂直', 'C. v 在 u 的顺时针方向'],
            ans: 0,
            explain: '二维叉积符号判转向（>0 逆时针左拐，<0 顺时针右拐，=0 共线），绝对值正好等于两向量张成的平行四边形面积（除以 2 就是三角形面积 = 6）！',
          },
          {
            id: 'gm-7',
            q: '【复盘加练】把 O(n²)、O(log n)、O(n log n)、O(n) 按「渐近增长速度从慢到快」排列，正确的是？',
            options: ['A. O(n²) < O(n log n) < O(n) < O(log n)', 'B. O(log n) < O(n) < O(n log n) < O(n²)', 'C. O(log n) < O(n log n) < O(n) < O(n²)'],
            ans: 1,
            explain: '「增长速度」看的是操作次数随 n 变大涨得多快，不是程序跑得多慢！代 n = 1024 秒比：log n = 10，n = 1024，n log n = 10240，n² ≈ 100万，从小到大就是从慢到快！',
          },
        ],
      },
    ]

    const GESP8_TEMPLATE_PACKS = [
      {
        id: 'dijkstra',
        title: '模板 ① · 堆优化 Dijkstra 最短路（C++14 安全版）',
        badge: 'P0 头号高频（已过样题：小杨的旅游）',
        skeleton: 'typedef pair<long long, int> PLI;\npriority_queue<PLI, vector<PLI>, greater<PLI>> pq;\nfill(dist, dist + n + 1, (long long)1e18);\ndist[s] = 0; pq.push(make_pair(0LL, s));\nwhile (!pq.empty()) {\n  long long d = pq.top().first; int u = pq.top().second; pq.pop();\n  if (d > dist[u]) continue; // 必写防重入队退化！\n  for (auto &e : adj[u]) {\n    int v = e.first; long long w = e.second;\n    if (dist[u] + w < dist[v]) pq.push(make_pair(dist[v] = dist[u] + w, v));\n  }\n}',
        questions: [
          {
            id: 'tpl-dij-1',
            q: 'C++ STL 的 priority_queue<pair<long long, int>> 如果不传第 3 个模板参数 greater<...>，默认先弹出谁？',
            options: ['A. 默认是大根堆（先弹出距离最大的点，导致最短路逻辑错乱/超时！）', 'B. 默认就是小根堆'],
            ans: 0,
            explain: 'STL priority_queue 默认是大根堆！写 Dijkstra 必须配 vector<PLI>, greater<PLI> 变成小根堆（且考场严禁写 C++17 的 auto [d, u]，用 pq.top().first / second 100% 兼容 C++11/14 零 CE）！',
          },
          {
            id: 'tpl-dij-2',
            q: '弹出队头拿到 d = pq.top().first 与 u = pq.top().second 后，如果漏写了 if (d > dist[u]) continue;（也没有开 vis[u] 数组），遇到稠密构造图会发生什么？',
            options: ['A. 答案不受影响，速度也一样快', 'B. 同一个点过期的旧记录会反复扫出边，复杂度退化直接 TLE！'],
            ans: 1,
            explain: '每次更新更短距离都会往堆里塞一条新记录，堆里留着的旧大距离弹出来时必须立刻 continue 扔掉，否则白跑无数遍邻接表！',
          },
          {
            id: 'tpl-dij-3',
            q: '当点数 N = 10⁵、单条边权最大 10⁹ 时，最短路最大值可达 10¹⁴。初始化无穷大 INF 写成 0x3f3f3f3f（约 10⁹）会发生什么？',
            options: ['A. 正常通过', 'B. 真最短路超过 10⁹ 的点全被误判为不可达或算错，必须用 long long + 1e18！'],
            ans: 1,
            explain: '0x3f3f3f3f 只有约 1.06×10⁹，装不下超过 10⁹ 的路径和！开 long long 时 INF 一律设 1e18（或 LLONG_MAX / 4 防加法溢出）！',
          },
        ],
      },
      {
        id: 'kruskal',
        title: '模板 ② · Kruskal 最小生成树 + 并查集',
        badge: 'P0 二号高频（图上连通与选边基石）',
        skeleton: 'int find(int x) { return fa[x] == x ? x : fa[x] = find(fa[x]); }\nsort(edges.begin(), edges.end()); // 按边权从小到大\nlong long ans = 0; int cnt = 0;\nfor (auto &e : edges) {\n  int u = find(e.u), v = find(e.v);\n  if (u != v) { fa[u] = v; ans += e.w; if (++cnt == n - 1) break; }\n}',
        questions: [
          {
            id: 'tpl-mst-1',
            q: '并查集 find 函数里，写 fa[x] == x ? x : find(fa[x]) 漏掉了「fa[x] =」路径压缩，最坏单次查询复杂度会变成多少？',
            options: ['A. 依然是 O(log N)', 'B. 退化成一条长链 O(N)，M 次查询变 O(NM) 直接 TLE！'],
            ans: 1,
            explain: '加上 fa[x] = find(fa[x]) 只需多敲 6 个字符，就能把整条链直接挂到根节点底下，复杂度瞬间压到近乎常数！且别忘了主函数开头先跑 iota(fa+1, fa+n+1, 1) 初始化！',
          },
          {
            id: 'tpl-mst-2',
            q: 'N 个点的图跑完 Kruskal 循环后，如何判断原图不连通（不存在生成树，应输出 -1 或 impossible）？',
            options: ['A. 看 ans 是否等于 0', 'B. 看成功合并选入的边数 cnt 是否严格小于 N - 1'],
            ans: 1,
            explain: '边权可能为 0 所以不能看 ans==0！任何 N 个点的连通树必然恰好有 N - 1 条边，cnt < N - 1 是判不连通的唯一铁律（特判 N == 1 时需要 0 条边）！',
          },
          {
            id: 'tpl-mst-3',
            q: '在平面上有 N = 2000 个坐标点，任意两点间都能拉电线（完全图），存边的数组或 vector 容量大约会有多少条边？',
            options: ['A. 约 2,000 条', 'B. N×(N-1)/2 ≈ 200 万条（开静态数组只开 2005 会当场越界 RE！）'],
            ans: 1,
            explain: '点对数量是平方级！N = 2000 时有近 200 万条边，要么用 vector<Edge> edges; edges.reserve(n*(n-1)/2); 要么数组开到 2000005！',
          },
        ],
      },
      {
        id: 'lca',
        title: '模板 ③ · 树上倍增 LCA（最近公共祖先）',
        badge: '八级树论基石（割裂/工作沟通/树上距离）',
        skeleton: 'int lca(int u, int v) {\n  if (dep[u] < dep[v]) swap(u, v);\n  for (int k = 19; k >= 0; k--)\n    if (dep[u] - (1 << k) >= dep[v]) u = fa[u][k];\n  if (u == v) return u; // 必写！\n  for (int k = 19; k >= 0; k--)\n    if (fa[u][k] != fa[v][k]) u = fa[u][k], v = fa[v][k];\n  return fa[u][0];\n}',
        questions: [
          {
            id: 'tpl-lca-1',
            q: '把较深的 u 往上跳到和 v 同一层后，如果漏写了 if (u == v) return u; 直接往下跑双点齐跳再返回 fa[u][0]，会错在哪种情况？',
            options: ['A. v 恰好本来就是 u 的祖先时，会多往上返一层变成 v 的父节点！', 'B. 所有情况都会死循环'],
            ans: 0,
            explain: '当 v 本身就是 u 的老祖宗时，对齐深度后 u 和 v 已经重合在正确答案上了！如果不立刻 return u，最后 return fa[u][0] 就会冤枉地跳到老祖宗头顶上去！',
          },
          {
            id: 'tpl-lca-2',
            q: '第二个循环双点齐跳时，条件为什么必须写 fa[u][k] != fa[v][k]（不等才跳），而不能写 ==？',
            options: ['A. 因为相等时可能跳过头到了 LCA 的更上方祖先，不等才跳能精准停在 LCA 的正下方一层！', 'B. 写 == 也能找到最近的公共祖先'],
            ans: 0,
            explain: '根节点也是公共祖先但不是「最近」的！从大步往小步试，只要跳上去还不撞车就放心跳，循环结束时 u 和 v 必定肩并肩站在 LCA 的紧挨下一层，此时 fa[u][0] 就是 LCA！',
          },
          {
            id: 'tpl-lca-3',
            q: '求树上任意两点 u, v 之间的路径长度（边权和 dist[u] 为根到 u 的距离），公式是什么？',
            options: ['A. dist[u] + dist[v] - dist[lca(u, v)]', 'B. dist[u] + dist[v] - 2 * dist[lca(u, v)]'],
            ans: 1,
            explain: '根到 lca 那一段路在 dist[u] 里算了一次、在 dist[v] 里又算了一次，一共多算了 2 次，所以必须减掉 2 * dist[lca]！',
          },
        ],
      },
      {
        id: 'comb',
        title: '模板 ④ · 快速幂 + 费马小定理逆元求 C(n, m)',
        badge: '压轴计数必背（已过真题：奖品分配/手套配对）',
        skeleton: 'long long qpow(long long a, long long b) {\n  long long res = 1; a %= MOD;\n  for (; b > 0; b >>= 1) {\n    if (b & 1) res = res * a % MOD;\n    a = a * a % MOD;\n  }\n  return res;\n}\nlong long C(int n, int m) {\n  if (m < 0 || m > n) return 0;\n  return fac[n] * invFac[m] % MOD * invFac[n - m] % MOD;\n}',
        questions: [
          {
            id: 'tpl-cb-1',
            q: '当模数 MOD = 998244353 或 10⁹+7（质数）时，算组合数除以 m! 能不能写 (fac[n] / fac[m]) % MOD？',
            options: ['A. 不能！取模不能直接做整数除法，必须乘以 fac[m] 的逆元 qpow(fac[m], MOD - 2) % MOD', 'B. 可以直接先除再取模'],
            ans: 0,
            explain: 'fac[n] 早就取过模了，直接除根本除不尽还会算错！质数模下由费马小定理，除以 x 等价于乘以 x^(MOD - 2) % MOD！',
          },
          {
            id: 'tpl-cb-2',
            q: '预处理阶乘数组 fac[0..N] 时，fac[0] 应该设为多少？且如果题目询问 C(3, 5)（m > n），C 函数该返回多少？',
            options: ['A. fac[0] = 0，C(3, 5) 返回 1', 'B. fac[0] = 1（0 的阶乘为 1），m > n 时返回 0'],
            ans: 1,
            explain: '如果误设 fac[0] = 0，后面所有 fac[i] = fac[i-1] * i 乘出来全变 0 了！而从 3 个物品里选 5 个显然有 0 种选法，m < 0 || m > n 必须特判 return 0！',
          },
          {
            id: 'tpl-cb-3',
            q: '若数组 fac[] 类型写成了 int 而不是 long long，写 fac[n] * invFac[m] % MOD * invFac[n - m] % MOD 怎样防溢出？',
            options: ['A. 最后结果赋给 long long 就行', 'B. 每次乘法最前面必须加 1LL *（或直接把 fac/invFac 数组定义为 long long）'],
            ans: 1,
            explain: '两个 10⁹ 级别的 int 相乘在取模前就已经爆 int 变负数了！最省心的习惯：计数题阶乘与逆元数组一律直接开 long long！',
          },
        ],
      },
    ]

    const CLIENT_ARCHETYPE_META = {
      A: { badge: '⚡ A型·套模板直通', order: 1 },
      B: { badge: '🪜 B型·子任务原位升级', order: 2 },
      C: { badge: '🔍 C型·画小图找规律', order: 3 },
    }

    const CLIENT_GESP8_PROG = [
      { pid: '787', luoguPid: 'P10288', session: '样题', title: '小杨的旅游', quadrant: 'shortest_path', tier: 'baseline', week: '已过', archetype: 'A', tag: '最短路 + LCA' },
      { pid: '1504', luoguPid: 'P14923', session: '2025.12', title: '猫和老鼠', quadrant: 'shortest_path', tier: 'p0', week: 'W1', archetype: 'A', tag: '最短路建模' },
      { pid: '798', luoguPid: 'P11966', session: '2025.03', title: '上学', quadrant: 'shortest_path', tier: 'p0', week: 'W1', archetype: 'A', tag: '单源最短路' },
      { pid: '2700', luoguPid: 'P17462', session: '2026.09', title: '末班车', quadrant: 'shortest_path', tier: 'p0', week: 'W1', archetype: 'A', tag: '逆向时序最短路' },
      { pid: '1801', luoguPid: 'P15805', session: '2026.03', title: '子图最短路', quadrant: 'shortest_path', tier: 'mock', mockId: 'mock-202603', week: 'W3模考', archetype: 'B', tag: '枚举 + 最短路' },
      { pid: '1345', luoguPid: 'P14080', session: '2025.09', title: '最小生成树', quadrant: 'mst_dsu', tier: 'p0', week: 'W2', archetype: 'B', tag: 'MST + 树上倍增' },
      { pid: '2699', luoguPid: 'P17461', session: '2026.09', title: '生成树计数', quadrant: 'mst_dsu', tier: 'p0', week: 'W2', archetype: 'C', tag: '连通块 + 乘法原理' },
      { pid: '797', luoguPid: 'P11380', session: '2024.12', title: '排队', quadrant: 'mst_dsu', tier: 'p0', week: 'W2', archetype: 'C', tag: '并查集 + 组合计数' },
      { pid: '2322', luoguPid: 'P17016', session: '2026.06', title: '线网建设', quadrant: 'mst_dsu', tier: 'mock', mockId: 'mock-202606', week: 'W4模考', archetype: 'A', tag: '几何距离 + Kruskal' },
      { pid: '788', luoguPid: 'P10112', session: '2023.12', title: '奖品分配', quadrant: 'combo_math', tier: 'baseline', week: '已过', archetype: 'C', tag: '组合数学' },
      { pid: '794', luoguPid: 'P11250', session: '2024.09', title: '手套配对', quadrant: 'combo_math', tier: 'baseline', week: '已过', archetype: 'C', tag: '组合计数' },
      { pid: '1344', luoguPid: 'P14079', session: '2025.09', title: '最短距离', quadrant: 'combo_math', tier: 'p0', week: 'W3', archetype: 'C', tag: 'GCD 数论转化' },
      { pid: '801', luoguPid: 'P13020', session: '2025.06', title: '遍历计数', quadrant: 'combo_math', tier: 'p0', week: 'W3', archetype: 'C', tag: '图的遍历 + 计数' },
      { pid: '790', luoguPid: 'P10263', session: '2024.03', title: '公倍数问题', quadrant: 'combo_math', tier: 'p0', week: 'W3', archetype: 'B', tag: '倍数枚举 + 计数' },
      { pid: '2321', luoguPid: 'P17017', session: '2026.06', title: '堆石子', quadrant: 'combo_math', tier: 'mock', mockId: 'mock-202606', week: 'W4模考', archetype: 'C', tag: '组合数学 + 逆元' },
      { pid: '789', luoguPid: 'P10113', session: '2023.12', title: '大量的工作沟通', quadrant: 'doubling_tree_dp', tier: 'baseline', week: '已过', archetype: 'A', tag: '树上 LCA' },
      { pid: '791', luoguPid: 'P10264', session: '2024.03', title: '接竹竿', quadrant: 'doubling_tree_dp', tier: 'baseline', week: '已过', archetype: 'B', tag: '栈与序列递推' },
      { pid: '795', luoguPid: 'P11251', session: '2024.09', title: '美丽路径', quadrant: 'doubling_tree_dp', tier: 'baseline', week: '已过', archetype: 'B', tag: '树形 DP / 直径' },
      { pid: '799', luoguPid: 'P11967', session: '2025.03', title: '割裂', quadrant: 'doubling_tree_dp', tier: 'baseline', week: '已过', archetype: 'A', tag: 'LCA + 树上差分' },
      { pid: '800', luoguPid: 'P13019', session: '2025.06', title: '树上旅行', quadrant: 'doubling_tree_dp', tier: 'baseline', week: '已过', archetype: 'A', tag: '树与遍历模拟' },
      { pid: '1505', luoguPid: 'P14924', session: '2025.12', title: '宝石项链', quadrant: 'doubling_tree_dp', tier: 'baseline', week: '已过', archetype: 'A', tag: '贪心 + 双指针' },
      { pid: '792', luoguPid: 'P10725', session: '2024.06', title: '最远点对', quadrant: 'doubling_tree_dp', tier: 'p0', week: 'W4', archetype: 'B', tag: '树形 DP + 直径' },
      { pid: '796', luoguPid: 'P11379', session: '2024.12', title: '树上移动', quadrant: 'doubling_tree_dp', tier: 'p0', week: 'W4', archetype: 'B', tag: 'DFS 树性质' },
      { pid: '1800', luoguPid: 'P15804', session: '2026.03', title: '消息查找', quadrant: 'doubling_tree_dp', tier: 'mock', mockId: 'mock-202603', week: 'W3模考', archetype: 'B', tag: '倍增跳步' },
      { pid: '786', luoguPid: 'P10289', session: '样题', title: '区间', quadrant: 'doubling_tree_dp', tier: 'p1', week: '机动', archetype: 'B', tag: '二分 + 哈希' },
      { pid: '793', luoguPid: 'P10726', session: '2024.06', title: '空间跳跃', quadrant: 'doubling_tree_dp', tier: 'p1', week: '机动', archetype: 'B', tag: '线性 DP' },
    ]

    const CLIENT_GESP8_OBJS = [
      { pid: '2718', session: '2026.09', title: '[GESP202609 八级] 客观题', week: 'W1', isMock: false, maxScore: 50, focus: '圆排列 · 杨辉三角从0编号 · 哈夫曼合并 · Prim/Kruskal' },
      { pid: '1734', session: '2025.12', title: '[GESP202512 八级] 客观题', week: 'W1', isMock: false, maxScore: 50, focus: '分治递推复杂度 · 排列组合 · 图论基础' },
      { pid: '1717', session: '2025.09', title: '[GESP202509 八级] 客观题', week: 'W2', isMock: false, maxScore: 50, focus: '组合恒等式 · 最短路与生成树辨析 · C++ 多态' },
      { pid: '1726', session: '2025.06', title: '[GESP202506 八级] 客观题', week: 'W2', isMock: false, maxScore: 50, focus: '古典概率 · 二项式展开系数 · 倍增与树性质' },
      { pid: '1709', session: '2025.03', title: '[GESP202503 八级] 客观题', week: 'W2', isMock: false, maxScore: 50, focus: '容斥计数 · 类构造析构顺序 · 几何公式' },
      { pid: '1702', session: '2024.12', title: '[GESP202412 八级] 客观题', week: 'W3', isMock: false, maxScore: 50, focus: '球盒计数 · 邻接表复杂度 · 树遍历还原' },
      { pid: '1694', session: '2024.09', title: '[GESP202409 八级] 客观题', week: 'W3', isMock: false, maxScore: 50, focus: '类与对象访问权限 · 虚函数 · 组合计数' },
      { pid: '1686', session: '2024.06', title: '[GESP202406 八级] 客观题', week: 'W4', isMock: false, maxScore: 50, focus: '平面几何基础 · 倍增快速幂 · 图连通性' },
      { pid: '1677', session: '2024.03', title: '[GESP202403 八级] 客观题', week: 'W4', isMock: false, maxScore: 50, focus: '数论 GCD/LCM · 动态规划转移 · OOP 继承' },
      { pid: '1761', session: '2023.12', title: '[GESP202312 八级] 客观题', week: '选刷', isMock: false, maxScore: 100, focus: '加乘原理 · 杨辉三角 · 最短路适用条件' },
      { pid: '1760', session: '样题', title: '[GESP样题 八级] 客观题', week: '选刷', isMock: false, maxScore: 100, focus: '八级考纲基线样卷 · 概念全覆盖自测' },
      { pid: '2269', session: '2026.03', title: '[GESP202603 八级] 客观题', week: 'W3模考', isMock: true, maxScore: 50, mockId: 'mock-202603', focus: '全真黑盒模考卷一（上半场 50 分）' },
      { pid: '2632', session: '2026.06', title: '[GESP202606 八级] 客观题', week: 'W4模考', isMock: true, maxScore: 50, mockId: 'mock-202606', focus: '全真黑盒模考卷二（上半场 50 分）' },
    ]

    function buildClientFallbackGesp8(solvedPidArr) {
      const solvedSet = new Set((solvedPidArr || []).map(String))
      const progByPid = new Map()
      const problems = CLIENT_GESP8_PROG.map((item) => {
        const solved = item.tier === 'baseline' || solvedSet.has(item.pid)
        const am = CLIENT_ARCHETYPE_META[item.archetype] || CLIENT_ARCHETYPE_META.B
        const enriched = {
          ...item,
          tag: solved ? item.tag : '🔒 AC 后解锁考点标签',
          archBadge: am.badge,
          archOrder: am.order,
          assignedByTeacher: false,
          url: `https://www.oilibaitian.cn/p/${item.pid}`,
          attempts: solved ? 1 : 0,
          bestScore: solved ? 100 : null,
          solved,
          scaled25: solved ? 25 : null,
        }
        progByPid.set(item.pid, enriched)
        return enriched
      })
      const objectivePapers = CLIENT_GESP8_OBJS.map((item) => ({
        ...item,
        url: `https://www.oilibaitian.cn/p/${item.pid}`,
        attempts: 0,
        rawBest: null,
        scaledBest: null,
        meetsTarget: false,
      }))
      const objByPid = new Map(objectivePapers.map((x) => [x.pid, x]))
      const mockDefs = [
        { id: 'mock-202603', title: '全真模考一 · GESP 2026年3月 八级合卷', week: 'W3 周末（建议 180 分钟限时）', objPid: '2269', t1Pid: '1800', t2Pid: '1801' },
        { id: 'mock-202606', title: '全真模考二 · GESP 2026年6月 八级合卷', week: 'W4 周末（考前 85+ 终极检验）', objPid: '2632', t1Pid: '2322', t2Pid: '2321' },
      ]
      const pickFallbackSub = (slotProb, used) => {
        if (!slotProb) return null
        const cand =
          problems.find((p) => !p.solved && p.tier !== 'mock' && p.quadrant === slotProb.quadrant && !used.has(p.pid)) ||
          problems.find((p) => !p.solved && p.tier !== 'mock' && !used.has(p.pid))
        if (!cand) return null
        used.add(cand.pid)
        return { pid: cand.pid, luoguPid: cand.luoguPid, session: cand.session, title: cand.title, tag: cand.tag, url: cand.url }
      }
      const usedFallbackSubs = new Set()
      const mockSuites = mockDefs.map((m) => {
        const obj = objByPid.get(m.objPid)
        const t1 = progByPid.get(m.t1Pid)
        const t2 = progByPid.get(m.t2Pid)
        const t1EarlySolved = Boolean(t1?.solved)
        const t2EarlySolved = Boolean(t2?.solved)
        const t1Familiar = Boolean((t1?.attempts || 0) > 0 || t1?.solved)
        const t2Familiar = Boolean((t2?.attempts || 0) > 0 || t2?.solved)
        const t1Substitute = t1Familiar ? pickFallbackSub(t1, usedFallbackSubs) : null
        const t2Substitute = t2Familiar ? pickFallbackSub(t2, usedFallbackSubs) : null
        const historicalStarted = Boolean((obj?.attempts || 0) + (t1?.attempts || 0) + (t2?.attempts || 0) > 0)
        const historicalTotalScore = historicalStarted
          ? Math.round(((obj?.scaledBest || 0) + (t1?.scaled25 || 0) + (t2?.scaled25 || 0)) * 10) / 10
          : null
        return {
          ...m,
          obj: { pid: m.objPid, title: obj?.title || '', url: obj?.url || '', attempts: 0, points: null, historicalPoints: null, maxPoints: 50 },
          t1: {
            pid: m.t1Pid,
            originalPid: m.t1Pid,
            isSubstitute: false,
            luoguPid: t1?.luoguPid || '',
            session: t1?.session || '',
            archetype: t1?.archetype || 'B',
            title: t1?.title || '',
            originalTitle: t1?.title || '',
            url: t1?.url || '',
            attempts: t1?.attempts || 0,
            historicalAttempts: t1?.attempts || 0,
            points: null,
            historicalPoints: t1?.scaled25 ?? null,
            maxPoints: 25,
            solved: false,
            historicalSolved: Boolean(t1?.solved),
            familiar: t1Familiar,
            earlySolved: t1EarlySolved,
            substitute: t1Substitute,
          },
          t2: {
            pid: m.t2Pid,
            originalPid: m.t2Pid,
            isSubstitute: false,
            luoguPid: t2?.luoguPid || '',
            session: t2?.session || '',
            archetype: t2?.archetype || 'B',
            title: t2?.title || '',
            originalTitle: t2?.title || '',
            url: t2?.url || '',
            attempts: t2?.attempts || 0,
            historicalAttempts: t2?.attempts || 0,
            points: null,
            historicalPoints: t2?.scaled25 ?? null,
            maxPoints: 25,
            solved: false,
            historicalSolved: Boolean(t2?.solved),
            familiar: t2Familiar,
            earlySolved: t2EarlySolved,
            substitute: t2Substitute,
          },
          selectedSubstitutes: {},
          hasFamiliarConflict: t1Familiar || t2Familiar,
          hasEarlySolvedConflict: t1EarlySolved || t2EarlySolved,
          historicalStarted,
          historicalCompletedAll3: false,
          historicalTotalScore,
          session: null,
          started: false,
          completedSlots: 0,
          completedAll3: false,
          totalScore: null,
          passed80: false,
          passed85: false,
        }
      })
      const now = new Date()
      const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
      const examMid = new Date(2026, 11, 26).getTime()
      const daysLeft = Math.max(0, Math.round((examMid - todayMid) / 86_400_000))
      const p0List = problems.filter((p) => p.tier === 'p0')
      const qDefs = [
        { id: 'shortest_path', title: '① 最短路与分层/逆向建图', badge: '头号必补短板' },
        { id: 'mst_dsu', title: '② 最小生成树与连通计数', badge: '二号必补短板' },
        { id: 'combo_math', title: '③ 组合计数、逆元与数论', badge: '客观+编程双考' },
        { id: 'doubling_tree_dp', title: '④ 倍增、树论与序列 DP', badge: '优势稳分盘' },
      ]
      return {
        isClientFallback: true,
        summary: {
          examDate: '2026-12-26',
          daysLeft,
          examPassed: todayMid > examMid,
          targetScore: 80,
          safetyScore: 85,
          objTarget50: 44,
          progTotal: problems.length,
          progSolved: problems.filter((p) => p.solved).length,
          p0Total: p0List.length,
          p0Solved: p0List.filter((p) => p.solved).length,
          p0Remaining: p0List.filter((p) => !p.solved).length,
          objRegularTotal: 11,
          objRegularDone: 0,
          objTotalDone: 0,
          objRecentAvg50: null,
        },
        quadrants: qDefs.map((qd) => {
          const items = problems.filter((p) => p.quadrant === qd.id)
          return { ...qd, total: items.length, solved: items.filter((p) => p.solved).length, items }
        }),
        objectivePapers,
        mockSuites,
        recommendedNext: problems
          .filter((p) => !p.solved && p.tier !== 'mock')
          .sort((a, b) => (a.archOrder || 2) - (b.archOrder || 2) || (a.tier === 'p0' ? -1 : 1))
          .slice(0, 4),
      }
    }

    function Gesp8SprintTab({ data, st }) {
      const g = data?.gesp8 || buildClientFallbackGesp8(st.fallbackSolvedPids)
      const s = g.summary || {}
      const ansMap = st.gesp8QuizAnswers || {}
      const allBlindIds = GESP8_BLIND_PACKS.flatMap((p) => p.questions.map((q) => q.id))
      const blindDone = allBlindIds.filter((id) => ansMap[id] !== undefined).length
      const blindCorrect = GESP8_BLIND_PACKS.flatMap((p) => p.questions).filter((q) => ansMap[q.id] === q.ans).length
      const allTplIds = GESP8_TEMPLATE_PACKS.flatMap((p) => p.questions.map((q) => q.id))
      const tplDone = allTplIds.filter((id) => ansMap[id] !== undefined).length

      const regularObjs = (g.objectivePapers || []).filter((x) => !x.isMock)
      const mockSuites = g.mockSuites || []
      const finishedMocks = mockSuites.filter((m) => m.completedAll3 && m.totalScore !== null)
      const bestMockScore = finishedMocks.length > 0 ? Math.max(...finishedMocks.map((m) => m.totalScore)) : null

      const launchGesp8Prob = (p) => {
        startGesp8ProbSession(p, { tab: 'gesp8', gesp8SubTab: 'board', label: '↩ 返回八级冲刺棋盘' })
      }

      const needsPostMortem = Array.isArray(g.needsPostMortem) ? g.needsPostMortem : []

      const activePack = GESP8_BLIND_PACKS.find((p) => p.id === st.gesp8PackId) || GESP8_BLIND_PACKS[0]
      const activeTpl = GESP8_TEMPLATE_PACKS.find((p) => p.id === st.gesp8TplId) || GESP8_TEMPLATE_PACKS[0]

      return h(
        'div',
        { className: 'oi-scroll' },
        h(
          'div',
          { className: 'oi-container' },
          data && !data.gesp8
            ? h(
                'div',
                {
                  style: {
                    padding: '10px 14px',
                    borderRadius: 10,
                    border: `1px solid ${C.accent}`,
                    background: C.layer,
                    fontSize: 12.5,
                    color: C.text,
                  },
                },
                '💡 已使用内置题库秒开八级冲刺专区（全部题单与 36 道互动卡均可直接使用）！如需启用客观卷自动折算计分，彻底退出一次软件（Windows 右下角托盘右键退出 / Mac 按 Cmd+Q）再重开即可激活新版后台引擎。',
              )
            : null,
          // Top 80+ War-Room Banner
          h(
            'div',
            { className: 'oi-grid-3' },
            h(
              'div',
              { className: 'oi-card', style: { display: 'grid', gap: 4, borderColor: C.accent } },
              h('div', { style: { fontSize: 12.5, color: C.sub, fontWeight: 700 } }, s.examPassed ? '🎯 GESP C++ 八级冲刺复盘' : `🎯 距离 ${s.examDate} 八级认证`),
              h('div', { style: { fontSize: 28, fontWeight: 800, color: C.accent } }, s.examPassed ? '满级收官' : `${s.daysLeft} 天`),
              h('div', { style: { fontSize: 12.5, color: C.sub } }, '唯一目标：80+ 分直免 CSP-S 初赛（按 85 分安全垫备考）'),
            ),
            h(
              'div',
              { className: 'oi-card', style: { display: 'grid', gap: 4 } },
              h('div', { style: { fontSize: 12.5, color: C.sub, fontWeight: 700 } }, '📝 上半场 · 客观题稳定度（目标 ≥ 44/50）'),
              h(
                'div',
                {
                  style: {
                    fontSize: 28,
                    fontWeight: 800,
                    color: s.objRecentAvg50 === null ? C.text : s.objRecentAvg50 >= 44 ? C.ok : C.warn,
                  },
                },
                s.objRecentAvg50 !== null ? `${s.objRecentAvg50} / 50 分` : '待首卷摸底',
              ),
              h('div', { style: { fontSize: 12.5, color: C.sub } }, `平时普通卷 ${s.objRegularDone}/${s.objRegularTotal} 套（近 3 套最新折算均分，不含模考卷） · 扫盲微卡已通 ${blindDone}/${allBlindIds.length} 题（答对 ${blindCorrect}）`),
            ),
            h(
              'div',
              { className: 'oi-card', style: { display: 'grid', gap: 4 } },
              h('div', { style: { fontSize: 12.5, color: C.sub, fontWeight: 700 } }, '💻 下半场 · 编程真题与全真模考'),
              h('div', { style: { fontSize: 28, fontWeight: 800, color: C.ok } }, `${s.progSolved} / ${s.progTotal} 题`),
              h(
                'div',
                { style: { fontSize: 12.5, color: C.sub } },
                `P0 主力剩余 ${s.p0Remaining} 道 · 全真合卷最高 ${bestMockScore !== null ? `${bestMockScore}/100 分` : '待开启（W3/W4）'}`,
              ),
            ),
          ),

          needsPostMortem.length > 0
            ? h(
                'div',
                {
                  style: {
                    padding: '11px 15px',
                    borderRadius: 12,
                    border: `1px solid ${C.ok}`,
                    background: C.layer,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 10,
                  },
                },
                h(
                  'div',
                  { style: { fontSize: 13, lineHeight: 1.55, color: C.text } },
                  h('span', { style: { fontWeight: 800, color: C.ok } }, '🎉 新斩真题防复发抽查：'),
                  `你刚调试攻克了 ${needsPostMortem.map((p) => `【#${p.pid} ${p.title}（${p.attempts}交AC）】`).join('、')}，尚未存秘籍卡——花 30 秒让教练扫一眼 AC 代码里有没有考场精度/边界暗雷？`,
                ),
                h(
                  'div',
                  { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                  ...needsPostMortem.map((p) =>
                    h(
                      'button',
                      {
                        key: p.pid,
                        type: 'button',
                        className: 'oi-btn oi-btn-primary',
                        disabled: !!st.busy,
                        onClick: () => launchAcCodeAudit(p),
                      },
                      `🩺 30秒排暗雷 · #${p.pid} ${p.title}`,
                    ),
                  ),
                ),
              )
            : null,

          // 四大专区大入口卡片（1 点直达，清爽醒目）
          h(
            'div',
            { style: { display: 'grid', gap: 8 } },
            h(
              'div',
              { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 } },
              ...[
                {
                  id: 'board',
                  icon: '🗺️',
                  title: '编程真题棋盘',
                  sub: `已攻克 ${s.progSolved}/${s.progTotal} 题`,
                  accent: C.accent,
                },
                {
                  id: 'objective',
                  icon: '📝',
                  title: '客观题 44+ 特训',
                  sub: `微卡 ${blindDone}/${allBlindIds.length} · 平时卷 ${s.objRegularDone}/${s.objRegularTotal}`,
                  accent: s.objRecentAvg50 !== null && s.objRecentAvg50 >= 44 ? C.ok : C.warn,
                },
                {
                  id: 'mock',
                  icon: '🏆',
                  title: '100分全真模考舱',
                  sub: bestMockScore !== null ? `合卷最高 ${bestMockScore}/100` : '限时合卷演练',
                  accent: C.warn,
                },
                {
                  id: 'templates',
                  icon: '🛡️',
                  title: '四大模板排雷卡',
                  sub: `互动排雷 ${tplDone}/${allTplIds.length}`,
                  accent: C.ok,
                },
              ].map((blk) => {
                const active = st.gesp8SubTab === blk.id
                return h(
                  'button',
                  {
                    key: blk.id,
                    type: 'button',
                    className: 'oi-card',
                    style: {
                      textAlign: 'left',
                      cursor: 'pointer',
                      padding: '11px 14px',
                      display: 'grid',
                      gap: 4,
                      borderColor: active ? C.accent : C.border,
                      background: active ? C.layer : C.base,
                      boxShadow: active ? `0 0 0 1px ${C.accent}` : 'none',
                    },
                    onClick: () => setState({ gesp8SubTab: blk.id }),
                  },
                  h(
                    'div',
                    { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 } },
                    h('span', { style: { fontWeight: 800, fontSize: 13.5, color: C.text } }, `${blk.icon} ${blk.title}`),
                    active
                      ? h('span', { className: 'oi-pill', style: { fontSize: 10.5, color: C.accent, borderColor: C.accent } }, '当前')
                      : null,
                  ),
                  h('div', { style: { fontSize: 12, color: active ? blk.accent : C.sub, fontWeight: 600 } }, blk.sub),
                )
              }),
            ),
            h(
              'span',
              { style: { fontSize: 12.5, color: C.sub } },
              '算账口诀：客观稳拿 44 + T1 满分 25 + T2 冲满（保底 ≥ 15）= 84~94 分！',
            ),
          ),

          // Sub-tab 1: 26 Programming Past Problems Quadrant Board
          st.gesp8SubTab === 'board'
            ? h(
                'div',
                { style: { display: 'grid', gap: 16 } },
                ...(g.quadrants || []).map((qd) =>
                  h(
                    'div',
                    { key: qd.id, className: 'oi-card', style: { display: 'grid', gap: 12 } },
                    h(
                      'div',
                      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                      h(
                        'div',
                        { style: { display: 'flex', alignItems: 'center', gap: 8 } },
                        h('span', { style: { fontWeight: 800, fontSize: 15 } }, qd.title),
                        h('span', { className: 'oi-pill', style: { color: C.accent, borderColor: C.accent } }, qd.badge),
                      ),
                      h('span', { style: { fontSize: 12.5, fontWeight: 700, color: qd.solved === qd.total ? C.ok : C.sub } }, `已攻克 ${qd.solved} / ${qd.total} 题`),
                    ),
                    h(
                      'div',
                      { className: 'oi-grid-2' },
                      ...qd.items.map((p) => {
                        const isLockedMock = p.tier === 'mock' && !p.solved && p.attempts === 0 && !p.assignedByTeacher
                        const isReservedSub = Boolean(p.reservedForMock) && !p.solved && Number(p.attempts || 0) === 0 && !p.assignedByTeacher && !s.examPassed
                        const badgeColor = p.solved ? C.ok : p.tier === 'p0' ? C.warn : isLockedMock ? C.sub : C.accent
                        const badgeText = p.solved
                          ? '✓ 已攻克 (25/25)'
                          : p.tier === 'p0'
                            ? `🔥 P0 必刷 · ${p.week}`
                            : isLockedMock
                              ? `🔒 ${p.week} 封存`
                              : p.assignedByTeacher
                                ? '📋 老师作业'
                                : p.tier === 'mock'
                                  ? `🔓 ${p.week}`
                                  : `P1 机动`
                        const coachBtnText = p.solved
                          ? '🗣️ 口述重温防忘'
                          : p.archetype === 'A'
                            ? '⚡ 80+ 套模板辅导'
                            : p.archetype === 'C'
                              ? '🔍 80+ 找规律辅导'
                              : '🪜 80+ 阶梯辅导'
                        return h(
                          'div',
                          {
                            key: p.pid,
                            style: {
                              padding: '12px 14px',
                              borderRadius: 10,
                              border: `1px solid ${p.solved ? C.ok : C.border}`,
                              background: C.layer,
                              display: 'grid',
                              gap: 8,
                            },
                          },
                          h(
                            'div',
                            { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 } },
                            h(
                              'div',
                              { style: { fontWeight: 700, fontSize: 13.5, lineHeight: 1.4 } },
                              `[${p.session}] ${p.title}`,
                              h('span', { style: { fontSize: 12, color: C.sub, fontWeight: 500, marginLeft: 6 } }, `#${p.pid} / ${p.luoguPid}`),
                            ),
                            h('span', { className: 'oi-pill', style: { color: badgeColor, borderColor: badgeColor, whiteSpace: 'nowrap' } }, badgeText),
                          ),
                          h(
                            'div',
                            { style: { fontSize: 12, color: C.sub, display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                            !isLockedMock && p.archBadge
                              ? h('span', { className: 'oi-pill', style: { fontSize: 11, padding: '1px 7px', color: C.accent, borderColor: C.accent } }, p.archBadge)
                              : null,
                            isReservedSub
                              ? h('span', { className: 'oi-pill', style: { fontSize: 11, padding: '1px 7px', color: C.warn, borderColor: C.warn } }, '🔒 留作全真模考替补')
                              : null,
                            h(
                              'span',
                              null,
                              isLockedMock
                                ? '🔒 全真模考封存（首交后自动解锁考点标签与深度复盘）'
                                : `${p.solved ? `考点：${p.tag}` : '🔒 AC 后解锁考点标签'}${p.bestScore !== null && !p.solved ? ` · 历史最高 ${p.bestScore} 分（折算 ${p.scaled25}/25 分）` : ''}${isReservedSub ? ' · 💡 已预留给全真模考合卷，建议先在模考舱限时开考' : ''}`,
                            ),
                          ),
                          h(
                            'div',
                            { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                            isLockedMock
                              ? h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-btn',
                                    onClick: () => setState({ gesp8SubTab: 'mock' }),
                                  },
                                  '🔒 前往全真模考舱开启 →',
                                )
                              : isReservedSub
                                ? h(
                                    'button',
                                    {
                                      type: 'button',
                                      className: 'oi-btn',
                                      onClick: () => setState({ gesp8SubTab: 'mock' }),
                                    },
                                    '🔒 去全真模考舱开考 →',
                                  )
                                : h(
                                    'button',
                                    {
                                      type: 'button',
                                      className: p.solved ? 'oi-btn' : 'oi-btn oi-btn-primary',
                                      disabled: !!st.busy,
                                      onClick: () => launchGesp8Prob(p),
                                    },
                                    coachBtnText,
                                  ),
                            !isLockedMock && isReservedSub
                              ? h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-btn oi-btn-ghost',
                                    disabled: !!st.busy,
                                    onClick: () => launchGesp8Prob(p),
                                  },
                                  '仍单题辅导',
                                )
                              : null,
                            !isLockedMock
                              ? h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-btn oi-btn-ghost',
                                    onClick: () => openOjUrl(p.url, `${p.pid} ${p.title}`),
                                  },
                                  '🔗 去李拜天交题',
                                )
                              : null,
                          ),
                        )
                      }),
                    ),
                  ),
                ),
              )
            : st.gesp8SubTab === 'objective'
              ? h(
                  'div',
                  { style: { display: 'grid', gap: 18 } },
                  renderGeoQuadPanel(data, st, { alwaysOpen: false }),
                  // Part A: 4 Blind-spot interactive packs (24 questions)
                  h(
                    'div',
                    { className: 'oi-card', style: { display: 'grid', gap: 14 } },
                    h(
                      'div',
                      { style: { display: 'grid', gap: 4 } },
                      h('div', { style: { fontWeight: 800, fontSize: 15.5 } }, `⚡ 第一步：六年级四大客观题盲区扫盲闯关（${allBlindIds.length} 题即点即判）`),
                      h('div', { style: { fontSize: 13, color: C.sub } }, '每天花 8 分钟点完 1 组，把平时刷算法题碰不到的 OOP 多态、圆排列/杨辉三角从 0 编号、图论文字坑与海伦公式彻底清零！'),
                    ),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                      ...GESP8_BLIND_PACKS.map((pk) => {
                        const pkDone = pk.questions.filter((q) => ansMap[q.id] !== undefined).length
                        return h(
                          'button',
                          {
                            key: pk.id,
                            type: 'button',
                            className: `oi-chip ${activePack.id === pk.id ? 'oi-chip-active' : ''}`,
                            onClick: () => setState({ gesp8PackId: pk.id }),
                          },
                          `${pk.title}（${pkDone}/${pk.questions.length}）`,
                        )
                      }),
                    ),
                    h(
                      'div',
                      { style: { padding: '10px 14px', borderRadius: 10, background: C.layer, fontSize: 13, color: C.sub } },
                      `${activePack.badge} —— ${activePack.summary}`,
                    ),
                    activePack.id === 'combo'
                      ? h(
                          'div',
                          {
                            style: {
                              padding: '12px 14px',
                              borderRadius: 10,
                              border: `1px solid ${C.accent}`,
                              background: C.layer,
                              display: 'grid',
                              gap: 8,
                            },
                          },
                          h('div', { style: { fontWeight: 800, fontSize: 13.5, color: C.accent } }, '🧭 六年级秒懂 · GESP 八级计数 4 把万能钥匙（动笔列式前先对号！）'),
                          h(
                            'div',
                            { className: 'oi-grid-2', style: { gap: 8 } },
                            ...[
                              ['🔑 1. 组多位数含 0', '永远先挑最挑剔的「百位/最高位」（不能放 0），再排后面位置，防把 012 误算进来！'],
                              ['🔑 2. 圆桌转圈排座', '先拿胶水把 1 个人钉在北边当参照物，n 人圆桌秒变 (n-1)! 直线排队；要求相邻先打包成 1 个整体，最后乘包内 2！'],
                              ['🔑 3. 分相同苹果（每人≥1）', '隔板法：n 个苹果排一排有 n-1 个内部空隙，插 k-1 块板子分成 k 份，直接算 C(n-1, k-1)！'],
                              ['🔑 4. 二项式 & 至少 1 个', '(ax-b)ⁿ 拆成「选括号 C(n,k) × 数字幂 aᵏ × 符号幂 (-b)ⁿ⁻ᵏ」单独看奇偶防丢负号；见「至少 1 个」必用「总情况 − 全没有」！'],
                            ].map(([kTitle, kDesc], ki) =>
                              h(
                                'div',
                                {
                                  key: ki,
                                  style: { padding: '8px 10px', borderRadius: 8, background: C.base, border: `1px solid ${C.border}`, fontSize: 12.5, lineHeight: 1.55 },
                                },
                                h('div', { style: { fontWeight: 800, marginBottom: 2 } }, kTitle),
                                h('div', { style: { color: C.sub } }, kDesc),
                              ),
                            ),
                          ),
                        )
                      : null,
                    h(
                      'div',
                      { style: { display: 'grid', gap: 12 } },
                      ...activePack.questions.map((q, idx) => {
                        const picked = ansMap[q.id]
                        const answered = picked !== undefined
                        const isRight = picked === q.ans
                        return h(
                          'div',
                          {
                            key: q.id,
                            style: {
                              padding: '13px 15px',
                              borderRadius: 10,
                              border: `1px solid ${answered ? (isRight ? C.ok : C.warn) : C.border}`,
                              background: C.base,
                              display: 'grid',
                              gap: 10,
                            },
                          },
                          h('div', { style: { fontWeight: 700, fontSize: 13.5, lineHeight: 1.5 } }, `第 ${idx + 1} 关 · ${q.q}`),
                          h(
                            'div',
                            { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                            ...q.options.map((opt, oIdx) => {
                              const isChosen = picked === oIdx
                              const showCorrect = answered && isRight && oIdx === q.ans
                              return h(
                                'button',
                                {
                                  key: oIdx,
                                  type: 'button',
                                  className: 'oi-btn',
                                  style: showCorrect
                                    ? { borderColor: C.ok, color: C.ok, fontWeight: 700 }
                                    : isChosen
                                      ? { borderColor: C.err, color: C.err }
                                      : {},
                                  onClick: () => answerGesp8Quiz(q.id, oIdx, oIdx === q.ans),
                                },
                                opt,
                              )
                            }),
                          ),
                          answered
                            ? h(
                                'div',
                                {
                                  style: {
                                    fontSize: 12.5,
                                    lineHeight: 1.6,
                                    padding: '8px 12px',
                                    borderRadius: 8,
                                    background: C.layer,
                                    color: isRight ? C.ok : C.text,
                                  },
                                },
                                isRight
                                  ? `✅ 稳准狠！${q.explain}`
                                  : '❌ 还没选对！先在演草纸上重新推一遍再点，或点下方让教练拿小例子带你拆透（绝不直接剧透答案）',
                              )
                            : null,
                          h(
                            'div',
                            { style: { display: 'flex', justifyContent: 'flex-end', gap: 8, flexWrap: 'wrap' } },
                            answered && isRight
                              ? h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: st.quizEverWrongIds?.[q.id] ? 'oi-btn oi-btn-primary' : 'oi-btn',
                                    style: { fontSize: 12, padding: '5px 11px' },
                                    disabled: !!st.busy,
                                    onClick: () =>
                                      launchQuizVariantCheck(activePack.title, q, {
                                        tab: 'gesp8',
                                        gesp8SubTab: 'objective',
                                        gesp8PackId: activePack.id,
                                        label: `↩ 返回八级闯关 · ${activePack.title.replace(/^盲区\s*\S+\s*·\s*/, '')}`,
                                      }),
                                  },
                                  st.quizEverWrongIds?.[q.id]
                                    ? '🧪 刚才试错过，出 1 道同考点变式验真 →'
                                    : '🧪 出 1 道同考点变式验真 →',
                                )
                              : null,
                            h(
                              'button',
                              {
                                type: 'button',
                                className: answered && !isRight ? 'oi-btn oi-btn-primary' : 'oi-btn oi-btn-ghost',
                                style: { fontSize: 12, padding: '5px 11px' },
                                disabled: !!st.busy,
                                onClick: () =>
                                  launchQuizDrill(activePack.title, q, picked, {
                                    tab: 'gesp8',
                                    gesp8SubTab: 'objective',
                                    gesp8PackId: activePack.id,
                                    label: `↩ 返回八级闯关 · ${activePack.title.replace(/^盲区\s*\S+\s*·\s*/, '')}`,
                                  }),
                              },
                              answered && !isRight ? '💬 这题没透，让教练拿小例子带我推 →' : '💬 没看懂？问教练这道题',
                            ),
                          ),
                        )
                      }),
                    ),
                  ),

                  // Part B: 11 Regular Official Objective Exam Papers on Oilibaitian
                  h(
                    'div',
                    { className: 'oi-card', style: { display: 'grid', gap: 12 } },
                    (() => {
                      const submittedObjCount = (g.objectivePapers || []).filter((p) => Number(p?.attempts || 0) > 0).length
                      return h(
                        'div',
                        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' } },
                        h(
                          'div',
                          { style: { display: 'grid', gap: 4, flex: '1 1 320px' } },
                          h('div', { style: { fontWeight: 800, fontSize: 15.5 } }, '📋 第二步：信奥李拜天 11 套历年八级客观真题卷实战清零台（目标 ≥ 44/50 分）'),
                          h('div', { style: { fontSize: 13, color: C.sub } }, '点击「去李拜天作答」限时 30 分钟提交 → 系统自动同步折算为 50 分制成绩 → 交卷后点「错题逐题慢放复盘」把每道错题彻底吃透！（另有 2 套最新卷封存在全真模考舱）'),
                        ),
                        submittedObjCount > 0
                          ? h(
                              'button',
                              {
                                type: 'button',
                                className: 'oi-btn oi-btn-primary',
                                style: { fontSize: 12.5, padding: '7px 14px', whiteSpace: 'nowrap' },
                                disabled: !!st.busy,
                                onClick: () =>
                                  void launchCoachSession({
                                    presetId: 'oi-coach',
                                    subMode: 'concept-learn',
                                    title: '八级客观卷全量错题诊断',
                                    displayText: `🩺 请查看我全部 ${submittedObjCount} 套已交八级客观卷的错题，诊断薄弱考点并逐个讲透！`,
                                    skipProblemContext: true,
                                    returnNav: { tab: 'gesp8', gesp8SubTab: 'objective', label: '↩ 返回八级客观真题卷' },
                                    prompt: '请查看我全部已提交的 GESP 八级客观卷提交记录与历史错题，帮我按知识点归类整理出最薄弱的 3~5 个考点（从最容易丢分的开始），不要跳过排列组合，然后从第 1 个薄弱考点开始用大白话 + 小例子逐个给我讲透并出 1 道快测题检验！',
                                  }),
                              },
                              `🩺 让 AI 看全部 ${submittedObjCount} 套已交卷错题 · 诊断薄弱点 →`,
                            )
                          : null,
                      )
                    })(),
                    h(
                      'div',
                      { className: 'oi-grid-2' },
                      ...regularObjs.map((p) => {
                        const done = p.attempts > 0
                        const wrongList = Array.isArray(p.wrongQuestions) ? p.wrongQuestions : []
                        const clearedMap = getObjClearedMapForPaper(p, st.gesp8ObjCleared, st.gesp8ObjClearedAttempts)
                        const clearedCnt = wrongList.filter((q) => Boolean(clearedMap[String(q)])).length
                        const remainCnt = Math.max(0, wrongList.length - clearedCnt)
                        const hasLowerLatest =
                          done &&
                          p.latestScaled !== null &&
                          p.latestScaled !== undefined &&
                          p.scaledBest !== null &&
                          p.latestScaled !== p.scaledBest
                        const histCleared = Number(p.historicalClearedCount || 0)
                        return h(
                          'div',
                          {
                            key: p.pid,
                            style: {
                              padding: '12px 14px',
                              borderRadius: 10,
                              border: `1px solid ${p.meetsTarget ? C.ok : C.border}`,
                              background: C.layer,
                              display: 'grid',
                              gap: 8,
                            },
                          },
                          h(
                            'div',
                            { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                            h('div', { style: { fontWeight: 700, fontSize: 13.5 } }, `${p.title}（#${p.pid}）`),
                            h(
                              'span',
                              {
                                className: 'oi-pill',
                                style: {
                                  color: p.meetsTarget ? C.ok : done ? C.warn : C.accent,
                                  borderColor: p.meetsTarget ? C.ok : done ? C.warn : C.accent,
                                },
                              },
                              done
                                ? hasLowerLatest
                                  ? `最新 ${p.latestScaled}/50（最高 ${p.scaledBest}/50）`
                                  : `${p.scaledBest}/50 分 ${p.meetsTarget ? '✓ 达标' : '· 待提分'}`
                                : `推荐 ${p.week}`,
                            ),
                          ),
                          h('div', { style: { fontSize: 12, color: C.sub } }, `核心题眼：${p.focus}`),
                          done && p.wrongDetailPending
                            ? h(
                                'div',
                                { style: { fontSize: 12, fontWeight: 700, color: C.accent } },
                                '⏳ 成绩已到，错题明细同步中（请稍候或点「重拉最新分」）',
                              )
                            : done && wrongList.length > 0
                              ? h(
                                  'div',
                                  { style: { display: 'grid', gap: 5 } },
                                  h(
                                    'div',
                                    { style: { fontSize: 12, fontWeight: 700, color: remainCnt === 0 ? C.ok : C.warn } },
                                    remainCnt === 0
                                      ? `🎉 本次错 ${wrongList.length} 题已全部清零（${clearedCnt}/${wrongList.length}）`
                                      : `本次错 ${wrongList.length} 题 · 已清零 ${clearedCnt}/${wrongList.length} 题（还差 ${remainCnt} 题${histCleared > 0 ? `，历史已复盘 ${histCleared} 题` : ''}）`,
                                  ),
                                    h(
                                      'div',
                                      { style: { display: 'flex', gap: 4, flexWrap: 'wrap' } },
                                      ...wrongList.map((qNum) => {
                                        const qOk = Boolean(clearedMap[String(qNum)])
                                        return h(
                                          'span',
                                          {
                                            key: `card-cap-${p.pid}-${qNum}`,
                                            className: 'oi-pill',
                                            style: {
                                              fontSize: 11,
                                              padding: '1px 6px',
                                              color: qOk ? C.ok : C.warn,
                                              borderColor: qOk ? C.ok : C.warn,
                                            },
                                          },
                                          `${qOk ? '✓ ' : ''}#${qNum}`,
                                        )
                                      }),
                                    ),
                                    remainCnt === 0 && p.retestDueNow
                                      ? h(
                                          'div',
                                          { style: { fontSize: 11.5, fontWeight: 700, color: C.warn } },
                                          '🔁 3 天冷却已到 · 待去李拜天闭卷重交冲 ≥ 42/50',
                                        )
                                      : remainCnt === 0 && p.retestDueDate
                                        ? h(
                                            'div',
                                            { style: { fontSize: 11.5, color: C.sub } },
                                            `⏳ 冷却中 · ${p.retestDueDate} 自动推闭卷重测`,
                                          )
                                        : null,
                                    !data?.isWindows && remainCnt === 0 && p.clearSpanSec !== null && p.clearSpanSec !== undefined
                                      ? h(
                                          'div',
                                          {
                                            style: {
                                              fontSize: 11.5,
                                              color: p.suspectedFastClear ? C.warn : C.sub,
                                              fontWeight: p.suspectedFastClear ? 600 : 400,
                                            },
                                          },
                                          `👨‍💻 清零耗时 ${p.clearSpanSec < 60 ? '<1 分钟' : `${Math.round(p.clearSpanSec / 60)} 分钟`}（均 ${p.avgSecPerQ} 秒/题）${p.suspectedFastClear ? ' · ⚡ 清零节奏较快，建议优先抽查重测' : ''}`,
                                        )
                                      : null,
                                  )
                              : null,
                          h(
                            'div',
                            { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                            h(
                              'button',
                              {
                                type: 'button',
                                className: done ? 'oi-btn' : 'oi-btn oi-btn-primary',
                                onClick: () => openOjUrl(p.url, p.title),
                              },
                              done ? '🔗 再刷一遍提分' : '🔗 去李拜天独立作答',
                            ),
                            done
                              ? h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-btn oi-btn-primary',
                                    disabled: !!st.busy,
                                    onClick: () => launchObjReview(p),
                                  },
                                  wrongList.length > 0
                                    ? remainCnt === 0
                                      ? '🎉 错题全清零 · 再聊复盘'
                                      : `🩺 继续慢放复盘（剩 ${remainCnt} 题）`
                                    : '🩺 错题逐题慢放复盘',
                                )
                              : h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-btn',
                                    style: { borderColor: C.accent, color: C.accent },
                                    disabled: !!st.busy,
                                    onClick: () => void requestOjUnlockSync(p.pid, p.title),
                                  },
                                  st.busy === 'sync:request-oj-sync' ? '正在拉成绩…' : '🔄 刚交完卷？点此拉成绩解锁',
                                ),
                            done
                              ? h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'oi-btn oi-btn-ghost',
                                    style: { fontSize: 11.5, padding: '4px 8px' },
                                    disabled: !!st.busy,
                                    onClick: () => void requestOjUnlockSync(p.pid, p.title),
                                  },
                                  '🔄 重拉最新分',
                                )
                              : null,
                          ),
                        )
                      }),
                    ),
                  ),
                )
              : st.gesp8SubTab === 'mock'
                ? h(
                    'div',
                    { style: { display: 'grid', gap: 16 } },
                    h(
                      'div',
                      { className: 'oi-card', style: { display: 'grid', gap: 6, borderColor: C.accent } },
                      h('div', { style: { fontWeight: 800, fontSize: 15 } }, '🧪 全真限时模考舱（按每场实际计划时长动态配速 · 开考即锁题）'),
                      h(
                        'div',
                        { style: { fontSize: 12.5, color: C.sub, lineHeight: 1.65 } },
                        '每场模考独立按当日计划时长计分（如 150 分钟 / 180 分钟），配速参考见各场卡片内；开考后三道题与计时自动锁定，仅统计本场开考当日窗口内的有效交卷。',
                      ),
                    ),
                    ...mockSuites.map((m) => {
                      const hasSess = Boolean(m.session)
                      const isFinished = hasSess && m.session?.status === 'finished'
                      const isExpired = hasSess && Boolean(m.session?.expired) && m.session?.status === 'active'
                      const doneSlots = Number(m.completedSlots || 0)
                      const activeDur = Number(m.session?.durationMinutes || m.plannedDurationMinutes || m.defaultDurationMinutes || 180)
                      const pacing = m.pacingGuide || null
                      const planSync = m.planSync || null
                      const crossConflicts = Array.isArray(m.crossMockConflicts) ? m.crossMockConflicts : []
                      const familiarSlots = [
                        { slotKey: 't1', sl: m.t1 },
                        { slotKey: 't2', sl: m.t2 },
                      ].filter(({ sl }) => sl?.familiar || sl?.activeFamiliar || sl?.earlySolved)
                      const expBadgeText = (sl) => {
                        const stCode = sl?.exposureStatus || 'unseen'
                        if (stCode === 'unseen') return '🆕 未发现接触记录'
                        if (stCode === 'coached_unsubmitted') {
                          const turns = Number(sl?.exposure?.coachedTurns || 0)
                          return `🔁 已辅导未提交（延迟复测${turns > 0 ? ` · ${turns} 轮对话` : ''}）`
                        }
                        if (stCode === 'submitted_unsolved') return '📝 已提交未通过（熟题）'
                        return '✅ 已通过（熟题）'
                      }
                      const expBadgeColor = (sl) => {
                        const stCode = sl?.exposureStatus || 'unseen'
                        if (stCode === 'unseen') return C.ok
                        if (stCode === 'coached_unsubmitted') return C.accent
                        return C.warn
                      }
                      return h(
                        'div',
                        {
                          key: m.id,
                          className: 'oi-card',
                          style: {
                            display: 'grid',
                            gap: 14,
                            borderColor: m.passed85 ? C.ok : m.passed80 ? C.accent : C.border,
                          },
                        },
                        h(
                          'div',
                          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 } },
                          h(
                            'div',
                            { style: { display: 'grid', gap: 3 } },
                            h('div', { style: { fontWeight: 800, fontSize: 16 } }, m.title),
                            h(
                              'div',
                              { style: { fontSize: 12.5, color: C.sub } },
                              `${m.week} · 本场总时长 ${activeDur} 分钟${m.objSuggestedMinutes ? `（建议上半场客观卷 ${m.objSuggestedMinutes} 分钟配速，不单独截断）` : ''}${hasSess && m.session?.startedDate ? ` · 开考日 ${m.session.startedDate}` : ''} · 仅统计开考窗口内有效提交`,
                            ),
                            isExpired
                              ? h(
                                  'div',
                                  { style: { fontSize: 12, color: C.warn, fontWeight: 700 } },
                                  '⌛ 本场限时窗口已到期，请点击右侧「🏁 结束本场模考」正式封存成绩（超时后的提交不会计入）',
                                )
                              : null,
                            m.historicalTotalScore !== null && m.historicalTotalScore !== undefined
                              ? h(
                                  'div',
                                  { style: { fontSize: 12, color: C.sub } },
                                  `📊 历史最高分合计：${m.historicalTotalScore} / 100 分（含平时练习旧记录，不代表限时模考达标）`,
                                )
                              : null,
                          ),
                          h(
                            'div',
                            { style: { display: 'grid', gap: 6, justifyItems: 'end' } },
                            h(
                              'div',
                              {
                                style: {
                                  fontSize: 19,
                                  fontWeight: 800,
                                  color: m.passed85 ? C.ok : m.passed80 ? C.accent : hasSess ? C.warn : C.sub,
                                },
                              },
                              !hasSess
                                ? '🔒 尚未开启本场限时模考'
                                : m.completedAll3
                                  ? `${m.totalScore} / 100 分 ${m.passed85 ? '🏆 本场限时稳超安全线' : m.passed80 ? '✅ 本场限时跨过 80 免初赛线' : '· 本场待提分'}`
                                  : isFinished
                                    ? doneSlots === 0
                                      ? '⏹ 本场已结束 · 无有效窗内成绩（0 / 100 分）'
                                      : `⏹ 本场已结束 · 完成 ${doneSlots}/3 项（${m.totalScore ?? 0} / 100 分）`
                                    : isExpired
                                      ? doneSlots === 0
                                        ? '⌛ 本场已超时 · 无有效窗内成绩（待封存）'
                                        : `⌛ 本场已超时 · 完成 ${doneSlots}/3 项（${m.totalScore ?? 0} / 100 分）`
                                      : `⏱️ 本场进行中 · 已完成 ${doneSlots}/3 项（${m.totalScore ?? 0} / 100 分）`,
                            ),
                            h(
                              'div',
                              { style: { display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' } },
                              !hasSess
                                ? [
                                    planSync?.mismatch
                                      ? h(
                                          'button',
                                          {
                                            key: `apply-plan-${m.id}`,
                                            type: 'button',
                                            className: 'oi-btn oi-btn-primary',
                                            disabled: !!st.busy,
                                            onClick: () =>
                                              void runMockSessionAction(
                                                { action: 'apply_plan', mockId: m.id },
                                                `已按计划对齐本场三题（T1 #${planSync.plannedSlots.t1} · T2 #${planSync.plannedSlots.t2}）`,
                                              ),
                                          },
                                          `✨ 按计划对齐（#${planSync.plannedSlots.t1} + #${planSync.plannedSlots.t2}）`,
                                        )
                                      : null,
                                    h(
                                      'button',
                                      {
                                        key: `start-mock-${m.id}`,
                                        type: 'button',
                                        className: planSync?.mismatch ? 'oi-btn' : 'oi-btn oi-btn-primary',
                                        disabled: !!st.busy,
                                        onClick: () => {
                                          const durMin = Number(m.plannedDurationMinutes || m.defaultDurationMinutes || 180)
                                          if (planSync?.mismatch) {
                                            const ok =
                                              typeof window !== 'undefined' && typeof window.confirm === 'function'
                                                ? window.confirm(
                                                    `当前实际三题（T1 #${m.t1.pid}、T2 #${m.t2.pid}）与计划（T1 #${planSync.plannedSlots.t1}、T2 #${planSync.plannedSlots.t2}）不一致。\n\n确认保留当前旧选题直接开启 ${durMin} 分钟模考吗？（建议先点「按计划对齐」）`,
                                                  )
                                                : true
                                            if (!ok) return
                                          }
                                          void runMockSessionAction(
                                            {
                                              action: 'start',
                                              mockId: m.id,
                                              durationMinutes: durMin,
                                              ...(planSync?.mismatch ? { confirmMismatch: true } : {}),
                                            },
                                            `已开启【${m.title}】${durMin} 分钟限时计分窗口`,
                                          )
                                        },
                                      },
                                      planSync?.mismatch
                                        ? `保留当前选题开考（${activeDur} 分钟）`
                                        : `🎯 开启 ${activeDur} 分钟本场模考`,
                                    ),
                                  ]
                                : h(
                                    'button',
                                    {
                                      type: 'button',
                                      className: 'oi-btn',
                                      disabled: !!st.busy,
                                      onClick: () =>
                                        void runMockSessionAction(
                                          { action: m.session.status === 'finished' ? 'reset' : 'finish', mockId: m.id },
                                          m.session.status === 'finished' ? '已重置本场模考记录（旧场次已归档作废）' : '已封存本场模考成绩',
                                        ),
                                    },
                                    m.session.status === 'finished' ? '↩ 重置本场' : '🏁 结束本场模考',
                                  ),
                              h(
                                'button',
                                {
                                  key: `sync-mock-${m.id}`,
                                  type: 'button',
                                  className: 'oi-btn',
                                  style: { borderColor: C.accent, color: C.accent },
                                  disabled: !!st.busy,
                                  onClick: () =>
                                    void requestOjUnlockSync(m.obj?.pid || '', m.title, [m.t1?.pid, m.t2?.pid].filter(Boolean)),
                                },
                                st.busy === 'sync:request-oj-sync' ? '正在拉成绩…' : '🔄 刚交完卷？拉取本场成绩',
                              ),
                            ),
                          ),
                        ),
                        pacing
                          ? h(
                              'div',
                              {
                                style: {
                                  padding: '9px 12px',
                                  borderRadius: 10,
                                  border: `1px solid ${C.border}`,
                                  background: C.layer,
                                  display: 'grid',
                                  gap: 4,
                                },
                              },
                              h('div', { style: { fontWeight: 700, fontSize: 12.5, color: C.text } }, pacing.title),
                              h('div', { style: { fontSize: 12, color: C.sub, lineHeight: 1.6 } }, pacing.summaryText),
                            )
                          : null,
                        !hasSess
                          ? h(
                              'div',
                              {
                                style: {
                                  padding: '8px 12px',
                                  borderRadius: 10,
                                  border: `1px solid ${planSync?.mismatch ? C.warn : C.border}`,
                                  background: C.layer,
                                  display: 'grid',
                                  gap: 4,
                                  fontSize: 12,
                                  lineHeight: 1.55,
                                },
                              },
                              h(
                                'div',
                                { style: { fontWeight: 700, color: C.text } },
                                `📋 本场实际开考三题确认：客观 #${m.obj.pid} · T1 #${m.t1.pid} ${m.t1.title}（${expBadgeText(m.t1)}） · T2 #${m.t2.pid} ${m.t2.title}（${expBadgeText(m.t2)}）`,
                              ),
                              planSync?.mismatch
                                ? h(
                                    'div',
                                    { style: { color: C.warn, fontWeight: 700 } },
                                    `⚠️ 与 ${planSync.planDate || '最新'} 模考计划不一致：计划为 T1 #${planSync.plannedSlots.t1}、T2 #${planSync.plannedSlots.t2}，而本地已保存旧选题为 T1 #${m.t1.pid}、T2 #${m.t2.pid}。请先点上方「✨ 按计划对齐」或明确保留旧选题。`,
                                  )
                                : null,
                              crossConflicts.length > 0
                                ? h(
                                    'div',
                                    { style: { color: C.warn, fontWeight: 700 } },
                                    `⚠️ 跨场次题目占用冲突：${crossConflicts.map((c) => `#${c.pid} ${c.title}（同时出现在 ${c.holders.map((x) => `${x.mockTitle} ${x.slot.toUpperCase()}`).join(' 与 ')}）`).join('；')}，开考前请确认两场分配。`,
                                  )
                                : null,
                            )
                          : null,
                        hasSess && !((m.hasFamiliarConflict || m.hasActiveFamiliarConflict || m.hasEarlySolvedConflict) && familiarSlots.length > 0)
                          ? h(
                              'div',
                              { style: { display: 'flex', justifyContent: 'flex-end' } },
                              h(
                                'span',
                                { className: 'oi-pill', style: { fontSize: 12, color: C.warn, borderColor: C.warn, fontWeight: 700 } },
                                '🔒 已开考锁定三题与计时（不可中途换题）',
                              ),
                            )
                          : null,
                        (m.hasFamiliarConflict || m.hasActiveFamiliarConflict || m.hasEarlySolvedConflict) && familiarSlots.length > 0
                          ? h(
                              'div',
                              {
                                style: {
                                  padding: '10px 14px',
                                  borderRadius: 10,
                                  border: `1px solid ${C.warn}`,
                                  background: C.layer,
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  flexWrap: 'wrap',
                                  gap: 8,
                                  fontSize: 12.5,
                                  lineHeight: 1.6,
                                },
                              },
                              h(
                                'div',
                                { style: { color: C.text } },
                                h('span', { style: { fontWeight: 800, color: C.warn } }, '⚠️ 模考真实度保护（新鲜度与接触记录提醒）：'),
                                ...familiarSlots.map(({ slotKey, sl }) => {
                                  const isCurCoached = sl?.exposureStatus === 'coached_unsubmitted'
                                  if (isCurCoached) {
                                    return `${slotKey.toUpperCase()}【#${sl.pid} ${sl.title}】已有实质辅导记录（${Number(sl?.exposure?.coachedTurns || 0)} 轮对话，非全新陌生题），仅适合作为延迟复测题${sl.substitute && sl.substitute.pid !== sl.pid ? `；如需全新题可换为【#${sl.substitute.pid} ${sl.substitute.title}】` : ''}。`
                                  }
                                  return `原题【#${sl.originalPid || sl.pid} ${sl.originalTitle || sl.title}】${sl.earlySolved ? '已通过（熟题）' : '已有接触记录'}！${sl.substitute ? `可选替补【#${sl.substitute.pid} [${sl.substitute.session}] ${sl.substitute.title}（${sl.substitute.isFreshBlind ? '未发现接触记录' : sl.substitute.exposureLabel || '延迟复测'}）】。` : ''}`
                                }),
                              ),
                              h(
                                'div',
                                { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                                hasSess
                                  ? h(
                                      'span',
                                      { className: 'oi-pill', style: { fontSize: 12, color: C.warn, borderColor: C.warn, fontWeight: 700 } },
                                      '🔒 已开考锁定三题与计时（不可中途换题）',
                                    )
                                  : [
                                      ...familiarSlots
                                        .filter(({ sl }) => sl?.substitute)
                                        .flatMap(({ slotKey, sl }) => {
                                          const usingSub = m.selectedSubstitutes?.[slotKey] === sl.substitute.pid
                                          return [
                                            h(
                                              'button',
                                              {
                                                key: `pick-sub-${slotKey}-${sl.substitute.pid}`,
                                                type: 'button',
                                                className: usingSub ? 'oi-btn oi-btn-primary' : 'oi-btn',
                                                disabled: !!st.busy || hasSess,
                                                onClick: () =>
                                                  void runMockSessionAction(
                                                    {
                                                      action: 'select_substitute',
                                                      mockId: m.id,
                                                      slot: slotKey,
                                                      pid: usingSub ? null : sl.substitute.pid,
                                                    },
                                                    usingSub
                                                      ? `已恢复原题 #${sl.originalPid || sl.pid}`
                                                      : `已锁定替补真题 #${sl.substitute.pid} 计入本场模考`,
                                                  ),
                                              },
                                              usingSub
                                                ? `✓ 本场已换替补 #${sl.substitute.pid}（点此恢复）`
                                                : `🔁 选为本场替补 #${sl.substitute.pid}`,
                                            ),
                                            h(
                                              'button',
                                              {
                                                key: `open-sub-${slotKey}-${sl.substitute.pid}`,
                                                type: 'button',
                                                className: 'oi-btn',
                                                onClick: () => openOjUrl(sl.substitute.url, `${sl.substitute.pid} ${sl.substitute.title}`),
                                              },
                                              `🔗 打开替补 #${sl.substitute.pid} ${sl.substitute.title}`,
                                            ),
                                          ]
                                        }),
                                      m.t1?.pid && m.t2?.pid && m.t1.pid !== m.t2.pid
                                        ? h(
                                            'button',
                                            {
                                              key: `swap-slots-${m.id}`,
                                              type: 'button',
                                              className: 'oi-btn',
                                              disabled: !!st.busy || hasSess,
                                              onClick: () =>
                                                void runMockSessionAction(
                                                  { action: 'swap_slots', mockId: m.id },
                                                  `已互换 T1（#${m.t2.pid}）与 T2（#${m.t1.pid}）顺序`,
                                                ),
                                            },
                                            '⇄ 互换 T1/T2',
                                          )
                                        : null,
                                    ],
                              ),
                            )
                          : null,
                        h(
                          'div',
                          { className: 'oi-grid-3' },
                          ...[
                            { role: '上半场 · 客观卷（50分）', item: m.obj, isObj: true },
                            { role: `下半场 · 编程 T1（25分）${m.t1?.isSubstitute ? ' · 替补' : ''}`, item: m.t1, isObj: false },
                            { role: `下半场 · 编程 T2（25分）${m.t2?.isSubstitute ? ' · 替补' : ''}`, item: m.t2, isObj: false },
                          ].map(({ role, item, isObj }) => {
                            const hasSessionScore = hasSess && item?.points !== null && item?.points !== undefined
                            const hasHistorical = item?.historicalPoints !== null && item?.historicalPoints !== undefined
                            return h(
                              'div',
                              {
                                key: `${m.id}-${role}-${item.pid}`,
                                style: {
                                  padding: '12px 14px',
                                  borderRadius: 10,
                                  border: `1px solid ${C.border}`,
                                  background: C.layer,
                                  display: 'grid',
                                  gap: 8,
                                },
                              },
                              h('div', { style: { fontSize: 12, color: C.sub, fontWeight: 700 } }, role),
                              h('div', { style: { fontWeight: 800, fontSize: 14 } }, `#${item.pid} ${item.title}`),
                              !isObj
                                ? h(
                                    'span',
                                    {
                                      className: 'oi-pill',
                                      style: {
                                        fontSize: 11,
                                        color: expBadgeColor(item),
                                        borderColor: expBadgeColor(item),
                                        justifySelf: 'start',
                                      },
                                    },
                                    expBadgeText(item),
                                  )
                                : null,
                              h(
                                'div',
                                { style: { fontSize: 13, fontWeight: 700, color: hasSessionScore ? C.ok : C.sub } },
                                hasSess
                                  ? hasSessionScore
                                    ? `本场得分：${item.points} / ${item.maxPoints} 分`
                                    : isFinished
                                      ? `本场已结束，无有效成绩（满分 ${item.maxPoints} 分）`
                                      : isExpired
                                        ? `本场已超时，无有效成绩（满分 ${item.maxPoints} 分）`
                                        : `本场尚未提交（满分 ${item.maxPoints} 分）`
                                  : `未开考（满分 ${item.maxPoints} 分）`,
                              ),
                              hasHistorical && !item.isSubstitute
                                ? h(
                                    'div',
                                    { style: { fontSize: 11.5, color: C.sub } },
                                    `历史练习最高：${item.historicalPoints} / ${item.maxPoints} 分（不计入本场）`,
                                  )
                                : null,
                              h(
                                'div',
                                { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                                h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: hasSess && !hasSessionScore ? 'oi-btn oi-btn-primary' : 'oi-btn',
                                    disabled: !!st.busy,
                                    onClick: async () => {
                                      if (!hasSess) {
                                        const durMin = Number(m.plannedDurationMinutes || m.defaultDurationMinutes || 180)
                                        const mismatchNote = planSync?.mismatch
                                          ? `\n⚠️ 注意：当前选题（T1 #${m.t1.pid}、T2 #${m.t2.pid}）与计划（#${planSync.plannedSlots.t1} / #${planSync.plannedSlots.t2}）不一致，建议先点上方「按计划对齐」。\n`
                                          : ''
                                        const shouldStart =
                                          typeof window !== 'undefined' && typeof window.confirm === 'function'
                                            ? window.confirm(
                                                `本场模考尚未开启 ${durMin} 分钟限时计时！${mismatchNote}\n点「确定」将一键开启本场限时模考并打开 #${item.pid}；\n点「取消」仅作为场外练习打开（不计入本场模考成绩）。`,
                                              )
                                            : false
                                        if (shouldStart) {
                                          const started = await runMockSessionAction(
                                            {
                                              action: 'start',
                                              mockId: m.id,
                                              durationMinutes: durMin,
                                              ...(planSync?.mismatch ? { confirmMismatch: true } : {}),
                                            },
                                            `已开启【${m.title}】${durMin} 分钟限时计分窗口`,
                                          )
                                          if (!started) return
                                        }
                                      }
                                      openOjUrl(item.url, `${item.pid} ${item.title}`)
                                    },
                                  },
                                  hasSess
                                    ? hasSessionScore
                                      ? '🔗 查看/重交'
                                      : '🔗 去 OJ 作答'
                                    : '🔗 去 OJ 作答（未计时）',
                                ),
                                hasSessionScore || hasHistorical
                                  ? h(
                                      'button',
                                      {
                                        type: 'button',
                                        className: 'oi-btn oi-btn-primary',
                                        onClick: () =>
                                          isObj
                                            ? launchObjReview({
                                                pid: item.pid,
                                                title: item.title,
                                                session: m.title.slice(8, 15),
                                                scaledBest: item.historicalPoints ?? item.points,
                                                submissionKey: item.submissionKey || '',
                                                latestAt: item.latestAt || '',
                                                wrongDetailPending: Boolean(item.wrongDetailPending),
                                                wrongQuestions: item.wrongQuestions,
                                                wrongChoices: item.wrongChoices,
                                              })
                                            : launchGesp8Prob({
                                                pid: item.pid,
                                                luoguPid: item.luoguPid,
                                                session: item.session || '模考复盘',
                                                archetype: item.archetype,
                                                title: item.title,
                                                solved: item.solved,
                                                tag: '全真合卷复盘',
                                              }),
                                      },
                                      '🩺 赛后复盘',
                                    )
                                  : null,
                                h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: hasSessionScore || hasHistorical ? 'oi-btn oi-btn-ghost' : 'oi-btn',
                                    style:
                                      hasSessionScore || hasHistorical
                                        ? { fontSize: 11.5, padding: '4px 8px' }
                                        : { borderColor: C.accent, color: C.accent },
                                    disabled: !!st.busy,
                                    onClick: () => void requestOjUnlockSync(item.pid, `${m.title} · #${item.pid} ${item.title}`),
                                  },
                                  st.busy === 'sync:request-oj-sync'
                                    ? '拉成绩中…'
                                    : hasSessionScore || hasHistorical
                                      ? '🔄 重拉最新分'
                                      : '🔄 刚交完卷？拉成绩',
                                ),
                              ),
                            )
                          }),
                        ),
                      )
                    }),
                  )
                : h(
                    'div',
                    { className: 'oi-card', style: { display: 'grid', gap: 14 } },
                    h(
                      'div',
                      { style: { display: 'grid', gap: 4 } },
                      h('div', { style: { fontWeight: 800, fontSize: 15.5 } }, '🛡️ 八级考场四大满分模板「防手生排雷卡」（12 道致命细节自检）'),
                      h('div', { style: { fontSize: 13, color: C.sub } }, '考场上最痛的不是想不出思路，而是思路全对却因小根堆写反、忘开 long long 或 LCA 漏特判白丢 25 分！考前必通这 12 关：'),
                    ),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                      ...GESP8_TEMPLATE_PACKS.map((tp) => {
                        const tpDone = tp.questions.filter((q) => ansMap[q.id] !== undefined).length
                        return h(
                          'button',
                          {
                            key: tp.id,
                            type: 'button',
                            className: `oi-chip ${activeTpl.id === tp.id ? 'oi-chip-active' : ''}`,
                            onClick: () => setState({ gesp8TplId: tp.id }),
                          },
                          `${tp.title}（${tpDone}/${tp.questions.length}）`,
                        )
                      }),
                    ),
                    h(
                      'div',
                      { style: { display: 'grid', gap: 6 } },
                      h('div', { style: { fontSize: 12.5, fontWeight: 700, color: C.accent } }, `核心标准骨架速览 · ${activeTpl.badge}`),
                      h('pre', { className: 'oi-code-block', style: { margin: 0, fontSize: 12.5, lineHeight: 1.55 } }, activeTpl.skeleton),
                    ),
                    h(
                      'div',
                      { style: { display: 'grid', gap: 12 } },
                      ...activeTpl.questions.map((q, idx) => {
                        const picked = ansMap[q.id]
                        const answered = picked !== undefined
                        const isRight = picked === q.ans
                        return h(
                          'div',
                          {
                            key: q.id,
                            style: {
                              padding: '13px 15px',
                              borderRadius: 10,
                              border: `1px solid ${answered ? (isRight ? C.ok : C.warn) : C.border}`,
                              background: C.base,
                              display: 'grid',
                              gap: 10,
                            },
                          },
                          h('div', { style: { fontWeight: 700, fontSize: 13.5, lineHeight: 1.5 } }, `排雷点 ${idx + 1} · ${q.q}`),
                          h(
                            'div',
                            { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                            ...q.options.map((opt, oIdx) => {
                              const isChosen = picked === oIdx
                              const showCorrect = answered && isRight && oIdx === q.ans
                              return h(
                                'button',
                                {
                                  key: oIdx,
                                  type: 'button',
                                  className: 'oi-btn',
                                  style: showCorrect
                                    ? { borderColor: C.ok, color: C.ok, fontWeight: 700 }
                                    : isChosen
                                      ? { borderColor: C.err, color: C.err }
                                      : {},
                                  onClick: () => answerGesp8Quiz(q.id, oIdx, oIdx === q.ans),
                                },
                                opt,
                              )
                            }),
                          ),
                          answered
                            ? h(
                                'div',
                                {
                                  style: {
                                    fontSize: 12.5,
                                    lineHeight: 1.6,
                                    padding: '8px 12px',
                                    borderRadius: 8,
                                    background: C.layer,
                                    color: isRight ? C.ok : C.text,
                                  },
                                },
                                isRight
                                  ? `✅ 防坑到位！${q.explain}`
                                  : '❌ 还没选对！先对照模板细节再排一遍，或点下方问教练（绝不直接给答案）',
                              )
                            : null,
                          h(
                            'div',
                            { style: { display: 'flex', justifyContent: 'flex-end', gap: 8, flexWrap: 'wrap' } },
                            answered && isRight
                              ? h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: st.quizEverWrongIds?.[q.id] ? 'oi-btn oi-btn-primary' : 'oi-btn',
                                    style: { fontSize: 12, padding: '5px 11px' },
                                    disabled: !!st.busy,
                                    onClick: () =>
                                      launchQuizVariantCheck(activeTpl.title, q, {
                                        tab: 'gesp8',
                                        gesp8SubTab: 'templates',
                                        gesp8TplId: activeTpl.id,
                                        label: `↩ 返回模板排雷 · ${activeTpl.title.replace(/^模板\s*\S+\s*·\s*/, '').slice(0, 10)}`,
                                      }),
                                  },
                                  st.quizEverWrongIds?.[q.id]
                                    ? '🧪 刚才试错过，出 1 道同考点变式验真 →'
                                    : '🧪 出 1 道同考点变式验真 →',
                                )
                              : null,
                            h(
                              'button',
                              {
                                type: 'button',
                                className: answered && !isRight ? 'oi-btn oi-btn-primary' : 'oi-btn oi-btn-ghost',
                                style: { fontSize: 12, padding: '5px 11px' },
                                disabled: !!st.busy,
                                onClick: () =>
                                  launchQuizDrill(activeTpl.title, q, picked, {
                                    tab: 'gesp8',
                                    gesp8SubTab: 'templates',
                                    gesp8TplId: activeTpl.id,
                                    label: `↩ 返回模板排雷 · ${activeTpl.title.replace(/^模板\s*\S+\s*·\s*/, '').slice(0, 10)}`,
                                  }),
                              },
                              answered && !isRight ? '💬 这处细节没懂，让教练带我推 →' : '💬 问教练这处模板细节',
                            ),
                          ),
                        )
                      }),
                    ),
                  ),
        ),
      )
    }

                  // Optional Pilot Card: 📐 看图读式｜几何与二次式（第 1 关试水，默认折叠，不增加当天负担）
    function renderGeoQuadPanel(data, st, opts = {}) {
      const alwaysOpen = Boolean(opts?.alwaysOpen)
      if (!data?.geoQuad) return null
      return (() => {
                        const gq = data.geoQuad
                        const gqSum = gq.summary || {}
        const canOpenRetest = Boolean(gq.retestDueNow || !data?.isWindows)
        const scope = st.geoQuadScope === 'retest' && canOpenRetest ? 'retest' : 'pilot'
        const activeList = scope === 'retest' ? gq.retestCards || [] : gq.pilotCards || []
        const defaultCard =
          scope === 'retest'
            ? activeList.find((c) => c.id === gq.recommendedRetestId) || activeList[0]
            : activeList.find((c) => !c.passed) || activeList[0]
        const activeCard = activeList.find((c) => c.id === st.geoQuadCardId) || defaultCard || null
        const cardDraft = activeCard ? getGeoQuadDraft(activeCard) : { points: [], input: '', direction: '', exprIdx: null }
        const cardFb = activeCard ? st.geoQuadFeedback?.[activeCard.id] || null : null
                        return h(
                          'div',
                          {
                            className: 'oi-card',
                            style: {
                              display: 'grid',
                              gap: 12,
                              borderColor: (alwaysOpen || st.geoQuadOpen) ? C.ok : C.border,
                            },
                          },
                          h(
                            'div',
                            { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 } },
                            h(
                              'div',
                              { style: { display: 'grid', gap: 3 } },
                              h(
                                'div',
                                { style: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' } },
                                h('span', { style: { fontWeight: 800, fontSize: 15 } }, `📐 ${gq.title}`),
                                h(
                                  'span',
                                  {
                                    className: 'oi-pill',
                                    style: {
                                      fontSize: 11.5,
                                      color: gqSum.passedCount >= (gqSum.totalPilot || 3) ? C.ok : C.accent,
                                      borderColor: gqSum.passedCount >= (gqSum.totalPilot || 3) ? C.ok : C.accent,
                                    },
                                  },
                                  `第 1 关进度 ${gqSum.passedCount || 0}/${gqSum.totalPilot || 3}`,
                                ),
                                gq.retestDueNow
                                  ? h(
                                      'span',
                                      { className: 'oi-pill', style: { fontSize: 11.5, color: C.warn, borderColor: C.warn } },
                                      '🔔 3日换图复测已到期',
                                    )
                                  : gq.retestDueDate
                                    ? h(
                                        'span',
                                        { className: 'oi-pill', style: { fontSize: 11.5, color: C.sub, borderColor: C.border } },
                                        `📅 ${gq.retestDueDate} 换图复测`,
                                      )
                                    : null,
                              ),
                              h(
                                'div',
                                { style: { fontSize: 12.5, color: C.sub } },
                                alwaysOpen
                                  ? '先自己看图算出每一步再点提交；3 日换图复测检验知识是否真正留存。'
                                  : '备选短练（不占今日必做任务，等排列组合刷完随时点开试水 3 张图，约 5～8 分钟）。',
                              ),
                              !data?.isWindows
                                ? h(
                                    'div',
                                    { style: { fontSize: 11.5, color: C.sub } },
                                    `👨‍💻 家长三项指标：独立首答 ${gqSum.independentFirstCount || 0}/${gqSum.attemptedCount || 0} · 量选错 ${gqSum.wrongQuantityCount || 0} 次 · 换图复测独立过 ${gqSum.retestIndependentCount || 0}/${gqSum.retestAttemptedCount || 0}`,
                                  )
                                : null,
                            ),
                            alwaysOpen
                              ? null
                              : h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: st.geoQuadOpen ? 'oi-btn' : 'oi-btn oi-btn-primary',
                                    onClick: () => setState({ geoQuadOpen: !st.geoQuadOpen }),
                                  },
                                  st.geoQuadOpen ? '▲ 收起看图读式' : '▶ 展开试水第 1 关（3 题）',
                                ),
                          ),
                          (alwaysOpen || st.geoQuadOpen) && activeCard
                            ? h(
                                'div',
                                { style: { display: 'grid', gap: 12, paddingTop: 6, borderTop: `1px solid ${C.border}` } },
                                h(
                                  'div',
                                  { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                                  h(
                                    'div',
                                    { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                                    ...(gq.pilotCards || []).map((c) =>
                                      h(
                                        'button',
                                        {
                                          key: c.id,
                                          type: 'button',
                                          className: `oi-chip ${scope === 'pilot' && activeCard.id === c.id ? 'oi-chip-active' : ''}`,
                                          onClick: () => setState({ geoQuadScope: 'pilot', geoQuadCardId: c.id }),
                                        },
                                        `${c.passed ? '✓ ' : ''}第 ${c.order} 题`,
                                      ),
                                    ),
                                    canOpenRetest
                                      ? h(
                                          'button',
                                          {
                                            type: 'button',
                                            className: `oi-chip ${scope === 'retest' ? 'oi-chip-active' : ''}`,
                                            onClick: () =>
                                              setState({
                                                geoQuadScope: 'retest',
                                                geoQuadCardId: gq.recommendedRetestId || gq.retestCards?.[0]?.id || '',
                                              }),
                                          },
                                          gq.retestDueNow ? '🔁 隔日换图复测（到期）' : '🔁 预览换图复测',
                                        )
                                      : null,
                                    scope === 'retest' && canOpenRetest && (gq.retestCards || []).length > 1
                                      ? (gq.retestCards || []).map((rc) =>
                                          h(
                                            'button',
                                            {
                                              key: rc.id,
                                              type: 'button',
                                              className: `oi-chip ${activeCard.id === rc.id ? 'oi-chip-active' : ''}`,
                                              onClick: () => setState({ geoQuadScope: 'retest', geoQuadCardId: rc.id }),
                                            },
                                            `${rc.passed ? '✓ ' : ''}${rc.id === gq.recommendedRetestId ? '⭐ ' : ''}复测 ${rc.order}`,
                                          ),
                                        )
                                      : null,
                                  ),
                                  activeCard.attempts > 0
                                    ? h(
                                        'span',
                                        { style: { fontSize: 12, color: activeCard.passed ? C.ok : C.warn, fontWeight: 700 } },
                                        activeCard.passed
                                          ? activeCard.firstIndependent
                                            ? '🌟 首次独立答对'
                                            : '✓ 已过关（非首次独立）'
                                          : `已作答 ${activeCard.attempts} 次 · 继续核对`,
                                      )
                                    : h('span', { style: { fontSize: 12, color: C.sub } }, '先不求助，试着自己看图算一遍'),
                                ),
                                h(
                                  'div',
                                  { style: { padding: '12px 14px', borderRadius: 10, background: C.layer, display: 'grid', gap: 12 } },
                                  h('div', { style: { fontWeight: 700, fontSize: 14, lineHeight: 1.65 } }, activeCard.prompt),
                                  renderGeoGridSvg(activeCard, cardDraft, (gx, gy) => toggleGeoGridPoint(activeCard, gx, gy)),
                                  activeCard.grid?.drawStyle !== 'slope'
                                    ? h(
                                        'div',
                                        { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                                        h(
                                          'span',
                                          { style: { fontSize: 12, color: C.sub } },
                                          cardDraft.points.length > 0
                                            ? `已点选路径：${cardDraft.points.map((p) => `(${p.x},${p.y})`).join(' → ')}`
                                            : '提示：可直接点击图中格点画线（选填，用来辅助检查）',
                                        ),
                                        cardDraft.points.length > 0
                                          ? h(
                                              'button',
                                              {
                                                type: 'button',
                                                className: 'oi-btn',
                                                style: { padding: '2px 8px', fontSize: 11.5 },
                                                onClick: () => updateGeoQuadDraft(activeCard.id, { points: cardDraft.points.slice(0, -1) }),
                                              },
                                              '↩ 撤销一点',
                                            )
                                          : null,
                                        cardDraft.points.length > 0
                                          ? h(
                                              'button',
                                              {
                                                type: 'button',
                                                className: 'oi-btn',
                                                style: { padding: '2px 8px', fontSize: 11.5 },
                                                onClick: () => updateGeoQuadDraft(activeCard.id, { points: [] }),
                                              },
                                              '🗑️ 清除重画',
                                            )
                                          : null,
                                      )
                                    : null,
                                  activeCard.kind === 'slope_dual'
                                    ? h(
                                        'div',
                                        { style: { display: 'grid', gap: 10 } },
                                        h(
                                          'div',
                                          { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                                          h('span', { style: { fontSize: 13, fontWeight: 700 } }, '① 往右走时高度变化方向：'),
                                          h(
                                            'button',
                                            {
                                              type: 'button',
                                              className: `oi-chip ${cardDraft.direction === 'up' ? 'oi-chip-active' : ''}`,
                                              onClick: () => updateGeoQuadDraft(activeCard.id, { direction: 'up' }),
                                            },
                                            '↗ 上升 (+)',
                                          ),
                                          h(
                                            'button',
                                            {
                                              type: 'button',
                                              className: `oi-chip ${cardDraft.direction === 'down' ? 'oi-chip-active' : ''}`,
                                              onClick: () => updateGeoQuadDraft(activeCard.id, { direction: 'down' }),
                                            },
                                            '↘ 下降 (-)',
                                          ),
                                          h('input', {
                                            type: 'text',
                                            className: 'oi-input-sm',
                                            style: { width: 190, fontSize: 13 },
                                            placeholder: activeCard.inputPlaceholder || '如 1/2 或 0.5',
                                            value: cardDraft.input,
                                            onChange: (e) => updateGeoQuadDraft(activeCard.id, { input: e.target.value }),
                                            onKeyDown: (e) => {
                                              handleTextareaSelectAll(e)
                                              if (e.key === 'Enter') void submitGeoQuadCard(activeCard, scope)
                                            },
                                          }),
                                          h('span', { style: { fontSize: 12, color: C.sub } }, activeCard.unitLabel || ''),
                                        ),
                                        h('div', { style: { fontSize: 13, fontWeight: 700 } }, `② ${activeCard.exprPrompt || '选择对应算式：'}`),
                                        h(
                                          'div',
                                          { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8 } },
                                          ...(activeCard.exprOptions || []).map((optText, idx) =>
                                            h(
                                              'button',
                                              {
                                                key: `expr-${idx}`,
                                                type: 'button',
                                                className: `oi-btn ${cardDraft.exprIdx === idx ? 'oi-btn-primary' : ''}`,
                                                style: { textAlign: 'left', fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 12.5 },
                                                onClick: () => updateGeoQuadDraft(activeCard.id, { exprIdx: idx }),
                                              },
                                              `${String.fromCharCode(65 + idx)}. ${optText}`,
                                            ),
                                          ),
                                        ),
                                      )
                                    : h(
                                        'div',
                                        { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                                        h('input', {
                                          type: 'text',
                                          className: 'oi-input-sm',
                                          style: { width: 220, fontSize: 13 },
                                          placeholder: activeCard.inputPlaceholder || '输入数值',
                                          value: cardDraft.input,
                                          onChange: (e) => updateGeoQuadDraft(activeCard.id, { input: e.target.value }),
                                          onKeyDown: (e) => {
                                            handleTextareaSelectAll(e)
                                            if (e.key === 'Enter') void submitGeoQuadCard(activeCard, scope)
                                          },
                                        }),
                                        h('span', { style: { fontSize: 12.5, color: C.sub } }, activeCard.unitLabel || ''),
                                      ),
                                  h(
                                    'div',
                                    { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                                    h(
                                      'button',
                                      {
                                        type: 'button',
                                        className: 'oi-btn oi-btn-primary',
                                        disabled: st.geoQuadBusy === activeCard.id,
                                        onClick: () => void submitGeoQuadCard(activeCard, scope),
                                      },
                                      st.geoQuadBusy === activeCard.id ? '校验中…' : '✅ 提交答案',
                                    ),
                                    activeCard.allowStuckCalcNote && !activeCard.passed
                                      ? h(
                                          'button',
                                          {
                                            type: 'button',
                                            className: 'oi-btn',
                                            disabled: st.geoQuadBusy === activeCard.id,
                                            onClick: () => void submitGeoQuadCard(activeCard, scope, { stuckCalc: true }),
                                          },
                                          '🤔 会画直线，但忘了怎么算长度',
                                        )
                                      : null,
                                    h(
                                      'button',
                                      {
                                        type: 'button',
                                        className: 'oi-btn',
                                        disabled: Boolean(st.busy),
                                        onClick: () => void launchGeoQuadCoach(activeCard, scope),
                                      },
                                      '🩺 找教练聊这张卡（保留草稿）',
                                    ),
                                  ),
                                  cardFb
                                    ? h(
                                        'div',
                                        {
                                          style: {
                                            padding: '10px 12px',
                                            borderRadius: 8,
                                            border: `1px solid ${cardFb.correct ? C.ok : C.warn}`,
                                            background: C.base,
                                            fontSize: 13,
                                            lineHeight: 1.65,
                                          },
                                        },
                                        cardFb.correct
                                          ? h(
                                              'div',
                                              { style: { display: 'grid', gap: 4 } },
                                              h('div', { style: { fontWeight: 800, color: C.ok } }, '🎉 答对了！'),
                                              cardFb.explanation ? h('div', { style: { color: C.text } }, cardFb.explanation) : null,
                                            )
                                          : h(
                                              'div',
                                              { style: { display: 'grid', gap: 4 } },
                                              h('div', { style: { fontWeight: 800, color: C.warn } }, '还差一点点：'),
                                              h('div', { style: { color: C.text } }, cardFb.diagnosticHint || '先回到图上核对一下走了哪几格。'),
                                            ),
                                      )
                                    : activeCard.passed && activeCard.explanation
                                      ? h(
                                          'div',
                                          {
                                            style: {
                                              padding: '10px 12px',
                                              borderRadius: 8,
                                              border: `1px solid ${C.ok}`,
                                              background: C.base,
                                              fontSize: 12.5,
                                              color: C.text,
                                            },
                                          },
                                          `✓ 已通关解析：${activeCard.explanation}`,
                                        )
                                      : null,
                                ),
                              )
                            : null,
                        )
                      })()
    }

    function CombinatoricsTab({ data, st }) {
      const isPostGesp8 = Boolean(data?.gesp8?.summary?.examPassed)
      const gqSum = data?.geoQuad?.summary || {}
      const retestIncomplete = Boolean(
        data?.geoQuad?.retestDueNow &&
          Array.isArray(data?.geoQuad?.retestCards) &&
          data.geoQuad.retestCards.length > 0 &&
          (gqSum.retestPassedCount || 0) < (gqSum.retestTotal || 3),
      )
      const activeMathTab = isPostGesp8
        ? st.mathSubTab === 'geo' || st.mathSubTab === 'combo'
          ? st.mathSubTab
          : retestIncomplete
            ? 'geo'
            : 'combo'
        : 'combo'
      const mathHeader = isPostGesp8
        ? h(
            'div',
            { className: 'oi-card', style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '12px 16px' } },
            h(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' } },
              h('span', { style: { fontSize: 15.5, fontWeight: 800 } }, '📐 数学短练'),
              h(
                'div',
                { className: 'oi-nav-seg' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: `oi-nav-btn ${activeMathTab === 'geo' ? 'oi-nav-btn-active' : ''}`,
                    onClick: () => setState({ mathSubTab: 'geo', geoQuadOpen: true }),
                  },
                  data?.geoQuad?.summary?.retestTotal
                    ? `📐 几何看图读式（复测 ${gqSum.retestPassedCount || 0}/${gqSum.retestTotal || 3}）`
                    : '📐 几何看图读式',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: `oi-nav-btn ${activeMathTab === 'combo' ? 'oi-nav-btn-active' : ''}`,
                    onClick: () => setState({ mathSubTab: 'combo' }),
                  },
                  data?.combinatorics?.summary?.practiceTotal
                    ? `🎲 排列组合（${data.combinatorics.summary.practicePassed || 0}/${data.combinatorics.summary.practiceTotal}）`
                    : '🎲 排列组合',
                ),
              ),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'oi-btn',
                style: { fontSize: 12, padding: '5px 11px' },
                onClick: () => setState({ tab: 'practice', lastLibraryTab: 'practice' }),
              },
              '🧮 读题与建模训练营 →',
            ),
          )
        : null
      if (isPostGesp8 && activeMathTab === 'geo') {
        return h(
          'div',
          { className: 'oi-scroll' },
          h(
            'div',
            { className: 'oi-wrap', style: { display: 'grid', gap: 14 } },
            mathHeader,
            renderGeoQuadPanel(data, st, { alwaysOpen: true }) ||
              h('div', { className: 'oi-card', style: { color: C.sub, textAlign: 'center', padding: '28px 18px' } }, '几何看图读式题库加载中…'),
          ),
        )
      }
      const combo = data?.combinatorics
      if (!combo || !Array.isArray(combo.stages) || combo.stages.length === 0) {
        return h(
          'div',
          { className: 'oi-scroll' },
          h(
            'div',
            { className: 'oi-wrap', style: { display: 'grid', gap: 14 } },
            mathHeader,
            h('div', { style: { color: C.sub, textAlign: 'center', paddingTop: 40 } }, '排列组合题库加载中…'),
          ),
        )
      }
      const stages = combo.stages
      const exam = combo.exam || { title: '第 7 关 · 闭卷 12 题综合测', passScore: 10, questions: [] }
      const sum = combo.summary || {}
      const lastResult = combo.progress?.exam?.lastResult || null
      const examActive = Boolean(st.comboExamActive)
      const activeStage = examActive
        ? null
        : stages.find((s) => s.id === st.comboStageId) || (st.comboStageId === 'exam' ? null : stages[0])
      const isExamView = examActive || st.comboStageId === 'exam'
      const stageMap = new Map(stages.map((s) => [s.id, s.title]))

      return h(
        'div',
        { className: 'oi-scroll' },
        h(
          'div',
          { className: 'oi-wrap', style: { display: 'grid', gap: 14 } },
          mathHeader,
          // Top hero card
          h(
            'div',
            { className: 'oi-card', style: { display: 'grid', gap: 10 } },
            h(
              'div',
              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 } },
              h(
                'div',
                null,
                h('div', { style: { fontSize: 16.5, fontWeight: 800 } }, `🎲 ${combo.title || '排列组合专题特训'}`),
                h('div', { style: { fontSize: 12.5, color: C.sub, marginTop: 2 } }, combo.subtitle || ''),
              ),
              h(
                'div',
                { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                h(
                  'span',
                  { className: 'oi-pill', style: { fontWeight: 700, color: sum.practicePassed >= sum.practiceTotal && sum.practiceTotal > 0 ? C.ok : C.accent } },
                  `阶梯练习 ${sum.practicePassed || 0}/${sum.practiceTotal || 0}`,
                ),
                (sum.practiceLocked || 0) > 0
                  ? h('span', { className: 'oi-pill', style: { fontWeight: 700, color: C.warn, borderColor: C.warn } }, `🔒 待教练拆题解锁 ${sum.practiceLocked} 题`)
                  : null,
                h(
                  'span',
                  {
                    className: 'oi-pill',
                    style: {
                      fontWeight: 700,
                      color: sum.examPassed ? C.ok : C.text,
                      borderColor: sum.examPassed ? C.ok : C.border,
                    },
                  },
                  sum.examBestScore !== null && sum.examBestScore !== undefined
                    ? `闭卷最高 ${sum.examBestScore}/${sum.examTotal || 12}${sum.examPassed ? ' · ✓ 已通关' : `（目标 ≥ ${sum.examPassScore || 10}）`}`
                    : `闭卷综合测（目标 ≥ ${sum.examPassScore || 10}/${sum.examTotal || 12}）`,
                ),
              ),
            ),
            !examActive
              ? h(
                  'div',
                  { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                  ...stages.map((s) => {
                    const stPassed = s.questions.filter((q) => q.status === 'passed').length
                    const stLocked = s.questions.filter((q) => q.status === 'locked').length
                    const isAct = !isExamView && activeStage?.id === s.id
                    return h(
                      'button',
                      {
                        key: s.id,
                        type: 'button',
                        className: `oi-chip ${isAct ? 'oi-chip-active' : ''}`,
                        style: {
                          fontWeight: isAct ? 800 : 600,
                          borderColor: isAct ? C.accent : stLocked > 0 ? C.warn : stPassed === s.questions.length ? C.ok : C.border,
                          color: stPassed === s.questions.length && !isAct ? C.ok : undefined,
                        },
                        onClick: () => setState({ comboStageId: s.id, comboExamActive: false }),
                      },
                      `${s.order}. ${s.title.replace(/^第\s*\d+\s*关\s*·\s*/, '')} (${stPassed}/${s.questions.length}${stLocked > 0 ? ` 🔒${stLocked}` : ''})`,
                    )
                  }),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: `oi-chip ${isExamView ? 'oi-chip-active' : ''}`,
                      style: {
                        fontWeight: 800,
                        borderColor: isExamView ? C.accent : sum.examPassed ? C.ok : C.warn,
                        color: sum.examPassed && !isExamView ? C.ok : undefined,
                      },
                      onClick: () => setState({ comboStageId: 'exam', comboExamActive: false }),
                    },
                    `🏆 7. 闭卷综合测 (${sum.examBestScore !== null && sum.examBestScore !== undefined ? `${sum.examBestScore}/${sum.examTotal || 12}` : `${sum.examTotal || 12}题`})`,
                  ),
                )
              : h(
                  'div',
                  {
                    style: {
                      padding: '8px 12px',
                      borderRadius: 10,
                      background: C.layer,
                      border: `1px solid ${C.warn}`,
                      fontSize: 12.5,
                      color: C.warn,
                      fontWeight: 700,
                    },
                  },
                  `🔒 闭卷综合测进行中：已自动隐藏第 1~6 关全部口诀卡与练习题，必须答完 ${exam.questions.length} 题一次性交卷！`,
                ),
          ),

          // Practice Stage View (Stages 1~6, strictly hidden during closed-book exam)
          !isExamView && activeStage
            ? h(
                'div',
                { style: { display: 'grid', gap: 12 } },
                h(
                  'div',
                  { className: 'oi-card', style: { display: 'grid', gap: 10 } },
                  h(
                    'div',
                    { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                    h(
                      'div',
                      null,
                      h('div', { style: { fontWeight: 800, fontSize: 15 } }, activeStage.title),
                      h('div', { style: { fontSize: 12.5, color: C.sub, marginTop: 2 } }, activeStage.tagline),
                    ),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-chip',
                          onClick: () => setState({ comboShowSheet: !st.comboShowSheet }),
                        },
                        st.comboShowSheet ? '📖 收起 1 分钟口诀卡' : '📖 展开 1 分钟口诀卡',
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-btn oi-btn-primary',
                          style: { fontSize: 12, padding: '5px 12px' },
                          disabled: !!st.busy,
                          onClick: () => launchCombinatoricsConcept(activeStage),
                        },
                        '💬 听不懂？让教练大白话讲透',
                      ),
                    ),
                  ),
                  st.comboShowSheet && Array.isArray(activeStage.cheatSheet)
                    ? h(
                        'div',
                        { className: 'oi-grid-3', style: { gap: 10 } },
                        ...activeStage.cheatSheet.map((card, ci) =>
                          h(
                            'div',
                            {
                              key: ci,
                              style: {
                                padding: '10px 12px',
                                borderRadius: 10,
                                background: C.base,
                                border: `1px solid ${C.border}`,
                                display: 'grid',
                                gap: 5,
                              },
                            },
                            h('div', { style: { fontWeight: 800, fontSize: 13, color: C.accent } }, `🔑 ${card.title}`),
                            h('div', { style: { fontSize: 12.5, lineHeight: 1.6, color: C.text } }, card.body),
                          ),
                        ),
                      )
                    : null,
                ),
                ...activeStage.questions.map((q, qi) => {
                  const isPassed = q.status === 'passed'
                  const isLocked = q.status === 'locked'
                  const isUnlocked = q.status === 'unlocked'
                  const isBusy = st.comboBusyQid === q.id
                  return h(
                    'div',
                    {
                      key: q.id,
                      className: 'oi-card',
                      style: {
                        display: 'grid',
                        gap: 10,
                        borderColor: isPassed ? C.ok : isLocked ? C.warn : isUnlocked ? C.accent : C.border,
                      },
                    },
                    h(
                      'div',
                      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                      h('span', { style: { fontWeight: 800, fontSize: 13.5, color: C.accent } }, `第 ${qi + 1} 题（${q.type === 'judge' ? '判断题' : '单选题'}）`),
                      h(
                        'span',
                        {
                          className: 'oi-pill',
                          style: {
                            fontSize: 11.5,
                            fontWeight: 700,
                            color: isPassed ? C.ok : isLocked ? C.warn : isUnlocked ? C.accent : C.sub,
                            borderColor: isPassed ? C.ok : isLocked ? C.warn : isUnlocked ? C.accent : C.border,
                          },
                        },
                        isPassed
                          ? '✓ 已通关'
                          : isLocked
                            ? '🔒 答错已锁定 · 需过变式解锁'
                            : isUnlocked
                              ? '🔓 变式已过关 · 请重新选答'
                              : '🎯 待挑战',
                      ),
                    ),
                    h('div', { style: { fontSize: 14, lineHeight: 1.7 } }, ...renderRichMessage(q.stem, `cb-q-${q.id}`)),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                      ...q.options.map((opt, oIdx) => {
                        const isLast = q.lastPickedIdx === oIdx
                        const optDisabled = Boolean(isBusy || isLocked || isPassed)
                        return h(
                          'button',
                          {
                            key: oIdx,
                            type: 'button',
                            className: 'oi-btn',
                            disabled: optDisabled,
                            style:
                              isPassed && isLast
                                ? { borderColor: C.ok, color: C.ok, fontWeight: 700 }
                                : isLocked && isLast
                                  ? { borderColor: C.err, color: C.err }
                                  : isLocked || isPassed
                                    ? { opacity: 0.65 }
                                    : {},
                            onClick: () => answerCombinatoricsPractice(q.id, oIdx),
                          },
                          opt,
                        )
                      }),
                    ),
                    isPassed && q.explanation
                      ? h(
                          'div',
                          {
                            style: {
                              padding: '9px 12px',
                              borderRadius: 10,
                              background: C.base,
                              border: `1px solid ${C.ok}`,
                              fontSize: 13,
                              lineHeight: 1.65,
                              color: C.ok,
                            },
                          },
                          `✅ 稳准狠！${q.explanation}`,
                        )
                      : null,
                    isLocked
                      ? h(
                          'div',
                          {
                            style: {
                              padding: '9px 12px',
                              borderRadius: 10,
                              background: C.base,
                              border: `1px solid ${C.warn}`,
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              flexWrap: 'wrap',
                              gap: 8,
                            },
                          },
                          h(
                            'span',
                            { style: { fontSize: 12.5, color: C.text } },
                            '❌ 还没选对！为防盲蒙试错，本题选项已锁定。点右侧让教练用小数字带你拆透并过 1 道小变式后自动解锁！',
                          ),
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'oi-btn oi-btn-primary',
                              style: { fontSize: 12.5, padding: '5px 12px' },
                              disabled: !!st.busy,
                              onClick: () => launchCombinatoricsDrill(q, activeStage.title, q.lastPickedIdx),
                            },
                            '🩺 让教练带我拆透这题（过变式解锁） →',
                          ),
                        )
                      : !isPassed
                        ? h(
                            'div',
                            { style: { display: 'flex', justifyContent: 'flex-end' } },
                            h(
                              'button',
                              {
                                type: 'button',
                                className: 'oi-btn oi-btn-ghost',
                                style: { fontSize: 12 },
                                disabled: !!st.busy,
                                onClick: () => launchCombinatoricsDrill(q, activeStage.title, isUnlocked ? undefined : q.lastPickedIdx),
                              },
                              '💬 没把握？先让教练带我用小数字拆一拆',
                            ),
                          )
                        : null,
                  )
                }),
              )
            : null,

          // Stage 7: Closed-book 12-question exam
          isExamView
            ? !examActive
              ? h(
                  'div',
                  { style: { display: 'grid', gap: 12 } },
                  h(
                    'div',
                    { className: 'oi-card', style: { display: 'grid', gap: 10 } },
                    h('div', { style: { fontWeight: 800, fontSize: 15.5 } }, `🏆 ${exam.title}`),
                    h('div', { style: { fontSize: 13, lineHeight: 1.65, color: C.text } }, exam.description || ''),
                    h(
                      'div',
                      { style: { display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' } },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'oi-btn oi-btn-primary',
                          style: { padding: '8px 16px', fontSize: 13.5 },
                          onClick: () => setState({ comboStageId: 'exam', comboExamActive: true, comboExamDraft: {}, error: null, notice: null }),
                        },
                        lastResult ? '🔁 再刷一次闭卷 12 题综合测' : '📝 开始闭卷 12 题综合测（一交定音）',
                      ),
                      lastResult
                        ? h(
                            'span',
                            {
                              className: 'oi-pill',
                              style: {
                                fontWeight: 700,
                                color: lastResult.passed ? C.ok : C.warn,
                                borderColor: lastResult.passed ? C.ok : C.warn,
                              },
                            },
                            `最近一次：${lastResult.score}/${lastResult.total}${lastResult.passed ? '（已达标通关）' : `（未达 ${lastResult.passScore} 分）`}`,
                          )
                        : null,
                    ),
                    lastResult && Array.isArray(lastResult.weakStages) && lastResult.weakStages.length > 0
                      ? h(
                          'div',
                          { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', paddingTop: 4 } },
                          h('span', { style: { fontSize: 12.5, fontWeight: 700, color: C.warn } }, '薄弱关卡一键回炉：'),
                          ...lastResult.weakStages.map((w) =>
                            h(
                              'button',
                              {
                                key: w.stageId,
                                type: 'button',
                                className: 'oi-chip',
                                style: { borderColor: C.warn, color: C.warn },
                                onClick: () => setState({ comboStageId: w.stageId, comboExamActive: false }),
                              },
                              `↩ ${w.title.replace(/^第\s*\d+\s*关\s*·\s*/, '')}（错 ${w.wrongCount} 题）`,
                            ),
                          ),
                        )
                      : null,
                  ),
                  lastResult
                    ? h(
                        'div',
                        { style: { display: 'grid', gap: 10 } },
                        h('div', { style: { fontWeight: 800, fontSize: 14 } }, `最近一次闭卷逐题反馈（答错题不直接亮答案，可让教练带拆）：`),
                        ...exam.questions.map((eq, idx) => {
                          const rr = lastResult.results?.[eq.id]
                          const isCorr = Boolean(rr?.correct)
                          const pickedLbl = rr && Number.isInteger(rr.pickedIdx) && eq.options?.[rr.pickedIdx] ? eq.options[rr.pickedIdx] : '未作答'
                          const stTitle = stageMap.get(eq.stageId) || '综合测'
                          return h(
                            'div',
                            {
                              key: eq.id,
                              className: 'oi-card',
                              style: { display: 'grid', gap: 8, borderColor: isCorr ? C.ok : C.warn },
                            },
                            h(
                              'div',
                              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 } },
                              h('span', { style: { fontWeight: 700, fontSize: 13 } }, `第 ${idx + 1} 题 · ${stTitle.replace(/^第\s*\d+\s*关\s*·\s*/, '')}`),
                              h(
                                'span',
                                { className: 'oi-pill', style: { fontSize: 11.5, fontWeight: 700, color: isCorr ? C.ok : C.err, borderColor: isCorr ? C.ok : C.err } },
                                isCorr ? `✓ 答对（你选 ${pickedLbl}）` : `❌ 答错（你选 ${pickedLbl}）`,
                              ),
                            ),
                            h('div', { style: { fontSize: 13.5, lineHeight: 1.65 } }, ...renderRichMessage(eq.stem, `cb-res-${eq.id}`)),
                            isCorr && rr?.explanation
                              ? h('div', { style: { fontSize: 12.5, color: C.ok } }, `✅ ${rr.explanation}`)
                              : h(
                                  'div',
                                  { style: { display: 'flex', justifyContent: 'flex-end' } },
                                  h(
                                    'button',
                                    {
                                      type: 'button',
                                      className: 'oi-btn oi-btn-primary',
                                      style: { fontSize: 12 },
                                      disabled: !!st.busy,
                                      onClick: () => launchCombinatoricsDrill(eq, stTitle, rr?.pickedIdx),
                                    },
                                    '🩺 让教练带我拆透这题 →',
                                  ),
                                ),
                          )
                        }),
                      )
                    : null,
                )
              : h(
                  'div',
                  { style: { display: 'grid', gap: 12 } },
                  ...exam.questions.map((eq, idx) => {
                    const draftPicked = st.comboExamDraft?.[eq.id]
                    return h(
                      'div',
                      { key: eq.id, className: 'oi-card', style: { display: 'grid', gap: 10 } },
                      h(
                        'div',
                        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 } },
                        h('span', { style: { fontWeight: 800, fontSize: 13.5, color: C.accent } }, `闭卷第 ${idx + 1}/${exam.questions.length} 题（${eq.type === 'judge' ? '判断题' : '单选题'}）`),
                        h('span', { style: { fontSize: 12, color: Number.isInteger(draftPicked) ? C.ok : C.sub, fontWeight: 600 } }, Number.isInteger(draftPicked) ? '✓ 已作答' : '未选'),
                      ),
                      h('div', { style: { fontSize: 14, lineHeight: 1.7 } }, ...renderRichMessage(eq.stem, `cb-ex-${eq.id}`)),
                      h(
                        'div',
                        { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                        ...eq.options.map((opt, oIdx) => {
                          const isSelected = draftPicked === oIdx
                          return h(
                            'button',
                            {
                              key: oIdx,
                              type: 'button',
                              className: `oi-btn ${isSelected ? 'oi-btn-primary' : ''}`,
                              onClick: () =>
                                setState({
                                  comboExamDraft: { ...(state.comboExamDraft || {}), [eq.id]: oIdx },
                                  error: null,
                                }),
                            },
                            opt,
                          )
                        }),
                      ),
                    )
                  }),
                  (() => {
                    const answeredCnt = exam.questions.filter((eq) => Number.isInteger(st.comboExamDraft?.[eq.id])).length
                    const allDone = answeredCnt === exam.questions.length && exam.questions.length > 0
                    return h(
                      'div',
                      {
                        className: 'oi-card',
                        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
                      },
                      h('span', { style: { fontWeight: 700, fontSize: 13.5, color: allDone ? C.ok : C.text } }, `作答进度：${answeredCnt} / ${exam.questions.length} 题`),
                      h(
                        'div',
                        { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-ghost',
                            disabled: st.busy === 'combo-exam',
                            onClick: () => setState({ comboExamActive: false, comboExamDraft: {}, error: null }),
                          },
                          '放弃本次返回',
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'oi-btn oi-btn-primary',
                            style: { padding: '8px 18px', fontSize: 14 },
                            disabled: !allDone || st.busy === 'combo-exam',
                            onClick: () => submitCombinatoricsExam(),
                          },
                          st.busy === 'combo-exam' ? '批改评分中…' : `🎯 统一交卷评分（${answeredCnt}/${exam.questions.length}）`,
                        ),
                      ),
                    )
                  })(),
                )
            : null,
        ),
      )
    }

    function OiCoachPage() {
      const st = useStore()
      React.useEffect(() => {
        void loadOverview()
        const hasLiveLocalStream = Boolean(activeAgyAbort && state.agyChat?.open && state.agyChat?.sending)
        const resumeId = state.agyChat?.open && state.agyChat?.chatId ? state.agyChat.chatId : loadActiveChatId()
        if (!hasLiveLocalStream && resumeId && (!state.agyChat?.open || (state.agyChat?.sending && !inFlightPollTimer))) {
          void openChatFromHistory(resumeId)
        }
        if (state.qrUpload?.sessionId && !state.qrUpload.expired && !state.qrUpload.busy && !qrPollTimer) {
          const resumeQrSid = state.qrUpload.sessionId
          const resumeQrSeq = qrSessionSeq
          qrPollTimer = setInterval(() => {
            void pollQrUploadOnce(resumeQrSid, resumeQrSeq)
          }, 1200)
        }
        const timer = setInterval(() => {
          void pollSyncStatus()
        }, 45_000)
        return () => {
          clearInterval(timer)
          stopInFlightPolling()
          stopOjUnlockPolling()
          stopQrPolling()
          clearTransientNoticeTimers()
        }
      }, [])

      const data = st.data
      const isWinShell = data
        ? Boolean(data.isWindows)
        : typeof navigator !== 'undefined'
          ? /Win/i.test(String(navigator.userAgent || navigator.platform || ''))
          : true
      const hasLiveChat = Boolean(st.agyChat?.open && (st.agyChat.messages.length > 0 || st.agyChat.sending))
      const sync = st.syncStatus
      const isSyncing = st.busy === 'sync:git-sync' || st.busy === 'sync:all-ojs' || Boolean(sync?.running)
      const behindCount = Number(sync?.behindCount || 0)
      const hasUpgrade = Boolean(sync?.pluginUpdated || sync?.backendUpdated)
      const isPostGesp8 = Boolean(data?.gesp8?.summary?.examPassed)
      const gqRetestSum = data?.geoQuad?.summary || {}
      const showGeoRetestBadge = Boolean(
        isPostGesp8 && Number(gqRetestSum.retestTotal || 0) > 0 && Number(gqRetestSum.retestPassedCount || 0) < Number(gqRetestSum.retestTotal || 0),
      )

      return h(
        'div',
        { className: st.focusMode ? `oi-shell oi-shell-focus ${isWinShell ? 'oi-shell-win' : 'oi-shell-mac'}` : 'oi-shell' },
        // Clean single-row top navigation bar
        h(
          'div',
          { className: 'oi-topbar' },
          h(
            'div',
            { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            h('div', { style: { fontSize: 16, fontWeight: 800, letterSpacing: '-0.01em' } }, '🏆 麒麒 OI 学习台'),
            h(
              'button',
              {
                type: 'button',
                className: 'oi-pill',
                title: '点击查看学习台更新日志',
                style: { fontSize: 10.5, color: C.sub, padding: '1px 8px', cursor: 'pointer', background: 'transparent' },
                onClick: () => setState({ showChangelogModal: true }),
              },
              `v${APP_VERSION} 📋`,
            ),
          ),
          h(
            'div',
            { className: 'oi-nav-seg' },
            h(
              'button',
              {
                type: 'button',
                className: `oi-nav-btn ${st.tab === 'daily' ? 'oi-nav-btn-active' : ''}`,
                onClick: () => {
                  const switching = st.tab !== 'daily'
                  setState({ tab: 'daily' })
                  if (switching) void loadOverview()
                },
              },
              (() => {
                const dp = data?.dailyPlan
                const ap = dp?.activePlan
                const s = ap?.summary
                const dayLabel = isPostGesp8 ? '今日主训' : '今日任务'
                if (!ap || !s?.requiredTotal) return `📅 ${dayLabel}`
                if (dp.mode === 'today' && s.allRequiredDone) return `✓ ${dayLabel}`
                const shortDate = String(ap.date || '').slice(5)
                if (dp.mode === 'today') return `📅 ${dayLabel} · ${s.requiredDone || 0}/${s.requiredTotal}`
                if (dp.mode === 'upcoming') {
                  return dp.isTomorrow
                    ? `📅 明日任务 · ${s.requiredDone || 0}/${s.requiredTotal}`
                    : `📅 ${shortDate} 预告 · ${s.requiredDone || 0}/${s.requiredTotal}`
                }
                return `📅 ${shortDate} 任务单 · ${s.requiredDone || 0}/${s.requiredTotal}`
              })(),
            ),
            h(
              'button',
              {
                type: 'button',
                className: `oi-nav-btn ${st.tab === 'coach' ? 'oi-nav-btn-active' : ''}`,
                onClick: () => setState({ tab: 'coach' }),
              },
              '💬 教练室',
              hasLiveChat
                ? h('span', {
                    style: {
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: C.ok,
                      display: 'inline-block',
                    },
                  })
                : null,
            ),
            !isPostGesp8
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: `oi-nav-btn ${st.tab === 'gesp8' ? 'oi-nav-btn-active' : ''}`,
                    onClick: () => setState({ tab: 'gesp8' }),
                  },
                  data?.gesp8?.summary && !data.gesp8.summary.examPassed
                    ? `🎯 八级冲刺 · ${data.gesp8.summary.daysLeft}天`
                    : '🎯 八级冲刺',
                )
              : null,
            h(
              'button',
              {
                type: 'button',
                className: `oi-nav-btn ${st.tab === 'combinatorics' ? 'oi-nav-btn-active' : ''}`,
                onClick: () =>
                  setState(
                    isPostGesp8 && showGeoRetestBadge && data?.geoQuad?.retestDueNow
                      ? { tab: 'combinatorics', geoQuadScope: 'retest' }
                      : { tab: 'combinatorics' },
                  ),
              },
              isPostGesp8
                ? showGeoRetestBadge
                  ? `📐 数学短练 · ${gqRetestSum.retestPassedCount || 0}/${gqRetestSum.retestTotal}`
                  : '📐 数学短练'
                : data?.combinatorics?.summary?.practiceTotal
                  ? data.combinatorics.summary.examPassed &&
                    data.combinatorics.summary.practicePassed >= data.combinatorics.summary.practiceTotal
                    ? '✓ 排列组合'
                    : `🎲 排列组合 · ${data.combinatorics.summary.practicePassed || 0}/${data.combinatorics.summary.practiceTotal}`
                  : '🎲 排列组合',
            ),
            h(
              'button',
              {
                type: 'button',
                className: `oi-nav-btn ${(['problems', 'archive', 'practice'].includes(st.tab) || (isPostGesp8 && st.tab === 'gesp8')) ? 'oi-nav-btn-active' : ''}`,
                onClick: () => setState({ tab: st.lastLibraryTab || 'problems' }),
              },
              isPostGesp8 ? '📚 题单与归档' : '📚 题单与错题',
            ),
          ),
          h(
            'div',
            { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            data?.rewards
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-pill',
                    title: '查看草稿章奖励账本与可兑换游戏时间',
                    style: {
                      height: 28,
                      padding: '0 10px',
                      fontSize: 12,
                      fontWeight: 700,
                      color: data.rewards.availableStamps > 0 ? C.ok : C.sub,
                      borderColor: data.rewards.availableStamps > 0 ? C.ok : C.border,
                      cursor: 'pointer',
                      background: 'transparent',
                    },
                    onClick: () => setState({ showRewardsModal: true }),
                  },
                  `🏆 ${data.rewards.availableStamps}章 · ${data.rewards.availableMinutes}分`,
                )
              : null,
            hasUpgrade
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'oi-btn oi-btn-primary',
                    style: { height: 30, padding: '0 11px', fontSize: 12, background: C.ok, borderColor: C.ok, color: '#fff' },
                    onClick: () => {
                      if (sync?.backendUpdated) {
                        setState({ showUpgradeRestartModal: true })
                      } else if (typeof window !== 'undefined' && typeof window.location?.reload === 'function') {
                        saveReloadReopenState(state.tab)
                        window.location.reload()
                      } else {
                        setState({ syncStatus: { ...sync, pluginUpdated: false } })
                        return loadOverview()
                      }
                    },
                  },
                  sync?.backendUpdated ? '✨ 收到新升级（重启生效）' : '✨ 收到新升级，点此更新',
                )
              : null,
            h(
              'button',
              {
                type: 'button',
                className: 'oi-btn',
                style: {
                  height: 30,
                  padding: '0 10px',
                  fontSize: 12,
                  borderColor: st.focusMode ? C.accent : C.border,
                  color: st.focusMode ? C.accent : C.text,
                  fontWeight: st.focusMode ? 700 : 600,
                },
                title: st.focusMode ? '退回 DeepSeek 默认侧栏与 Agent 经典界面' : '隐藏 DeepSeek 默认对话与侧栏，只看纯净 OI 学习台',
                onClick: () => toggleFocusMode(),
              },
              st.focusMode ? '↩ 返回经典 Agent 模式' : '🖥️ 独立专注模式',
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'oi-btn',
                style: {
                  height: 30,
                  padding: '0 10px',
                  fontSize: 12,
                  borderColor: behindCount > 0 ? C.accent : C.border,
                },
                onClick: () => {
                  const nextOpen = !st.showSyncModal
                  setState({ showSyncModal: nextOpen })
                  if (nextOpen) void loadOjCredentials()
                },
              },
              h('span', {
                style: {
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: isSyncing ? C.accent : sync?.lastResult === 'retry' ? C.warn : C.ok,
                  display: 'inline-block',
                },
              }),
              isSyncing ? '同步中…' : behindCount > 0 ? `有 ${behindCount} 项新记录` : '☁️ 自动同步',
            ),
            (() => {
              const fbList = Array.isArray(data?.studentFeedback) ? data.studentFeedback : []
              const newFbCount = !data?.isWindows ? fbList.filter((f) => f?.status === 'new').length : 0
              const openFbCount = !data?.isWindows ? fbList.filter(f => {
                const check = lastFeedbackCheck(f)
                return check?.result === 'still_open' && Date.parse(check.ts) >= Date.now() - 90 * 24 * 3600 * 1000
              }).length : 0
              const hasPending = newFbCount + openFbCount > 0
              return h(
                'button',
                {
                  type: 'button',
                  className: hasPending ? 'oi-btn' : 'oi-btn oi-btn-ghost',
                  style: hasPending ? { height: 30, padding: '0 10px', fontSize: 12, borderColor: C.accent, color: C.accent, fontWeight: 700 } : undefined,
                  onClick: () => openFeedbackModal(),
                },
                hasPending ? `💡 ${[newFbCount && `新建议 (${newFbCount})`, openFbCount && `仍有问题 (${openFbCount})`].filter(Boolean).join(' · ')}` : '💡 提建议',
              )
            })(),
            h(
              'button',
              {
                type: 'button',
                className: 'oi-btn oi-btn-ghost',
                onClick: () => loadOverview(),
              },
              '↻ 刷新',
            ),
          ),
        ),

        // Inline toast banner (only when error/notice exists)
        st.error || st.notice
          ? h(
              'div',
              {
                style: {
                  flexShrink: 0,
                  padding: '8px 24px',
                  borderBottom: `1px solid ${st.error ? C.err : C.ok}`,
                  background: C.layer,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                },
              },
              h('span', { style: { fontSize: 13, color: st.error ? C.err : C.ok, fontWeight: 600 } }, st.error || st.notice?.text),
              h(
                'div',
                { style: { display: 'flex', gap: 8 } },
                st.notice?.sessionId
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'oi-btn oi-btn-primary',
                        onClick: () => navServices.uiWorkspace?.openSession?.(st.notice.sessionId),
                      },
                      '进入对话',
                    )
                  : null,
                h('button', { type: 'button', className: 'oi-btn oi-btn-ghost', onClick: () => setState({ error: null, notice: null }) }, '关闭'),
              ),
            )
          : null,

        // Main dedicated room
        st.loading && !data && st.tab !== 'practice' && st.tab !== 'gesp8' && st.tab !== 'combinatorics'
          ? h('div', { className: 'oi-scroll', style: { color: C.sub, textAlign: 'center', paddingTop: 60 } }, '正在加载学习台…')
          : st.tab === 'daily'
            ? h(DailyPlanTab, { data, st })
            : st.tab === 'coach'
              ? h(CoachRoomTab, { data, st })
            : !isPostGesp8 && st.tab === 'gesp8'
              ? h(Gesp8SprintTab, { data, st })
              : st.tab === 'combinatorics'
                ? h(CombinatoricsTab, { data, st })
                : h(
                  'div',
                  { className: 'oi-chat-room' },
                  h(
                    'div',
                    {
                      style: {
                        flexShrink: 0,
                        padding: '8px 24px',
                        borderBottom: `1px solid ${C.border}`,
                        background: C.base,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        flexWrap: 'wrap',
                      },
                    },
                    h(
                      'div',
                      { className: 'oi-nav-seg' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: `oi-nav-btn ${st.tab === 'problems' ? 'oi-nav-btn-active' : ''}`,
                          onClick: () => setState({ tab: 'problems', lastLibraryTab: 'problems' }),
                        },
                        '📋 待补题单',
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: `oi-nav-btn ${st.tab === 'archive' ? 'oi-nav-btn-active' : ''}`,
                          onClick: () => setState({ tab: 'archive', lastLibraryTab: 'archive' }),
                        },
                        '🃏 错题与档案',
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: `oi-nav-btn ${st.tab === 'practice' ? 'oi-nav-btn-active' : ''}`,
                          onClick: () => setState({ tab: 'practice', lastLibraryTab: 'practice' }),
                        },
                        '🧮 建模实验室（备用）',
                      ),
                      isPostGesp8
                        ? h(
                            'button',
                            {
                              type: 'button',
                              className: `oi-nav-btn ${st.tab === 'gesp8' ? 'oi-nav-btn-active' : ''}`,
                              onClick: () => setState({ tab: 'gesp8', lastLibraryTab: 'gesp8' }),
                            },
                            '🏛️ 八级归档',
                          )
                        : null,
                    ),
                  ),
                  st.tab === 'problems'
                    ? data
                      ? h(ProblemsTab, { data, st })
                      : null
                    : st.tab === 'practice'
                      ? h(PracticeTab, { st })
                      : st.tab === 'gesp8'
                        ? h(Gesp8SprintTab, { data, st })
                        : data
                          ? h(ArchiveTab, { data, st })
                          : null,
                ),

        h(ReviewModal, { data, st }),
        h(DocModal, { modal: st.docModal }),
        h(SaveCardModal, { modal: st.saveCardModal }),
        h(StaticCheckModal, { modal: st.staticCheckModal }),
        h(LectureDigestModal, { modal: st.lectureDigestModal }),
        h(SyncStatusModal, {
          open: st.showSyncModal,
          sync: st.syncStatus,
          isWindows: data ? Boolean(data.isWindows) : true,
          busy: st.busy,
          ojCreds: st.ojCreds,
          ojCredForm: st.ojCredForm,
        }),
        h(RewardsModal, { open: st.showRewardsModal, rewards: data?.rewards, dailyPlan: data?.dailyPlan, isWindows: data ? Boolean(data.isWindows) : true, st }),
        h(ChangelogModal, { open: st.showChangelogModal }),
        h(UpgradeRestartModal, { open: st.showUpgradeRestartModal, sync: st.syncStatus }),
        h(FeedbackModal, {
          modal: st.feedbackModal,
          items: st.data?.studentFeedback,
        }),
        h(DailyModelingModal, {
          open: st.dailyModelingModal,
          dmData: st.data?.dailyModeling,
          recMap: st.dailyModelingRecords,
        }),
      )
    }

    function SessionHeaderChip() {
      return h(
        'button',
        {
          type: 'button',
          className: 'oi-btn',
          title: '打开麒麒 OI 学习台',
          onClick: () => {
            try {
              navServices.layout?.selectPanel?.(PANEL_ID)
            } catch {
              // ignore
            }
          },
          style: {
            height: 26,
            padding: '0 10px',
            borderRadius: 7,
            fontSize: 11.5,
          },
        },
        h('span', {
          style: {
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: C.ok,
            display: 'inline-block',
          },
        }),
        'OI学习台',
      )
    }

    function PanelIcon({ size, active }) {
      const edge = Number.isFinite(size) ? size : 18
      return h(
        'svg',
        {
          width: edge,
          height: edge,
          viewBox: '0 0 24 24',
          fill: 'none',
          'aria-hidden': 'true',
          style: { display: 'block', color: 'currentColor' },
        },
        h('path', {
          d: 'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Z',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          opacity: active ? 1 : 0.85,
        }),
        h('path', {
          d: 'm9 10-2 2 2 2m6-4 2 2-2 2m-2-5.5-2 7',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          opacity: active ? 1 : 0.85,
        }),
      )
    }

    return {
      inject: ['slots'],
      __testHooks: {
        computeObjQuestionGate,
        stripCoachControlTags,
        readCodeGateFromRecord,
        isCodeGateEligibleChat,
        extractMarkdownFromClipboardHtml,
        cleanKatexPlainPaste,
        renderRichMessage,
      },
      apply(ctx) {
        ensureStyles()

        ctx.slots.inject('main', () =>
          ctx.slots.register({ name: 'main', key: PANEL_ID }, OiCoachPage),
        )
        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            { name: 'sidebar.panellist', id: PANEL_ID, order: 21, label: () => 'OI学习台' },
            PanelIcon,
          ),
        )
        ctx.slots.inject('conversation.session.header.utilities', () =>
          ctx.slots.register(
            {
              name: 'conversation.session.header.utilities',
              id: 'oi-coach-chip',
              order: 19,
            },
            SessionHeaderChip,
          ),
        )

        ctx.inject(['uiWorkspace', 'layout'], (navCtx) => {
          navServices.uiWorkspace = navCtx.uiWorkspace
          navServices.layout = navCtx.layout
          let reopenTimer = null
          const reopenState = consumeReloadReopenState()
          if (reopenState) {
            const validTabs = new Set(['daily', 'coach', 'gesp8', 'combinatorics', 'problems', 'archive', 'practice'])
            setState({
              ...(validTabs.has(reopenState.tab) ? { tab: reopenState.tab } : {}),
              notice: { text: '✨ 已刷新到最新学习台版本，并自动帮你留在了 OI 学习台！' },
            })
            const selectOiPanel = () => {
              try {
                navServices.layout?.selectPanel?.(PANEL_ID)
              } catch {
                // ignore host layout errors
              }
            }
            selectOiPanel()
            reopenTimer = setTimeout(selectOiPanel, 120)
          }
          navCtx.effect(() => () => {
            if (reopenTimer) {
              clearTimeout(reopenTimer)
              reopenTimer = null
            }
            if (navServices.uiWorkspace === navCtx.uiWorkspace) navServices.uiWorkspace = null
            if (navServices.layout === navCtx.layout) navServices.layout = null
          })
        })
      },
    }
  },
})
