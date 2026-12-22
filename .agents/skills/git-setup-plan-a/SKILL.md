---
name: git-setup-plan-a
description: 家长在 Mac mini（Antigravity）上配置方案 A 的 Git 远程仓库（Gitee/GitHub 私有库）、验证 SSH/HTTPS 凭据、配置 Windows 孩子端零黑窗自动同步以及检查 Mac mini 四平台定时抓取同步任务时使用。
---

# 方案 A：Git 双机协同上线与运维指南（家长端技能）

当家长要求“配置 Git”“按方案 A 连远程”“绑定 Gitee/GitHub”“检查自动同步”或排查双机同步冲突时，按以下步骤协助执行。

## 第 1 步：检查本地 Git、远程与现有自动同步状态
在项目根目录运行只读检查：
- `git status -sb`
- `git remote -v`
- `git branch -a`
- 检查 SSH 公钥（`ls -la ~/.ssh`）、Git 凭据助手，以及本机是否已安装定时同步任务（`launchctl list | grep oi` 或查看 `scripts/sync_mac.sh`、`scripts/install_mac_oj_timer.sh`），避免重复配置或与正在运行的后台任务并发冲突。

## 第 2 步：安全幂等绑定私有远程仓库（Gitee 或 GitHub）
1. 确认目标为 **Private（私有）** 仓库，检查 `.gitignore` 确保 `.env.local` 等敏感文件未被跟踪。
2. **幂等绑定 `origin`**：
   - 若已存在 `origin`，先核验 URL 是否匹配，**严禁重复 `git remote add` 或静默覆盖**；
   - 若远程已有提交历史，先 `git fetch origin` 检查分支分叉关系，严禁默认强推（`--force`）覆盖双端学习记录。
3. 仅在全新空仓库场景下执行首次推送：
   ```bash
   git remote add origin <仓库URL>
   git branch -M main
   git push -u origin main
   ```
4. 认证排障：HTTPS 引导生成 PAT 存入 Keychain / GCM；SSH 生成 `ed25519` 公钥并验证 `ssh -T`。

## 第 3 步：Windows 孩子端部署与零黑窗自动同步验收
1. 安装 Git for Windows（使用默认 GCM 记住凭据），克隆至无中文无空格路径（如 `D:\OI\oi-coach-workspace`），配置本地 Git 身份（`student-win` / `student@local`）。
2. **以工作台内置零黑窗自动同步为默认主路径**：
   - 在 DeepSeek Harness 麒麒 OI 学习台启动后，验证“启动拉取 / 聊完自动同步 / 存卡与做题进度自动推送”全程零黑窗、无重复提交、无交互密码弹窗；
   - **禁止默认要求孩子每天手动双击桌面 `scripts\sync_windows.bat`**——仅当自动同步异常时，由家长用 `sync_windows.bat` 作为人工排障与恢复入口。

## 第 4 步：Mac mini 四平台后台定时同步检查（复用现行脚本，不重复造轮子）
先检查工作区现行统一脚本与调度任务，复用已有入口而非另新建包装脚本：
- **四平台全量自动抓取**：`scripts/auto_sync_ojs.py`（统一覆盖 **AtCoder / 号爸 `haoba` / 信奥李拜天 `oilibaitian` / 洛谷 `luogu`** 及时间线/每日能力快照重建）；
- **Mac 端安全受控同步**：`scripts/sync_mac.sh`（严格按 `LEARNING_PATHS` 范围同步，忽略无关未跟踪文件）；
- **定时调度安装与排查**：`scripts/install_mac_oj_timer.sh`（macOS `launchd` 定时任务与日志核验）。
- 推送代码改动前仍须遵循 `GEMINI.md` 中的质量门禁，且不在后台同步执行期间并发做手工 `rebase`/`reset`。
