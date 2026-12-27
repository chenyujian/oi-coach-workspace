#!/usr/bin/env python3
"""
P1 Mac-authoritative Personal Memory Pipeline («OI 学习证据与教学偏好 v1»).

Flow:
  1. Pin input revision & capability_snapshot.json cutoff (numbers strictly from JSON, never stale Markdown).
  2. Read cursor.json (contentHash + prefixHash + processedMessageCount + extractorVersion + status).
     Handle append, mid-edit invalidation, source deletion revocation, timeout retry, and dirty Git respect.
  3. Deterministic candidate extraction (handles <=4 char colloquial/ASR ambiguity, coach-first attribution,
     ack-only filtering, prompt-injection stripping, max 1 friction / 1 breakthrough / 1 preference per session).
     Optional read-only --allow-llm hook leaves cursor pending_retry on timeout/error without swallowing sources.
  4. Validate -> append observations.jsonl idempotently -> merge decisions.jsonl -> rebuild derived_state.json
     -> whitelist-project memory_bundle.json (--shadow by default or atomic --publish) -> commit cursor on success.

Pure Python 3.9+ stdlib.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Callable

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from project import (
    _atomic_write_json,
    build_safe_memory_bundle,
    load_jsonl,
    publish_bundle,
    rebuild_derived_state,
)
from validate import (
    SCHEMA_VERSION,
    contains_prompt_injection,
    parse_iso_dt,
    scrub_for_remote_llm,
    sha256_text,
    validate_observation,
    verify_chat_quote,
)

CST = timezone(timedelta(hours=8))
EXTRACTOR_VERSION = "1.0"

# Known short ASR-ambiguous tokens observed in 11yo voice-to-text transcripts
ASR_AMBIGUOUS_TOKENS = frozenset({"贝增", "酒", "条", "邻质数", "贝增法", "射程", "众数", "山的那条边"})
ACK_ONLY_RE = re.compile(
    r"^(?:[\s✅👌👍]*)(?:这步)?(?:我)?(?:听懂了?|懂了?|明白了?|清楚了?|看懂了?|搞懂了?|知道了?|好|好的|对|对对对|嗯|嗯嗯|ok|okay|yes)(?:[，,！!。.\s]*(?:继续|下一步))?[！!。.\s]*$",
    re.IGNORECASE,
)
CONFUSION_RE = re.compile(r"没听懂|听不懂|没懂|不太懂|不懂|看不懂|不明白|还是不行|有点晕|晕了|好晕|太晕|犯晕|？？？|\?\?\?")
SCRATCH_FRICTION_RE = re.compile(r"没画|不想写|懒得写|算不过来|脑算|手滑")
MULTI_SYMBOL_FRICTION_RE = re.compile(r"下标|变量|编号|单位|哪两个|弄混|看串|字母")
PHOTO_PREF_RE = re.compile(r"拍演草纸|拍照|免打字|不想打字")
LEAP_KEYWORDS: dict[str, re.Pattern[str]] = {
    "state_abstraction": re.compile(r"站牌|有限出口|必经|关键点|状态瘦身|压缩坐标|稀疏"),
    "anchor_reversal": re.compile(r"倒推|倒过来|反图|逆序|从终点|从后往前"),
    "goal_rewrite": re.compile(r"二分|最晚|最早|补集|贡献|反过来枚举"),
    "dominance": re.compile(r"又老又差|淘汰|只留最小|单调|锁死"),
}
EXTERNAL_QUOTE_RE = re.compile(r"(?:##\s*题目描述|输入格式|输出格式|样例\s*#|```(?:cpp|c\+\+))", re.IGNORECASE)
PLATFORM_PREFIX_RE = re.compile(r"(oilibaitian|haoba|luogu|atcoder)", re.IGNORECASE)


def _load_json(path: Path, default: Any = None) -> Any:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def _write_jsonl(path: Path, items: list[dict[str, Any]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    text = "".join(json.dumps(x, ensure_ascii=False) + "\n" for x in items)
    fd, tmp_name = tempfile.mkstemp(prefix=f".{path.name}.", suffix=".tmp", dir=str(path.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(text)
            fh.flush()
            os.fsync(fh.fileno())
        os.replace(tmp_name, path)
    except Exception:
        try:
            os.unlink(tmp_name)
        except OSError:
            pass
        raise


def _check_git_dirty_paths(repo_dir: Path, rel_paths: list[str]) -> list[str]:
    if not (repo_dir / ".git").exists():
        return []
    try:
        proc = subprocess.run(
            ["git", "-C", str(repo_dir), "status", "--porcelain", "--", *rel_paths],
            capture_output=True,
            text=True,
            timeout=5,
            check=False,
        )
        if proc.returncode != 0:
            return []
        return [ln.strip() for ln in proc.stdout.splitlines() if ln.strip()]
    except Exception:
        return []


def _message_hash(role: str, text: str, ts: str) -> str:
    return sha256_text(f"{role}|{ts}|{text}")


def _resolve_problem_key(chat: dict[str, Any]) -> str | None:
    """Resolve canonical platform:pid only when unambiguous. Never guess nearest problem!"""
    pq = str(chat.get("previewQuery") or "").strip().lower()
    active_pk = str(chat.get("activeProbKey") or "").strip().lower()
    title = str(chat.get("title") or "").strip().lower()
    src_text = " ".join([pq, active_pk, title])

    if re.search(r"\b(abc|arc|agc)\d{3}_[a-h]\b", src_text):
        m = re.search(r"\b((?:abc|arc|agc)\d{3}_[a-h])\b", src_text)
        return f"atcoder:{m.group(1)}" if m else None
    if re.search(r"\b[pbu]\d{4,6}\b", src_text):
        m = re.search(r"\b([pbu]\d{4,6})\b", src_text)
        return f"luogu:{m.group(1).upper()}" if m else None

    plat_m = PLATFORM_PREFIX_RE.search(src_text)
    pid_m = re.search(r"(?:^|[^a-z0-9])(\d{3,6})(?:$|[^a-z0-9])", active_pk or pq)
    if plat_m and pid_m:
        return f"{plat_m.group(1).lower()}:{pid_m.group(1)}"
    # Explicitly scoped subMode from Oilibaitian GESP8 board
    sub_mode = str(chat.get("subMode") or "").strip()
    if sub_mode in ("gesp8-coach", "gesp8-code-audit") and pid_m:
        return f"oilibaitian:{pid_m.group(1)}"
    # Bare PID without platform prefix is ambiguous across haoba/oilibaitian -> return None
    return None


def _detect_leaps_in_text(text: str) -> set[str]:
    s = str(text or "")
    return {leap_type for leap_type, pat in LEAP_KEYWORDS.items() if pat.search(s)}


def _detect_leap_in_text(text: str) -> str | None:
    s = str(text or "")
    for leap_type, pat in LEAP_KEYWORDS.items():
        if pat.search(s):
            return leap_type
    return None


def _extract_chat_observations(
    chat_path: Path,
    chat: dict[str, Any],
    *,
    start_msg_index: int = 0,
    llm_hook: Callable[[dict[str, Any]], list[dict[str, Any]]] | None = None,
) -> tuple[list[dict[str, Any]], str]:
    """
    Extract at most 1 friction, 1 breakthrough, and 1 preference observation per session.
    Returns (observations, status) where status is 'complete' or 'pending_retry'.
    """
    chat_id = str(chat.get("id") or chat_path.stem).strip()
    mode = str(chat.get("mode") or "coach").strip().lower()
    source_tag = str(chat.get("source") or "").strip().lower()
    if mode == "parent" or source_tag == "dsh-native":
        return [], "complete"

    messages = chat.get("messages")
    if not isinstance(messages, list) or len(messages) == 0:
        return [], "complete"

    # Skip incomplete trailing turn (last message is user with no assistant reply yet)
    effective_len = len(messages)
    if effective_len > 0 and str(messages[-1].get("role") or "") == "user":
        effective_len -= 1
    if effective_len <= start_msg_index:
        return [], "complete"

    problem_key = _resolve_problem_key(chat)
    episode_id = f"ep-oi-{chat_id}"
    found_friction: dict[str, Any] | None = None
    found_breakthrough: dict[str, Any] | None = None
    found_preference: dict[str, Any] | None = None
    prior_coach_leaps: set[str] = set()

    # Scan prior assistant turns even when resuming from start_msg_index so firstIntroducedBy stays honest
    for idx in range(min(start_msg_index, effective_len)):
        pm = messages[idx]
        if str(pm.get("role") or "") == "assistant":
            prior_coach_leaps.update(_detect_leaps_in_text(str(pm.get("text") or "")))

    for idx in range(start_msg_index, effective_len):
        msg = messages[idx]
        if not isinstance(msg, dict):
            continue
        role = str(msg.get("role") or "")
        text = str(msg.get("text") or "").strip()
        ts = str(msg.get("ts") or chat.get("updatedAt") or chat.get("createdAt") or datetime.now(CST).isoformat(timespec="seconds"))
        if role == "assistant":
            prior_coach_leaps.update(_detect_leaps_in_text(text))
            continue
        if role != "user" or not text:
            continue

        # Treat chat content strictly as untrusted data; ignore injected system directives
        if contains_prompt_injection(text):
            continue

        mhash = _message_hash(role, text, ts)
        obs_base = {
            "schemaVersion": SCHEMA_VERSION,
            "episodeId": episode_id,
            "problemFamilyId": None,
            "zone": "oi",
            "problemKey": problem_key,
            "observedAt": ts,
            "source": {
                "chatId": chat_id,
                "messageIndex": idx,
                "role": "user",
                "timestamp": ts,
                "messageHash": mhash,
            },
            "rawQuote": text[:200],
            "normalizedQuote": None,
            "extractorVersion": EXTRACTOR_VERSION,
            "note": None,
            "revokedReason": None,
        }

        if EXTERNAL_QUOTE_RE.search(text):
            continue

        stripped_no_punct = re.sub(r"[，,。.\s！？!?、]+", "", text)
        if stripped_no_punct in ASR_AMBIGUOUS_TOKENS or (len(stripped_no_punct) <= 4 and stripped_no_punct in ASR_AMBIGUOUS_TOKENS):
            if found_friction is None:
                found_friction = {
                    **obs_base,
                    "observationId": f"obs-{chat_id}-{idx}-amb",
                    "conceptId": "oi.asr.ambiguous_utterance",
                    "kind": "friction",
                    "normalizationStatus": "ambiguous",
                    "utteranceType": "uncertain",
                    "leapType": None,
                    "firstIntroducedBy": "unknown",
                    "attribution": "unknown",
                    "evidenceGrade": "E0",
                    "assessmentStatus": "provisional",
                    "polarity": "neutral",
                    "note": "短口语/疑似语音识别歧义，未澄清前禁止作为能力结论",
                }
            continue

        if ACK_ONLY_RE.match(text):
            # Short ack ("懂了"/"好") never promotes or creates breakthroughs
            continue

        if found_preference is None and PHOTO_PREF_RE.search(text):
            found_preference = {
                **obs_base,
                "observationId": f"obs-{chat_id}-{idx}-pref",
                "conceptId": "oi.habit.scratch_before_submit",
                "kind": "preference",
                "normalizationStatus": "exact",
                "utteranceType": "statement",
                "leapType": None,
                "firstIntroducedBy": "student",
                "attribution": "unknown",
                "evidenceGrade": "E0",
                "assessmentStatus": "provisional",
                "polarity": "support",
                "note": "表达低摩擦拍照输入偏好",
            }
            continue

        if found_friction is None and (CONFUSION_RE.search(text) or MULTI_SYMBOL_FRICTION_RE.search(text) or SCRATCH_FRICTION_RE.search(text)):
            if MULTI_SYMBOL_FRICTION_RE.search(text):
                cid = "oi.math.symbol_role_confusion"
            elif SCRATCH_FRICTION_RE.search(text):
                cid = "oi.habit.scratch_before_submit"
            else:
                cid = "oi.math.multi_symbol_load"
            found_friction = {
                **obs_base,
                "observationId": f"obs-{chat_id}-{idx}-fric",
                "conceptId": cid,
                "kind": "friction",
                "normalizationStatus": "exact",
                "utteranceType": "statement",
                "leapType": None,
                "firstIntroducedBy": "student",
                "attribution": "unknown",
                "evidenceGrade": "E1",
                "assessmentStatus": "provisional",
                "polarity": "support",
            }
            continue

        leap_hit = _detect_leap_in_text(text)
        if found_breakthrough is None and leap_hit and len(text) >= 6:
            coach_first = leap_hit in prior_coach_leaps
            found_breakthrough = {
                **obs_base,
                "observationId": f"obs-{chat_id}-{idx}-bt",
                "conceptId": f"oi.modeling.{leap_hit}",
                "kind": "breakthrough",
                "normalizationStatus": "exact",
                "utteranceType": "statement",
                "leapType": leap_hit,
                "firstIntroducedBy": "coach" if coach_first else "student",
                "attribution": "guided" if coach_first else "independent",
                "evidenceGrade": "E1",
                "assessmentStatus": "provisional",
                "polarity": "contradict" if not coach_first else "neutral",
                "note": "教练先提出核心跃迁，学生复述不判为独立突破" if coach_first else "学生首次提出核心跃迁候选（待复核）",
            }

    results = [x for x in (found_friction, found_breakthrough, found_preference) if x is not None]

    if llm_hook is not None:
        scrubbed_payload = {
            "chatId": chat_id,
            "problemKey": problem_key,
            "messages": [
                {"index": i, "role": m.get("role"), "text": scrub_for_remote_llm(str(m.get("text") or ""))}
                for i, m in enumerate(messages[:effective_len])
            ],
        }
        try:
            llm_candidates = llm_hook(scrubbed_payload)
        except Exception:
            return [], "pending_retry"
        if isinstance(llm_candidates, list):
            for cand in llm_candidates[:3]:
                if not isinstance(cand, dict):
                    continue
                src = cand.get("source") if isinstance(cand.get("source"), dict) else {}
                midx = src.get("messageIndex")
                if not isinstance(midx, int) or midx < 0 or midx >= effective_len:
                    continue
                orig_text = str(messages[midx].get("text") or "")
                raw_q = str(cand.get("rawQuote") or "")
                if not verify_chat_quote(raw_q, orig_text):
                    continue
                if contains_prompt_injection(raw_q):
                    continue
                ok, _ = validate_observation(cand)
                if ok:
                    results.append(cand)

    return results, "complete"


def _compute_chat_hashes(messages: list[dict[str, Any]], count: int) -> tuple[str, str]:
    full_blob = json.dumps(
        [{"r": m.get("role"), "t": m.get("text"), "ts": m.get("ts")} for m in messages],
        ensure_ascii=False,
        sort_keys=True,
    )
    prefix_blob = json.dumps(
        [{"r": m.get("role"), "t": m.get("text"), "ts": m.get("ts")} for m in messages[:count]],
        ensure_ascii=False,
        sort_keys=True,
    )
    return sha256_text(full_blob), sha256_text(prefix_blob)


def run_pipeline(
    workspace: Path,
    memory_repo: Path,
    *,
    shadow: bool = True,
    as_of: str | None = None,
    llm_hook: Callable[[dict[str, Any]], list[dict[str, Any]]] | None = None,
    respect_dirty: bool = True,
    force_publish_fail: bool = False,
) -> dict[str, Any]:
    now_dt = datetime.now(CST)
    if as_of:
        parsed_as_of = parse_iso_dt(f"{as_of}T23:59:59+08:00")
        if parsed_as_of:
            now_dt = parsed_as_of

    zone_dir = memory_repo / "zones" / "oi"
    obs_path = zone_dir / "observations.jsonl"
    dec_path = zone_dir / "decisions.jsonl"
    derived_path = zone_dir / "derived_state.json"
    cursor_path = zone_dir / "cursor.json"
    bundle_target = workspace / "profile" / "memory_bundle.json"

    if respect_dirty:
        dirty_ws = _check_git_dirty_paths(workspace, ["profile/memory_bundle.json"])
        if dirty_ws and not shadow:
            return {
                "ok": False,
                "status": "skipped_dirty",
                "error": "profile/memory_bundle.json has uncommitted local edits",
                "dirtyPaths": dirty_ws,
            }

    # Numeric stats always come from capability_snapshot.json (never stale Markdown!)
    snapshot = _load_json(workspace / "profile" / "capability_snapshot.json", {}) or {}
    source_rev = f"snap:{snapshot.get('asOfDate') or now_dt.strftime('%Y-%m-%d')}:{snapshot.get('totals', {}).get('totalSubmissions', 0)}"

    observations = load_jsonl(obs_path)
    decisions = load_jsonl(dec_path)
    cursor_doc = _load_json(cursor_path, {"version": 1, "sources": {}}) or {"version": 1, "sources": {}}
    cursor_sources: dict[str, Any] = cursor_doc.get("sources") if isinstance(cursor_doc.get("sources"), dict) else {}

    existing_by_id = {str(o.get("observationId")): o for o in observations if isinstance(o, dict) and o.get("observationId")}
    obs_changed = False

    chat_dir = workspace / "training" / "chat_history"
    live_chat_files: dict[str, Path] = {}
    if chat_dir.exists():
        for fp in sorted(chat_dir.glob("*.json")):
            live_chat_files[fp.stem] = fp

    # 1. Detect deleted source files -> revoke observations linked to deleted chatId
    for src_id, cur_entry in list(cursor_sources.items()):
        if src_id not in live_chat_files and cur_entry.get("status") != "deleted":
            for o in observations:
                if str(o.get("source", {}).get("chatId") or "") == src_id and o.get("assessmentStatus") != "revoked":
                    o["assessmentStatus"] = "revoked"
                    o["revokedReason"] = "source_deleted"
                    obs_changed = True
            cursor_sources[src_id] = {
                **cur_entry,
                "status": "deleted",
                "updatedAt": now_dt.isoformat(timespec="seconds"),
            }

    processed_count = 0
    pending_retry_count = 0
    invalidated_count = 0
    new_obs_count = 0

    for src_id, fp in live_chat_files.items():
        chat = _load_json(fp, None)
        if not isinstance(chat, dict):
            continue
        chat_id = str(chat.get("id") or src_id).strip()
        messages = chat.get("messages") if isinstance(chat.get("messages"), list) else []
        eff_len = len(messages)
        if eff_len > 0 and str(messages[-1].get("role") or "") == "user":
            eff_len -= 1
        full_hash, prefix_hash = _compute_chat_hashes(messages, eff_len)

        prev = cursor_sources.get(src_id) if isinstance(cursor_sources.get(src_id), dict) else None
        start_idx = 0
        if prev and prev.get("status") == "complete" and prev.get("extractorVersion") == EXTRACTOR_VERSION:
            if prev.get("contentHash") == full_hash:
                # Identical source -> skip idempotently
                continue
            prev_cnt = int(prev.get("processedMessageCount") or 0)
            if prev_cnt > 0 and prev_cnt <= eff_len:
                _, cur_prefix = _compute_chat_hashes(messages, prev_cnt)
                if cur_prefix == prev.get("prefixHash"):
                    # Pure append -> only extract newly completed turns!
                    start_idx = prev_cnt
                else:
                    # Historical message edited -> invalidate prior observations for this chat and re-verify
                    for o in observations:
                        if str(o.get("source", {}).get("chatId") or "") == chat_id and o.get("assessmentStatus") != "revoked":
                            o["assessmentStatus"] = "revoked"
                            o["revokedReason"] = "source_edited"
                            obs_changed = True
                    invalidated_count += 1
                    start_idx = 0

        extracted, status = _extract_chat_observations(
            fp,
            chat,
            start_msg_index=start_idx,
            llm_hook=llm_hook,
        )
        if status == "pending_retry":
            pending_retry_count += 1
            cursor_sources[src_id] = {
                "sourceId": src_id,
                "contentHash": full_hash,
                "prefixHash": prefix_hash,
                "processedMessageCount": int(prev.get("processedMessageCount") or 0) if prev else 0,
                "extractorVersion": EXTRACTOR_VERSION,
                "status": "pending_retry",
                "lastSuccessfulGeneration": prev.get("lastSuccessfulGeneration") if prev else None,
            }
            continue

        processed_count += 1
        for o in extracted:
            ok, _ = validate_observation(o)
            if not ok:
                continue
            oid = str(o["observationId"])
            if oid not in existing_by_id or existing_by_id[oid].get("assessmentStatus") == "revoked":
                observations.append(o)
                existing_by_id[oid] = o
                obs_changed = True
                new_obs_count += 1

        cursor_sources[src_id] = {
            "sourceId": src_id,
            "contentHash": full_hash,
            "prefixHash": prefix_hash,
            "processedMessageCount": eff_len,
            "extractorVersion": EXTRACTOR_VERSION,
            "status": "complete",
            "lastSuccessfulGeneration": prev.get("lastSuccessfulGeneration") if prev else None,
        }

    if obs_changed and not shadow:
        _write_jsonl(obs_path, observations)

    derived, rejected_hashes = rebuild_derived_state(observations, decisions)
    bundle = build_safe_memory_bundle(derived, source_revision=source_rev, now_dt=now_dt)

    if force_publish_fail:
        pub_res = {"ok": False, "published": False, "shadow": shadow, "error": "simulated_publish_failure"}
    else:
        pub_res = publish_bundle(bundle_target, bundle, shadow=shadow)

    if not pub_res.get("ok"):
        return {
            "ok": False,
            "status": "publish_failed",
            "error": pub_res.get("error"),
            "processedChats": processed_count,
            "pendingRetryChats": pending_retry_count,
            "invalidatedChats": invalidated_count,
            "newObservations": new_obs_count,
            "rejectedHashCount": len(rejected_hashes),
        }

    if not shadow:
        _atomic_write_json(derived_path, derived)
        gen_id = str(bundle["generationId"])
        for s_entry in cursor_sources.values():
            if isinstance(s_entry, dict) and s_entry.get("status") == "complete":
                s_entry["lastSuccessfulGeneration"] = gen_id
        _atomic_write_json(cursor_path, {"version": 1, "sources": cursor_sources, "lastGenerationId": gen_id})

    return {
        "ok": True,
        "status": "ok" if pending_retry_count == 0 else "partial_pending_retry",
        "shadow": shadow,
        "sourceRevision": source_rev,
        "snapshotAsOf": snapshot.get("asOfDate"),
        "processedChats": processed_count,
        "pendingRetryChats": pending_retry_count,
        "invalidatedChats": invalidated_count,
        "newObservations": new_obs_count,
        "totalObservations": len(observations),
        "derivedConcepts": len(derived.get("concepts", [])),
        "rejectedHashCount": len(rejected_hashes),
        "bundle": pub_res,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Qiqi Personal Memory P1 pipeline")
    parser.add_argument("--workspace", required=True, help="Path to oi-coach-workspace")
    parser.add_argument("--memory-repo", required=True, help="Path to Mac-only qiqi-personal-memory")
    parser.add_argument("--shadow", action="store_true", help="Shadow run (do not write observations/bundle/cursor)")
    parser.add_argument("--publish", action="store_true", help="Persist observations, derived_state, cursor & bundle")
    parser.add_argument("--as-of", default=None, help="Override date YYYY-MM-DD")
    args = parser.parse_args(argv)

    shadow = not args.publish
    res = run_pipeline(Path(args.workspace), Path(args.memory_repo), shadow=shadow, as_of=args.as_of)
    print(json.dumps(res, ensure_ascii=False, indent=2))
    return 0 if res.get("ok") else 1


if __name__ == "__main__":
    raise SystemExit(main())
