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
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any

# Windows 控制台 GBK 编码下防打印中文崩溃
try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

CST = timezone(timedelta(hours=8))

DEFAULT_OBJECTIVE_PAPER_META: dict[str, dict[str, Any]] = {
    "2718": {"isMock": False, "maxScore": 50},
    "1734": {"isMock": False, "maxScore": 50},
    "1717": {"isMock": False, "maxScore": 50},
    "1726": {"isMock": False, "maxScore": 50},
    "1709": {"isMock": False, "maxScore": 50},
    "1702": {"isMock": False, "maxScore": 50},
    "1694": {"isMock": False, "maxScore": 50},
    "1686": {"isMock": False, "maxScore": 50},
    "1677": {"isMock": False, "maxScore": 50},
    "1761": {"isMock": False, "maxScore": 100},
    "1760": {"isMock": False, "maxScore": 100},
    "2269": {"isMock": True, "maxScore": 50},
    "2632": {"isMock": True, "maxScore": 50},
}


DEFAULT_RETEST_POLICY: dict[str, int] = {
    "cooldownDays": 3,
    "targetScore50": 42,
}


def _load_shared_objective_config(repo_root: Path | None = None) -> tuple[dict[str, dict[str, Any]], dict[str, int]]:
    candidates: list[Path] = []
    if repo_root is not None:
        candidates.append(repo_root / "plugins" / "dsh-oi-coach" / "gesp8_objective_meta.json")
    candidates.append(Path(__file__).resolve().parent.parent / "plugins" / "dsh-oi-coach" / "gesp8_objective_meta.json")
    for p in candidates:
        if p.exists():
            try:
                raw = json.loads(p.read_text(encoding="utf-8"))
                papers = raw.get("objectivePapers") if isinstance(raw, dict) else None
                policy_raw = raw.get("retestPolicy") if isinstance(raw, dict) else None
                policy = {
                    "cooldownDays": max(1, int((policy_raw or {}).get("cooldownDays") or DEFAULT_RETEST_POLICY["cooldownDays"])),
                    "targetScore50": max(20, min(50, int((policy_raw or {}).get("targetScore50") or DEFAULT_RETEST_POLICY["targetScore50"]))),
                }
                if isinstance(papers, list) and papers:
                    out: dict[str, dict[str, Any]] = {}
                    for item in papers:
                        if not isinstance(item, dict) or not item.get("pid"):
                            continue
                        pid = str(item["pid"]).strip().lstrip("#").lower()
                        out[pid] = {
                            "isMock": bool(item.get("isMock")),
                            "maxScore": int(item.get("maxScore") or 50),
                        }
                    if out:
                        return out, policy
            except Exception:
                pass
    return dict(DEFAULT_OBJECTIVE_PAPER_META), dict(DEFAULT_RETEST_POLICY)


def _load_shared_objective_meta(repo_root: Path | None = None) -> dict[str, dict[str, Any]]:
    return _load_shared_objective_config(repo_root)[0]


def _plat_bucket(platform: Any, source: Any = "") -> str:
    p = f"{platform or ''} {source or ''}".lower()
    if any(t in p for t in ("haoba", "好吧", "号爸")):
        return "haoba"
    if "atcoder" in p:
        return "atcoder"
    if any(t in p for t in ("luogu", "洛谷")):
        return "luogu"
    return "oilibaitian"


OBJECTIVE_PAPER_META = _load_shared_objective_meta()
OBJECTIVE_PIDS = set(OBJECTIVE_PAPER_META.keys())
REGULAR_OBJECTIVE_PIDS = {pid for pid, m in OBJECTIVE_PAPER_META.items() if not m.get("isMock")}
MOCK_OBJECTIVE_PIDS = {pid for pid, m in OBJECTIVE_PAPER_META.items() if m.get("isMock")}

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
    dt = _parse_iso_dt(val)
    if dt is not None:
        return dt.astimezone(CST).date()
    s = str(val or "").strip()
    if len(s) < 10:
        return None
    try:
        return date.fromisoformat(s[:10])
    except ValueError:
        return None


def _parse_iso_dt(val: Any) -> datetime | None:
    s = str(val or "").strip()
    if not s:
        return None
    if len(s) == 10:
        try:
            d = date.fromisoformat(s)
            return datetime(d.year, d.month, d.day, 23, 59, 59, tzinfo=CST)
        except ValueError:
            return None
    try:
        norm = s[:-1] + "+00:00" if s.endswith("Z") else s
        dt = datetime.fromisoformat(norm)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=CST)
        return dt
    except ValueError:
        return None


def _norm_pid(pid: Any) -> str:
    return str(pid or "").strip().lstrip("#").lower()


def _is_oilibaitian(platform: Any, source: Any = "") -> bool:
    plat = str(platform or "").strip().lower()
    src = str(source or "").strip().lower()
    if src == "oilibaitian":
        return True
    if "李拜天" in plat or "oilibaitian" in plat:
        return True
    return False


def _scale_objective_to_50(raw_score: Any, max_score: int = 50) -> float | None:
    if raw_score is None:
        return None
    try:
        val = float(raw_score)
    except (TypeError, ValueError):
        return None
    if int(max_score) == 100 or val > 50.0:
        return round(val * 0.5, 1)
    return round(val, 1)


def _is_objective(pid: Any, title: Any, platform: Any = None, source: Any = None) -> bool:
    p = _norm_pid(pid)
    t = str(title or "")
    if "客观" in t:
        return True
    if p in OBJECTIVE_PIDS:
        if platform is None and source is None:
            return True
        if not str(platform or "").strip() and not str(source or "").strip():
            return True
        return _is_oilibaitian(platform, source)
    return False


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


