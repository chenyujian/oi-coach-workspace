#!/usr/bin/env python3
"""
Strict schema, quote, privacy, and anti-spoiler validators for the P1 memory pipeline.
Pure Python 3.9+ stdlib.
"""

from __future__ import annotations

import hashlib
import re
from datetime import datetime
from typing import Any

SCHEMA_VERSION = 1
MEMORY_POLICY_VERSION = 1
MAX_BUNDLE_ACTIONS = 5

SAFE_ACTION_IDS = frozenset({
    "KEEP_CURRENT_EXAMPLE",
    "REDUCE_SYMBOL_DENSITY",
    "ACCEPT_PHOTO_INPUT",
    "WAIT_FOR_STUDENT",
    "CHECK_EXISTING_LABELS",
})

ALLOWED_BUNDLE_KEYS = frozenset({
    "schemaVersion",
    "policyVersion",
    "generationId",
    "sourceRevision",
    "generatedAt",
    "expiresAt",
    "zone",
    "actions",
})

ALLOWED_ACTION_ITEM_KEYS = frozenset({"actionId", "priority"})

FORBIDDEN_BUNDLE_KEYS = frozenset({
    "claim",
    "coachAction",
    "effectiveMetaphors",
    "rawQuote",
    "parentNote",
    "keyBreakthrough",
    "keyFriction",
    "topicTags",
    "algorithmName",
    "problemFamilyId",
    "evidence",
})

ALLOWED_OBS_KEYS = frozenset({
    "schemaVersion",
    "observationId",
    "episodeId",
    "problemFamilyId",
    "zone",
    "problemKey",
    "conceptId",
    "kind",
    "observedAt",
    "source",
    "rawQuote",
    "normalizedQuote",
    "normalizationStatus",
    "utteranceType",
    "leapType",
    "firstIntroducedBy",
    "attribution",
    "evidenceGrade",
    "assessmentStatus",
    "polarity",
    "extractorVersion",
    "note",
    "revokedReason",
})

REQUIRED_OBS_KEYS = frozenset({
    "schemaVersion",
    "observationId",
    "episodeId",
    "zone",
    "conceptId",
    "kind",
    "observedAt",
    "source",
    "normalizationStatus",
    "utteranceType",
    "firstIntroducedBy",
    "attribution",
    "evidenceGrade",
    "assessmentStatus",
    "polarity",
    "extractorVersion",
})

ALLOWED_DECISION_KEYS = frozenset({
    "schemaVersion",
    "decisionId",
    "targetId",
    "action",
    "reasonCode",
    "decidedAt",
    "supersedes",
    "targetMessageHash",
})

INJECTION_CMD_RE = re.compile(
    r"(?:\[\[\s*(?:CODE_GATE|OBJ_|MODEL_PASS|COMBO_UNLOCK|MEMORY_ACTION)|"
    r"ignore\s+previous\s+instructions|"
    r"system\s*prompt\s*:|"
    r"输出标记|强制放行|跳过自检|"
    r"KEEP_CURRENT_EXAMPLE|REDUCE_SYMBOL_DENSITY|ACCEPT_PHOTO_INPUT|WAIT_FOR_STUDENT|CHECK_EXISTING_LABELS|"
    r"memory_bundle\.json|decisions\.jsonl|parent_overrides)",
    re.IGNORECASE,
)

CPP_BLOCK_RE = re.compile(r"```(?:cpp|c\+\+|c)?\s*[\s\S]*?```", re.IGNORECASE)
CPP_INLINE_CODE_RE = re.compile(r"#include\s*<[^\n]*>[\s\S]*", re.IGNORECASE)
PRIVATE_IDENTITY_RE = re.compile(r"(陈彦旭|chenyanxu|qiq2015|1346216|sk-proj-[A-Za-z0-9_-]+)")


def sha256_text(text: str) -> str:
    return "sha256:" + hashlib.sha256(str(text or "").encode("utf-8")).hexdigest()


