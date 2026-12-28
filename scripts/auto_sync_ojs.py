#!/usr/bin/env python3
"""
Mac mini 常驻中枢 —— 四平台 OJ 定时增量抓题总管脚本（零 Token 消耗）。
依次执行：
  1. AtCoder 增量抓取（公开 API）
  2. 好吧平台增量抓取（.env.local HAOBA_USERNAME / HAOBA_PASSWORD）
  3. 信奥李拜天 OJ 增量抓取（.env.local OILIBAITIAN_USERNAME / OILIBAITIAN_PASSWORD）
  4. 洛谷增量抓取（Chrome 会话或 .env.local LUOGU_COOKIE；过期时静默跳过不阻断）
  5. 重建跨站去重全量时间线（build_timeline.py）
  6. 增量缓存新增未过题的原题面与最新 .cpp 源码（cache_problem_context.py --incremental）
  7. 若 --git-push 开启且检测到真实提交数据新增，仅定向提交数据文件并推送到 origin/main（绝不触碰家长未提交的开发代码！）

用法：
    python3 scripts/auto_sync_ojs.py [--git-push]
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

REPO_ROOT = Path(__file__).resolve().parent.parent
CACHE_STATE = REPO_ROOT / ".dsh" / "cache" / "last_oj_sync.json"
REQ_STATE = REPO_ROOT / ".dsh" / "logs" / "last_handled_sync_req.txt"


def resolve_python_for(need_crypto: bool = False) -> str:
    if need_crypto:
        for cand in ("/opt/homebrew/bin/python3.14", "/opt/homebrew/bin/python3.13", "/opt/homebrew/bin/python3"):
            if Path(cand).exists():
                return cand
    return sys.executable or "/usr/bin/python3"


def strip_ephemeral_profile_fields(obj: object) -> object:
    """移除每次登录同步必然变动的易失时间戳字段（fetchedAt、sdoc、udoc.loginat）。"""
    if not isinstance(obj, dict):
        return obj
    clean = dict(obj)
    clean.pop("fetchedAt", None)
    clean.pop("sdoc", None)
    if isinstance(clean.get("udoc"), dict):
        udoc_copy = dict(clean["udoc"])
        udoc_copy.pop("loginat", None)
        clean["udoc"] = udoc_copy
    return clean


def snapshot_json_digest() -> str:
    """计算四平台核心 JSON 记录与题面缓存的摘要，忽略纯 Markdown 时间戳行变化。"""
    h = hashlib.sha256()
    targets = sorted((REPO_ROOT / "training" / "sync_logs").glob("*.json")) + sorted(
        (REPO_ROOT / "training" / "problem_cache").glob("*.json")
    )
    for p in targets:
        if p.name == "oilibaitian_uid79_profile.json":
            # fetchedAt / sdoc / udoc.loginat change every login; strip them before hashing
            try:
                obj = strip_ephemeral_profile_fields(json.loads(p.read_text(encoding="utf-8")))
                h.update(json.dumps(obj, sort_keys=True, ensure_ascii=False).encode("utf-8"))
                continue
            except Exception:
                pass
        h.update(p.name.encode("utf-8"))
        h.update(p.read_bytes())
    return h.hexdigest()


PLATFORM_RECORD_FILES: dict[str, str] = {
    "AtCoder": "training/sync_logs/atcoder_chenyanxu.json",
    "好吧平台": "training/sync_logs/haoba_uid957_records.json",
    "信奥李拜天": "training/sync_logs/oilibaitian_uid79_records.json",
    "洛谷 Luogu": "training/sync_logs/luogu_qiq2015_records.json",
}


def count_json_records(path: Path) -> int | None:
    if not path.exists():
        return 0
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return len(data) if isinstance(data, list) else None
    except Exception:
        return None


def snapshot_platform_counts(repo_root: Path) -> dict[str, int | None]:
    return {label: count_json_records(repo_root / rel) for label, rel in PLATFORM_RECORD_FILES.items()}


def head_platform_counts(git_bin: str, repo_root: Path) -> dict[str, int]:
    counts: dict[str, int] = {}
    for label, rel in PLATFORM_RECORD_FILES.items():
        proc = subprocess.run(
            [git_bin, "show", f"HEAD:{rel}"],
            cwd=str(repo_root),
            capture_output=True,
            text=True,
            check=False,
        )
        if proc.returncode != 0:
            counts[label] = 0
            continue
        try:
            data = json.loads(proc.stdout)
            counts[label] = len(data) if isinstance(data, list) else 0
        except Exception:
            counts[label] = 0
    return counts


def compute_durable_baseline(
    before_counts: dict[str, int | None],
    head_counts: dict[str, int],
    prev_report: dict | None,
) -> dict[str, int]:
    prev_map = (prev_report or {}).get("platformStatus") if isinstance(prev_report, dict) else {}
    if not isinstance(prev_map, dict):
        prev_map = {}
    baseline: dict[str, int] = {}
    for label in PLATFORM_RECORD_FILES:
        b_val = before_counts.get(label)
        b_num = int(b_val) if isinstance(b_val, int) else 0
        h_num = int(head_counts.get(label, 0))
        prev_entry = prev_map.get(label) if isinstance(prev_map.get(label), dict) else {}
        p_num = int(prev_entry.get("lastGoodCount") or 0)
        baseline[label] = max(b_num, h_num, p_num)
    return baseline


def detect_platform_regressions(
    baseline: dict[str, int],
    after: dict[str, int | None],
    min_ratio: float = 0.8,
) -> list[dict]:
    regressions: list[dict] = []
    for label, base_cnt in baseline.items():
        after_raw = after.get(label)
        if after_raw is None:
            regressions.append({"platform": label, "before": base_cnt, "after": None, "reason": "corrupt_json"})
            continue
        after_cnt = int(after_raw)
        if base_cnt > 0 and (after_cnt == 0 or after_cnt < int(base_cnt * min_ratio)):
            regressions.append({"platform": label, "before": base_cnt, "after": after_cnt, "reason": "drop"})
    return regressions


def classify_step_status(step: dict) -> str:
    if not step.get("ok"):
        return "failed"
    blob = f"{step.get('summary', '')}\n{step.get('outputTail', '')}"
    if "[SKIPPED_AUTH]" in blob:
        return "skipped_auth"
    return "ok"


def build_platform_status_map(
    prev_report: dict | None,
    steps: list[dict],
    counts: dict[str, int | None],
    now_iso: str,
    regressions: list[dict] | None = None,
    baseline_counts: dict[str, int] | None = None,
) -> dict[str, dict]:
    prev_map = (prev_report or {}).get("platformStatus") if isinstance(prev_report, dict) else {}
    if not isinstance(prev_map, dict):
        prev_map = {}
    step_by_label = {str(s.get("label") or ""): s for s in steps}
    regressed_set = {str(r.get("platform") or "") for r in (regressions or [])}
    result: dict[str, dict] = {}
    for label in PLATFORM_RECORD_FILES:
        step = step_by_label.get(label)
        prev_entry = prev_map.get(label) if isinstance(prev_map.get(label), dict) else {}
        prev_last_ok = str(prev_entry.get("lastSuccessAt") or "")
        prev_good = int(prev_entry.get("lastGoodCount") or 0)
        base_num = int((baseline_counts or {}).get(label, 0))
        cur_raw = counts.get(label)
        cur_count = int(cur_raw) if isinstance(cur_raw, int) else None
        durable_good = max(prev_good, base_num)
        if label in regressed_set:
            result[label] = {
                "status": "blocked_regression",
                "recordCount": cur_count,
                "lastSuccessAt": prev_last_ok,
                "lastGoodCount": durable_good,
            }
            continue
        if step is None:
            result[label] = {
                "status": "not_run",
                "recordCount": cur_count,
                "lastSuccessAt": prev_last_ok,
                "lastGoodCount": max(durable_good, cur_count or 0),
            }
            continue
        st = classify_step_status(step)
        result[label] = {
            "status": st,
            "recordCount": cur_count,
            "lastSuccessAt": now_iso if st == "ok" else prev_last_ok,
            "lastGoodCount": max(durable_good, cur_count or 0) if st == "ok" else durable_good,
        }
    return result


def run_step(label: str, cmd: list[str], timeout: int = 150) -> dict:
    t0 = time.time()
    env = {**os.environ, "PYTHONIOENCODING": "utf-8", "PYTHONUTF8": "1"}
    try:
        proc = subprocess.run(
            cmd,
            cwd=str(REPO_ROOT),
            env=env,
            capture_output=True,
            text=True,
            timeout=timeout,
        )
        out = ((proc.stdout or "") + "\n" + (proc.stderr or "")).strip()
        tail_lines = out.splitlines()[-6:] if out else []
        ok = proc.returncode == 0
        step = {
            "label": label,
            "ok": ok,
            "seconds": round(time.time() - t0, 1),
            "summary": tail_lines[-1] if tail_lines else "",
            "outputTail": "\n".join(tail_lines),
        }
        step["status"] = classify_step_status(step)
        tag = "OK" if step["status"] == "ok" else "SKIP" if step["status"] == "skipped_auth" else "WARN"
        print(f"[{tag}] {label} ({step['seconds']:.1f}s)")
        for line in tail_lines[-4:]:
            print(f"    {line}")
        return step
    except Exception as exc:
        step = {
            "label": label,
            "ok": False,
            "seconds": round(time.time() - t0, 1),
            "summary": str(exc),
            "outputTail": str(exc),
            "status": "failed",
        }
        print(f"[WARN] {label} failed: {exc}")
        return step


RESTORABLE_DERIVED_PATHS = [
    "training/sync_logs/atcoder_chenyanxu_summary.md",
    "training/sync_logs/haoba_uid957_summary.md",
    "training/sync_logs/oilibaitian_uid79_summary.md",
    "training/sync_logs/oilibaitian_uid79_profile.json",
    "training/sync_logs/luogu_qiq2015_summary.md",
    "profile/activity_timeline.md",
    "profile/solved_timeline.md",
]


def get_dirty_paths(git_bin: str, paths: list[str]) -> set[str] | None:
    """返回指定路径中当前已存在未提交改动的相对路径集合；Git 查询失败时返回 None。"""
    st = subprocess.run(
        [git_bin, "status", "--porcelain", "--", *paths],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if st.returncode != 0:
        return None
    dirty: set[str] = set()
    for raw_line in (st.stdout or "").splitlines():
        if len(raw_line) < 4:
            continue
        rel = raw_line[3:].strip().strip('"')
        if rel:
            dirty.add(rel)
    return dirty


def has_real_json_changes_vs_head(git_bin: str) -> bool | None:
    """检查相对于 Git HEAD 是否存在真实的 JSON 数据变更（自动忽略仅 fetchedAt/sdoc/udoc.loginat 变动的 profile.json）。Git 查询失败返回 None。"""
    st = subprocess.run(
        [git_bin, "status", "--porcelain", "--", "training/sync_logs", "training/problem_cache"],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if st.returncode != 0:
        return None
    for raw_line in (st.stdout or "").splitlines():
        if len(raw_line) < 4:
            continue
        rel_path = raw_line[3:].strip().strip('"')
        if not rel_path.endswith(".json"):
            continue
        if rel_path == "training/sync_logs/oilibaitian_uid79_profile.json":
            try:
                head_proc = subprocess.run(
                    [git_bin, "show", f"HEAD:{rel_path}"],
                    cwd=str(REPO_ROOT),
                    capture_output=True,
                    text=True,
                    check=False,
                )
                if head_proc.returncode == 0:
                    head_obj = json.loads(head_proc.stdout)
                    cur_obj = json.loads((REPO_ROOT / rel_path).read_text(encoding="utf-8"))
                    if strip_ephemeral_profile_fields(head_obj) == strip_ephemeral_profile_fields(cur_obj):
                        continue
            except Exception:
                pass
        return True
    return False


def current_git_branch(git_bin: str, git_env: dict[str, str]) -> str:
    br = subprocess.run(
        [git_bin, "rev-parse", "--abbrev-ref", "HEAD"],
        cwd=str(REPO_ROOT),
        env=git_env,
        capture_output=True,
        text=True,
        check=False,
    )
    return (br.stdout or "").strip() if br.returncode == 0 else ""


def inspect_unpublished_commits(git_bin: str, git_env: dict[str, str]) -> tuple[int, bool] | None:
    """返回 (领先 origin/main 的提交数, 是否全部为 sync(oj): / profile(auto): 自动同步提交)；Git 查询失败返回 None。"""
    logp = subprocess.run(
        [git_bin, "log", "--format=%s", "origin/main..HEAD"],
        cwd=str(REPO_ROOT),
        env=git_env,
        capture_output=True,
        text=True,
        check=False,
    )
    if logp.returncode != 0:
        return None
    subjects = [s.strip() for s in (logp.stdout or "").splitlines() if s.strip()]
    if not subjects:
        return (0, True)
    all_auto = all(s.startswith(("sync(oj):", "profile(auto):")) for s in subjects)
    return (len(subjects), all_auto)


def scoped_git_push_if_changed(allow_commit: bool = True, allow_retry_unpublished: bool = True) -> str:
    git_bin = shutil.which("git") or "/usr/bin/git"
    git_env = {**os.environ, "GIT_TERMINAL_PROMPT": "0"}
    data_paths = [
        "training/sync_logs",
        "training/problem_cache",
        "profile/activity_timeline.md",
        "profile/solved_timeline.md",
        "profile/capability_snapshot.json",
    ]
    try:
        # 分支保护：仅在 main 分支执行自动同步提交与推送，绝不污染家长研发分支
        branch = current_git_branch(git_bin, git_env)
        if branch != "main":
            return f"deferred_branch:{branch or 'unknown'}"

        st = subprocess.run(
            [git_bin, "status", "--porcelain", "--", *data_paths],
            cwd=str(REPO_ROOT),
            env=git_env,
            capture_output=True,
            text=True,
            check=False,
        )
        if st.returncode != 0:
            return "git_status_failed"
        has_dirty_data = bool((st.stdout or "").strip())
        should_commit = allow_commit and has_dirty_data

        fetch = subprocess.run(
            [git_bin, "fetch", "origin", "main"],
            cwd=str(REPO_ROOT),
            env=git_env,
            capture_output=True,
            text=True,
            timeout=45,
            check=False,
        )
        if fetch.returncode != 0:
            return f"fetch_failed: {(fetch.stderr or '').strip()[:120]}"

        inspected = inspect_unpublished_commits(git_bin, git_env)
        if inspected is None:
            return "git_status_failed"
        ahead_count, all_ahead_auto = inspected
        if not should_commit and not (allow_retry_unpublished and ahead_count > 0 and all_ahead_auto):
            return "no_new_data"

        # 所有权保护：若本地 main 存在家长尚未发布的研发提交，绝不由后台定时任务代为推送
        if ahead_count > 0 and not all_ahead_auto:
            return "deferred_parent_commits"

        rev = subprocess.run(
            [git_bin, "rev-list", "--count", "HEAD..origin/main"],
            cwd=str(REPO_ROOT),
            env=git_env,
            capture_output=True,
            text=True,
            check=False,
        )
        behind = int((rev.stdout or "0").strip() or "0")

        if behind > 0:
            # 检查工作区是否存在会被 pull --rebase 阻塞的已跟踪未提交改动（忽略未追踪文件 ??）：
            # 若本轮会提交 data_paths，则检查 data_paths 之外；若本轮仅重推旧提交（不提交 data_paths），则任何已跟踪脏文件都应延期
            all_st = subprocess.run(
                [git_bin, "status", "--porcelain", "--untracked-files=no"],
                cwd=str(REPO_ROOT),
                env=git_env,
                capture_output=True,
                text=True,
                check=False,
            )
            blocking_dirty = False
            for raw in (all_st.stdout or "").splitlines():
                if raw.startswith("?? "):
                    continue
                rel = raw[3:].strip().strip('"')
                if not rel:
                    continue
                if not should_commit or not any(rel == dp or rel.startswith(dp + "/") for dp in data_paths):
                    blocking_dirty = True
                    break
            if blocking_dirty:
                return "deferred_dirty_worktree"

        if should_commit:
            subprocess.run([git_bin, "add", "--", *data_paths], cwd=str(REPO_ROOT), env=git_env, check=True)
            msg = f"sync(oj): auto refresh 4-platform submissions {datetime.now().strftime('%Y-%m-%d %H:%M')}"
            subprocess.run([git_bin, "commit", "-m", msg, "--", *data_paths], cwd=str(REPO_ROOT), env=git_env, check=True)

        if behind > 0:
            pull = subprocess.run(
                [git_bin, "pull", "--rebase", "origin", "main"],
                cwd=str(REPO_ROOT),
                env=git_env,
                capture_output=True,
                text=True,
                timeout=60,
                check=False,
            )
            if pull.returncode != 0:
                subprocess.run([git_bin, "rebase", "--abort"], cwd=str(REPO_ROOT), env=git_env, stderr=subprocess.DEVNULL, check=False)
                return f"pull_skipped: {(pull.stderr or '').strip()[:120]}"

        push = subprocess.run([git_bin, "push", "origin", "main"], cwd=str(REPO_ROOT), env=git_env, capture_output=True, text=True, timeout=60)
        if push.returncode == 0:
            mirror_script = REPO_ROOT / "scripts" / "push_homegit_mirror.py"
            if mirror_script.is_file():
                try:
                    subprocess.run(
                        [sys.executable, str(mirror_script), "--best-effort"],
                        cwd=str(REPO_ROOT),
                        capture_output=True,
                        text=True,
                        timeout=25,
                        check=False,
                    )
                except Exception:
                    pass
            return "pushed"
        return f"push_failed: {(push.stderr or '').strip()[:120]}"
    except Exception as exc:
        return f"git_busy_or_failed: {str(exc)[:120]}"


def normalize_request_platform(raw: str | None) -> str:
    s = str(raw or "").strip().lower()
    if not s or "oilibaitian" in s or "李拜天" in s:
        return "oilibaitian"
    if "haoba" in s or "好吧" in s or "号爸" in s:
        return "haoba"
    if "atcoder" in s:
        return "atcoder"
    if s == "all" or "全部" in s:
        return "all"
    return "all"


def check_remote_sync_request(git_bin: str) -> tuple[str, str] | None:
    """检查 origin/main 上是否有孩子端发出的新抓题请求，若无新请求立即返回 None。"""
    git_env = {**os.environ, "GIT_TERMINAL_PROMPT": "0"}
    try:
        fetch = subprocess.run(
            [git_bin, "fetch", "origin", "main"],
            cwd=str(REPO_ROOT),
            env=git_env,
            capture_output=True,
            text=True,
            timeout=30,
            check=False,
        )
    except (subprocess.TimeoutExpired, OSError):
        return None
    if fetch.returncode != 0:
        return None
    show = subprocess.run(
        [git_bin, "show", "origin/main:training/oj_sync_request.json"],
        cwd=str(REPO_ROOT),
        env=git_env,
        capture_output=True,
        text=True,
        check=False,
    )
    if show.returncode != 0:
        return None
    try:
        req = json.loads(show.stdout)
    except Exception:
        return None
    req_at = str(req.get("requestedAt") or "").strip()
    if not req_at:
        return None
    last_handled = REQ_STATE.read_text(encoding="utf-8").strip() if REQ_STATE.exists() else ""
    if last_handled and req_at <= last_handled:
        return None
    return req_at, normalize_request_platform(req.get("platform"))


def main() -> int:
    parser = argparse.ArgumentParser(description="四平台 OJ 自动增量同步总管")
    parser.add_argument("--git-push", action="store_true", help="检测到真实新提交数据时自动定向推送至 GitHub")
    parser.add_argument("--oilibaitian-only", action="store_true", help="仅快速增量抓取信奥李拜天（约 6~10 秒）")
    parser.add_argument(
        "--platform",
        choices=["all", "atcoder", "haoba", "oilibaitian"],
        default=None,
        help="定向快抓单个平台或全平台（默认按模式自动决定）",
    )
    parser.add_argument("--watch-request", action="store_true", help="按需哨兵：检查孩子端交卷请求后再触发对应平台快同步")
    args = parser.parse_args()

    py_std = resolve_python_for(False)
    py_crypto = resolve_python_for(True)
    git_bin = shutil.which("git") or "/usr/bin/git"

    new_req_at: str | None = None
    req_platform: str | None = None
    if args.watch_request:
        req_hit = check_remote_sync_request(git_bin)
        if not req_hit:
            return 0
        new_req_at, req_platform = req_hit
        print(f"⚡ 检测到孩子端按需同步请求 ({new_req_at}, platform={req_platform})，立即启动快同步...")
        st_dirty = subprocess.run(
            [git_bin, "status", "--porcelain", "--untracked-files=no"],
            cwd=str(REPO_ROOT),
            capture_output=True,
            text=True,
            check=False,
        )
        if (
            st_dirty.returncode == 0
            and not (st_dirty.stdout or "").strip()
            and current_git_branch(git_bin, {**os.environ, "GIT_TERMINAL_PROMPT": "0"}) == "main"
        ):
            subprocess.run(
                [git_bin, "pull", "--ff-only", "origin", "main"],
                cwd=str(REPO_ROOT),
                env={**os.environ, "GIT_TERMINAL_PROMPT": "0"},
                capture_output=True,
                check=False,
            )

    if args.oilibaitian_only:
        target_platform = "oilibaitian"
    elif args.platform:
        target_platform = args.platform
    elif req_platform:
        target_platform = req_platform
    else:
        target_platform = "all"

    # 抓取前先快照已脏路径与各平台提交数，用于非回归拦截和保护本地改动
    pre_dirty_paths = get_dirty_paths(git_bin, RESTORABLE_DERIVED_PATHS)
    prev_report: dict | None = None
    if CACHE_STATE.exists():
        try:
            loaded_prev = json.loads(CACHE_STATE.read_text(encoding="utf-8"))
            if isinstance(loaded_prev, dict):
                prev_report = loaded_prev
        except Exception:
            prev_report = None
    before_counts = snapshot_platform_counts(REPO_ROOT)
    head_counts = head_platform_counts(git_bin, REPO_ROOT)
    baseline_counts = compute_durable_baseline(before_counts, head_counts, prev_report)

    if target_platform == "oilibaitian":
        steps = [
            run_step("信奥李拜天", [py_crypto, "scripts/fetch_oilibaitian.py", "--uid", "79", "--days", "30", "--incremental"], timeout=90),
        ]
        cache_platform = "oilibaitian"
    elif target_platform == "haoba":
        steps = [
            run_step("好吧平台", [py_crypto, "scripts/fetch_haoba.py", "sync", "--domains", "cpptrain,Cpp2023", "--days", "60"], timeout=150),
        ]
        cache_platform = "haoba"
    elif target_platform == "atcoder":
        steps = [
            run_step("AtCoder", [py_std, "scripts/fetch_atcoder.py", "--user", "chenyanxu", "--days", "30"], timeout=45),
        ]
        cache_platform = "atcoder"
    else:
        steps = [
            run_step("AtCoder", [py_std, "scripts/fetch_atcoder.py", "--user", "chenyanxu", "--days", "30"], timeout=45),
            run_step("好吧平台", [py_crypto, "scripts/fetch_haoba.py", "sync", "--domains", "cpptrain,Cpp2023", "--days", "60"], timeout=150),
            run_step("信奥李拜天", [py_crypto, "scripts/fetch_oilibaitian.py", "--uid", "79", "--days", "30", "--incremental"], timeout=90),
            run_step("洛谷 Luogu", [py_crypto, "scripts/fetch_luogu.py", "--uid", "1346216", "--user", "qiq2015", "--max-pages", "3"], timeout=45),
        ]
        cache_platform = "all"

    now_iso = datetime.now().isoformat(timespec="seconds")
    after_counts = snapshot_platform_counts(REPO_ROOT)
    regressions = detect_platform_regressions(baseline_counts, after_counts)
    platform_status = build_platform_status_map(
        prev_report,
        steps,
        after_counts,
        now_iso,
        regressions=regressions,
        baseline_counts=baseline_counts,
    )
    failed_platforms = [lbl for lbl, info in platform_status.items() if info["status"] in ("failed", "blocked_regression")]
    skipped_platforms = [lbl for lbl, info in platform_status.items() if info["status"] == "skipped_auth"]

    if regressions:
        print(f"[BLOCKED] 检测到单站记录数骤降，中止重建与发布：{regressions}")
        CACHE_STATE.parent.mkdir(parents=True, exist_ok=True)
        report = {
            "updatedAt": now_iso,
            "status": "blocked_regression",
            "hasNewSubmissions": False,
            "gitResult": "blocked_regression",
            "regressions": regressions,
            "failedPlatforms": failed_platforms,
            "skippedPlatforms": skipped_platforms,
            "platformStatus": platform_status,
            "steps": steps,
        }
        CACHE_STATE.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return 1

    steps.append(run_step("重建跨站时间线", [py_std, "scripts/build_timeline.py"], timeout=45))
    step_by_label = {s["label"]: s for s in steps}
    timeline_ok = bool(step_by_label.get("重建跨站时间线", {}).get("ok"))

    if not timeline_ok:
        print("[ABORT] 跨站时间线重建失败，中止缓存更新与发布以避免半套数据！")
        CACHE_STATE.parent.mkdir(parents=True, exist_ok=True)
        report = {
            "updatedAt": now_iso,
            "status": "failed",
            "hasNewSubmissions": False,
            "gitResult": "blocked_timeline_failed",
            "failedPlatforms": failed_platforms,
            "skippedPlatforms": skipped_platforms,
            "platformStatus": platform_status,
            "steps": steps,
        }
        CACHE_STATE.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return 1

    has_new_submissions = has_real_json_changes_vs_head(git_bin)

    if has_new_submissions is True:
        steps.append(
            run_step(
                "增量缓存未过题题面与源码",
                [py_std, "scripts/cache_problem_context.py", "--incremental", "--platform", cache_platform],
                timeout=90,
            )
        )
        steps.append(
            run_step(
                "刷新后台能力快照",
                [py_std, "scripts/update_daily_profile.py", "--json-only"],
                timeout=30,
            )
        )
    elif has_new_submissions is False and pre_dirty_paths is not None:
        # 仅还原抓取前原本干净、且本轮无真实 JSON 变动的派生文件，严禁覆盖任何已有本地改动
        safe_to_restore = [p for p in RESTORABLE_DERIVED_PATHS if p not in pre_dirty_paths]
        if safe_to_restore:
            subprocess.run(
                [git_bin, "checkout", "--", *safe_to_restore],
                cwd=str(REPO_ROOT),
                stderr=subprocess.DEVNULL,
                check=False,
            )

    git_result = "skipped"
    if args.git_push:
        if has_new_submissions is True:
            git_result = scoped_git_push_if_changed(allow_commit=True, allow_retry_unpublished=True)
        elif has_new_submissions is False:
            # 本轮无新提交时绝不提交任何保留的脏文件，仅重试上轮残留的未发布 sync(oj): 提交
            git_result = scoped_git_push_if_changed(allow_commit=False, allow_retry_unpublished=True)
        else:
            git_result = "git_status_failed"

    step_by_label = {s["label"]: s for s in steps}
    timeline_ok = bool(step_by_label.get("重建跨站时间线", {}).get("ok"))
    single_label_map = {
        "oilibaitian": "信奥李拜天",
        "haoba": "好吧平台",
        "atcoder": "AtCoder",
    }
    git_failed = git_result.startswith(("push_failed", "fetch_failed", "git_busy", "git_status_failed"))
    git_not_published = git_failed or git_result.startswith(("deferred", "pull_skipped"))
    if target_platform in single_label_map:
        target_ok = bool(step_by_label.get(single_label_map[target_platform], {}).get("ok"))
        core_ok = target_ok and timeline_ok and not git_failed
    else:
        any_platform_ok = any(platform_status.get(lbl, {}).get("status") == "ok" for lbl in PLATFORM_RECORD_FILES)
        target_ok = any_platform_ok
        core_ok = timeline_ok and any_platform_ok and not git_failed
    any_step_failed = (
        any(s.get("status") != "ok" for s in steps)
        or bool(failed_platforms)
        or bool(skipped_platforms)
        or git_result.startswith(("deferred", "pull_skipped"))
    )
    if not core_ok:
        run_status = "failed"
    elif any_step_failed:
        run_status = "partial"
    else:
        run_status = "success" if has_new_submissions else "no_change"

    # 按需抓题请求仅在核心抓取+时间线+（若启用推送则已真正推送/无新数据而非延期）成功后才落盘标记为已处理
    if new_req_at and target_ok and timeline_ok and (not args.git_push or not git_not_published):
        REQ_STATE.parent.mkdir(parents=True, exist_ok=True)
        REQ_STATE.write_text(new_req_at + "\n", encoding="utf-8")

    CACHE_STATE.parent.mkdir(parents=True, exist_ok=True)
    report = {
        "updatedAt": now_iso,
        "status": run_status,
        "hasNewSubmissions": bool(has_new_submissions),
        "gitResult": git_result,
        "failedPlatforms": failed_platforms,
        "skippedPlatforms": skipped_platforms,
        "platformStatus": platform_status,
        "steps": steps,
    }
    CACHE_STATE.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"✅ 四平台自动同步结束：status={run_status}, hasNewSubmissions={has_new_submissions}, git={git_result}")
    return 0 if core_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