def _analyze_chat_by_cutoff(
    rec: dict[str, Any],
    win_start_dt: datetime,
    cutoff_dt: datetime,
    pid_norm: str = "",
) -> dict[str, Any]:
    """按消息实际发生时间戳截断统计：仅把 [win_start_dt, cutoff_dt] 内的对话算作首通前辅导，AC 后复盘单独计数。"""
    msgs = rec.get("messages")
    fallback_dt = _parse_iso_dt(rec.get("createdAt")) or _parse_iso_dt(rec.get("updatedAt"))
    if fallback_dt is None:
        cid = str(rec.get("id") or "")
        fallback_dt = _parse_iso_dt(cid[:10])
    pre_turns = 0
    post_turns = 0
    if isinstance(msgs, list):
        for m in msgs:
            if not isinstance(m, dict) or m.get("role") != "user":
                continue
            m_dt = _parse_iso_dt(m.get("ts") or m.get("timestamp")) or fallback_dt
            if m_dt is None:
                continue
            reply_dt = _parse_iso_dt(m.get("replyAt")) or m_dt
            if reply_dt <= cutoff_dt:
                if m_dt >= win_start_dt:
                    pre_turns += 1
            else:
                post_turns += 1

    cg = rec.get("codeGate")
    pre_max_attempts = 0
    pre_forced_count = 0
    pre_photo_passed = False
    if isinstance(cg, dict) and pre_turns > 0:
        matched_entries: list[dict[str, Any]] = []
        if pid_norm:
            pid_pat = re.compile(r"(?<![a-z0-9])" + re.escape(pid_norm) + r"(?![a-z0-9])")
            for k, entry in cg.items():
                if isinstance(entry, dict) and pid_pat.search(str(k or "").lower()):
                    matched_entries.append(entry)
        if not matched_entries and len(cg) == 1:
            only_entry = next(iter(cg.values()))
            if isinstance(only_entry, dict):
                matched_entries.append(only_entry)
        for entry in matched_entries:
            req_dt = _parse_iso_dt(entry.get("requestedAt"))
            pass_dt = _parse_iso_dt(entry.get("passedAt"))
            gate_dt = req_dt or pass_dt or fallback_dt
            if gate_dt is not None and (gate_dt > cutoff_dt or gate_dt < win_start_dt):
                continue
            attempts = int(entry.get("cardAttempts") or entry.get("attempts") or 0)
            forced = int(entry.get("forcedCount") or 0)
            pre_max_attempts = max(pre_max_attempts, attempts)
            pre_forced_count += forced
            if (pass_dt is None or (win_start_dt <= pass_dt <= cutoff_dt)) and bool(
                entry.get("passedByPhoto")
                or entry.get("passed_by_photo")
                or str(entry.get("passedMethod") or entry.get("passedVia") or entry.get("method") or "").lower() == "photo"
            ):
                pre_photo_passed = True

    return {
        "preTurns": pre_turns,
        "postTurns": post_turns,
        "preMaxAttempts": pre_max_attempts,
        "preForcedCount": pre_forced_count,
        "prePhotoPassed": pre_photo_passed,
    }


def _load_review_center_retests(repo_root: Path, as_of: date | None = None) -> dict[tuple[str, str], dict[str, dict[str, Any]]]:
    """从 training/review_events/{mac,win} 按 prev 链回放读取家长确认（mac 侧 confirm）的三轨独立复测记录：
    严格分离 oral（口述）、variant（换题迁移）、codingRewrite（空白重写），支持 fork-<sha256> 冲突裁决，绝不把口述混同为编程重写。"""
    ev_root = repo_root / "training" / "review_events"
    if not ev_root.exists():
        return {}
    by_contest: dict[str, list[tuple[str, dict[str, Any]]]] = {}
    for side in ("mac", "win"):
        side_dir = ev_root / side
        if not side_dir.exists():
            continue
        for p in sorted(side_dir.glob("*.json")):
            ev = _load_json(p, None)
            if not isinstance(ev, dict) or not ev.get("id") or not ev.get("contest") or not ev.get("action"):
                continue
            if str(ev["id"]) + ".json" != p.name:
                continue
            by_contest.setdefault(str(ev["contest"]), []).append((side, ev))

    def _ev_at_ms(item: tuple[str, dict[str, Any]]) -> int:
        raw_at = item[1].get("at")
        if isinstance(raw_at, (int, float)):
            return int(raw_at)
        dt = _parse_iso_dt(raw_at)
        return int(dt.timestamp() * 1000) if dt is not None else 0

    confirmed: dict[tuple[str, str], dict[str, dict[str, Any]]] = {}
    for contest, items in by_contest.items():
        items.sort(key=_ev_at_ms)
        by_prev: dict[str, list[tuple[str, dict[str, Any]]]] = {}
        for side, ev in items:
            anchor = ev.get("anchor") if isinstance(ev.get("anchor"), dict) else {}
            prev_raw = str(ev.get("prev") or "")
            is_anchored = (
                bool(anchor.get("pid"))
                and bool(anchor.get("day"))
                and prev_raw == f"checked-{str(anchor.get('pid')).lower()}-{anchor.get('day')}"
            )
            prev_key = "root" if is_anchored else prev_raw
            by_prev.setdefault(prev_key, []).append((side, ev))

        # 顺着主链回放，对齐 review-center.js 的 fork-<sha256> mac 侧 resolve 裁决；未裁决分叉停在分叉前
        cur_id = "root"
        seen: set[str] = set()
        active_pid = ""
        variant_pid = ""
        last_step = ""
        while cur_id in by_prev:
            branches = by_prev[cur_id]
            if len(branches) > 1:
                ids_key = "|".join(sorted(str(b[1].get("id") or "") for b in branches))
                fork_id = "fork-" + hashlib.sha256(ids_key.encode("utf-8")).hexdigest()
                decisions = by_prev.get(fork_id) or []
                chosen_id = next(
                    (
                        str(dev.get("choice") or "")
                        for dside, dev in decisions
                        if dside == "mac" and str(dev.get("action") or "") == "resolve" and dev.get("choice")
                    ),
                    "",
                )
                matched = next((b for b in branches if str(b[1].get("id") or "") == chosen_id), None)
                if matched is None:
                    break
                side, ev = matched
            else:
                side, ev = branches[0]
            eid = str(ev.get("id") or "")
            if not eid or eid in seen:
                break
            seen.add(eid)
            cur_id = eid
            act = str(ev.get("action") or "")
            anchor = ev.get("anchor") if isinstance(ev.get("anchor"), dict) else {}
            if not active_pid and anchor.get("pid"):
                active_pid = _norm_pid(anchor.get("pid"))
            if act in ("pick", "history") and ev.get("pid"):
                active_pid = _norm_pid(ev.get("pid"))
                variant_pid = ""
                last_step = ""
            elif act == "assign" and ev.get("pid"):
                variant_pid = _norm_pid(ev.get("pid"))
                last_step = ""
            elif act == "submit":
                last_step = "checking"
            elif act == "tell":
                last_step = "told"
            elif act in ("retry", "stuck", "help", "recheck", "learned"):
                last_step = ""
            elif act in ("skip", "undo"):
                active_pid = ""
                variant_pid = ""
                last_step = ""
            elif act == "confirm" and side == "mac":
                is_rewrite = last_step == "checking"
                is_variant = bool(not is_rewrite and variant_pid)
                # 换题迁移（assign -> confirm）归属到原题 active_pid 的 variant 轨，并保留 variantPid 元数据
                target_pid = active_pid or _norm_pid(ev.get("pid"))
                track = "codingRewrite" if is_rewrite else ("variant" if is_variant else "oral")
                last_step = ""
                ev_date = _parse_iso_date(ev.get("day"))
                if ev_date is None:
                    raw_at = ev.get("at")
                    if isinstance(raw_at, (int, float)) and raw_at > 0:
                        ev_date = datetime.fromtimestamp(float(raw_at) / 1000.0, tz=CST).date()
                    else:
                        ev_date = _parse_iso_date(raw_at)
                if target_pid and ev_date is not None and (as_of is None or ev_date <= as_of):
                    kind = "rewrite" if is_rewrite else ("variant" if is_variant else "oral")
                    key = ("atcoder", target_pid)
                    tracks = confirmed.setdefault(key, {})
                    prev = tracks.get(track)
                    if prev is None or ev_date.isoformat() >= str(prev.get("passedDate") or ""):
                        entry: dict[str, Any] = {
                            "passedDate": ev_date.isoformat(),
                            "evidence": f"review_center_{kind}_confirmed",
                        }
                        if is_variant and variant_pid:
                            entry["variantPid"] = variant_pid
                        tracks[track] = entry
    return confirmed