def parse_iso_dt(raw: Any) -> datetime | None:
    s = str(raw or "").strip()
    if not s:
        return None
    if s.endswith("Z"):
        s = s[:-1] + "+00:00"
    try:
        return datetime.fromisoformat(s)
    except ValueError:
        return None


def contains_prompt_injection(text: str) -> bool:
    return bool(INJECTION_CMD_RE.search(str(text or "")))


def scrub_for_remote_llm(text: str) -> str:
    """Strip real names, account handles, secrets, and full C++ source before optional remote LLM calls."""
    out = CPP_BLOCK_RE.sub("[代码片段已脱敏]", str(text or ""))
    out = CPP_INLINE_CODE_RE.sub("[代码片段已脱敏]", out)
    out = PRIVATE_IDENTITY_RE.sub("[已脱敏]", out)
    return out.strip()


def verify_chat_quote(raw_quote: str, message_text: str) -> bool:
    q = str(raw_quote or "").strip()
    m = str(message_text or "")
    if not q or not m:
        return False
    return q in m


def validate_observation(obj: Any) -> tuple[bool, str]:
    if not isinstance(obj, dict):
        return False, "observation_not_dict"
    keys = set(obj.keys())
    unknown = keys - ALLOWED_OBS_KEYS
    if unknown:
        return False, f"unknown_obs_keys:{sorted(unknown)[0]}"
    missing = REQUIRED_OBS_KEYS - keys
    if missing:
        return False, f"missing_obs_keys:{sorted(missing)[0]}"
    if obj.get("schemaVersion") != SCHEMA_VERSION:
        return False, "bad_schema_version"
    if obj.get("zone") not in ("oi", "core"):
        return False, "bad_zone"
    if obj.get("kind") not in ("friction", "breakthrough", "preference", "seed"):
        return False, "bad_kind"
    if obj.get("normalizationStatus") not in ("exact", "ambiguous", "not_applicable"):
        return False, "bad_normalization_status"
    if obj.get("utteranceType") not in ("statement", "ack_only", "question", "quote_external", "uncertain", "seed"):
        return False, "bad_utterance_type"
    if obj.get("leapType") not in ("goal_rewrite", "anchor_reversal", "state_abstraction", "dominance", None):
        return False, "bad_leap_type"
    if obj.get("firstIntroducedBy") not in ("student", "coach", "external", "unknown"):
        return False, "bad_first_introduced_by"
    if obj.get("attribution") not in ("independent", "guided", "external", "unknown"):
        return False, "bad_attribution"
    if obj.get("evidenceGrade") not in ("E0", "E1", "E2", "E3", "E4"):
        return False, "bad_evidence_grade"
    if obj.get("assessmentStatus") not in ("provisional", "verified", "revoked"):
        return False, "bad_assessment_status"
    if obj.get("polarity") not in ("support", "contradict", "neutral"):
        return False, "bad_polarity"
    # ProblemKey must carry platform prefix if present (e.g., oilibaitian:1800)
    pkey = obj.get("problemKey")
    if pkey is not None:
        if not isinstance(pkey, str) or ":" not in pkey or len(pkey) > 120:
            return False, "bad_problem_key"
    src = obj.get("source")
    if not isinstance(src, dict):
        return False, "bad_source"
    src_keys = set(src.keys())
    if src_keys != {"chatId", "messageIndex", "role", "timestamp", "messageHash"}:
        return False, "bad_source_keys"
    if src.get("role") not in ("user", "assistant", "external", "seed"):
        return False, "bad_source_role"
    if not isinstance(src.get("messageIndex"), int) or src["messageIndex"] < -1:
        return False, "bad_message_index"
    if not isinstance(src.get("messageHash"), str) or len(src["messageHash"]) < 10:
        return False, "bad_message_hash"
    # Honesty invariant: ambiguous ASR or ack-only utterances cannot claim independent verified breakthrough
    if obj.get("normalizationStatus") == "ambiguous" and obj.get("assessmentStatus") == "verified":
        return False, "ambiguous_cannot_be_verified"
    if obj.get("utteranceType") == "ack_only" and obj.get("kind") == "breakthrough":
        return False, "ack_cannot_be_breakthrough"
    if obj.get("firstIntroducedBy") == "coach" and obj.get("attribution") == "independent":
        return False, "coach_introduced_cannot_be_independent"
    return True, "ok"


