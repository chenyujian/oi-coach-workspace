#!/usr/bin/env python3
"""
Read-only patrol & OKR digest script for the Orca OI OKR Bot.

Strictly read-only (never mutates workspace or memory repo).
Usage:
  python3 scripts/oi_bot_patrol.py --mode daily
  python3 scripts/oi_bot_patrol.py --mode weekly
  python3 scripts/oi_bot_patrol.py --mode daily --json
"""

from __future__ import annotations

import argparse
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

CST = timezone(timedelta(hours=8))
REPO_ROOT = Path(__file__).resolve().parent.parent
MEMORY_ROOT = REPO_ROOT.parent / "qiqi-personal-memory"


def _load_json(path: Path, default: Any = None) -> Any:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def _today_cst() -> str:
    return datetime.now(CST).strftime("%Y-%m-%d")


def _collect_feedback(now: datetime) -> dict[str, Any]:
    doc = _load_json(REPO_ROOT / "training" / "student_feedback.json", {})
    items = doc.get("items") if isinstance(doc, dict) and isinstance(doc.get("items"), list) else []
    cutoff = now - timedelta(days=30)
    new_items: list[dict[str, Any]] = []
    still_open: list[dict[str, Any]] = []
    resolved_30d = 0

    for it in items:
        if not isinstance(it, dict):
            continue
        st = str(it.get("status") or "")
        vers = it.get("verifications") if isinstance(it.get("verifications"), list) else []
        last_v = vers[-1] if vers and isinstance(vers[-1], dict) else None
        if st == "new":
            new_items.append({
                "id": it.get("id"),
                "ts": it.get("ts"),
                "version": it.get("version"),
                "pageTab": it.get("pageTab"),
                "activeTitle": it.get("activeTitle"),
                "text": it.get("text"),
            })
        if last_v:
            try:
                v_dt = datetime.fromisoformat(str(last_v.get("ts") or "").replace("Z", "+00:00"))
            except ValueError:
                v_dt = None
            if v_dt is None or v_dt >= cutoff:
                if last_v.get("result") == "still_open":
                    still_open.append({
                        "id": it.get("id"),
                        "version": last_v.get("version"),
                        "verifiedAt": last_v.get("ts"),
                        "text": it.get("text"),
                    })
                elif last_v.get("result") == "resolved":
                    resolved_30d += 1

    return {
        "total": len(items),
        "newCount": len(new_items),
        "stillOpenCount": len(still_open),
        "resolved30dCount": resolved_30d,
        "newItems": new_items,
        "stillOpenItems": still_open,
    }


def _collect_today_chats(today: str) -> list[dict[str, Any]]:
    chat_dir = REPO_ROOT / "training" / "chat_history"
    if not chat_dir.is_dir():
        return []
    out: list[dict[str, Any]] = []
    for p in sorted(chat_dir.glob(f"{today}-*.json")):
        rec = _load_json(p, {})
        if not isinstance(rec, dict) or rec.get("mode") == "parent":
            continue
        msgs = rec.get("messages") if isinstance(rec.get("messages"), list) else []
        user_turns = sum(1 for m in msgs if isinstance(m, dict) and m.get("role") == "user")
        out.append({
            "id": rec.get("id") or p.stem,
            "title": rec.get("title") or p.stem,
            "subMode": rec.get("subMode") or "coach",
            "userTurns": user_turns,
            "pending": bool(rec.get("pending")),
            "updatedAt": rec.get("updatedAt") or rec.get("createdAt") or "",
        })
    return out


def _collect_missing_plan_caches() -> list[dict[str, str]]:
    plan_doc = _load_json(REPO_ROOT / "profile" / "daily_plan.json", {})
    plans = plan_doc.get("plans") if isinstance(plan_doc, dict) and isinstance(plan_doc.get("plans"), list) else []
    cache_dir = REPO_ROOT / "training" / "problem_cache"
    existing = {p.name.lower() for p in cache_dir.glob("*.json")} if cache_dir.is_dir() else set()
    missing: list[dict[str, str]] = []
    seen: set[tuple[str, str]] = set()
    # Inspect the latest 2 plans
    for plan in sorted(plans, key=lambda x: str(x.get("date") or ""), reverse=True)[:2]:
        for item in plan.get("items") or []:
            chk = item.get("check") if isinstance(item, dict) else None
            if not isinstance(chk, dict) or chk.get("type") != "oj_ac":
                continue
            pid = str(chk.get("pid") or "").strip().lower()
            plat_raw = str(chk.get("platform") or "").lower()
            if not pid:
                continue
            if "好吧" in plat_raw or "haoba" in plat_raw:
                prefix = "haoba"
            elif "atcoder" in plat_raw:
                prefix = "atcoder"
            elif "洛谷" in plat_raw or "luogu" in plat_raw:
                prefix = "luogu"
            else:
                prefix = "oilibaitian"
            key = (prefix, pid)
            if key in seen:
                continue
            seen.add(key)
            if f"{prefix}_{pid}.json" not in existing:
                missing.append({
                    "planDate": str(plan.get("date") or ""),
                    "platform": prefix,
                    "pid": pid,
                    "title": str(item.get("title") or pid),
                })
    return missing


