#!/usr/bin/env python3
"""
Isolated acceptance tests for P1 Memory Pipeline:
  - Gate A: 10 data consistency & failure-recovery tests
  - Gate B: 11 educational honesty & attribution tests

Strictly uses tempfile.TemporaryDirectory() — never mutates oi-coach-workspace
or the live qiqi-personal-memory repo.
"""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
MEM_DIR = SCRIPT_DIR / "memory"
for p in (str(SCRIPT_DIR), str(MEM_DIR)):
    if p not in sys.path:
        sys.path.insert(0, p)

import pipeline as mp
import project as proj
import update_daily_profile as udp
import validate as val

CST = timezone(timedelta(hours=8))


def _write_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def _write_jsonl(path: Path, items: list[dict]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        "".join(json.dumps(x, ensure_ascii=False) + "\n" for x in items),
        encoding="utf-8",
    )


def _make_base_env(root: Path) -> tuple[Path, Path]:
    ws = root / "ws"
    mem = root / "mem"
    (ws / "profile").mkdir(parents=True, exist_ok=True)
    (ws / "training" / "chat_history").mkdir(parents=True, exist_ok=True)
    (mem / "zones" / "oi").mkdir(parents=True, exist_ok=True)
    _write_json(
        ws / "profile" / "capability_snapshot.json",
        {
            "asOfDate": "2026-12-26",
            "totals": {"totalSubmissions": 2891, "solvedUnique": 783},
        },
    )
    (mem / "zones" / "oi" / "observations.jsonl").write_text("", encoding="utf-8")
    (mem / "zones" / "oi" / "decisions.jsonl").write_text("", encoding="utf-8")
    return ws, mem


def _make_chat(
    chat_id: str,
    messages: list[dict],
    *,
    mode: str = "coach",
    sub_mode: str = "gesp8-coach",
    active_prob_key: str = "oilibaitian:1800",
    title: str = "oilibaitian 1800 测试题",
) -> dict:
    return {
        "id": chat_id,
        "mode": mode,
        "subMode": sub_mode,
        "activeProbKey": active_prob_key,
        "title": title,
        "createdAt": "2026-12-20T18:00:00+08:00",
        "updatedAt": "2026-12-20T18:20:00+08:00",
        "messages": messages,
    }


def _make_obs(
    obs_id: str,
    *,
    episode_id: str = "ep-1",
    problem_key: str | None = "oilibaitian:1800",
    problem_family_id: str | None = None,
    concept_id: str = "oi.math.multi_symbol_load",
    kind: str = "friction",
    observed_at: str = "2026-12-20T18:05:00+08:00",
    chat_id: str = "chat-1",
    msg_idx: int = 0,
    msg_hash: str = "sha256:aaaaaaaaaa1111111111",
    norm_status: str = "exact",
    utterance_type: str = "statement",
    leap_type: str | None = None,
    first_by: str = "student",
    attribution: str = "unknown",
    grade: str = "E1",
    assessment_status: str = "provisional",
    polarity: str = "support",
) -> dict:
    return {
        "schemaVersion": 1,
        "observationId": obs_id,
        "episodeId": episode_id,
        "problemFamilyId": problem_family_id,
        "zone": "oi",
        "problemKey": problem_key,
        "conceptId": concept_id,
        "kind": kind,
        "observedAt": observed_at,
        "source": {
            "chatId": chat_id,
            "messageIndex": msg_idx,
            "role": "user",
            "timestamp": observed_at,
            "messageHash": msg_hash,
        },
        "rawQuote": "示例引文",
        "normalizedQuote": None,
        "normalizationStatus": norm_status,
        "utteranceType": utterance_type,
        "leapType": leap_type,
        "firstIntroducedBy": first_by,
        "attribution": attribution,
        "evidenceGrade": grade,
        "assessmentStatus": assessment_status,
        "polarity": polarity,
        "extractorVersion": "1.0",
        "note": None,
        "revokedReason": None,
    }


