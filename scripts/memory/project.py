#!/usr/bin/env python3
"""
Deterministic consolidation (observations + decisions -> derived_state) and
whitelisted safe-action projection (derived_state -> profile/memory_bundle.json).

Pure Python 3.9+ stdlib. Supports --shadow (read-only diff) and atomic --publish.
"""

from __future__ import annotations

import hashlib
import json
import os
import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

from validate import (
    MAX_BUNDLE_ACTIONS,
    MEMORY_POLICY_VERSION,
    SCHEMA_VERSION,
    validate_decision,
    validate_memory_bundle,
    validate_observation,
)

CST = timezone(timedelta(hours=8))

# Audited static mapping from semantic conceptId -> safe child-facing actionId enum.
# Never emits free text, metaphors, quotes, algorithm names, or parent notes!
CONCEPT_TO_SAFE_ACTION: dict[str, tuple[str, int]] = {
    "oi.math.multi_symbol_load": ("REDUCE_SYMBOL_DENSITY", 90),
    "oi.math.symbol_role_confusion": ("CHECK_EXISTING_LABELS", 85),
    "oi.habit.scratch_before_submit": ("ACCEPT_PHOTO_INPUT", 80),
    "oi.modeling.state_abstraction": ("KEEP_CURRENT_EXAMPLE", 70),
    "oi.habit.wait_before_hint": ("WAIT_FOR_STUDENT", 65),
}

# P1 honest status enum: strictly no "mastered" (single AC or rewrite never auto-grants cross-context mastery)
VALID_DERIVED_STATUSES = ("candidate", "supported", "inactive")


