#!/usr/bin/env python3
"""
后台每日能力快照与画像自动刷新引擎（零 Token 消耗，纯标准库，Python 3.9+ 兼容）。

职责：
  1. 聚合四平台 OJ 提交时间线、首通 AC 时间线、AtCoder Rating 历史、教练室对话（剔除 parent/dsh-native 非 OI 对话）、
     专项训练进度（quiz_progress.json）、每日计划演草记录（daily_plan.json）与错题卡片（mistakes/*.md）。
  2. 计算近 7/30 天编程 1A 率、失控连交率（剔除 AC 后重交虚高）、近 14 天「独立 AC vs 引导后 AC vs 待闭卷复测」诚实分类、
     八级客观卷与排列组合/几何专项准备度、四维动态状态与精简 coachBrief。
  3. 幂等原子写入 `profile/capability_snapshot.json`（仅在实质数据变化时刷新 `updatedAt`）。
  4. 同步更新 4 份画像 Markdown 中 `<!-- AUTO-DAILY-SNAPSHOT:START -->` 与 `<!-- AUTO-DAILY-SNAPSHOT:END -->`
     之间的有界摘要块（严格零原始 LaTeX、零剧透词）。
  5. 可选 `--git-push` 供每晚定时任务调用：拉取孩子端晚间记录后，仅定向提交并推送 5 个画像文件。

用法：
    python3 scripts/update_daily_profile.py [--as-of YYYY-MM-DD] [--json-only] [--respect-dirty] [--git-push]
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import date, datetime, timedelta
from pathlib import Path
from typing import Any

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

OBJECTIVE_PIDS = {
    "1760",
    "1761",
    "1677",
    "1686",
    "1694",
    "1702",
    "1709",
    "1726",
    "1717",
    "1734",
    "2718",
    "2269",
    "2632",
}
REGULAR_OBJECTIVE_PIDS = {
    "1760",
    "1761",
    "1677",
    "1686",
    "1694",
    "1702",
    "1709",
    "1726",
    "1717",
    "1734",
    "2718",
}

AUTO_START = "<!-- AUTO-DAILY-SNAPSHOT:START -->"
AUTO_END = "<!-- AUTO-DAILY-SNAPSHOT:END -->"

PROFILE_MD_REL_PATHS = [
    "profile/student_profile.md",
    "profile/thinking_profile.md",
    "profile/habits_and_bugs.md",
    "profile/skill_matrix.md",
]
SNAPSHOT_REL_PATH = "profile/capability_snapshot.json"
SCOPED_GIT_PATHS = [SNAPSHOT_REL_PATH] + PROFILE_MD_REL_PATHS

FORBIDDEN_SPOILER_PATTERNS = [
    r"反着跳倍数",
    r"固定行号发分表",
    r"2n\s*端点",
]
RAW_LATEX_RE = re.compile(r"\$[^$\n]+\$")
LEADING_BRACKET_RE = re.compile(r"^(?:\[[^\]]*\]|【[^】]*】|\s)+")


def strip_snapshot_ephemeral(data: Any) -> Any:
    """移除易失时间戳字段用于幂等比对。"""
    if not isinstance(data, dict):
        return data
    clean = dict(data)
    clean.pop("updatedAt", None)
    return clean


def _load_json(path: Path, default: Any) -> Any:
    if not path.exists():
        return default
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def _parse_iso_date(val: Any) -> date | None:
    s = str(val or "").strip()
    if len(s) < 10:
        return None
    try:
        return date.fromisoformat(s[:10])
    except ValueError:
        return None


def _norm_pid(pid: Any) -> str:
    return str(pid or "").strip().lstrip("#").lower()


def _is_objective(pid: Any, title: Any) -> bool:
    p = _norm_pid(pid)
    t = str(title or "")
    return (p in OBJECTIVE_PIDS) or ("客观" in t)


def _strip_title_prefix(title: Any) -> str:
    s = str(title or "").strip()
    s = LEADING_BRACKET_RE.sub("", s).strip()
    # 移除类似 "CF1196F " 这类纯英文题号前缀，仅当后面还有足够长标题时
    s2 = re.sub(r"^(?:CF\d+[A-Z]?|ABC\d+[A-Z]?|P\d+|B\d+)\s+", "", s, flags=re.IGNORECASE).strip()
    return s2 if len(s2) >= 2 else s


def _sanitize_no_latex(text: str) -> str:
    """防御性检查：确保文本不含原始 LaTeX、[[ 或 ]] 或剧透禁词。"""
    if RAW_LATEX_RE.search(text):
        raise ValueError("Detected raw LaTeX in generated profile text")
    for pat in FORBIDDEN_SPOILER_PATTERNS:
        if re.search(pat, text):
            raise ValueError("Detected forbidden spoiler pattern: " + pat)
    return text


def _atomic_write_text(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(prefix=".tmp-", dir=str(path.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(content)
        os.replace(tmp_name, str(path))
    except Exception:
        try:
            os.unlink(tmp_name)
        except OSError:
            pass
        raise


def _prob_key(platform: Any, pid: Any) -> tuple[str, str]:
    plat = str(platform or "").strip()
    if plat.startswith("好吧"):
        plat = "好吧"
    return (plat, _norm_pid(pid))


def _submission_sort_key(rec: dict[str, Any]) -> tuple[str, str]:
    ts = str(rec.get("timestamp") or "")
    dt = str(rec.get("date") or "")
    if not ts and dt:
        ts = dt + "T00:00:00"
    return (ts, dt)


def _is_ac_verdict(verdict: Any) -> bool:
    return str(verdict or "").strip().upper() == "AC"


def _load_chats(chat_dir: Path) -> list[dict[str, Any]]:
    if not chat_dir.exists():
        return []
    chats: list[dict[str, Any]] = []
    for p in sorted(chat_dir.glob("*.json")):
        rec = _load_json(p, None)
        if not isinstance(rec, dict):
            continue
        cid = str(rec.get("id") or "")
        mode = str(rec.get("mode") or "")
        source = str(rec.get("source") or "")
        if mode == "parent":
            continue
        if cid.startswith("dsh-"):
            continue
        if source in ("native-dsh", "dsh-native"):
            continue
        chats.append(rec)
    return chats


def _chat_date(rec: dict[str, Any]) -> date | None:
    for key in ("updatedAt", "createdAt", "date"):
        d = _parse_iso_date(rec.get(key))
        if d is not None:
            return d
    cid = str(rec.get("id") or "")
    return _parse_iso_date(cid[:10])


def _chat_user_turns(rec: dict[str, Any]) -> int:
    msgs = rec.get("messages")
    if not isinstance(msgs, list):
        return 0
    return sum(1 for m in msgs if isinstance(m, dict) and m.get("role") == "user")


def _chat_first_user_text(rec: dict[str, Any]) -> str:
    msgs = rec.get("messages")
    if not isinstance(msgs, list):
        return ""
    for m in msgs:
        if isinstance(m, dict) and m.get("role") == "user":
            raw_txt = m.get("text") if m.get("text") is not None else m.get("content")
            if isinstance(raw_txt, str):
                return raw_txt
            if isinstance(raw_txt, list):
                parts = []
                for item in raw_txt:
                    if isinstance(item, dict) and isinstance(item.get("text"), str):
                        parts.append(item["text"])
                return " ".join(parts)
            return str(raw_txt or "")
    return ""


def _parse_chat_gate(rec: dict[str, Any]) -> dict[str, Any]:
    cg = rec.get("codeGate")
    requested = 0
    passed = 0
    photo_passed = 0
    high_friction = 0
    max_attempts = 0
    forced_count = 0
    if not isinstance(cg, dict):
        return {
            "requested": 0,
            "passed": 0,
            "photoPassed": 0,
            "highFriction": 0,
            "maxAttempts": 0,
            "forcedCount": 0,
        }
    for entry in cg.values():
        if not isinstance(entry, dict):
            continue
        status = str(entry.get("status") or "").strip().lower()
        attempts = int(entry.get("cardAttempts") or entry.get("attempts") or 0)
        forced = int(entry.get("forcedCount") or 0)
        req_at = entry.get("requestedAt")
        pass_at = entry.get("passedAt")
        is_photo = bool(
            entry.get("passedByPhoto")
            or entry.get("passed_by_photo")
            or str(entry.get("passedMethod") or entry.get("passedVia") or entry.get("method") or "").lower() == "photo"
        )
        if attempts > max_attempts:
            max_attempts = attempts
        forced_count += forced
        if req_at or status in ("requested", "passed"):
            requested += 1
        if pass_at or status == "passed":
            passed += 1
            if is_photo:
                photo_passed += 1
        elif attempts >= 3:
            high_friction += 1
    return {
        "requested": requested,
        "passed": passed,
        "photoPassed": photo_passed,
        "highFriction": high_friction,
        "maxAttempts": max_attempts,
        "forcedCount": forced_count,
    }


def _match_chat_to_problem(chat: dict[str, Any], pid_norm: str, clean_title: str) -> bool:
    active_key = str(chat.get("activeProbKey") or "").lower()
    preview_q = str(chat.get("previewQuery") or "").lower()
    chat_title = str(chat.get("title") or "").lower()
    haystack_meta = " ".join([active_key, preview_q, chat_title])
    if pid_norm and len(pid_norm) >= 2:
        pat = re.compile(r"(?<![a-z0-9])" + re.escape(pid_norm) + r"(?![a-z0-9])")
        if pat.search(haystack_meta):
            return True
    if clean_title and len(clean_title) >= 2:
        needle = clean_title.lower()
        first_u = _chat_first_user_text(chat)
        if needle in chat_title or needle in active_key or needle in preview_q:
            return True
        if len(clean_title) == 2:
            if needle in first_u[:80].lower():
                return True
        elif needle in first_u[:600].lower():
            return True
    return False


def _compute_atcoder_summary(ac_history: list[dict[str, Any]]) -> dict[str, Any]:
    rated = [x for x in ac_history if isinstance(x, dict) and x.get("IsRated") is True]
    if not rated:
        return {
            "atcoderRating": None,
            "atcoderPeakPerf": None,
            "atcoderPeakContest": "",
            "atcoderLatestContest": "",
            "atcoderRatedCount": 0,
        }
    rated.sort(key=lambda x: str(x.get("EndTime") or x.get("StartTime") or ""))
    latest = rated[-1]
    peak = max(rated, key=lambda x: int(x.get("Performance") or 0))
    latest_screen = str(latest.get("ContestScreenName") or "").split(".")[0].upper()
    peak_screen = str(peak.get("ContestScreenName") or "").split(".")[0].upper()
    return {
        "atcoderRating": int(latest.get("NewRating") or 0),
        "atcoderPeakPerf": int(peak.get("Performance") or 0),
        "atcoderPeakContest": peak_screen,
        "atcoderLatestContest": latest_screen,
        "atcoderRatedCount": len(rated),
    }


def _parse_totals_from_markdown(
    repo_root: Path,
    subs: list[dict[str, Any]],
    solved: list[dict[str, Any]],
) -> dict[str, int]:
    total_subs = len(subs)
    solved_entries = len(solved)
    dedup_ac = 0
    true_unsolved = 0

    solved_md = repo_root / "profile" / "solved_timeline.md"
    if solved_md.exists():
        txt = solved_md.read_text(encoding="utf-8")
        m = re.search(r"跨平台去重后真实独立\s*AC\s*题数[^\d]*(\d+)", txt)
        if m:
            dedup_ac = int(m.group(1))
    if dedup_ac == 0:
        dedup_ac = len({_norm_pid(r.get("title") or r.get("pid")) for r in solved if isinstance(r, dict)})

    activity_md = repo_root / "profile" / "activity_timeline.md"
    if activity_md.exists():
        txt = activity_md.read_text(encoding="utf-8")
        m = re.search(r"真正尚未\s*AC\s*的独立待补题为\s*(\d+)\s*题", txt)
        if m:
            true_unsolved = int(m.group(1))
    if true_unsolved == 0 and subs:
        ac_keys = {_prob_key(r.get("platform"), r.get("pid")) for r in subs if _is_ac_verdict(r.get("verdict"))}
        all_keys = {_prob_key(r.get("platform"), r.get("pid")) for r in subs}
        true_unsolved = len(all_keys - ac_keys)

    return {
        "totalSubmissions": total_subs,
        "solvedEntries": solved_entries,
        "deduplicatedAc": dedup_ac,
        "trueUnsolved": true_unsolved,
    }


def _compute_prog_window(
    prog_subs_asc: list[dict[str, Any]],
    first_ac_by_key: dict[tuple[str, str], tuple[str, date, int]],
    start_d: date,
    end_d: date,
) -> dict[str, Any]:
    window_subs = []
    attempted_keys: set[tuple[str, str]] = set()
    ce_cnt = 0
    tle_cnt = 0
    re_cnt = 0

    for rec in prog_subs_asc:
        dt = _parse_iso_date(rec.get("date") or rec.get("timestamp"))
        if dt is None or dt < start_d or dt > end_d:
            continue
        window_subs.append(rec)
        pk = _prob_key(rec.get("platform"), rec.get("pid"))
        attempted_keys.add(pk)
        vd = str(rec.get("verdict") or "").strip().upper()
        if vd == "CE":
            ce_cnt += 1
        elif vd == "TLE":
            tle_cnt += 1
        elif vd == "RE":
            re_cnt += 1

    # 统计截至 end_d 每个 (platform, pid) 在首次 AC 前（或未 AC 前）的总提交数
    pre_ac_counts: dict[tuple[str, str], int] = {}
    for rec in prog_subs_asc:
        dt = _parse_iso_date(rec.get("date") or rec.get("timestamp"))
        if dt is None or dt > end_d:
            continue
        pk = _prob_key(rec.get("platform"), rec.get("pid"))
        ts = _submission_sort_key(rec)[0]
        fa = first_ac_by_key.get(pk)
        if fa is not None:
            fa_ts = fa[0]
            if ts > fa_ts:
                continue
        pre_ac_counts[pk] = pre_ac_counts.get(pk, 0) + 1

    first_ac_in_window: list[tuple[tuple[str, str], int]] = []
    for pk, (_fa_ts, fa_date, att_before_ac) in first_ac_by_key.items():
        if start_d <= fa_date <= end_d:
            first_ac_in_window.append((pk, att_before_ac))

    prog_first_ac_count = len(first_ac_in_window)
    first_try_ac_count = sum(1 for _pk, att in first_ac_in_window if att == 1)
    first_try_ac_rate = int(round(first_try_ac_count * 100.0 / prog_first_ac_count)) if prog_first_ac_count > 0 else 0

    # 仅统计本窗口内“首次 AC 不早于 start_d”的题（剔除 AC 后重交虚高）
    active_attempt_keys = [
        pk
        for pk in attempted_keys
        if (pk not in first_ac_by_key) or (first_ac_by_key[pk][1] >= start_d)
    ]
    runaway_probs = sum(1 for pk in active_attempt_keys if pre_ac_counts.get(pk, 0) >= 4)
    denom = len(active_attempt_keys)
    runaway_rate = int(round(runaway_probs * 100.0 / denom)) if denom > 0 else 0

    return {
        "startDate": start_d.isoformat(),
        "endDate": end_d.isoformat(),
        "progSubmissions": len(window_subs),
        "progAttempted": len(attempted_keys),
        "activeAttempted": denom,
        "progFirstAcCount": prog_first_ac_count,
        "firstTryAcCount": first_try_ac_count,
        "firstTryAcRate": first_try_ac_rate,
        "runawayProbs": runaway_probs,
        "runawayRate": runaway_rate,
        "ceCount": ce_cnt,
        "tleCount": tle_cnt,
        "reCount": re_cnt,
    }


def _count_paper_drills_done(daily_plan: dict[str, Any]) -> int:
    if not isinstance(daily_plan, dict):
        return 0
    done = 0

    def _scan_list(items: Any) -> None:
        nonlocal done
        if isinstance(items, list):
            for it in items:
                if isinstance(it, dict) and str(it.get("status") or "").lower() in ("independent", "assisted"):
                    done += 1
        elif isinstance(items, dict):
            for it in items.values():
                if isinstance(it, dict) and str(it.get("status") or "").lower() in ("independent", "assisted"):
                    done += 1

    _scan_list(daily_plan.get("paperDrills"))
    plans = daily_plan.get("plans")
    if isinstance(plans, list):
        for pl in plans:
            if isinstance(pl, dict):
                _scan_list(pl.get("paperDrills"))
    elif isinstance(plans, dict):
        for pl in plans.values():
            if isinstance(pl, dict):
                _scan_list(pl.get("paperDrills"))
    return done


def _compute_gesp8_readiness(
    subs_asc: list[dict[str, Any]],
    quiz_progress: dict[str, Any],
) -> dict[str, Any]:
    latest_by_paper: dict[str, tuple[str, float]] = {}
    for rec in subs_asc:
        pid = _norm_pid(rec.get("pid"))
        if pid not in REGULAR_OBJECTIVE_PIDS:
            continue
        ts = _submission_sort_key(rec)[0]
        raw_score = rec.get("score")
        if raw_score is None:
            continue
        try:
            score_val = float(raw_score)
        except (TypeError, ValueError):
            continue
        score50 = score_val / 2.0 if score_val > 50.0 else score_val
        prev = latest_by_paper.get(pid)
        if prev is None or ts >= prev[0]:
            latest_by_paper[pid] = (ts, score50)

    sorted_papers = sorted(latest_by_paper.values(), key=lambda x: x[0], reverse=True)
    recent3 = [s for _ts, s in sorted_papers[:3]]
    avg50 = round(sum(recent3) / len(recent3), 1) if recent3 else 0.0

    cleared_papers: set[str] = set()
    obj_cleared = quiz_progress.get("objCleared") if isinstance(quiz_progress, dict) else {}
    if isinstance(obj_cleared, dict):
        for pid, items in obj_cleared.items():
            if isinstance(items, dict) and len(items) >= 5:
                cleared_papers.add(_norm_pid(pid))
    obj_cleared_att = quiz_progress.get("objClearedAttempts") if isinstance(quiz_progress, dict) else {}
    if isinstance(obj_cleared_att, dict):
        for pid, attempts in obj_cleared_att.items():
            if not isinstance(attempts, dict):
                continue
            best = max((len(v) for v in attempts.values() if isinstance(v, dict)), default=0)
            if best >= 5:
                cleared_papers.add(_norm_pid(pid))

    combo = quiz_progress.get("combinatorics") if isinstance(quiz_progress, dict) else {}
    combo_practice = combo.get("practice") if isinstance(combo, dict) and isinstance(combo.get("practice"), dict) else {}
    cb_passed = sum(
        1 for v in combo_practice.values() if isinstance(v, dict) and str(v.get("status") or "") == "passed"
    )
    cb_locked = sum(
        1 for v in combo_practice.values() if isinstance(v, dict) and str(v.get("status") or "") == "locked"
    )
    combo_exam = combo.get("exam") if isinstance(combo, dict) and isinstance(combo.get("exam"), dict) else {}
    cb_exam_passed = bool(combo_exam.get("passed"))

    geo = quiz_progress.get("geoQuadPilot") if isinstance(quiz_progress, dict) else {}
    geo_stage1_done = bool(isinstance(geo, dict) and str(geo.get("stage1CompletedDate") or "").strip())
    geo_retest = geo.get("retest") if isinstance(geo, dict) else {}
    geo_retest_done = False
    if isinstance(geo_retest, dict) and geo_retest:
        if geo_retest.get("completedDate") or geo_retest.get("passed"):
            geo_retest_done = True
        else:
            geo_retest_done = any(
                isinstance(v, dict) and bool(v.get("passed") or v.get("completedAt"))
                for v in geo_retest.values()
            )

    return {
        "objPapersAttempted": len(latest_by_paper),
        "objPapersTotal": len(REGULAR_OBJECTIVE_PIDS),
        "objRecent3Avg50": avg50,
        "objClearedPapersCount": len(cleared_papers),
        "combinatoricsPassed": cb_passed,
        "combinatoricsTotal": 24,
        "combinatoricsLocked": cb_locked,
        "combinatoricsExamPassed": cb_exam_passed,
        "geoQuadStage1Done": geo_stage1_done,
        "geoQuadRetestDone": geo_retest_done,
    }


def _build_four_dimensions(
    w7: dict[str, Any],
    w30: dict[str, Any],
    ac14: dict[str, Any],
    habits14: dict[str, Any],
    gesp8: dict[str, Any],
) -> dict[str, dict[str, str]]:
    ind_cnt = ac14["counts"]["independent"]
    light_cnt = ac14["counts"]["light_guided"]
    heavy_cnt = ac14["counts"]["heavy_guided"]

    if w30["ceCount"] <= 3 and w30["tleCount"] <= 5:
        coding_status = "improving"
    elif w30["ceCount"] <= 6 and w30["tleCount"] <= 12:
        coding_status = "steady"
    else:
        coding_status = "watch"
    coding_summary = (
        f"近30天编程提交 {w30['progSubmissions']} 次，CE {w30['ceCount']} 次、TLE {w30['tleCount']} 次、RE {w30['reCount']} 次；"
        f"近7天1A率 {w7['firstTryAcRate']}%（{w7['firstTryAcCount']}/{w7['progFirstAcCount']}）。"
    )

    if ind_cnt >= 3 and heavy_cnt <= ind_cnt:
        algo_status = "improving"
    elif heavy_cnt > ind_cnt + 2:
        algo_status = "watch"
    else:
        algo_status = "steady"
    algo_summary = (
        f"近14天新过编程题：独立 AC {ind_cnt} 题、轻启发 {light_cnt} 题、重度引导 {heavy_cnt} 题，"
        f"待隔3~5天闭卷复测 {len(ac14['retestIds'])} 题。"
    )

    if gesp8["combinatoricsPassed"] >= 18 and gesp8["objRecent3Avg50"] >= 34:
        math_status = "improving"
    elif gesp8["objRecent3Avg50"] < 30:
        math_status = "watch"
    else:
        math_status = "steady"
    math_summary = (
        f"八级客观卷已刷 {gesp8['objPapersAttempted']}/{gesp8['objPapersTotal']} 套、近3套均分 {gesp8['objRecent3Avg50']}/50；"
        f"排列组合 {gesp8['combinatoricsPassed']}/{gesp8['combinatoricsTotal']} 关，看图几何第1关"
        f"{'已完成' if gesp8['geoQuadStage1Done'] else '待完成'}。"
    )

    if w30["runawayRate"] <= 20 and habits14["highFrictionGateCount"] == 0:
        habit_status = "improving"
    elif w30["runawayRate"] >= 30 or habits14["highFrictionGateCount"] >= 2:
        habit_status = "watch"
    else:
        habit_status = "steady"
    habit_summary = (
        f"近30天失控连交率 {w30['runawayRate']}%（{w30['runawayProbs']}/{w30['activeAttempted']}）；"
        f"近14天拍照过卡 {habits14['photoGatePassedCount']} 次、高摩擦卡壳 {habits14['highFrictionGateCount']} 次、"
        f"演草训练 {habits14['paperDrillsDone']} 次。"
    )

    return {
        "coding": {"status": coding_status, "summary": coding_summary},
        "algorithm": {"status": algo_status, "summary": algo_summary},
        "math": {"status": math_status, "summary": math_summary},
        "habit": {"status": habit_status, "summary": habit_summary},
    }


def _build_coach_brief(
    w7: dict[str, Any],
    w30: dict[str, Any],
    ac14: dict[str, Any],
    habits14: dict[str, Any],
    gesp8: dict[str, Any],
) -> str:
    ind_cnt = ac14["counts"]["independent"]
    guided_cnt = ac14["counts"]["light_guided"] + ac14["counts"]["heavy_guided"]
    brief = (
        f"近7天编程新过 {w7['progFirstAcCount']} 题（1A {w7['firstTryAcCount']} 题；"
        f"近14天零求助独立AC {ind_cnt} 题、引导后AC {guided_cnt} 题），"
        f"近30天失控连交率 {w30['runawayRate']}%（CE {w30['ceCount']} 次 / TLE {w30['tleCount']} 次）；"
        f"八级客观卷近3套均分 {gesp8['objRecent3Avg50']}/50，排列组合 {gesp8['combinatoricsPassed']}/24；"
        f"草稿章拍照过卡 {habits14['photoGatePassedCount']} 次（高摩擦卡壳 {habits14['highFrictionGateCount']} 次）"
        "——辅导时对已熟模板快进，遇二维/大坐标先逼演草纸画小图提炼必经出口并鼓励拍草稿验卡，"
        "重度引导或≥6交过关题需提醒隔3~5天闭卷重刷。"
    )
    brief = brief.replace("[[", "").replace("]]", "")
    if len(brief) > 400:
        brief = brief[:397] + "..."
    return _sanitize_no_latex(brief)


def _render_auto_block(snapshot: dict[str, Any]) -> str:
    totals = snapshot["totals"]
    ac = snapshot["atcoder"]
    w7 = snapshot["window7d"]
    w30 = snapshot["window30d"]
    ac14 = snapshot["recent14dAcBreakdown"]
    hb = snapshot["habits14d"]
    g8 = snapshot["gesp8Readiness"]

    ind_items = [x for x in ac14["items"] if x["classification"] == "independent"]
    guided_items = [x for x in ac14["items"] if x["classification"] != "independent"]
    retest_items = [x for x in ac14["items"] if x.get("needsDelayedRetest")]

    def _fmt_labels(items: list[dict[str, Any]], limit: int = 6) -> str:
        if not items:
            return "无"
        labels = [f"`{it['pid']}`" for it in items[:limit]]
        suffix = f" 等 {len(items)} 题" if len(items) > limit else ""
        return "、".join(labels) + suffix

    lines = [
        AUTO_START,
        f"> **后台自动能力快照**（截至 `{snapshot['asOfDate']}` · 由 `scripts/update_daily_profile.py` 每日自动维护，零剧透）",
        f"- **四平台累计**：全量提交 **{totals['totalSubmissions']}** 条，跨站去重独立 AC **{totals['deduplicatedAc']}** 题，清洗后待补 **{totals['trueUnsolved']}** 题；AtCoder Rating **{ac['atcoderRating']}**（Peak Perf **{ac['atcoderPeakPerf']}** · `{ac['atcoderPeakContest']}`，最新 `{ac['atcoderLatestContest']}`）。",
        f"- **近 7 天编程（{w7['startDate']} ~ {w7['endDate']}）**：新过 **{w7['progFirstAcCount']}** 题，1A **{w7['firstTryAcCount']}** 题（1A 率 **{w7['firstTryAcRate']}%**），失控连交 **{w7['runawayProbs']}** 题（**{w7['runawayRate']}%**），CE **{w7['ceCount']}** / TLE **{w7['tleCount']}** / RE **{w7['reCount']}**。",
        f"- **近 30 天编程（{w30['startDate']} ~ {w30['endDate']}）**：新过 **{w30['progFirstAcCount']}** 题，1A 率 **{w30['firstTryAcRate']}%**，失控连交率 **{w30['runawayRate']}%**（{w30['runawayProbs']}/{w30['activeAttempted']}，已剔除 AC 后重交），CE **{w30['ceCount']}** / TLE **{w30['tleCount']}** / RE **{w30['reCount']}**。",
        f"- **近 14 天 AC 独立度实证**：零求助独立 AC **{ac14['counts']['independent']}** 题（{_fmt_labels(ind_items)}）；轻启发 **{ac14['counts']['light_guided']}** 题；重度引导 **{ac14['counts']['heavy_guided']}** 题（引导类：{_fmt_labels(guided_items)}）。",
        f"- **待隔 3~5 天闭卷复测（近 14 天重度引导或 ≥6 交过关）**：**{len(retest_items)}** 题（{_fmt_labels(retest_items)}）。",
        f"- **八级专项与演草习惯**：客观卷已刷 **{g8['objPapersAttempted']}/{g8['objPapersTotal']}** 套（近 3 套折算均分 **{g8['objRecent3Avg50']}/50**，清零 ≥5 题的套卷 **{g8['objClearedPapersCount']}** 套）；排列组合 **{g8['combinatoricsPassed']}/{g8['combinatoricsTotal']}** 关；几何看图第 1 关 **{'已完成' if g8['geoQuadStage1Done'] else '待完成'}**。",
        f"- **近 14 天辅导与验卡遥测**：建模/排错会话 **{hb['modelingSessions']}** 场、客观复盘 **{hb['objReviewSessions']}** 场、5 分钟建模 **{hb['dailyModelingSessions']}** 场、排列组合练 **{hb['comboDrillSessions']}** 场；自检卡请求 **{hb['gateRequestedCount']}** 次、过卡 **{hb['gatePassedCount']}** 次（拍照过卡 **{hb['photoGatePassedCount']}** 次、高摩擦卡壳 **{hb['highFrictionGateCount']}** 次）；错题卡累计 **{hb['mistakeCardsTotal']}** 张（近 14 天新增 **{hb['mistakeCards14d']}** 张）。",
        AUTO_END,
    ]
    return _sanitize_no_latex("\n".join(lines))


def _inject_auto_block(md_text: str, block: str) -> str:
    start_idx = md_text.find(AUTO_START)
    end_idx = md_text.find(AUTO_END)
    if start_idx != -1 and end_idx != -1 and end_idx >= start_idx:
        after_end = end_idx + len(AUTO_END)
        return md_text[:start_idx] + block + md_text[after_end:]
    # 若尚未嵌入标记，插入到首个标题行后
    lines = md_text.splitlines()
    if lines and lines[0].startswith("#"):
        head = lines[0]
        rest = "\n".join(lines[1:]).lstrip("\n")
        return f"{head}\n\n{block}\n\n{rest}\n"
    return f"{block}\n\n{md_text}"


def _compute_snapshot(repo_root: Path, as_of: date) -> dict[str, Any]:
    sync_dir = repo_root / "training" / "sync_logs"
    subs_raw = _load_json(sync_dir / "all_submissions_timeline.json", [])
    solved_raw = _load_json(sync_dir / "solved_timeline.json", [])
    ac_hist_raw = _load_json(sync_dir / "atcoder_chenyanxu_history.json", [])
    quiz_progress = _load_json(repo_root / "training" / "quiz_progress.json", {})
    daily_plan = _load_json(repo_root / "profile" / "daily_plan.json", {})
    chats = _load_chats(repo_root / "training" / "chat_history")

    subs: list[dict[str, Any]] = [r for r in subs_raw if isinstance(r, dict)] if isinstance(subs_raw, list) else []
    solved: list[dict[str, Any]] = [r for r in solved_raw if isinstance(r, dict)] if isinstance(solved_raw, list) else []
    ac_hist: list[dict[str, Any]] = [r for r in ac_hist_raw if isinstance(r, dict)] if isinstance(ac_hist_raw, list) else []

    subs_asc = sorted(subs, key=_submission_sort_key)
    prog_subs_asc = [r for r in subs_asc if not _is_objective(r.get("pid"), r.get("title"))]

    # 追踪每道编程题历史最早 AC（按时间升序）及 AC 前总提交次数
    attempts_seen: dict[tuple[str, str], int] = {}
    first_ac_by_key: dict[tuple[str, str], tuple[str, date, int]] = {}
    meta_by_key: dict[tuple[str, str], dict[str, Any]] = {}

    for rec in prog_subs_asc:
        pk = _prob_key(rec.get("platform"), rec.get("pid"))
        attempts_seen[pk] = attempts_seen.get(pk, 0) + 1
        if pk not in meta_by_key:
            meta_by_key[pk] = {
                "platform": str(rec.get("platform") or ""),
                "pid": str(rec.get("pid") or ""),
                "title": str(rec.get("title") or ""),
            }
        if _is_ac_verdict(rec.get("verdict")) and pk not in first_ac_by_key:
            dt = _parse_iso_date(rec.get("date") or rec.get("timestamp"))
            if dt is not None:
                ts = _submission_sort_key(rec)[0]
                first_ac_by_key[pk] = (ts, dt, attempts_seen[pk])

    # 用 solved_timeline.json 兜底（若某题未出现在 all_submissions_timeline 中）
    for rec in solved:
        if _is_objective(rec.get("pid"), rec.get("title")):
            continue
        pk = _prob_key(rec.get("platform"), rec.get("pid"))
        if pk in first_ac_by_key:
            continue
        dt = _parse_iso_date(rec.get("firstAcAt") or rec.get("date") or rec.get("timestamp"))
        if dt is None:
            continue
        ts = str(rec.get("firstAcAt") or rec.get("timestamp") or (dt.isoformat() + "T00:00:00"))
        att = int(rec.get("attemptsBeforeAc") or rec.get("attempts") or 1)
        first_ac_by_key[pk] = (ts, dt, max(att, 1))
        meta_by_key[pk] = {
            "platform": str(rec.get("platform") or ""),
            "pid": str(rec.get("pid") or ""),
            "title": str(rec.get("title") or ""),
        }

    w7 = _compute_prog_window(prog_subs_asc, first_ac_by_key, as_of - timedelta(days=6), as_of)
    w30 = _compute_prog_window(prog_subs_asc, first_ac_by_key, as_of - timedelta(days=29), as_of)

    # 预处理 14 天教练会话与门禁遥测
    start14 = as_of - timedelta(days=13)
    modeling_chats: list[dict[str, Any]] = []
    modeling_sessions = 0
    obj_review_sessions = 0
    daily_modeling_sessions = 0
    combo_drill_sessions = 0
    gate_requested_cnt = 0
    gate_passed_cnt = 0
    photo_gate_passed_cnt = 0
    high_friction_gate_cnt = 0

    for c in chats:
        cd = _chat_date(c)
        sub_mode = str(c.get("subMode") or "").strip()
        if sub_mode in ("", "coach", "gesp8-coach"):
            modeling_chats.append(c)
        if cd is None or cd < start14 or cd > as_of:
            continue
        if sub_mode in ("", "coach", "gesp8-coach"):
            modeling_sessions += 1
        elif sub_mode == "gesp8-obj-review":
            obj_review_sessions += 1
        elif sub_mode == "daily-modeling":
            daily_modeling_sessions += 1
        elif sub_mode in ("combo-lab-drill", "combo-drill"):
            combo_drill_sessions += 1
        g = _parse_chat_gate(c)
        gate_requested_cnt += g["requested"]
        gate_passed_cnt += g["passed"]
        photo_gate_passed_cnt += g["photoPassed"]
        high_friction_gate_cnt += g["highFriction"]

    # 近 14 天编程首通 AC 诚实独立度分类
    ac14_items: list[dict[str, Any]] = []
    ac14_counts = {"independent": 0, "light_guided": 0, "heavy_guided": 0}
    retest_ids: list[str] = []

    recent_acs = [
        (pk, fa_ts, fa_date, att)
        for pk, (fa_ts, fa_date, att) in first_ac_by_key.items()
        if start14 <= fa_date <= as_of
    ]
    recent_acs.sort(key=lambda x: x[1], reverse=True)

    for pk, _fa_ts, fa_date, att in recent_acs:
        meta = meta_by_key.get(pk, {"platform": pk[0], "pid": pk[1], "title": ""})
        pid_norm = _norm_pid(meta.get("pid"))
        clean_title = _strip_title_prefix(meta.get("title"))

        matched_turns = 0
        max_card_attempts = 0
        forced_count = 0
        passed_by_photo = False
        matched_chat_ids: list[str] = []

        win_start = fa_date - timedelta(days=3)
        for c in modeling_chats:
            cd = _chat_date(c)
            if cd is None or cd > fa_date or cd < win_start:
                continue
            if _match_chat_to_problem(c, pid_norm, clean_title):
                turns = _chat_user_turns(c)
                matched_turns += turns
                g = _parse_chat_gate(c)
                max_card_attempts = max(max_card_attempts, g["maxAttempts"])
                forced_count += g["forcedCount"]
                if g["photoPassed"] > 0:
                    passed_by_photo = True
                matched_chat_ids.append(str(c.get("id") or ""))

        if matched_turns == 0:
            cls = "independent"
            label = "独立 AC"
        elif matched_turns <= 5 and max_card_attempts < 3 and forced_count == 0:
            cls = "light_guided"
            label = "轻启发 AC"
        else:
            cls = "heavy_guided"
            label = "重度引导/待复测"

        needs_retest = (cls == "heavy_guided") or (att >= 6)
        ac14_counts[cls] += 1
        pid_display = str(meta.get("pid") or "").lstrip("#")
        if needs_retest:
            retest_ids.append(pid_display)

        ac14_items.append(
            {
                "platform": meta.get("platform", ""),
                "pid": pid_display,
                "title": meta.get("title", ""),
                "acDate": fa_date.isoformat(),
                "attemptsBeforeAc": att,
                "matchedUserTurns": matched_turns,
                "matchedChatIds": matched_chat_ids,
                "maxCardAttempts": max_card_attempts,
                "forcedCount": forced_count,
                "passedByPhoto": passed_by_photo,
                "classification": cls,
                "label": label,
                "needsDelayedRetest": needs_retest,
            }
        )

    # 错题卡片统计
    mistakes_dir = repo_root / "mistakes"
    mistake_total = 0
    mistake_14d = 0
    if mistakes_dir.exists():
        for mp in sorted(mistakes_dir.glob("*.md")):
            if mp.name.upper() == "TEMPLATE.MD":
                continue
            mistake_total += 1
            md = _parse_iso_date(mp.name[:10])
            if md is not None and start14 <= md <= as_of:
                mistake_14d += 1

    habits14 = {
        "modelingSessions": modeling_sessions,
        "objReviewSessions": obj_review_sessions,
        "dailyModelingSessions": daily_modeling_sessions,
        "comboDrillSessions": combo_drill_sessions,
        "gateRequestedCount": gate_requested_cnt,
        "gatePassedCount": gate_passed_cnt,
        "photoGatePassedCount": photo_gate_passed_cnt,
        "highFrictionGateCount": high_friction_gate_cnt,
        "paperDrillsDone": _count_paper_drills_done(daily_plan),
        "mistakeCardsTotal": mistake_total,
        "mistakeCards14d": mistake_14d,
    }

    ac_summary = _compute_atcoder_summary(ac_hist)
    totals = _parse_totals_from_markdown(repo_root, subs, solved)
    gesp8 = _compute_gesp8_readiness(subs_asc, quiz_progress)
    ac14 = {
        "startDate": start14.isoformat(),
        "endDate": as_of.isoformat(),
        "counts": ac14_counts,
        "retestIds": retest_ids,
        "items": ac14_items,
    }
    four_dims = _build_four_dimensions(w7, w30, ac14, habits14, gesp8)
    coach_brief = _build_coach_brief(w7, w30, ac14, habits14, gesp8)

    now_iso = datetime.now().isoformat(timespec="seconds")
    return {
        "version": 1,
        "asOfDate": as_of.isoformat(),
        "updatedAt": now_iso,
        "totals": totals,
        "atcoder": ac_summary,
        "window7d": w7,
        "window30d": w30,
        "recent14dAcBreakdown": ac14,
        "habits14d": habits14,
        "gesp8Readiness": gesp8,
        "fourDimensions": four_dims,
        "coachBrief": coach_brief,
    }


def _get_git_dirty_set(git_bin: str, repo_root: Path, rel_paths: list[str]) -> set[str]:
    proc = subprocess.run(
        [git_bin, "status", "--porcelain", "--", *rel_paths],
        cwd=str(repo_root),
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        return set()
    dirty: set[str] = set()
    for raw in (proc.stdout or "").splitlines():
        if len(raw) >= 4:
            rel = raw[3:].strip().strip('"')
            if rel:
                dirty.add(rel)
    return dirty


def update_workspace_profile(
    repo_root: Path,
    as_of_date: str | None = None,
    json_only: bool = False,
    respect_dirty: bool = False,
    git_bin: str = "git",
) -> dict[str, Any]:
    root = Path(repo_root).resolve()
    as_of = date.fromisoformat(as_of_date) if as_of_date else date.today()
    snapshot = _compute_snapshot(root, as_of)

    cap_path = root / SNAPSHOT_REL_PATH
    changed = False
    existing = _load_json(cap_path, None)
    if not isinstance(existing, dict) or strip_snapshot_ephemeral(existing) != strip_snapshot_ephemeral(snapshot):
        _atomic_write_text(cap_path, json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n")
        changed = True
    else:
        snapshot["updatedAt"] = existing.get("updatedAt", snapshot["updatedAt"])

    updated_mds: list[str] = []
    skipped_dirty_mds: list[str] = []

    if not json_only:
        block = _render_auto_block(snapshot)
        dirty_set = _get_git_dirty_set(git_bin, root, PROFILE_MD_REL_PATHS) if respect_dirty else set()
        for rel in PROFILE_MD_REL_PATHS:
            p = root / rel
            if not p.exists():
                continue
            if respect_dirty and rel in dirty_set:
                skipped_dirty_mds.append(rel)
                continue
            old_text = p.read_text(encoding="utf-8")
            new_text = _inject_auto_block(old_text, block)
            _sanitize_no_latex(new_text)
            if new_text != old_text:
                _atomic_write_text(p, new_text)
                updated_mds.append(rel)
                changed = True

    return {
        "changed": changed,
        "snapshotPath": str(cap_path),
        "updatedMarkdowns": updated_mds,
        "skippedDirtyMarkdowns": skipped_dirty_mds,
        "snapshot": snapshot,
    }


def _current_branch(git_bin: str, repo_root: Path, git_env: dict[str, str]) -> str:
    proc = subprocess.run(
        [git_bin, "rev-parse", "--abbrev-ref", "HEAD"],
        cwd=str(repo_root),
        env=git_env,
        capture_output=True,
        text=True,
        check=False,
    )
    return (proc.stdout or "").strip() if proc.returncode == 0 else ""


def _inspect_ahead_commits(git_bin: str, repo_root: Path, git_env: dict[str, str]) -> tuple[int, bool] | None:
    proc = subprocess.run(
        [git_bin, "log", "--format=%s", "origin/main..HEAD"],
        cwd=str(repo_root),
        env=git_env,
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        return None
    subjects = [s.strip() for s in (proc.stdout or "").splitlines() if s.strip()]
    if not subjects:
        return (0, True)
    all_auto = all(s.startswith(("sync(oj):", "profile(auto):")) for s in subjects)
    return (len(subjects), all_auto)


def _run_with_git_push(repo_root: Path, as_of_date: str | None, json_only: bool) -> dict[str, Any]:
    git_bin = shutil.which("git") or "/usr/bin/git"
    git_env = {**os.environ, "GIT_TERMINAL_PROMPT": "0"}
    branch = _current_branch(git_bin, repo_root, git_env)
    if branch != "main":
        res = update_workspace_profile(repo_root, as_of_date=as_of_date, json_only=json_only, respect_dirty=True, git_bin=git_bin)
        res["gitResult"] = f"deferred_branch:{branch or 'unknown'}"
        return res

    # 若工作区已跟踪文件干净且本地无 ahead 提交，先拉取远端（拿到孩子端晚间记录）再计算
    st_tracked = subprocess.run(
        [git_bin, "status", "--porcelain", "--untracked-files=no"],
        cwd=str(repo_root),
        env=git_env,
        capture_output=True,
        text=True,
        check=False,
    )
    ahead_info = _inspect_ahead_commits(git_bin, repo_root, git_env)
    if (
        st_tracked.returncode == 0
        and not (st_tracked.stdout or "").strip()
        and ahead_info is not None
        and ahead_info[0] == 0
    ):
        try:
            fetch_pre = subprocess.run(
                [git_bin, "fetch", "origin", "main"],
                cwd=str(repo_root),
                env=git_env,
                capture_output=True,
                text=True,
                timeout=45,
                check=False,
            )
            if fetch_pre.returncode == 0:
                subprocess.run(
                    [git_bin, "merge", "--ff-only", "origin/main"],
                    cwd=str(repo_root),
                    env=git_env,
                    capture_output=True,
                    text=True,
                    timeout=30,
                    check=False,
                )
        except Exception:
            pass

    res = update_workspace_profile(repo_root, as_of_date=as_of_date, json_only=json_only, respect_dirty=True, git_bin=git_bin)

    st_scoped = subprocess.run(
        [git_bin, "status", "--porcelain", "--", *SCOPED_GIT_PATHS],
        cwd=str(repo_root),
        env=git_env,
        capture_output=True,
        text=True,
        check=False,
    )
    if st_scoped.returncode != 0:
        res["gitResult"] = "git_status_failed"
        return res
    should_commit = bool((st_scoped.stdout or "").strip())

    try:
        fetch = subprocess.run(
            [git_bin, "fetch", "origin", "main"],
            cwd=str(repo_root),
            env=git_env,
            capture_output=True,
            text=True,
            timeout=45,
            check=False,
        )
        if fetch.returncode != 0:
            res["gitResult"] = f"fetch_failed: {(fetch.stderr or '').strip()[:120]}"
            return res
    except Exception as exc:
        res["gitResult"] = f"fetch_failed: {str(exc)[:120]}"
        return res

    ahead_info = _inspect_ahead_commits(git_bin, repo_root, git_env)
    if ahead_info is None:
        res["gitResult"] = "git_status_failed"
        return res
    ahead_count, all_ahead_auto = ahead_info

    if not should_commit and ahead_count == 0:
        res["gitResult"] = "no_new_data"
        return res
    if ahead_count > 0 and not all_ahead_auto:
        res["gitResult"] = "deferred_parent_commits"
        return res

    rev = subprocess.run(
        [git_bin, "rev-list", "--count", "HEAD..origin/main"],
        cwd=str(repo_root),
        env=git_env,
        capture_output=True,
        text=True,
        check=False,
    )
    behind = int((rev.stdout or "0").strip() or "0")

    if behind > 0:
        all_st = subprocess.run(
            [git_bin, "status", "--porcelain", "--untracked-files=no"],
            cwd=str(repo_root),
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
            if not should_commit or not any(rel == dp or rel.startswith(dp + "/") for dp in SCOPED_GIT_PATHS):
                blocking_dirty = True
                break
        if blocking_dirty:
            res["gitResult"] = "deferred_dirty_worktree"
            return res

    if should_commit:
        try:
            subprocess.run([git_bin, "add", "--", *SCOPED_GIT_PATHS], cwd=str(repo_root), env=git_env, check=True)
            msg = f"profile(auto): daily capability snapshot {res['snapshot']['asOfDate']}"
            subprocess.run([git_bin, "commit", "-m", msg, "--", *SCOPED_GIT_PATHS], cwd=str(repo_root), env=git_env, check=True)
        except Exception as exc:
            res["gitResult"] = f"commit_failed: {str(exc)[:120]}"
            return res

    if behind > 0:
        try:
            pull = subprocess.run(
                [git_bin, "pull", "--rebase", "origin", "main"],
                cwd=str(repo_root),
                env=git_env,
                capture_output=True,
                text=True,
                timeout=60,
                check=False,
            )
            if pull.returncode != 0:
                subprocess.run([git_bin, "rebase", "--abort"], cwd=str(repo_root), env=git_env, stderr=subprocess.DEVNULL, check=False)
                res["gitResult"] = f"pull_skipped: {(pull.stderr or '').strip()[:120]}"
                return res
        except Exception as exc:
            subprocess.run([git_bin, "rebase", "--abort"], cwd=str(repo_root), env=git_env, stderr=subprocess.DEVNULL, check=False)
            res["gitResult"] = f"pull_skipped: {str(exc)[:120]}"
            return res

    try:
        push = subprocess.run(
            [git_bin, "push", "origin", "main"],
            cwd=str(repo_root),
            env=git_env,
            capture_output=True,
            text=True,
            timeout=60,
            check=False,
        )
        res["gitResult"] = "pushed" if push.returncode == 0 else f"push_failed: {(push.stderr or '').strip()[:120]}"
    except Exception as exc:
        res["gitResult"] = f"push_failed: {str(exc)[:120]}"
    return res


def main() -> int:
    parser = argparse.ArgumentParser(description="后台每日能力快照与画像自动刷新引擎")
    parser.add_argument("--as-of", dest="as_of", default=None, help="统计基准日期 YYYY-MM-DD（默认今天）")
    parser.add_argument("--json-only", action="store_true", help="仅更新 profile/capability_snapshot.json，不改动 Markdown")
    parser.add_argument("--respect-dirty", action="store_true", help="跳过工作区已存在未提交改动的画像 Markdown")
    parser.add_argument("--git-push", action="store_true", help="拉取远端并仅定向提交推送 5 个画像文件")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parent.parent
    if args.git_push:
        res = _run_with_git_push(repo_root, as_of_date=args.as_of, json_only=args.json_only)
    else:
        res = update_workspace_profile(
            repo_root,
            as_of_date=args.as_of,
            json_only=args.json_only,
            respect_dirty=args.respect_dirty,
            git_bin=shutil.which("git") or "/usr/bin/git",
        )
    summary = {
        "changed": res["changed"],
        "asOfDate": res["snapshot"]["asOfDate"],
        "updatedAt": res["snapshot"]["updatedAt"],
        "updatedMarkdowns": res["updatedMarkdowns"],
        "skippedDirtyMarkdowns": res["skippedDirtyMarkdowns"],
        "gitResult": res.get("gitResult", "skipped"),
    }
    print(json.dumps(summary, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