def _message_text(message: dict[str, Any]) -> str:
    raw = message.get("text") if message.get("text") is not None else message.get("content")
    if isinstance(raw, list):
        return " ".join(str(part.get("text") or "") for part in raw if isinstance(part, dict))
    return str(raw or "")


def _chat_first_user_text(rec: dict[str, Any]) -> str:
    msgs = rec.get("messages")
    if not isinstance(msgs, list):
        return ""
    for m in msgs:
        if isinstance(m, dict) and m.get("role") == "user":
            return _message_text(m)
    return ""


# 听课会话可能连续讲多题。按孩子发出的题目链接切段，题号取自题目路径而非比赛号。
_OJ_LINK = re.compile(
    r"https?://(?:atcoder\.jp/contests/[a-z0-9_-]+/tasks/(?P<atcoder>[a-z0-9_-]+)"
    r"|(?:www\.)?haoba\.vip/(?:d/[a-z0-9_-]+/)?p/(?P<haoba>[a-z0-9_-]+)"
    r"|(?:www\.)?oilibaitian\.cn/p/(?P<oilibaitian>\d+)"
    r"|(?:www\.)?luogu\.com\.cn/problem/(?P<luogu>[a-z0-9_-]+))"
    r"(?![a-z0-9_/-])", re.I,
)
_CHAT_END = re.compile(r"^(?:(?:已|已经)?AC(?:了)?[!！。，.\s]*$|换(?:一)?题|下一题|另(?:一)?题|开始新题)", re.I)


def _linked_chat_turns(chat: dict[str, Any]) -> dict[tuple[str, str], list[dict[str, Any]]]:
    """仅统计有实际回答的题段。保留回答时间，避免提问在 AC 前、回答在 AC 后被算作首通提示。"""
    segments: dict[tuple[str, str], list[dict[str, Any]]] = {}
    active = None
    asked_at = None
    for m in chat.get("messages") or []:
        if not isinstance(m, dict):
            continue
        text = _message_text(m).strip()
        ts = _parse_iso_dt(m.get("ts") or m.get("timestamp"))
        if m.get("role") == "user":
            refs = {(hit.lastgroup, hit.group(hit.lastgroup).lower()) for hit in _OJ_LINK.finditer(text)}
            if refs:
                for key in refs:
                    segments.setdefault(key, [])
                active = next(iter(refs)) if len(refs) == 1 else None
            elif _CHAT_END.match(text):
                active = None
            asked_at = ts
        elif m.get("role") == "assistant" and active and asked_at and ts and ts >= asked_at:
            if text and not m.get("error") and not re.search(r"无法(?:访问|读取|打开)|请(?:先)?粘贴题面|^(?:收到|好的|OK)[。!！.]*$", text, re.I):
                segments[active].append({"role": "user", "ts": asked_at.isoformat(), "replyAt": ts.isoformat()})
            asked_at = None
    return segments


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


def _merge_retest_records(
    tracks: dict[tuple[str, str], dict[str, dict[str, Any]]],
    records: dict[str, Any],
    platforms: dict[str, set[str]],
    as_of: date,
) -> None:
    """按精确平台、题号和复测类型合并旧闹钟与复习中心。首过统计和跨窗口清单共用相同证据。"""
    for rid, rec in records.items():
        if not isinstance(rec, dict) or rec.get("status") != "passed":
            continue
        observed = _parse_iso_date(rec.get("ts"))
        if not observed or observed > as_of:
            continue
        ev = str(rec.get("evidence") or "").strip()
        track = str(rec.get("track") or rec.get("retestType") or "").strip().lower()
        kind = {
            "oral_passed": "oral", "variant_passed": "variant",
            "rewrite_passed": "coding", "coding_rewrite_verified": "coding",
            "parent_verified": track,
        }.get(ev)
        if kind not in ("coding", "oral", "variant") or track == "objective":
            continue
        if kind == "coding" and track not in ("coding", "", "unknown"):
            continue
        match = re.fullmatch(
            r"(?:(oilibaitian|haoba|atcoder|luogu|信奥李拜天|李拜天|好吧|号爸|洛谷)[:-])?"
            r"([a-z0-9_]+)(?:-(coding|code|oral|variant))?", str(rid).lower(),
        )
        if not match:
            continue
        prefix, pid, suffix = match.groups()
        if suffix and ("coding" if suffix == "code" else suffix) != kind:
            continue
        if not prefix and len(platforms.get(pid, set())) != 1:
            continue
        platform = _plat_bucket(prefix) if prefix else next(iter(platforms[pid]))
        dest = tracks.setdefault((platform, pid), {})
        name = "codingRewrite" if kind == "coding" else kind
        if observed.isoformat() >= dest.get(name, {}).get("passedDate", ""):
            dest[name] = {"passedDate": observed.isoformat(), "evidence": ev}