def _collect_sync_health() -> dict[str, Any]:
    state = _load_json(REPO_ROOT / ".dsh" / "cache" / "oj_auto_sync_state.json", {})
    if not isinstance(state, dict) or not state:
        return {"available": False}
    return {
        "available": True,
        "updatedAt": state.get("updatedAt"),
        "status": state.get("status"),
        "failedPlatforms": state.get("failedPlatforms") or [],
        "skippedPlatforms": state.get("skippedPlatforms") or [],
    }


def _collect_memory_status() -> dict[str, Any]:
    st_path = MEMORY_ROOT / ".local" / "status.json"
    if not st_path.is_file():
        return {"available": False}
    st = _load_json(st_path, {})
    return {
        "available": True,
        "ok": st.get("ok"),
        "at": st.get("at"),
        "chats": st.get("chats"),
        "reviewPending": st.get("review"),
        "exported": st.get("exported"),
    }


def build_report(mode: str) -> dict[str, Any]:
    now = datetime.now(CST)
    today = _today_cst()
    snap = _load_json(REPO_ROOT / "profile" / "capability_snapshot.json", {}) or {}
    w7 = snap.get("window7d") or {}
    w30 = snap.get("window30d") or {}
    ac14 = (snap.get("recent14dAcBreakdown") or {}).get("counts") or {}
    pending_retests = snap.get("pendingCodingRetests") or []
    due_retests = [x for x in pending_retests if isinstance(x, dict) and str(x.get("dueDate") or "") <= today]

    return {
        "generatedAt": now.isoformat(timespec="seconds"),
        "mode": mode,
        "today": today,
        "snapshotAsOf": snap.get("asOfDate"),
        "totals": snap.get("totals") or {},
        "atcoder": snap.get("atcoder") or {},
        "kr1_retests": {
            "pendingTotal": len(pending_retests),
            "dueNowCount": len(due_retests),
            "codingRetestPassed14d": ac14.get("coding_retest_passed", 0),
            "confirmedIndependent14d": ac14.get("confirmed_independent", 0),
            "heavyGuided14d": ac14.get("heavy_guided", 0),
            "nextDue": [
                {"platform": x.get("platformKey"), "pid": x.get("pid"), "title": x.get("title"), "dueDate": x.get("dueDate")}
                for x in due_retests[:5]
            ],
        },
        "kr2_habits": {
            "window7d": {
                "firstAc": w7.get("progFirstAcCount"),
                "firstTryRate": w7.get("firstTryAcRate"),
                "runawayRate": w7.get("runawayRate"),
                "re": w7.get("reCount"),
                "tle": w7.get("tleCount"),
                "ce": w7.get("ceCount"),
            },
            "window30d": {
                "firstAc": w30.get("progFirstAcCount"),
                "firstTryRate": w30.get("firstTryAcRate"),
                "runawayRate": w30.get("runawayRate"),
                "re": w30.get("reCount"),
                "tle": w30.get("tleCount"),
                "ce": w30.get("ceCount"),
            },
        },
        "kr3_feedback": _collect_feedback(now),
        "todayChats": _collect_today_chats(today),
        "missingPlanCaches": _collect_missing_plan_caches(),
        "syncHealth": _collect_sync_health(),
        "personalMemory": _collect_memory_status(),
    }