def _init_udp_workspace(root: Path) -> Path:
    """Minimal workspace for update_daily_profile.py Gate B honesty checks."""
    (root / "profile").mkdir(parents=True, exist_ok=True)
    (root / "training" / "sync_logs").mkdir(parents=True, exist_ok=True)
    (root / "training" / "chat_history").mkdir(parents=True, exist_ok=True)
    (root / "mistakes").mkdir(parents=True, exist_ok=True)
    (root / "courses" / "math_lab").mkdir(parents=True, exist_ok=True)
    for fn in ("student_profile.md", "thinking_profile.md", "habits_and_bugs.md", "skill_matrix.md"):
        (root / "profile" / fn).write_text(
            f"# {fn}\n\n<!-- AUTO-DAILY-SNAPSHOT:START -->\n<!-- AUTO-DAILY-SNAPSHOT:END -->\n",
            encoding="utf-8",
        )
    all_subs = [
        {"date": "2026-12-16", "timestamp": "2026-12-16T18:00:00+08:00", "platform": "信奥李拜天", "pid": "1694", "title": "GESP 2024年9月八级客观卷", "verdict": "WA", "score": 42, "source": "oilibaitian"},
        {"date": "2026-12-17", "timestamp": "2026-12-17T18:00:00+08:00", "platform": "信奥李拜天", "pid": "1702", "title": "GESP 2024年12月八级客观卷", "verdict": "WA", "score": 42, "source": "oilibaitian"},
        {"date": "2026-12-18", "timestamp": "2026-12-18T18:00:00+08:00", "platform": "信奥李拜天", "pid": "1709", "title": "GESP 2025年3月八级客观卷", "verdict": "WA", "score": 42, "source": "oilibaitian"},
        {"date": "2026-12-20", "timestamp": "2026-12-20T18:40:00+08:00", "platform": "信奥李拜天", "pid": "9002", "title": "同题建模测试", "verdict": "WA", "score": 0, "source": "oilibaitian"},
        {"date": "2026-12-20", "timestamp": "2026-12-20T19:00:00+08:00", "platform": "信奥李拜天", "pid": "9002", "title": "同题建模测试", "verdict": "AC", "score": 100, "source": "oilibaitian"},
        {"date": "2026-12-21", "timestamp": "2026-12-21T19:00:00+08:00", "platform": "好吧(cpptrain)", "pid": "9002", "title": "同号镜像测试", "verdict": "AC", "score": 100, "source": "haoba"},
        {"date": "2026-12-20", "timestamp": "2026-12-20T18:00:00+08:00", "platform": "信奥李拜天", "pid": "9005", "title": "无聊天AC题", "verdict": "AC", "score": 100, "source": "oilibaitian"},
        *[
            {"date": "2026-12-20", "timestamp": f"2026-12-20T19:{10+i:02d}:00+08:00", "platform": "信奥李拜天", "pid": "9006", "title": "高提交无聊天题", "verdict": "WA", "score": 0, "source": "oilibaitian"}
            for i in range(7)
        ],
        {"date": "2026-12-20", "timestamp": "2026-12-20T20:00:00+08:00", "platform": "信奥李拜天", "pid": "9006", "title": "高提交无聊天题", "verdict": "AC", "score": 100, "source": "oilibaitian"},
    ]
    solved = [
        {"date": "2026-12-20", "timestamp": "2026-12-20T19:00:00+08:00", "platform": "信奥李拜天", "pid": "9002", "title": "同题建模测试", "attempts": 2, "source": "oilibaitian", "tags": []},
        {"date": "2026-12-21", "timestamp": "2026-12-21T19:00:00+08:00", "platform": "好吧(cpptrain)", "pid": "9002", "title": "同号镜像测试", "attempts": 1, "source": "haoba", "tags": []},
        {"date": "2026-12-20", "timestamp": "2026-12-20T18:00:00+08:00", "platform": "信奥李拜天", "pid": "9005", "title": "无聊天AC题", "attempts": 1, "source": "oilibaitian", "tags": []},
        {"date": "2026-12-20", "timestamp": "2026-12-20T20:00:00+08:00", "platform": "信奥李拜天", "pid": "9006", "title": "高提交无聊天题", "attempts": 8, "source": "oilibaitian", "tags": []},
    ]
    (root / "training" / "sync_logs" / "all_submissions_timeline.json").write_text(json.dumps(all_subs, ensure_ascii=False, indent=2), encoding="utf-8")
    (root / "training" / "sync_logs" / "solved_timeline.json").write_text(json.dumps(solved, ensure_ascii=False, indent=2), encoding="utf-8")
    (root / "training" / "sync_logs" / "atcoder_chenyanxu_history.json").write_text("[]", encoding="utf-8")
    (root / "training" / "sync_logs" / "atcoder_chenyanxu.json").write_text("[]", encoding="utf-8")
    (root / "training" / "sync_logs" / "abc_contests.json").write_text("[]", encoding="utf-8")
    (root / "training" / "sync_logs" / "oilibaitian_uid79_activities.json").write_text("[]", encoding="utf-8")
    return root


