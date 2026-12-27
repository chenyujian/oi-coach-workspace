#!/usr/bin/env bash
set -euo pipefail

# 家长端（Mac mini）安全学习资料双向同步脚本（v1.5.6 双 AI 协作安全版）
# 原则：
#   1. 仅提交白名单学习资料路径，绝不 `git add -A`，保留未暂存/已暂存的代码与未跟踪 PDF/报告。
#   2. 使用独立临时索引提交学习资料，原有暂存区（staged 代码改动）原样保留。
#   3. 检测到本地存在未发布的研发提交（非同步类提交）或存在可能阻塞 rebase 的脏代码时，暂停自动 push/rebase 并明确提示。
# 用法：./scripts/sync_mac.sh ["可选提交说明"]

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${REPO_ROOT}"

COMMIT_MSG="${1:-parent(mac): sync $(date '+%Y-%m-%d %H:%M')}"

LEARNING_PATHS=(
  "training/sync_logs"
  "training/problem_cache"
  "training/chat_history"
  "training/review_events/mac"
  "training/scratch_rewards.json"
  "training/scratch_photos"
  "training/quiz_progress.json"
  "training/student_feedback.json"
  "training/oj_sync_request.json"
  "mistakes"
  "profile/activity_timeline.md"
  "profile/solved_timeline.md"
  "profile/habits_and_bugs.md"
  "profile/skill_matrix.md"
  "profile/thinking_profile.md"
  "profile/coding_habits.json"
  "profile/combinatorics_lab.json"
  "profile/daily_modeling.json"
  "profile/daily_plan.json"
  "profile/geo_quad_lab.json"
  "profile/capability_snapshot.json"
)

echo "==> 当前工作区: ${REPO_ROOT}"

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "[提示] 尚未绑定远程仓库 origin。"
  echo "请先执行: git remote add origin <你的私有仓库URL> && git push -u origin main"
  exit 1
fi

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
if [[ "${BRANCH}" != "main" ]]; then
  echo "[跳过同步] 当前分支为 ${BRANCH}（非 main），已暂停学习资料自动同步，避免污染研发分支。"
  exit 0
fi

# 收集当前存在的白名单路径（含工作区已有、索引已跟踪或 HEAD 存在的已删项）
EXISTING_SCOPE=()
for p in "${LEARNING_PATHS[@]}"; do
  if [[ -e "${p}" ]] || git ls-files --error-unmatch "${p}" >/dev/null 2>&1 || git cat-file -e "HEAD:${p}" >/dev/null 2>&1; then
    EXISTING_SCOPE+=("${p}")
  fi
done