def _atomic_write_json(target: Path, payload: dict[str, Any]) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    data = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    fd, tmp_name = tempfile.mkstemp(prefix=f".{target.name}.", suffix=".tmp", dir=str(target.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(data)
            fh.flush()
            os.fsync(fh.fileno())
        os.replace(tmp_name, target)
    except Exception:
        try:
            os.unlink(tmp_name)
        except OSError:
            pass
        raise


def load_jsonl(path: Path) -> list[dict[str, Any]]:
    if not path.exists():
        return []
    out: list[dict[str, Any]] = []
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line:
            continue
        out.append(json.loads(line))
    return out


def resolve_decisions(decisions: list[dict[str, Any]]) -> tuple[dict[str, dict[str, Any]], set[str]]:
    """
    Resolve parent decision chain (honoring `supersedes`).
    Returns (latest_decision_by_target_id, permanently_rejected_message_hashes).
    """
    superseded_ids: set[str] = set()
    valid: list[dict[str, Any]] = []
    for dec in decisions:
        ok, _ = validate_decision(dec)
        if not ok:
            continue
        valid.append(dec)
        if dec.get("supersedes"):
            superseded_ids.add(str(dec["supersedes"]))

    active = [d for d in valid if str(d.get("decisionId")) not in superseded_ids]
    active.sort(key=lambda d: (str(d.get("decidedAt") or ""), str(d.get("decisionId") or "")))

    by_target: dict[str, dict[str, Any]] = {}
    rejected_hashes: set[str] = set()
    for dec in active:
        tid = str(dec.get("targetId") or "")
        by_target[tid] = dec
        if dec.get("action") == "reject" and dec.get("targetMessageHash"):
            rejected_hashes.add(str(dec["targetMessageHash"]))
    return by_target, rejected_hashes


def _grade_rank(grade: str) -> int:
    return {"E0": 0, "E1": 1, "E2": 2, "E3": 3, "E4": 4}.get(str(grade or "E0"), 0)


def rebuild_derived_state(
    observations: list[dict[str, Any]],
    decisions: list[dict[str, Any]],
) -> tuple[dict[str, Any], set[str]]:
    """
    Deterministically rebuild derived_state.json from observations.jsonl + decisions.jsonl.
    Deduplicates support episodes by (problemFamilyId or problemKey or episodeId) so
    continuing the same problem across dates or cross-platform mirrors NEVER counts twice!
    """
    dec_by_target, rejected_hashes = resolve_decisions(decisions)

    buckets: dict[str, dict[str, Any]] = {}
    for obs in observations:
        ok, _ = validate_observation(obs)
        if not ok:
            continue
        oid = str(obs["observationId"])
        mhash = str(obs["source"]["messageHash"])
        if obs.get("assessmentStatus") == "revoked":
            continue
        dec = dec_by_target.get(oid)
        if dec and dec.get("action") in ("reject", "revoke", "suppress"):
            continue
        if mhash in rejected_hashes:
            continue

        cid = str(obs["conceptId"])
        b = buckets.setdefault(
            cid,
            {
                "conceptId": cid,
                "supportKeys": set(),
                "contradictKeys": set(),
                "acceptedByParent": False,
                "maxGrade": "E0",
                "lastObservedAt": "",
                "lastCounterEvidenceAt": None,
                "hasNonAmbiguous": False,
            },
        )
        if dec and dec.get("action") == "accept":
            b["acceptedByParent"] = True

        # Deduplication key: same problemFamilyId or same problemKey across dates counts as ONE observation!
        dedup_key = (
            f"fam:{obs['problemFamilyId']}"
            if obs.get("problemFamilyId")
            else f"pk:{obs['problemKey']}"
            if obs.get("problemKey")
            else f"ep:{obs['episodeId']}"
        )

        # Ambiguous ASR & ack-only utterances never drive support/promotion counts
        counts_as_evidence = (
            obs.get("normalizationStatus") != "ambiguous"
            and obs.get("utteranceType") != "ack_only"
        )
        if counts_as_evidence:
            b["hasNonAmbiguous"] = True
            pol = obs.get("polarity")
            if pol == "support":
                b["supportKeys"].add(dedup_key)
                if _grade_rank(obs.get("evidenceGrade", "E0")) > _grade_rank(b["maxGrade"]):
                    b["maxGrade"] = str(obs["evidenceGrade"])
            elif pol == "contradict":
                b["contradictKeys"].add(dedup_key)
                obs_date = str(obs.get("observedAt") or "")[:10]
                if not b["lastCounterEvidenceAt"] or obs_date > str(b["lastCounterEvidenceAt"]):
                    b["lastCounterEvidenceAt"] = obs_date
        obs_date = str(obs.get("observedAt") or "")[:10]
        if obs_date > b["lastObservedAt"]:
            b["lastObservedAt"] = obs_date

    concepts: list[dict[str, Any]] = []
    for cid in sorted(buckets.keys()):
        b = buckets[cid]
        sup_cnt = len(b["supportKeys"])
        con_cnt = len(b["contradictKeys"])
        if b["acceptedByParent"] or (sup_cnt >= 2 and b["hasNonAmbiguous"] and con_cnt == 0):
            status = "supported"
        elif sup_cnt > 0 and con_cnt >= sup_cnt:
            status = "inactive"
        else:
            status = "candidate"

        grade = b["maxGrade"]
        if status == "supported" and sup_cnt >= 2 and _grade_rank(grade) < _grade_rank("E2"):
            grade = "E2"

        eligible = status == "supported" and cid in CONCEPT_TO_SAFE_ACTION
        concepts.append(
            {
                "schemaVersion": SCHEMA_VERSION,
                "conceptId": cid,
                "status": status,
                "supportEpisodeCount": sup_cnt,
                "counterEvidenceCount": con_cnt,
                "evidenceGrade": grade,
                "lastObservedAt": b["lastObservedAt"] or None,
                "lastCounterEvidenceAt": b["lastCounterEvidenceAt"],
                "eligibleForProjection": eligible,
            }
        )

    derived = {
        "schemaVersion": SCHEMA_VERSION,
        "zone": "oi",
        "concepts": concepts,
    }
    return derived, rejected_hashes


def build_safe_memory_bundle(
    derived_state: dict[str, Any],
    *,
    source_revision: str,
    now_dt: datetime | None = None,
    ttl_days: int = 14,
) -> dict[str, Any]:
    now = now_dt or datetime.now(CST)
    if now.tzinfo is None:
        now = now.replace(tzinfo=CST)
    expires = now + timedelta(days=ttl_days)

    best_by_action: dict[str, int] = {}
    for c in derived_state.get("concepts", []):
        if not isinstance(c, dict):
            continue
        if not c.get("eligibleForProjection") or c.get("status") != "supported":
            continue
        mapped = CONCEPT_TO_SAFE_ACTION.get(str(c.get("conceptId") or ""))
        if not mapped:
            continue
        action_id, priority = mapped
        if priority > best_by_action.get(action_id, -1):
            best_by_action[action_id] = priority

    ranked = sorted(best_by_action.items(), key=lambda kv: (-kv[1], kv[0]))[:MAX_BUNDLE_ACTIONS]
    actions = [{"actionId": aid, "priority": pr} for aid, pr in ranked]

    sig_input = json.dumps({"rev": source_revision, "actions": actions}, sort_keys=True, ensure_ascii=False)
    gen_hash = hashlib.sha256(sig_input.encode("utf-8")).hexdigest()[:12]

    bundle = {
        "schemaVersion": SCHEMA_VERSION,
        "policyVersion": MEMORY_POLICY_VERSION,
        "generationId": f"gen-{now.strftime('%Y%m%d')}-{gen_hash}",
        "sourceRevision": str(source_revision or "unknown")[:120],
        "generatedAt": now.isoformat(timespec="seconds"),
        "expiresAt": expires.isoformat(timespec="seconds"),
        "zone": "oi",
        "actions": actions,
    }
    ok, reason = validate_memory_bundle(bundle, expected_zone="oi")
    if not ok:
        raise ValueError(f"Generated memory_bundle failed validation: {reason}")
    return bundle


def publish_bundle(target: Path, bundle: dict[str, Any], *, shadow: bool = True) -> dict[str, Any]:
    ok, reason = validate_memory_bundle(bundle, expected_zone="oi")
    if not ok:
        return {"ok": False, "published": False, "shadow": shadow, "error": reason}
    prev_actions: list[dict[str, Any]] = []
    if target.exists():
        try:
            prev_raw = json.loads(target.read_text(encoding="utf-8"))
            if isinstance(prev_raw, dict) and isinstance(prev_raw.get("actions"), list):
                prev_actions = prev_raw["actions"]
        except Exception:
            prev_actions = []
    if shadow:
        return {
            "ok": True,
            "published": False,
            "shadow": True,
            "actionCount": len(bundle["actions"]),
            "prevActionCount": len(prev_actions),
            "generationId": bundle["generationId"],
            "changed": prev_actions != bundle["actions"],
            "bundle": bundle,
        }
    _atomic_write_json(target, bundle)
    return {
        "ok": True,
        "published": True,
        "shadow": False,
        "actionCount": len(bundle["actions"]),
        "generationId": bundle["generationId"],
        "target": str(target),
        "changed": prev_actions != bundle["actions"],
    }
