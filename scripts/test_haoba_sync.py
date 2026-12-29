"""离线验证历史活动受限时的快照保护。运行 python3 -B scripts/test_haoba_sync.py。"""

import argparse
import contextlib
from datetime import datetime, timedelta, timezone
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from urllib.error import HTTPError

if __package__:
    from . import fetch_haoba as fh
else:
    import fetch_haoba as fh


class FakeClient:
    uid = 10
    uname = "test"

    def __init__(self):
        self.profile_uid = self.uid
        self.old = {"docId": "old", "rule": "course"}
        self.docs = [self.old, {"docId": "active", "rule": "course"}]
        self.errors = {}
        self.public = []

    def get_json(self, path):
        domain = path.split("/")[2]
        if "/user/" in path:
            docs = self.docs if domain == "a" else [self.old]
            return {"udoc": {"_id": self.profile_uid}, "tdocs": docs}
        if "/record?" in path:
            if "tid=" not in path:
                return {"rdocs": self.public}
            return {"rdocs": [{"_id": f"new-{domain}", "pid": 1, "status": 1, "score": 100,
                               "contest": "active" if domain == "a" else "old"}]}
        if domain == "a" and path.endswith("/old"):
            kind = path.split("/")[3]
            error = self.errors.get(kind, 403)
            if isinstance(error, Exception):
                raise error
            raise HTTPError(path, error, "blocked", {}, None)
        return {"tdoc": {"title": f"live-{domain}", "pids": [1]}, "pdict": {"1": {"title": "new"}}}


class ArchiveTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        root = Path(temp.name)
        paths = patch.multiple(fh, SYNC_DIR=root, PENDING_DIR=root / "pending")
        paths.start()
        self.addCleanup(paths.stop)
        self.args = argparse.Namespace(uid=10, domains="a", days=60, delay=0)
        self.client = FakeClient()
        self.acts = root / "haoba_uid10_activities.json"
        self.records = root / "haoba_uid10_records.json"
        self.summary = root / "haoba_uid10_summary.md"
        self.archive = {
            "domain": "a", "tid": "old", "kind": "course", "title": "archive",
            "endAt": "2020-01-01T10:00:00Z", "dateSort": "2019-12-23T09:00:00Z",
            "problems": [{"pid": "2", "title": "older", "submissions": 1, "bestScore": 20}],
        }
        self.submission = {"_id": "previous", "_domain": "a", "pid": 2, "contest": "old",
                           "status": 2, "score": 20, "judgeAt": self.archive["dateSort"]}
        self.records.write_text(json.dumps([self.submission]), encoding="utf-8")

    def check_sync(self, expected, *, seed=True):
        if seed:
            self.acts.write_text(json.dumps([self.archive]), encoding="utf-8")
        baseline = (self.acts.read_bytes(), self.records.read_bytes())
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            result = fh.run_sync(self.args, self.client)
        self.assertEqual(result, expected, output.getvalue())
        if expected:
            self.assertEqual((self.acts.read_bytes(), self.records.read_bytes()), baseline)
            self.assertFalse(self.summary.exists())

    def test_preserve_403_archive_and_import_live_submissions(self):
        # 同一个 tid 在不同域表示不同活动，不能共用标题或权限状态。
        self.args.domains = "a,b"
        self.check_sync(0)
        activities = {(a["domain"], a["tid"]): a for a in json.loads(self.acts.read_bytes())}
        self.assertEqual(activities["a", "old"], self.archive)
        self.assertEqual(activities["b", "old"]["title"], "live-b")
        self.assertEqual(activities["a", "active"]["problems"][0]["bestStatus"], "AC")
        rows = {r["_id"]: r for r in json.loads(self.records.read_bytes())}
        self.assertEqual(rows["previous"], self.submission)
        self.assertEqual(rows["new-a"]["score"], 100)
        report = self.summary.read_text(encoding="utf-8")
        self.assertIn("历史数据受限", report)
        self.assertIn("已提交但未满分题目（共 0 题", report)
        self.assertIn("older | 20 | `WA` | archive |", report)
        self.check_sync(0, seed=False)
        self.assertEqual(len(json.loads(self.records.read_bytes())), 3)

    def test_incomplete_public_record_keeps_association(self):
        self.client.public = [{"_id": "previous", "pid": 2, "status": 1, "score": 100}]
        self.check_sync(0)
        rows = {r["_id"]: r for r in json.loads(self.records.read_bytes())}
        self.assertEqual(rows["previous"]["contest"], "old")
        self.assertEqual(rows["previous"]["score"], 100)

    def test_conflicting_public_record_blocks_update(self):
        self.client.public = [{"_id": "previous", "pid": 7}]
        self.check_sync(2)

    def test_strict_cutoff(self):
        now = datetime(2026, 1, 1, tzinfo=timezone.utc)
        cutoff = now - timedelta(days=180)
        self.assertFalse(fh._closed_archive({"endAt": cutoff.isoformat()}, {}, now))
        self.assertTrue(fh._closed_archive({"endAt": (cutoff - timedelta(seconds=1)).isoformat()}, {}, now))

    def test_no_fallback_for_missing_invalid_or_recent_dates(self):
        for stamp in [None, "", "invalid", "2019-01-01", datetime.now(timezone.utc).isoformat()]:
            with self.subTest(stamp=stamp):
                self.archive["endAt"] = stamp
                self.check_sync(2)

    def test_reopened_or_recently_active(self):
        stamp = datetime.now(timezone.utc).isoformat()
        self.client.old["endAt"] = stamp
        self.check_sync(2)
        del self.client.old["endAt"]
        self.archive["dateSort"] = stamp
        self.check_sync(2)

    def test_account_mismatch(self):
        self.client.uid = 42
        self.check_sync(2)
        self.client.uid = 10
        self.client.profile_uid = 42
        self.check_sync(2)

    def test_mixed_403_and_network_failure(self):
        for error in [401, 429, 500, TimeoutError()]:
            with self.subTest(error=error):
                self.client.errors["homework"] = error
                self.check_sync(2)

    def test_no_readable_activity_in_domain(self):
        self.args.domains = "a,b"
        self.client.docs = [self.client.old]
        self.check_sync(2)

    def test_fresh_count_drop_is_not_masked_by_archive(self):
        self.records.write_text(json.dumps([dict(self.submission, _id=str(i)) for i in range(10)]), encoding="utf-8")
        self.check_sync(3)
        staged = json.loads((fh.PENDING_DIR / "haoba_uid10_pending_verify.json").read_bytes())
        self.assertEqual(staged["fresh"], {"records": 1, "activities": 1})


if __name__ == "__main__":
    unittest.main()