# 1. 仅在独立临时索引中提交学习资料白名单改动，完全保留已有暂存区（staged 代码）与其他未跟踪文件
COMMITTED_LEARNING=0
if [[ ${#EXISTING_SCOPE[@]} -gt 0 ]]; then
  SCOPE_STATUS="$(git status --porcelain -- "${EXISTING_SCOPE[@]}")"
  if [[ -n "${SCOPE_STATUS}" ]]; then
    echo "==> 检测到学习资料改动（仅同步白名单路径）："
    echo "${SCOPE_STATUS}"
    TMP_INDEX="$(mktemp "${TMPDIR:-/tmp}/oi-sync-index.XXXXXX")"
    cleanup_tmp_index() {
      rm -f "${TMP_INDEX}"
    }
    trap cleanup_tmp_index EXIT

    GIT_INDEX_FILE="${TMP_INDEX}" git read-tree HEAD
    GIT_INDEX_FILE="${TMP_INDEX}" git add -A -- "${EXISTING_SCOPE[@]}"

    if ! GIT_INDEX_FILE="${TMP_INDEX}" git diff --cached --quiet HEAD; then
      NEW_TREE="$(GIT_INDEX_FILE="${TMP_INDEX}" git write-tree)"
      PARENT_HEAD="$(git rev-parse HEAD)"
      NEW_COMMIT="$(git commit-tree "${NEW_TREE}" -p "${PARENT_HEAD}" -m "${COMMIT_MSG}")"
      git update-ref HEAD "${NEW_COMMIT}" "${PARENT_HEAD}"
      # 将已提交的学习资料路径同步到真实索引，避免真实索引出现反向 diff；绝不触碰白名单外任何暂存文件
      git add -A -- "${EXISTING_SCOPE[@]}"
      COMMITTED_LEARNING=1
      echo "==> 已安全提交学习资料（commit ${NEW_COMMIT:0:7}），白名单外文件与原有暂存区保持不变。"
    fi
    rm -f "${TMP_INDEX}"
    trap - EXIT
  else
    echo "==> 学习资料白名单无新改动。"
  fi
fi

# 2. 获取远端最新状态（不盲目 pull/push）
echo "==> 正在获取 origin/main 最新状态..."
git fetch origin main

# 3. 检查是否存在未发布的研发提交（仅允许自动推送同步类提交）
AHEAD_SUBJECTS="$(git log --format=%s origin/main..HEAD || true)"
AHEAD_COUNT=0
NON_SYNC_COMMITS=()
if [[ -n "${AHEAD_SUBJECTS}" ]]; then
  while IFS= read -r subj; do
    [[ -z "${subj}" ]] && continue
    AHEAD_COUNT=$((AHEAD_COUNT + 1))
    if [[ "${subj}" != parent\(mac\):\ sync* && "${subj}" != "chore: oi-coach board sync"* && "${subj}" != sync\(oj\):* ]]; then
      NON_SYNC_COMMITS+=("${subj}")
    fi
  done <<< "${AHEAD_SUBJECTS}"
fi

# 4. 检查工作区与暂存区是否存在已跟踪文件的未提交改动，以及是否存在未发布研发提交
DIRTY_TRACKED="$(git status --porcelain --untracked-files=no || true)"
BEHIND_COUNT="$(git rev-list --count HEAD..origin/main || echo 0)"

if [[ ${#NON_SYNC_COMMITS[@]} -gt 0 ]]; then
  echo "[暂停推送] 检测到 ${#NON_SYNC_COMMITS[@]} 个未发布的研发提交，学习资料同步不会代推或改写研发提交历史："
  for s in "${NON_SYNC_COMMITS[@]}"; do
    echo "  - ${s}"
  done
  if [[ "${BEHIND_COUNT}" -gt 0 ]]; then
    echo "ℹ️ 远端另有 ${BEHIND_COUNT} 个新提交，已暂缓自动 rebase，请先确认研发代码后再手动同步。"
  else
    echo "ℹ️ 请在确认测试通过后手动执行 git push origin main。"
  fi
  exit 0
fi

if [[ "${BEHIND_COUNT}" -gt 0 ]]; then
  if [[ -n "${DIRTY_TRACKED}" ]]; then
    echo "[暂缓拉取与推送] 检测到未提交的代码/暂存改动（已原样保留，不会自动覆盖或 rebase）："
    echo "${DIRTY_TRACKED}"
    echo "ℹ️ 提示：请完成代码开发或提交后再同步推送，学习资料提交（如有）已安全保留在本地。"
    exit 0
  fi
  echo "==> 远端领先 ${BEHIND_COUNT} 个提交，正在安全 rebase..."
  if ! git pull --rebase origin main; then
    echo "[错误] 拉取时发生合并冲突，请手动处理后再推送（或执行 git rebase --abort 回退）。"
    exit 1
  fi
fi

# 5. 仅当全部领先提交均为安全同步提交时才推送
FINAL_AHEAD="$(git rev-list --count origin/main..HEAD || echo 0)"
if [[ "${FINAL_AHEAD}" -gt 0 ]]; then
  echo "==> 正在推送 ${FINAL_AHEAD} 个学习同步提交到 origin/main..."
  git push origin main
  echo "✅ Mac mini 学习资料双向同步完成！"
else
  if [[ "${COMMITTED_LEARNING}" -eq 0 && "${BEHIND_COUNT}" -eq 0 ]]; then
    echo "✅ Mac mini 学习资料已是最新，无需推送。"
  else
    echo "✅ Mac mini 已拉取最新学习记录！"
  fi
fi

# 6. 非阻塞双推镜像到绿联家庭 Git（homegit）；NAS 离线/未配凭据时仅记日志不阻塞主同步
if git remote get-url homegit >/dev/null 2>&1 && [[ -f "${SCRIPT_DIR}/push_homegit_mirror.py" ]]; then
  HG_STATUS="$(python3 "${SCRIPT_DIR}/push_homegit_mirror.py" --best-effort 2>/dev/null || echo "homegit_skipped:exec_error")"
  echo "==> 家庭 HomeGit 镜像状态: ${HG_STATUS}"
fi