class GateAConsistencyTests(unittest.TestCase):
    def test_a01_idempotent_three_runs_zero_duplicates(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            _write_json(
                ws / "training" / "chat_history" / "chat-a1.json",
                _make_chat(
                    "chat-a1",
                    [
                        {"role": "user", "text": "这两个变量下标我弄混了", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "先核对你自己写下的两个编号", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )
            r1 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            r2 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            r3 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertTrue(r1["ok"] and r2["ok"] and r3["ok"])
            self.assertEqual(r1["newObservations"], 1)
            self.assertEqual(r2["newObservations"], 0)
            self.assertEqual(r3["newObservations"], 0)
            obs = proj.load_jsonl(mem / "zones" / "oi" / "observations.jsonl")
            self.assertEqual(len(obs), 1)

    def test_a02_append_only_processes_new_completed_turn(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            chat_path = ws / "training" / "chat_history" / "chat-a2.json"
            msgs = [
                {"role": "user", "text": "这题我没听懂", "ts": "2026-12-20T18:01:00+08:00"},
                {"role": "assistant", "text": "先看小例子", "ts": "2026-12-20T18:02:00+08:00"},
            ]
            _write_json(chat_path, _make_chat("chat-a2", msgs))
            r1 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertEqual(r1["newObservations"], 1)
            # Append incomplete trailing user turn -> ignored until assistant replies
            msgs.append({"role": "user", "text": "我想拍演草纸发给你免打字", "ts": "2026-12-20T18:03:00+08:00"})
            _write_json(chat_path, _make_chat("chat-a2", msgs))
            r2 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertEqual(r2["newObservations"], 0)
            # Complete the turn
            msgs.append({"role": "assistant", "text": "可以，拍完传上来", "ts": "2026-12-20T18:04:00+08:00"})
            _write_json(chat_path, _make_chat("chat-a2", msgs))
            r3 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertEqual(r3["newObservations"], 1)
            obs = proj.load_jsonl(mem / "zones" / "oi" / "observations.jsonl")
            # Original friction NOT duplicated or revoked
            self.assertEqual(len([o for o in obs if o["assessmentStatus"] != "revoked"]), 2)
            self.assertEqual(len([o for o in obs if o["kind"] == "friction"]), 1)
            self.assertEqual(len([o for o in obs if o["kind"] == "preference"]), 1)

    def test_a03_historical_edit_invalidates_old_observation(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            chat_path = ws / "training" / "chat_history" / "chat-a3.json"
            _write_json(
                chat_path,
                _make_chat(
                    "chat-a3",
                    [
                        {"role": "user", "text": "我还是没听懂这个关系", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "我们看小例子", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )
            mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            # Edit historical message text
            _write_json(
                chat_path,
                _make_chat(
                    "chat-a3",
                    [
                        {"role": "user", "text": "我想拍演草纸发过来", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "可以", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )
            r2 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertEqual(r2["invalidatedChats"], 1)
            obs = proj.load_jsonl(mem / "zones" / "oi" / "observations.jsonl")
            revoked = [o for o in obs if o["assessmentStatus"] == "revoked"]
            self.assertTrue(any(o.get("revokedReason") == "source_edited" for o in revoked))
            active = [o for o in obs if o["assessmentStatus"] != "revoked"]
            self.assertTrue(all(o["kind"] == "preference" for o in active))
            # Also verify same-type historical edit (friction -> friction) replaces cleanly instead of being swallowed
            _write_json(
                chat_path,
                _make_chat(
                    "chat-a3",
                    [
                        {"role": "user", "text": "这两个变量下标弄混了", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "核对编号", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )
            mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            _write_json(
                chat_path,
                _make_chat(
                    "chat-a3",
                    [
                        {"role": "user", "text": "我懒得写草稿不想画图", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "先画小图", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )
            mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            obs_final = proj.load_jsonl(mem / "zones" / "oi" / "observations.jsonl")
            active_final = [o for o in obs_final if o["assessmentStatus"] != "revoked"]
            self.assertEqual(len(active_final), 1)
            self.assertEqual(active_final[0]["conceptId"], "oi.habit.scratch_before_submit")

    def test_a04_source_deletion_revokes_observations(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            chat_path = ws / "training" / "chat_history" / "chat-a4.json"
            _write_json(
                chat_path,
                _make_chat(
                    "chat-a4",
                    [
                        {"role": "user", "text": "变量和单位我又弄混了", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "先核对你的变量表", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )
            mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            chat_path.unlink()
            r2 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertTrue(r2["ok"])
            obs = proj.load_jsonl(mem / "zones" / "oi" / "observations.jsonl")
            self.assertEqual(obs[0]["assessmentStatus"], "revoked")
            self.assertEqual(obs[0]["revokedReason"], "source_deleted")
            derived = json.loads((mem / "zones" / "oi" / "derived_state.json").read_text(encoding="utf-8"))
            self.assertEqual(derived["concepts"], [])

    def test_a05_llm_timeout_leaves_pending_retry(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            _write_json(
                ws / "training" / "chat_history" / "chat-a5.json",
                _make_chat(
                    "chat-a5",
                    [
                        {"role": "user", "text": "这一步还是有点晕", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "没关系", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )

            def fail_hook(_payload: dict) -> list[dict]:
                raise TimeoutError("simulated llm timeout")

            r1 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26", llm_hook=fail_hook)
            self.assertEqual(r1["status"], "partial_pending_retry")
            self.assertEqual(r1["pendingRetryChats"], 1)
            cursor = json.loads((mem / "zones" / "oi" / "cursor.json").read_text(encoding="utf-8"))
            self.assertEqual(cursor["sources"]["chat-a5"]["status"], "pending_retry")
            # Retry succeeds and recovers the source without swallowing it
            r2 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26", llm_hook=None)
            self.assertEqual(r2["status"], "ok")
            self.assertEqual(r2["newObservations"], 1)

    def test_a06_parent_reject_never_revives(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            _write_json(
                ws / "training" / "chat_history" / "chat-a6.json",
                _make_chat(
                    "chat-a6",
                    [
                        {"role": "user", "text": "下标我弄混了", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "核对编号", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )
            mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            obs = proj.load_jsonl(mem / "zones" / "oi" / "observations.jsonl")
            self.assertEqual(len(obs), 1)
            mhash = obs[0]["source"]["messageHash"]
            oid = obs[0]["observationId"]
            # Parent rejects it
            _write_jsonl(
                mem / "zones" / "oi" / "decisions.jsonl",
                [
                    {
                        "schemaVersion": 1,
                        "decisionId": "dec-rej-1",
                        "targetId": oid,
                        "action": "reject",
                        "reasonCode": "PARENT_DISAGREES",
                        "decidedAt": "2026-12-21T10:00:00+08:00",
                        "supersedes": None,
                        "targetMessageHash": mhash,
                    }
                ],
            )
            # Even if observations file gets a fresh clone with same messageHash, it stays rejected
            obs2 = _make_obs("obs-reextracted-clone", msg_hash=mhash, concept_id="oi.math.symbol_role_confusion")
            _write_jsonl(mem / "zones" / "oi" / "observations.jsonl", [obs[0], obs2])
            r2 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertEqual(r2["derivedConcepts"], 0)
            self.assertEqual(r2["rejectedHashCount"], 1)

    def test_a07_numbers_come_from_snapshot_not_stale_markdown(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            (ws / "profile" / "thinking_profile.md").write_text("历史旧数据：共 999 次提交\n", encoding="utf-8")
            _write_json(
                ws / "profile" / "capability_snapshot.json",
                {"asOfDate": "2026-12-27", "totals": {"totalSubmissions": 3001, "solvedUnique": 790}},
            )
            res = mp.run_pipeline(ws, mem, shadow=True, as_of="2026-12-27")
            self.assertEqual(res["sourceRevision"], "snap:2026-12-27:3001")
            self.assertEqual(res["snapshotAsOf"], "2026-12-27")

    def test_a08_dirty_git_bundle_skipped_not_overwritten(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            bundle_path = ws / "profile" / "memory_bundle.json"
            original_content = '{"keep":"dirty_local_edit"}\n'
            bundle_path.write_text(original_content, encoding="utf-8")
            subprocess.run(["git", "-C", str(ws), "init", "-q"], check=True)
            subprocess.run(["git", "-C", str(ws), "config", "user.email", "t@t.local"], check=True)
            subprocess.run(["git", "-C", str(ws), "config", "user.name", "t"], check=True)
            subprocess.run(["git", "-C", str(ws), "add", "profile/memory_bundle.json"], check=True)
            subprocess.run(["git", "-C", str(ws), "commit", "-q", "-m", "init"], check=True)
            # Dirty the tracked file
            bundle_path.write_text('{"keep":"uncommitted_change"}\n', encoding="utf-8")
            res = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertFalse(res["ok"])
            self.assertEqual(res["status"], "skipped_dirty")
            self.assertEqual(bundle_path.read_text(encoding="utf-8"), '{"keep":"uncommitted_change"}\n')

    def test_a09_publish_failure_reports_error_and_keeps_cursor_retryable(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            _write_json(
                ws / "training" / "chat_history" / "chat-a9.json",
                _make_chat(
                    "chat-a9",
                    [
                        {"role": "user", "text": "这题还是没听懂", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "看小例子", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )
            r_fail = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26", force_publish_fail=True)
            self.assertFalse(r_fail["ok"])
            self.assertEqual(r_fail["status"], "publish_failed")
            # Cursor must NOT have committed on failed publish
            self.assertFalse((mem / "zones" / "oi" / "cursor.json").exists())
            # Retry succeeds
            r_ok = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertTrue(r_ok["ok"])
            self.assertTrue((mem / "zones" / "oi" / "cursor.json").exists())

    def test_a10_rebuild_derived_state_after_cache_clear_matches_semantically(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            obs = [
                _make_obs("obs-1", episode_id="ep-1", problem_key="oilibaitian:1800", msg_hash="sha256:111111111111"),
                _make_obs("obs-2", episode_id="ep-2", problem_key="oilibaitian:1801", msg_hash="sha256:222222222222"),
            ]
            _write_jsonl(mem / "zones" / "oi" / "observations.jsonl", obs)
            r1 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            d1 = json.loads((mem / "zones" / "oi" / "derived_state.json").read_text(encoding="utf-8"))
            b1 = json.loads((ws / "profile" / "memory_bundle.json").read_text(encoding="utf-8"))
            # Delete derived cache & cursor
            (mem / "zones" / "oi" / "derived_state.json").unlink()
            (mem / "zones" / "oi" / "cursor.json").unlink()
            r2 = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            d2 = json.loads((mem / "zones" / "oi" / "derived_state.json").read_text(encoding="utf-8"))
            b2 = json.loads((ws / "profile" / "memory_bundle.json").read_text(encoding="utf-8"))
            self.assertTrue(r1["ok"] and r2["ok"])
            self.assertEqual(d1, d2)
            self.assertEqual(b1["actions"], b2["actions"])
            self.assertEqual(b1["generationId"], b2["generationId"])


class GateBEducationalHonestyTests(unittest.TestCase):
    def test_b01_ac_without_chat_marked_unverified(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = _init_udp_workspace(Path(td))
            udp.update_workspace_profile(root, as_of_date="2026-12-23")
            snap = json.loads((root / "profile" / "capability_snapshot.json").read_text(encoding="utf-8"))
            by_pk = {(it["platformKey"], it["pid"]): it for it in snap["recent14dAcBreakdown"]["items"]}
            self.assertEqual(by_pk[("oilibaitian", "9005")]["classification"], "unverified")

    def test_b02_many_failures_without_chat_do_not_label_l3_or_l4(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = _init_udp_workspace(Path(td))
            udp.update_workspace_profile(root, as_of_date="2026-12-23")
            snap = json.loads((root / "profile" / "capability_snapshot.json").read_text(encoding="utf-8"))
            by_pk = {(it["platformKey"], it["pid"]): it for it in snap["recent14dAcBreakdown"]["items"]}
            it9006 = by_pk[("oilibaitian", "9006")]
            self.assertEqual(it9006["classification"], "unverified")
            self.assertNotIn(it9006.get("evidenceLevel"), ("L3", "L4"))
            # Still eligible for risk screening (retest flagged)
            self.assertTrue(it9006["needsDelayedRetest"])

    def test_b03_coach_first_leap_student_repeat_not_independent(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            _write_json(
                ws / "training" / "chat_history" / "chat-b3.json",
                _make_chat(
                    "chat-b3",
                    [
                        {"role": "assistant", "text": "我们可以从终点倒推看看哪些点必经", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "user", "text": "我就是想从终点倒推来算", "ts": "2026-12-20T18:02:00+08:00"},
                        {"role": "assistant", "text": "好，我们接着算", "ts": "2026-12-20T18:03:00+08:00"},
                    ],
                ),
            )
            mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            obs = proj.load_jsonl(mem / "zones" / "oi" / "observations.jsonl")
            bt = [o for o in obs if o["kind"] == "breakthrough"]
            self.assertEqual(len(bt), 1)
            self.assertEqual(bt[0]["firstIntroducedBy"], "coach")
            self.assertEqual(bt[0]["attribution"], "guided")
            self.assertNotEqual(bt[0]["polarity"], "contradict")

    def test_b04_ack_only_never_promotes(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            _write_json(
                ws / "training" / "chat_history" / "chat-b4.json",
                _make_chat(
                    "chat-b4",
                    [
                        {"role": "user", "text": "✅ 这步听懂了，继续", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "好的", "ts": "2026-12-20T18:02:00+08:00"},
                        {"role": "user", "text": "对对对", "ts": "2026-12-20T18:03:00+08:00"},
                        {"role": "assistant", "text": "继续", "ts": "2026-12-20T18:04:00+08:00"},
                    ],
                ),
            )
            res = mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            self.assertEqual(res["newObservations"], 0)
            self.assertEqual(res["derivedConcepts"], 0)

    def test_b05_ambiguous_asr_never_produces_verified_conclusion(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ws, mem = _make_base_env(Path(td))
            _write_json(
                ws / "training" / "chat_history" / "chat-b5.json",
                _make_chat(
                    "chat-b5",
                    [
                        {"role": "user", "text": "贝增", "ts": "2026-12-20T18:01:00+08:00"},
                        {"role": "assistant", "text": "你是指倍增吗？", "ts": "2026-12-20T18:02:00+08:00"},
                    ],
                ),
            )
            mp.run_pipeline(ws, mem, shadow=False, as_of="2026-12-26")
            obs = proj.load_jsonl(mem / "zones" / "oi" / "observations.jsonl")
            self.assertEqual(len(obs), 1)
            self.assertEqual(obs[0]["normalizationStatus"], "ambiguous")
            self.assertEqual(obs[0]["assessmentStatus"], "provisional")
            derived = json.loads((mem / "zones" / "oi" / "derived_state.json").read_text(encoding="utf-8"))
            self.assertEqual(derived["concepts"][0]["status"], "candidate")
            self.assertFalse(derived["concepts"][0]["eligibleForProjection"])

    def test_b06_oral_and_legacy_untracked_parent_verified_do_not_clear_coding_retest(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = _init_udp_workspace(Path(td))
            _write_json(
                root / "training" / "quiz_progress.json",
                {
                    "independenceAudits": {"oilibaitian:9002": {"level": "L3", "note": "教练代切目标"}},
                    "retestRecords": {
                        # oral with track=oral and parent_verified MUST NOT clear coding rewrite
                        "oilibaitian-9002-oral": {
                            "status": "passed",
                            "evidence": "parent_verified",
                            "track": "oral",
                            "ts": "2026-12-21T20:00:00+08:00",
                        },
                        # legacy parent_verified WITHOUT track MUST NOT silently clear coding rewrite
                        "oilibaitian-9002": {
                            "status": "passed",
                            "evidence": "parent_verified",
                            "ts": "2026-12-22T10:00:00+08:00",
                        },
                    },
                },
            )
            udp.update_workspace_profile(root, as_of_date="2026-12-23")
            snap = json.loads((root / "profile" / "capability_snapshot.json").read_text(encoding="utf-8"))
            by_pk = {(it["platformKey"], it["pid"]): it for it in snap["recent14dAcBreakdown"]["items"]}
            oi9002 = by_pk[("oilibaitian", "9002")]
            self.assertTrue(oi9002["subsequentRetest"]["oral"]["passed"])
            self.assertFalse(oi9002["subsequentRetest"]["codingRewrite"]["passed"])
            self.assertTrue(oi9002["needsDelayedRetest"])

    def test_b07_objective_score_42_does_not_prove_coding_independence(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = _init_udp_workspace(Path(td))
            udp.update_workspace_profile(root, as_of_date="2026-12-23")
            snap = json.loads((root / "profile" / "capability_snapshot.json").read_text(encoding="utf-8"))
            by_pk = {(it["platformKey"], it["pid"]): it for it in snap["recent14dAcBreakdown"]["items"]}
            self.assertEqual(snap["gesp8Readiness"]["objRecent3Avg50"], 42.0)
            self.assertEqual(by_pk[("oilibaitian", "9005")]["classification"], "unverified")

    def test_b08_same_problem_across_dates_counts_once(self) -> None:
        obs = [
            _make_obs("obs-d1", episode_id="ep-d1", problem_key="oilibaitian:1800", observed_at="2026-12-19T18:00:00+08:00", msg_hash="sha256:aaa111111111"),
            _make_obs("obs-d2", episode_id="ep-d2", problem_key="oilibaitian:1800", observed_at="2026-12-20T18:00:00+08:00", msg_hash="sha256:bbb222222222"),
        ]
        derived, _ = proj.rebuild_derived_state(obs, [])
        c = derived["concepts"][0]
        self.assertEqual(c["supportEpisodeCount"], 1)
        self.assertEqual(c["status"], "candidate")
        self.assertFalse(c["eligibleForProjection"])

    def test_b09_cross_platform_mirror_same_family_counts_once(self) -> None:
        obs = [
            _make_obs("obs-m1", episode_id="ep-m1", problem_key="oilibaitian:1800", problem_family_id="fam-tower", msg_hash="sha256:ccc111111111"),
            _make_obs("obs-m2", episode_id="ep-m2", problem_key="haoba:5383", problem_family_id="fam-tower", msg_hash="sha256:ddd222222222"),
        ]
        derived, _ = proj.rebuild_derived_state(obs, [])
        c = derived["concepts"][0]
        self.assertEqual(c["supportEpisodeCount"], 1)
        self.assertEqual(c["status"], "candidate")

    def test_b10_subsequent_coding_retest_preserves_first_ac_level(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = _init_udp_workspace(Path(td))
            _write_json(
                root / "training" / "quiz_progress.json",
                {
                    "independenceAudits": {"oilibaitian:9002": {"level": "L3", "note": "教练代切目标"}},
                    "retestRecords": {
                        "oilibaitian-9002-code": {
                            "status": "passed",
                            "evidence": "parent_verified",
                            "track": "coding",
                            "ts": "2026-12-22T20:00:00+08:00",
                        },
                    },
                },
            )
            udp.update_workspace_profile(root, as_of_date="2026-12-23")
            snap = json.loads((root / "profile" / "capability_snapshot.json").read_text(encoding="utf-8"))
            by_pk = {(it["platformKey"], it["pid"]): it for it in snap["recent14dAcBreakdown"]["items"]}
            oi9002 = by_pk[("oilibaitian", "9002")]
            self.assertEqual(oi9002["evidenceLevel"], "L3")
            self.assertEqual(oi9002["classification"], "heavy_guided")
            self.assertTrue(oi9002["subsequentRetest"]["codingRewrite"]["passed"])
            self.assertFalse(oi9002["needsDelayedRetest"])

    def test_b11_validator_blocks_honesty_contradictions(self) -> None:
        # Ambiguous cannot be verified
        ok1, _ = val.validate_observation(_make_obs("bad1", norm_status="ambiguous", assessment_status="verified"))
        self.assertFalse(ok1)
        # Ack-only cannot be breakthrough
        ok2, _ = val.validate_observation(_make_obs("bad2", utterance_type="ack_only", kind="breakthrough"))
        self.assertFalse(ok2)
        # Coach-introduced cannot be independent
        ok3, _ = val.validate_observation(_make_obs("bad3", first_by="coach", attribution="independent"))
        self.assertFalse(ok3)
        # Bare PID without platform prefix rejected
        ok4, _ = val.validate_observation(_make_obs("bad4", problem_key="1800"))
        self.assertFalse(ok4)


if __name__ == "__main__":
    suite = unittest.defaultTestLoader.loadTestsFromModule(sys.modules[__name__])
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    raise SystemExit(0 if result.wasSuccessful() else 1)