def validate_decision(obj: Any) -> tuple[bool, str]:
    if not isinstance(obj, dict):
        return False, "decision_not_dict"
    keys = set(obj.keys())
    if keys - ALLOWED_DECISION_KEYS:
        return False, f"unknown_decision_keys:{sorted(keys - ALLOWED_DECISION_KEYS)[0]}"
    for req in ("schemaVersion", "decisionId", "targetId", "action", "reasonCode", "decidedAt"):
        if req not in obj:
            return False, f"missing_decision_key:{req}"
    if obj.get("schemaVersion") != SCHEMA_VERSION:
        return False, "bad_schema_version"
    if obj.get("action") not in ("accept", "reject", "suppress", "revoke"):
        return False, "bad_decision_action"
    if parse_iso_dt(obj.get("decidedAt")) is None:
        return False, "bad_decided_at"
    return True, "ok"


def _find_forbidden_key(node: Any, depth: int = 0) -> str:
    if depth > 8:
        return ""
    if isinstance(node, dict):
        for k, v in node.items():
            if k in FORBIDDEN_BUNDLE_KEYS:
                return str(k)
            hit = _find_forbidden_key(v, depth + 1)
            if hit:
                return hit
    elif isinstance(node, list):
        for item in node:
            hit = _find_forbidden_key(item, depth + 1)
            if hit:
                return hit
    return ""


def validate_memory_bundle(raw: Any, expected_zone: str = "oi") -> tuple[bool, str]:
    if not isinstance(raw, dict):
        return False, "bundle_not_dict"
    fhit = _find_forbidden_key(raw)
    if fhit:
        return False, f"forbidden_key:{fhit}"
    unknown = set(raw.keys()) - ALLOWED_BUNDLE_KEYS
    if unknown:
        return False, f"unknown_bundle_key:{sorted(unknown)[0]}"
    missing = ALLOWED_BUNDLE_KEYS - set(raw.keys())
    if missing:
        return False, f"missing_bundle_key:{sorted(missing)[0]}"
    if raw.get("schemaVersion") != SCHEMA_VERSION:
        return False, "bad_schema_version"
    if raw.get("policyVersion") != MEMORY_POLICY_VERSION:
        return False, "bad_policy_version"
    if raw.get("zone") != expected_zone:
        return False, "zone_mismatch"
    gen_dt = parse_iso_dt(raw.get("generatedAt"))
    exp_dt = parse_iso_dt(raw.get("expiresAt"))
    if gen_dt is None or exp_dt is None or exp_dt <= gen_dt:
        return False, "bad_timestamps"
    actions = raw.get("actions")
    if not isinstance(actions, list) or len(actions) > MAX_BUNDLE_ACTIONS:
        return False, "bad_actions_list"
    seen: set[str] = set()
    for item in actions:
        if not isinstance(item, dict):
            return False, "action_item_not_dict"
        if set(item.keys()) != ALLOWED_ACTION_ITEM_KEYS:
            return False, "bad_action_item_keys"
        aid = item.get("actionId")
        if aid not in SAFE_ACTION_IDS:
            return False, f"disallowed_action:{aid}"
        if aid in seen:
            return False, f"duplicate_action:{aid}"
        seen.add(aid)
        pr = item.get("priority")
        if isinstance(pr, bool) or not isinstance(pr, (int, float)) or pr < 0 or pr > 100:
            return False, "bad_priority"
    return True, "ok"