def _pending_coding_retests(
    repo_root: Path,
    as_of: date,
    recent: list[dict[str, Any]],
    tracks: dict[tuple[str, str], dict[str, dict[str, Any]]],
) -> list[dict[str, str]]:
    """14 天只控制统计窗口。到期未完成的编程复测继续保留，历史回放禁止导入未来快照。"""
    previous = _load_json(repo_root / SNAPSHOT_REL_PATH, {})
    pending: dict[tuple[str, str], dict[str, str]] = {}

    def collect(items: Any, *, persisted: bool = False) -> None:
        for item in items if isinstance(items, list) else []:
            if not isinstance(item, dict):
                continue
            platform = item.get("platformKey")
            pid = str(item.get("pid") or "").strip()
            ac = _parse_iso_date(item.get("acDate"))
            if platform not in ("atcoder", "oilibaitian", "luogu", "haoba") or not ac or ac > as_of:
                continue
            if not re.fullmatch(r"[a-z0-9_]{1,32}", pid, re.I):
                continue
            key = (platform, _norm_pid(pid))
            passed_day = tracks.get(key, {}).get("codingRewrite", {}).get("passedDate", "")
            # 本次窗口重新核验的结果优先，包括首过等级回正或先前误匹配的辅导已被排除。
            if (not persisted and item.get("needsDelayedRetest") is not True) or ac.isoformat() < passed_day <= as_of.isoformat():
                pending.pop(key, None)
                continue
            delay = 7 if item.get("verified") and item.get("evidenceLevel") == "L4" else 3
            due = (_parse_iso_date(item.get("dueDate")) if persisted else None) or ac + timedelta(days=delay)
            pending[key] = {
                "platformKey": platform, "pid": pid, "title": str(item.get("title") or pid),
                "acDate": ac.isoformat(), "dueDate": due.isoformat(),
            }

    if isinstance(previous, dict) and (_parse_iso_date(previous.get("asOfDate")) or date.max) <= as_of:
        prior_ac = previous.get("recent14dAcBreakdown")
        collect(previous.get("pendingCodingRetests"), persisted=True)
        if isinstance(prior_ac, dict):
            collect(prior_ac.get("items"))
    collect(recent)
    return sorted(pending.values(), key=lambda x: (x["dueDate"], x["platformKey"], x["pid"]))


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
    repo_root: Path,
    subs_asc: list[dict[str, Any]],
    quiz_progress: dict[str, Any],
    as_of: date | None = None,
) -> dict[str, Any]:
    obj_meta_map, retest_policy = _load_shared_objective_config(repo_root)
    cooldown_days = int(retest_policy.get("cooldownDays") or 3)
    target_score_50 = float(retest_policy.get("targetScore50") or 42)
    regular_pids = {pid for pid, m in obj_meta_map.items() if not m.get("isMock")}
    mock_pids = {pid for pid, m in obj_meta_map.items() if m.get("isMock")}

    def _epoch_of(ts_str: str) -> float:
        dt = _parse_iso_dt(ts_str)
        return dt.timestamp() if dt is not None else 0.0

    latest_by_paper: dict[str, tuple[float, str, float]] = {}
    mock_latest_by_paper: dict[str, tuple[float, str, float]] = {}
    paper_subs_by_pid: dict[str, list[tuple[float, date, str, float]]] = {}
    for rec in subs_asc:
        if not _is_oilibaitian(rec.get("platform"), rec.get("source")):
            continue
        pid = _norm_pid(rec.get("pid"))
        if pid not in obj_meta_map:
            continue
        rec_date = _parse_iso_date(rec.get("date") or rec.get("timestamp"))
        if as_of is not None and rec_date is not None and rec_date > as_of:
            continue
        ts = _submission_sort_key(rec)[0]
        ep = _epoch_of(ts)
        max_score = int(obj_meta_map[pid].get("maxScore") or 50)
        score50 = _scale_objective_to_50(rec.get("score"), max_score)
        if score50 is None:
            continue
        if pid in regular_pids and rec_date is not None:
            paper_subs_by_pid.setdefault(pid, []).append((ep, rec_date, ts, score50))
        bucket = mock_latest_by_paper if pid in mock_pids else latest_by_paper
        prev = bucket.get(pid)
        if prev is None or ep >= prev[0]:
            bucket[pid] = (ep, ts, score50)

    for subs_list in paper_subs_by_pid.values():
        subs_list.sort(key=lambda x: (x[0], x[2]))

    sorted_papers = sorted(latest_by_paper.values(), key=lambda x: x[0], reverse=True)
    recent3 = [s for _ep, _ts, s in sorted_papers[:3]]
    avg50 = round(sum(recent3) / len(recent3), 1) if recent3 else 0.0

    # 区分四类普通卷清错/复测口径（与 index.js::evaluateObjectiveRetestForPaper 严格同源）：
    # 1) 历史订正≥5题（仅参考）；2) 历史整卷清错套卷；3) 当前最新批次全清套卷；
    # 4) 再次提交达 ≥42/50（无视清错/间隔）；5) 符合规定延迟复测达标（首交<42 + 整卷清错 + 间隔>=3天 + ≥42/50）
    hist_ge5_papers: set[str] = set()
    obj_cleared = quiz_progress.get("objCleared") if isinstance(quiz_progress, dict) else {}
    if isinstance(obj_cleared, dict):
        for pid, items in obj_cleared.items():
            npid = _norm_pid(pid)
            if npid in regular_pids and isinstance(items, dict) and len(items) >= 5:
                hist_ge5_papers.add(npid)
    obj_cleared_att = quiz_progress.get("objClearedAttempts") if isinstance(quiz_progress, dict) else {}
    if isinstance(obj_cleared_att, dict):
        for pid, attempts in obj_cleared_att.items():
            npid = _norm_pid(pid)
            if npid not in regular_pids or not isinstance(attempts, dict):
                continue
            best = max((len(v) for v in attempts.values() if isinstance(v, dict)), default=0)
            if best >= 5:
                hist_ge5_papers.add(npid)

    hist_full_cleared_papers: set[str] = set()
    latest_batch_fully_cleared = 0
    latest_batch_remaining_wrong_total = 0
    resubmitted_above_target_papers = 0
    retest_passed_papers = 0
    qualified_retest_details: list[dict[str, Any]] = []
    prob_cache_dir = repo_root / "training" / "problem_cache"
    oi_recs_raw = _load_json(repo_root / "training" / "sync_logs" / "oilibaitian_uid79_records.json", [])
    oi_latest_rec_by_pid: dict[str, tuple[float, dict[str, Any]]] = {}
    if isinstance(oi_recs_raw, list):
        for r in oi_recs_raw:
            if not isinstance(r, dict):
                continue
            rpid = _norm_pid(r.get("pid"))
            if rpid not in regular_pids:
                continue
            r_ts = str(r.get("judgeAt") or "")
            r_date = _parse_iso_date(r_ts)
            if as_of is not None and r_date is not None and r_date > as_of:
                continue
            r_ep = _epoch_of(r_ts)
            prev = oi_latest_rec_by_pid.get(rpid)
            if prev is None or r_ep >= prev[0]:
                oi_latest_rec_by_pid[rpid] = (r_ep, r)

    for pid, (_ep, latest_ts, latest_score50) in latest_by_paper.items():
        cached_obj = _load_json(prob_cache_dir / f"oilibaitian_{pid}.json", None)
        oi_pair = oi_latest_rec_by_pid.get(pid)
        oi_latest = oi_pair[1] if oi_pair else {}
        oi_latest_id = str(oi_latest.get("_id") or "").strip()
        cached_rec_id = str((cached_obj or {}).get("latest_record_id") or "").strip() if isinstance(cached_obj, dict) else ""
        # 对齐 index.js::computeObjCacheSyncState：当 cached_obj 携带旧 latest_record_id 与最新提交不一致时，不把旧批次错题算到新批次上
        cache_synced = (not oi_latest_id) or (not cached_rec_id) or (cached_rec_id == oi_latest_id)
        wrong_qs = (
            cached_obj.get("wrong_questions")
            if cache_synced and isinstance(cached_obj, dict) and isinstance(cached_obj.get("wrong_questions"), list)
            else []
        )
        sub_key = oi_latest_id or cached_rec_id
        latest_at_str = str(oi_latest.get("judgeAt") or (cached_obj or {}).get("latest_judge_at") or latest_ts or "")
        latest_dt = _parse_iso_dt(latest_at_str)

        # 与 plugins/dsh-oi-coach/index.js::resolveObjClearedForSubmission 严格同口径（且按 as_of 截断防未来清错串入历史快照）
        active_map: dict[str, str] = {}
        att_buckets = obj_cleared_att.get(pid) if isinstance(obj_cleared_att, dict) and isinstance(obj_cleared_att.get(pid), dict) else {}
        if sub_key and isinstance(att_buckets.get(sub_key), dict):
            for qk, qts in att_buckets[sub_key].items():
                if not qts:
                    continue
                qts_str = str(qts)
                q_d = _parse_iso_date(qts_str)
                if as_of is not None and (q_d is None or q_d > as_of):
                    continue
                active_map[str(qk)] = qts_str
        legacy_map = obj_cleared.get(pid) if isinstance(obj_cleared, dict) and isinstance(obj_cleared.get(pid), dict) else {}
        for qk, qts in legacy_map.items():
            if not qts:
                continue
            qts_str = str(qts)
            q_d = _parse_iso_date(qts_str)
            if as_of is not None and (q_d is None or q_d > as_of):
                continue
            q_dt = _parse_iso_dt(qts_str)
            if latest_dt is not None:
                if q_dt is not None and q_dt >= latest_dt and str(qk) not in active_map:
                    active_map[str(qk)] = qts_str
            elif not sub_key and str(qk) not in active_map:
                active_map[str(qk)] = qts_str

        rem = 0
        if wrong_qs:
            rem = sum(1 for q in wrong_qs if str(q) not in active_map)
            latest_batch_remaining_wrong_total += rem
            if rem == 0:
                latest_batch_fully_cleared += 1
        elif latest_score50 >= 50.0:
            latest_batch_fully_cleared += 1

        # 严格对齐 index.js::evaluateObjectiveRetestForPaper 的整卷清错 + 3 天间隔 + >=42/50 校验
        p_subs = paper_subs_by_pid.get(pid) or []
        if p_subs:
            first_sub_date = p_subs[0][1]
            if any(sd > first_sub_date and sc >= target_score_50 for _e, sd, _t, sc in p_subs):
                resubmitted_above_target_papers += 1

        clear_candidates: list[tuple[date, int, bool]] = []
        if wrong_qs and rem == 0:
            cur_dates = [_parse_iso_date(active_map.get(str(q))) for q in wrong_qs]
            cur_valid = [d for d in cur_dates if d is not None and (as_of is None or d <= as_of)]
            if len(cur_valid) == len(wrong_qs):
                clear_candidates.append((max(cur_valid), len(wrong_qs), True))
        if isinstance(att_buckets, dict):
            for b_key, b_map in att_buckets.items():
                if not isinstance(b_map, dict) or (wrong_qs and b_key == sub_key):
                    continue
                b_dates = [_parse_iso_date(v) for v in b_map.values() if v]
                b_valid = [d for d in b_dates if d is not None and (as_of is None or d <= as_of)]
                if b_valid:
                    clear_candidates.append((max(b_valid), len(b_valid), False))
        if isinstance(legacy_map, dict) and legacy_map:
            l_dates = [_parse_iso_date(v) for v in legacy_map.values() if v]
            l_valid = [d for d in l_dates if d is not None and (as_of is None or d <= as_of)]
            if l_valid:
                clear_candidates.append((max(l_valid), len(l_valid), False))

        qualifying_batches: list[tuple[date, float]] = []
        for c_date, c_cnt, verified_full in clear_candidates:
            prior_subs = [x for x in p_subs if x[1] <= c_date]
            if not prior_subs:
                continue
            prior_scaled = prior_subs[-1][3]
            min_expected_wrong = max(1, int((50.0 - prior_scaled) // 2))
            if not verified_full and c_cnt < min_expected_wrong:
                continue
            hist_full_cleared_papers.add(pid)
            if prior_scaled < target_score_50:
                qualifying_batches.append((c_date, prior_scaled))

        best_qualified: dict[str, Any] | None = None
        for c_date, prior_scaled in qualifying_batches:
            min_retest_date = c_date + timedelta(days=cooldown_days)
            for _e, sd, _t, sc in p_subs:
                if sd >= min_retest_date and sc >= target_score_50:
                    if best_qualified is None or sd.isoformat() >= best_qualified["retestDate"]:
                        best_qualified = {
                            "pid": pid,
                            "clearedDate": c_date.isoformat(),
                            "retestDate": sd.isoformat(),
                            "priorScaled": prior_scaled,
                            "retestScaled": sc,
                            "cooldownDays": cooldown_days,
                            "closedBookEvidence": "score_only_unverified",
                        }
                    break
        if best_qualified is not None:
            retest_passed_papers += 1
            qualified_retest_details.append(best_qualified)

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
    geo_doc = _load_json(repo_root / "profile" / "geo_quad_lab.json", None)
    if not isinstance(geo_doc, dict):
        geo_doc = _load_json(Path(__file__).resolve().parent.parent / "profile" / "geo_quad_lab.json", None)
    retest_card_ids = [
        str(c.get("id"))
        for c in (geo_doc.get("retestCards") if isinstance(geo_doc, dict) and isinstance(geo_doc.get("retestCards"), list) else [])
        if isinstance(c, dict) and c.get("id")
    ] or ["gq-r1-c1", "gq-r1-c2", "gq-r1-c3"]
    geo_retest_total = len(retest_card_ids)
    geo_retest_passed = 0
    if isinstance(geo_retest, dict):
        geo_retest_passed = sum(
            1
            for cid in retest_card_ids
            if isinstance(geo_retest.get(cid), dict) and bool(geo_retest[cid].get("passed"))
        )
    geo_retest_done = geo_retest_total > 0 and geo_retest_passed >= geo_retest_total

    return {
        "objPapersAttempted": len(latest_by_paper),
        "objPapersTotal": len(regular_pids),
        "objRecent3Avg50": avg50,
        "objRecent3AvgBasis": "regular_latest_3",
        "objMockAttempted": len(mock_latest_by_paper),
        "objClearedPapersCount": len(hist_full_cleared_papers),
        "objHistClearedPapersCount": len(hist_full_cleared_papers),
        "objHistFullClearedCount": len(hist_full_cleared_papers),
        "objHistClearedGe5Count": len(hist_ge5_papers),
        "objLatestBatchFullyClearedCount": latest_batch_fully_cleared,
        "objLatestBatchRemainingWrongTotal": latest_batch_remaining_wrong_total,
        "objResubmittedAboveTargetCount": resubmitted_above_target_papers,
        "objRetestPassedCount": retest_passed_papers,
        "objRetestEvidenceStatus": "score_only_unverified" if retest_passed_papers > 0 else "none",
        "objQualifiedRetests": qualified_retest_details,
        "combinatoricsPassed": cb_passed,
        "combinatoricsTotal": 24,
        "combinatoricsLocked": cb_locked,
        "combinatoricsExamPassed": cb_exam_passed,
        "geoQuadStage1Done": geo_stage1_done,
        "geoQuadRetestPassed": geo_retest_passed,
        "geoQuadRetestTotal": geo_retest_total,
        "geoQuadRetestDone": geo_retest_done,
    }


def _build_four_dimensions(
    w7: dict[str, Any],
    w30: dict[str, Any],
    ac14: dict[str, Any],
    habits14: dict[str, Any],
    gesp8: dict[str, Any],
) -> dict[str, dict[str, str]]:
    ind_cnt = ac14["counts"]["confirmed_independent"]
    unver_cnt = ac14["counts"]["unverified"]
    light_cnt = ac14["counts"]["light_guided"]
    heavy_cnt = ac14["counts"]["heavy_guided"]
    retest_pass_cnt = ac14["counts"]["subsequent_retest_passed"]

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

    if (ind_cnt + retest_pass_cnt) >= 3 and heavy_cnt <= (ind_cnt + retest_pass_cnt):
        algo_status = "improving"
    elif heavy_cnt > (ind_cnt + retest_pass_cnt) + 2:
        algo_status = "watch"
    else:
        algo_status = "steady"
    algo_summary = (
        f"近14天新过编程题：已核验 L1 独立 {ind_cnt} 题、未匹配辅导待核验 {unver_cnt} 题、"
        f"少量辅导（暂定/核验）{light_cnt} 题、多轮引导（暂定/核验）{heavy_cnt} 题"
        f"（空白重写复测通过 {retest_pass_cnt} 题、仅口述通过 {ac14['counts'].get('oral_retest_passed', 0)} 题，"
        f"仍待编程复测 {len(ac14['retestIds'])} 题）。"
    )

    if gesp8["combinatoricsPassed"] >= 18 and gesp8["objRecent3Avg50"] >= 34:
        math_status = "improving"
    elif gesp8["objRecent3Avg50"] < 30:
        math_status = "watch"
    else:
        math_status = "steady"
    math_summary = (
        f"八级普通客观卷已刷 {gesp8['objPapersAttempted']}/{gesp8['objPapersTotal']} 套、近3套最新均分 {gesp8['objRecent3Avg50']}/50"
        f"（当前批次全清 {gesp8['objLatestBatchFullyClearedCount']} 套，历史整卷清错 {gesp8['objHistFullClearedCount']} 套，"
        f"达标延迟复测 {gesp8['objRetestPassedCount']} 套[仅成绩可查]）；"
        f"排列组合 {gesp8['combinatoricsPassed']}/{gesp8['combinatoricsTotal']} 关，几何第1关"
        f"{'已完成' if gesp8['geoQuadStage1Done'] else '待完成'}、隔天复测 {gesp8['geoQuadRetestPassed']}/{gesp8['geoQuadRetestTotal']} 张。"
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
    ind_cnt = ac14["counts"]["confirmed_independent"]
    unver_cnt = ac14["counts"]["unverified"]
    guided_cnt = ac14["counts"]["light_guided"] + ac14["counts"]["heavy_guided"]
    retest_pass_cnt = ac14["counts"]["subsequent_retest_passed"]
    brief = (
        f"近7天编程新过 {w7['progFirstAcCount']} 题（1A {w7['firstTryAcCount']} 题；"
        f"近14天已核验L1独立 {ind_cnt} 题、未匹配辅导待核验 {unver_cnt} 题、辅导后AC {guided_cnt} 题、闭卷复测通过 {retest_pass_cnt} 题），"
        f"近30天失控连交率 {w30['runawayRate']}%（CE {w30['ceCount']} / TLE {w30['tleCount']}）；"
        f"八级普通客观卷近3套最新均分 {gesp8['objRecent3Avg50']}/50，排列组合 {gesp8['combinatoricsPassed']}/24，几何复测 {gesp8['geoQuadRetestPassed']}/{gesp8['geoQuadRetestTotal']}；"
        f"拍照过卡 {habits14['photoGatePassedCount']} 次——辅导时先画小图立标牌、不把无聊天记录当独立掌握，多轮引导或≥6交题需隔3~5天闭卷复测。"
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

    ind_items = [x for x in ac14["items"] if x["classification"] == "confirmed_independent"]
    unver_items = [x for x in ac14["items"] if x["classification"] == "unverified"]
    guided_items = [x for x in ac14["items"] if x["classification"] in ("light_guided", "heavy_guided")]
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
        f"- **近 14 天 AC 独立度证据（L1–L4 严格口径）**：已核验 L1 独立 **{ac14['counts']['confirmed_independent']}** 题（{_fmt_labels(ind_items)}）；未匹配到辅导、独立性待核验 **{ac14['counts']['unverified']}** 题（{_fmt_labels(unver_items)}）；少量辅导（暂定/核验）**{ac14['counts']['light_guided']}** 题；多轮引导（暂定/核验）**{ac14['counts']['heavy_guided']}** 题（辅导类：{_fmt_labels(guided_items)}）；后续空白重写复测通过 **{ac14['counts']['coding_retest_passed']}** 题（口述通过 **{ac14['counts']['oral_retest_passed']}** 题，不代替编程重写）。",
        f"- **待隔 3~5 天空白重写复测（近 14 天多轮引导或 ≥6 交且尚未通过空白重写复测）**：**{len(retest_items)}** 题（{_fmt_labels(retest_items)}）。",
        f"- **八级专项与演草习惯**：普通客观卷已刷 **{g8['objPapersAttempted']}/{g8['objPapersTotal']}** 套（近 3 套最新折算均分 **{g8['objRecent3Avg50']}/50**，不含模考卷；当前批次错题全清 **{g8['objLatestBatchFullyClearedCount']}** 套，历史整卷清错 **{g8['objHistFullClearedCount']}** 套，再次提交 ≥42 分 **{g8['objResubmittedAboveTargetCount']}** 套，符合 3 天间隔整卷清错延迟复测达标 **{g8['objRetestPassedCount']}** 套[闭卷独立性待核验]；模考卷已交 **{g8['objMockAttempted']}** 套）；排列组合 **{g8['combinatoricsPassed']}/{g8['combinatoricsTotal']}** 关；几何第 1 关 **{'已完成' if g8['geoQuadStage1Done'] else '待完成'}**，隔天复测 **{g8['geoQuadRetestPassed']}/{g8['geoQuadRetestTotal']}** 张（**{'已完成' if g8['geoQuadRetestDone'] else '待完成'}**）。",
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
    prog_subs_asc = [
        r for r in subs_asc if not _is_objective(r.get("pid"), r.get("title"), r.get("platform"), r.get("source"))
    ]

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
        if _is_objective(rec.get("pid"), rec.get("title"), rec.get("platform"), rec.get("source")):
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
    linked_chats: dict[tuple[str, str], list[dict[str, Any]]] = {}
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
        if sub_mode == "concept-learn":
            for key, messages in _linked_chat_turns(c).items():
                if messages:
                    linked_chats.setdefault(key, []).append({"id": c.get("id"), "messages": messages})
        elif sub_mode in ("", "coach", "gesp8-coach"):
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

    # 近 14 天编程首通 AC 严格 L1–L4 证据分类（不把“无聊天记录”推定为零求助独立 AC；按消息时间戳截断到首通时刻；首通与后续闭卷复测分离）
    ac14_items: list[dict[str, Any]] = []
    ac14_counts = {
        "confirmed_independent": 0,
        "unverified": 0,
        "light_guided": 0,
        "light_guided_verified": 0,
        "light_guided_provisional": 0,
        "heavy_guided": 0,
        "heavy_guided_verified": 0,
        "heavy_guided_provisional": 0,
        "oral_retest_passed": 0,
        "variant_retest_passed": 0,
        "coding_retest_passed": 0,
        "subsequent_retest_passed": 0,
    }
    retest_ids: list[str] = []
    review_retests = _load_review_center_retests(repo_root, as_of=as_of)
    raw_ind_audits = quiz_progress.get("independenceAudits") if isinstance(quiz_progress, dict) else {}
    ind_audits = raw_ind_audits if isinstance(raw_ind_audits, dict) else {}
    # 预先按归一化 key 建索引，支持平台+题号精确匹配，历史裸题号仅当全库唯一平台时才兼容
    norm_ind_audits: dict[str, dict[str, Any]] = {}
    for ak, av in ind_audits.items():
        if not isinstance(av, dict):
            continue
        aks = str(ak or "").strip()
        if ":" in aks:
            ap, apid = aks.split(":", 1)
            norm_ind_audits[f"{_plat_bucket(ap)}:{_norm_pid(apid)}"] = av
        elif "-" in aks and any(aks.lower().startswith(pref) for pref in ("oilibaitian-", "haoba-", "atcoder-", "luogu-")):
            ap, apid = aks.split("-", 1)
            norm_ind_audits[f"{_plat_bucket(ap)}:{_norm_pid(apid)}"] = av
        else:
            norm_ind_audits[f"bare:{_norm_pid(aks)}"] = av

    # 覆盖全库所有提交与已 AC 题单的平台映射，避免未 AC/客观题同号也在跨站裸 key 匹配中引发串站误判
    all_pid_platforms: dict[str, set[str]] = {}
    for rec in subs_asc:
        p_norm = _norm_pid(rec.get("pid"))
        if p_norm:
            all_pid_platforms.setdefault(p_norm, set()).add(_plat_bucket(rec.get("platform")))
    for rec in solved:
        p_norm = _norm_pid(rec.get("pid"))
        if p_norm:
            all_pid_platforms.setdefault(p_norm, set()).add(_plat_bucket(rec.get("platform")))
    for apk in first_ac_by_key.keys():
        am = meta_by_key.get(apk, {"platform": apk[0], "pid": apk[1]})
        p_norm = _norm_pid(am.get("pid"))
        if p_norm:
            all_pid_platforms.setdefault(p_norm, set()).add(_plat_bucket(am.get("platform")))

    raw_retest_recs = quiz_progress.get("retestRecords") if isinstance(quiz_progress, dict) else {}
    if isinstance(raw_retest_recs, dict):
        _merge_retest_records(review_retests, raw_retest_recs, all_pid_platforms, as_of)

    recent_acs = [
        (pk, fa_ts, fa_date, att)
        for pk, (fa_ts, fa_date, att) in first_ac_by_key.items()
        if start14 <= fa_date <= as_of
    ]
    recent_acs.sort(key=lambda x: x[1], reverse=True)

    for pk, fa_ts, fa_date, att in recent_acs:
        meta = meta_by_key.get(pk, {"platform": pk[0], "pid": pk[1], "title": ""})
        pid_norm = _norm_pid(meta.get("pid"))
        plat_bucket = _plat_bucket(meta.get("platform"))
        clean_title = _strip_title_prefix(meta.get("title"))

        fa_dt = _parse_iso_dt(fa_ts) or datetime(fa_date.year, fa_date.month, fa_date.day, 23, 59, 59, tzinfo=CST)
        win_start_dt = fa_dt - timedelta(days=14)

        pre_ac_turns = 0
        post_ac_review_turns = 0
        max_card_attempts = 0
        forced_count = 0
        passed_by_photo = False
        matched_chat_ids: list[str] = []
        post_ac_chat_ids: list[str] = []

        candidates = list(linked_chats.get((plat_bucket, pid_norm), []))
        for c in modeling_chats:
            scoped = re.match(r"^(atcoder|haoba|luogu|oilibaitian)[:_-]", str(c.get("activeProbKey") or "").lower())
            if scoped and scoped[1] != plat_bucket:
                continue
            if not scoped and len(all_pid_platforms.get(pid_norm, set())) > 1:
                continue
            if _match_chat_to_problem(c, pid_norm, clean_title):
                candidates.append(c)
        for c in candidates:
            stat = _analyze_chat_by_cutoff(c, win_start_dt, fa_dt, pid_norm=pid_norm)
            cid_str = str(c.get("id") or "")
            if stat["preTurns"] > 0:
                pre_ac_turns += stat["preTurns"]
                max_card_attempts = max(max_card_attempts, stat["preMaxAttempts"])
                forced_count += stat["preForcedCount"]
                if stat["prePhotoPassed"]:
                    passed_by_photo = True
                if cid_str:
                    matched_chat_ids.append(cid_str)
            if stat["postTurns"] > 0:
                post_ac_review_turns += stat["postTurns"]
                if cid_str:
                    post_ac_chat_ids.append(cid_str)

        # 读取家长人工 L1–L4 跃迁归属核验：严格按「平台+题号」定位，历史裸题号仅在全库唯一平台时兼容，绝不跨站污染！
        audit_key_ambiguous = False
        audit_entry = norm_ind_audits.get(f"{plat_bucket}:{pid_norm}")
        if audit_entry is None:
            bare_entry = norm_ind_audits.get(f"bare:{pid_norm}")
            if bare_entry is not None:
                if len(all_pid_platforms.get(pid_norm, set())) == 1:
                    audit_entry = bare_entry
                else:
                    audit_key_ambiguous = True
        audit_level = str(audit_entry.get("level") or "").strip().upper() if isinstance(audit_entry, dict) else ""

        verified_audit = False
        if audit_level == "L1":
            cls = "confirmed_independent"
            evidence_level = "L1"
            verified_audit = True
            label = "已核验 L1 独立 AC"
        elif audit_level == "L2":
            cls = "light_guided"
            evidence_level = "L2"
            verified_audit = True
            label = "已核验 L2 轻启发"
        elif audit_level in ("L3", "L4"):
            cls = "heavy_guided"
            evidence_level = audit_level
            verified_audit = True
            label = f"已核验 {audit_level} 待空白重写复测"
        elif pre_ac_turns == 0:
            cls = "unverified"
            evidence_level = "unverified"
            label = "未匹配到辅导（独立性待核验）"
        elif pre_ac_turns <= 5 and max_card_attempts < 3 and forced_count == 0:
            cls = "light_guided"
            evidence_level = "L2_provisional"
            label = "少量辅导（待核验跃迁归属，暂定）"
        else:
            cls = "heavy_guided"
            evidence_level = "L3_L4_provisional"
            label = "多轮引导（待核验跃迁归属/待空白重写复测，暂定）"

        # 后续复测三轨分离：oral（口述）、variant（换题迁移）、codingRewrite（空白重写）
        # 严禁仅靠口述通过就取消编程复测，且绝不覆写首次过关独立性评级！
        oral_track: dict[str, Any] = {"passed": False, "passedDate": None, "evidence": None}
        variant_track: dict[str, Any] = {"passed": False, "passedDate": None, "evidence": None}
        coding_track: dict[str, Any] = {"passed": False, "passedDate": None, "evidence": None}

        rc_tracks = review_retests.get((plat_bucket, pid_norm)) or {}
        for tr_name, tr_obj in (("oral", oral_track), ("variant", variant_track), ("codingRewrite", coding_track)):
            hit = rc_tracks.get(tr_name)
            hit_date = str(hit.get("passedDate") or "") if isinstance(hit, dict) else ""
            if hit and fa_date.isoformat() < hit_date <= as_of.isoformat():
                tr_obj["passed"] = True
                tr_obj["passedDate"] = hit_date
                tr_obj["evidence"] = str(hit.get("evidence") or f"review_center_{tr_name}_confirmed")
                if hit.get("variantPid"):
                    tr_obj["variantPid"] = str(hit["variantPid"])

        retest_required_initially = (cls == "heavy_guided") or (att >= 6)
        coding_retest_cleared = bool(coding_track["passed"])
        needs_retest = retest_required_initially and (not coding_retest_cleared)
        ac14_counts[cls] += 1
        if cls == "light_guided":
            ac14_counts["light_guided_verified" if verified_audit else "light_guided_provisional"] += 1
        elif cls == "heavy_guided":
            ac14_counts["heavy_guided_verified" if verified_audit else "heavy_guided_provisional"] += 1
        if oral_track["passed"]:
            ac14_counts["oral_retest_passed"] += 1
        if variant_track["passed"]:
            ac14_counts["variant_retest_passed"] += 1
        if coding_retest_cleared:
            ac14_counts["coding_retest_passed"] += 1
            ac14_counts["subsequent_retest_passed"] += 1
        pid_display = str(meta.get("pid") or "").lstrip("#")
        if needs_retest:
            retest_ids.append(pid_display)

        ac14_items.append(
            {
                "platform": meta.get("platform", ""),
                "platformKey": plat_bucket,
                "pid": pid_display,
                "title": meta.get("title", ""),
                "acDate": fa_date.isoformat(),
                "firstAcAt": fa_ts,
                "attemptsBeforeAc": att,
                "matchedUserTurns": pre_ac_turns,
                "preAcUserTurns": pre_ac_turns,
                "postAcReviewTurns": post_ac_review_turns,
                "matchedChatIds": matched_chat_ids,
                "postAcChatIds": post_ac_chat_ids,
                "maxCardAttempts": max_card_attempts,
                "forcedCount": forced_count,
                "passedByPhoto": passed_by_photo,
                "classification": cls,
                "evidenceLevel": evidence_level,
                "verified": verified_audit,
                "auditKeyAmbiguous": audit_key_ambiguous,
                "label": label,
                "retestRequiredInitially": retest_required_initially,
                "needsDelayedRetest": needs_retest,
                "subsequentRetest": {
                    "oral": oral_track,
                    "variant": variant_track,
                    "codingRewrite": coding_track,
                    "codingRequired": retest_required_initially,
                    "codingCleared": coding_retest_cleared,
                    "passed": coding_retest_cleared,
                    "passedDate": coding_track["passedDate"],
                    "evidence": coding_track["evidence"],
                },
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
    gesp8 = _compute_gesp8_readiness(repo_root, subs_asc, quiz_progress, as_of=as_of)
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
        "pendingCodingRetests": _pending_coding_retests(repo_root, as_of, ac14_items, review_retests),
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