def render_markdown(rep: dict[str, Any]) -> str:
    lines: list[str] = []
    title = "每周 OKR 复盘与规划底稿" if rep["mode"] == "weekly" else "每日晚间巡检简报"
    lines.append(f"# OI 教练室 Bot · {title}（{rep['today']}）")
    lines.append("")
    lines.append(f"- 快照日期：`{rep['snapshotAsOf']}`｜四平台去重 AC：`{rep['totals'].get('deduplicatedAc', '-')}`｜AtCoder Rating：`{rep['atcoder'].get('atcoderRating', '-')}`")

    sh = rep["syncHealth"]
    if sh.get("available"):
        failed = ", ".join(sh.get("failedPlatforms") or []) or "无"
        lines.append(f"- 同步健康：`{sh.get('status')}`（更新于 `{sh.get('updatedAt')}`｜失败平台：{failed}）")

    kr1 = rep["kr1_retests"]
    lines.append("")
    lines.append("## 1. KR1 · 独立重写破零进度")
    lines.append(
        f"- 近 14 天空白重写通过：**{kr1['codingRetestPassed14d']}**｜"
        f"已核验 L1 独立：**{kr1['confirmedIndependent14d']}**｜"
        f"多轮引导待验证：**{kr1['heavyGuided14d']}**"
    )
    lines.append(f"- 当前待重写池：**{kr1['pendingTotal']}** 题（已到期 **{kr1['dueNowCount']}** 题）")
    for it in kr1["nextDue"]:
        lines.append(f"  - `{it['platform']} #{it['pid']}` {it['title']}（到期 `{it['dueDate']}`）")

    kr2 = rep["kr2_habits"]
    w7, w30 = kr2["window7d"], kr2["window30d"]
    lines.append("")
    lines.append("## 2. KR2 · 编程实现与习惯收敛")
    lines.append(
        f"- 近 7 天：新过 {w7.get('firstAc')} 题｜1A 率 {w7.get('firstTryRate')}%｜失控连交 {w7.get('runawayRate')}%｜"
        f"RE {w7.get('re')} / TLE {w7.get('tle')} / CE {w7.get('ce')}"
    )
    lines.append(
        f"- 近 30 天：新过 {w30.get('firstAc')} 题｜1A 率 {w30.get('firstTryRate')}%｜失控连交 {w30.get('runawayRate')}%｜"
        f"RE {w30.get('re')} / TLE {w30.get('tle')} / CE {w30.get('ce')}"
    )

    fb = rep["kr3_feedback"]
    lines.append("")
    lines.append("## 3. KR3 · 孩子新反馈与复验状态")
    lines.append(
        f"- 未处理新建议：**{fb['newCount']}** 条｜复验「还有问题」：**{fb['stillOpenCount']}** 条｜"
        f"近 30 天确认「解决了」：**{fb['resolved30dCount']}** 条"
    )
    for it in fb["newItems"]:
        lines.append(f"  - [NEW] `{it['id']}` (v{it.get('version') or '?'}) {it.get('text')}")
    for it in fb["stillOpenItems"]:
        lines.append(f"  - [STILL_OPEN] `{it['id']}` (v{it.get('version') or '?'}) {it.get('text')}")

    lines.append("")
    lines.append("## 4. 今日会话与题面缓存检查")
    if rep["todayChats"]:
        for c in rep["todayChats"]:
            lines.append(f"- 对话 `{c['id']}`（{c['subMode']}，{c['userTurns']} 轮）：{c['title']}")
    else:
        lines.append("- 今日暂无同步到 Mac 的新教练室会话。")

    if rep["missingPlanCaches"]:
        lines.append("- ⚠️ 任务单中尚未预缓存题面的编程题：")
        for m in rep["missingPlanCaches"]:
            lines.append(f"  - `{m['platform']} #{m['pid']}` {m['title']}（计划日 `{m['planDate']}`）")
    else:
        lines.append("- 任务单编程题面缓存齐备。")

    mem = rep["personalMemory"]
    if mem.get("available"):
        lines.append("")
        lines.append("## 5. 个人记忆仓状态（Mac 私有）")
        lines.append(
            f"- 最近刷新：`{mem.get('at')}`（ok={mem.get('ok')}）｜待家长判断：**{mem.get('reviewPending')}** 项｜已导出：`{mem.get('exported')}`"
        )

    return "\n".join(lines) + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description="Read-only patrol & OKR digest for Orca OI OKR Bot")
    parser.add_argument("--mode", choices=["daily", "weekly"], default="daily")
    parser.add_argument("--json", action="store_true", help="Emit JSON instead of Markdown")
    args = parser.parse_args()
    rep = build_report(args.mode)
    if args.json:
        print(json.dumps(rep, ensure_ascii=False, indent=2))
    else:
        print(render_markdown(rep))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
