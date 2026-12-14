#!/usr/bin/env python3
"""
零依赖拉取 AtCoder 公开提交记录与官方实时赛绩：
1. 逐题提交：优先拉取 Kenkoooo AtCoder Problems API（增量同步）。
2. 官方赛绩：每次同步均拉取 AtCoder 官方公开接口 `https://atcoder.jp/users/<user>/history/json`，
   保存为 `training/sync_logs/atcoder_<user>_history.json` 并写入汇总，彻底解决第三方爬虫滞后漏报问题。
3. 可选官方登录兜底：若本机 `.env.local` 或环境变量配置了 `ATCODER_REVEL_SESSION`（严禁打印或提交），
   且近 14 天官方赛绩中存在 Kenkoooo 尚未索引到的比赛，则自动尝试拉取官方提交明细补齐。

用法：
    python3 scripts/fetch_atcoder.py --user <AtCoder用户名> [--days 14]
"""

from __future__ import annotations

import argparse
import gzip
import html
import json
import os
import re
import time
import urllib.error
import urllib.request
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

API_BASE = "https://kenkoooo.com/atcoder/atcoder-api/v3/user/submissions"
ATCODER_HISTORY_URL = "https://atcoder.jp/users/{user}/history/json"
ATCODER_SUBMISSIONS_URL = "https://atcoder.jp/contests/{cid}/submissions?f.User={user}&page={page}"
REPO_ROOT = Path(__file__).resolve().parent.parent
SYNC_DIR = REPO_ROOT / "training" / "sync_logs"


def load_env_local_value(key: str) -> str:
    """从环境变量或本机 .env.local 读取配置项（后出现覆盖先出现），绝不打印值。"""
    env_val = os.environ.get(key, "").strip()
    if env_val:
        return env_val
    env_path = REPO_ROOT / ".env.local"
    if not env_path.exists():
        return ""
    found = ""
    try:
        for line in env_path.read_text(encoding="utf-8").splitlines():
            s = line.strip()
            if not s or s.startswith("#") or "=" not in s:
                continue
            k, v = s.split("=", 1)
            if k.strip() == key:
                found = v.strip().strip('"').strip("'")
    except OSError:
        return ""
    return found


def fetch_raw(url: str, timeout: int = 20, extra_headers: dict[str, str] | None = None) -> bytes:
    headers = {
        "Accept-Encoding": "gzip",
        "User-Agent": "oi-coach-workspace-sync/1.1",
    }
    if extra_headers:
        headers.update(extra_headers)
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read()
        if resp.headers.get("Content-Encoding") == "gzip":
            raw = gzip.decompress(raw)
        return raw


def fetch_json(url: str, timeout: int = 20) -> list[dict]:
    return json.loads(fetch_raw(url, timeout=timeout).decode("utf-8"))


def fetch_batch(user: str, from_second: int) -> list[dict]:
    return fetch_json(f"{API_BASE}?user={user}&from_second={from_second}")


def atomic_write_text(target: Path, text: str) -> None:
    tmp = target.with_suffix(target.suffix + ".tmp")
    tmp.write_text(text, encoding="utf-8")
    tmp.replace(target)


def load_existing(json_path: Path) -> list[dict]:
    if not json_path.exists():
        return []
    try:
        data = json.loads(json_path.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except (OSError, ValueError):
        return []


def extract_contest_id(contest_screen_name: str) -> str:
    raw = str(contest_screen_name or "").strip().lower()
    if not raw:
        return ""
    return raw.split(".", 1)[0]


def parse_atcoder_iso_epoch(ts: str) -> int:
    s = str(ts or "").strip()
    if not s:
        return 0
    try:
        dt = datetime.fromisoformat(s)
        return int(dt.timestamp())
    except ValueError:
        return 0


def refresh_official_history(user: str, history_path: Path) -> tuple[list[dict], bool]:
    """拉取 AtCoder 官方公开赛绩接口（无需登录）。失败时保留本地历史缓存。"""
    existing = load_existing(history_path)
    try:
        rows = fetch_json(ATCODER_HISTORY_URL.format(user=user), timeout=20)
        if not isinstance(rows, list):
            return existing, False
        atomic_write_text(history_path, json.dumps(rows, ensure_ascii=False, indent=2) + "\n")
        return rows, True
    except (OSError, ValueError, urllib.error.URLError) as e:
        print(f"[警告] AtCoder 官方赛绩拉取失败（沿用本地缓存）: {e}")
        return existing, False


def parse_official_submissions_html(page_html: str, cid: str, user: str) -> list[dict]:
    """解析 AtCoder 官方 `/contests/<cid>/submissions` HTML 表格为 Kenkoooo 兼容结构。"""
    if "Sign In - AtCoder" in page_html or "<tbody" not in page_html:
        return []
    out: list[dict] = []
    for row in re.findall(r"<tr\b[^>]*>([\s\S]*?)</tr>", page_html):
        sub_m = re.search(rf"/contests/{re.escape(cid)}/submissions/(\d+)", row)
        task_m = re.search(rf"/contests/{re.escape(cid)}/tasks/([a-z0-9_]+)", row, re.I)
        if not sub_m or not task_m:
            continue
        sub_id = int(sub_m.group(1))
        prob_id = task_m.group(1).lower()
        tds = re.findall(r"<td[^>]*>([\s\S]*?)</td>", row)
        if len(tds) < 7:
            continue
        clean = lambda s: html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s))).strip()
        time_str = clean(tds[0])
        epoch = 0
        tm = re.match(r"(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2}:\d{2})([+-]\d{4})?", time_str)
        if tm:
            tz = tm.group(3) or "+0900"
            iso = f"{tm.group(1)}T{tm.group(2)}{tz[:3]}:{tz[3:]}"
            epoch = parse_atcoder_iso_epoch(iso)
        lang = clean(tds[3])
        point_s = clean(tds[4])
        try:
            point = float(point_s)
        except ValueError:
            point = 0.0
        len_m = re.search(r"(\d+)", clean(tds[5]))
        code_len = int(len_m.group(1)) if len_m else 0
        result = clean(tds[6]).split(" ", 1)[0]
        exec_ms = None
        if len(tds) >= 8:
            em = re.search(r"(\d+)\s*ms", clean(tds[7]))
            if em:
                exec_ms = int(em.group(1))
        if epoch > 0:
            out.append(
                {
                    "id": sub_id,
                    "epoch_second": epoch,
                    "problem_id": prob_id,
                    "contest_id": cid,
                    "user_id": user,
                    "language": lang,
                    "point": point,
                    "length": code_len,
                    "result": result,
                    "execution_time": exec_ms,
                    "source": "atcoder_official",
                }
            )
    return out


def fetch_missing_contest_submissions_with_cookie(
    user: str,
    missing_cids: list[str],
    revel_session: str,
) -> list[dict]:
    """使用可选的 ATCODER_REVEL_SESSION Cookie 补齐 Kenkoooo 尚未索引的近期比赛逐题提交。"""
    if not revel_session or not missing_cids:
        return []
    cookie_val = revel_session if revel_session.startswith("REVEL_SESSION=") else f"REVEL_SESSION={revel_session}"
    collected: list[dict] = []
    for cid in missing_cids[:5]:
        for page in range(1, 4):
            url = ATCODER_SUBMISSIONS_URL.format(cid=cid, user=user, page=page)
            try:
                raw = fetch_raw(url, timeout=20, extra_headers={"Cookie": cookie_val}).decode("utf-8", errors="replace")
            except (OSError, urllib.error.URLError):
                break
            parsed = parse_official_submissions_html(raw, cid, user)
            if not parsed:
                break
            collected.extend(parsed)
            if len(parsed) < 20:
                break
            time.sleep(0.5)
    return collected


def refresh_abc_windows(submissions: list[dict], history_rows: list[dict] | None = None) -> None:
    """补齐有提交或官方赛绩的 ABC 赛程及邻近场次。保留上次已核对的窗口，抓取失败不影响提交同步。"""
    target = SYNC_DIR / "abc_contests.json"
    now = int(time.time())
    touched = {s.get("contest_id") for s in submissions}
    for h in history_rows or []:
        cid = extract_contest_id(h.get("ContestScreenName", ""))
        if cid:
            touched.add(cid)
    try:
        if target.exists() and now - target.stat().st_mtime < 6 * 3600:
            existing_ids = {r.get("id") for r in load_existing(target)}
            if all((not re.fullmatch(r"abc\d{3,4}", str(c or ""))) or c in existing_ids for c in touched):
                return
        rows = fetch_json("https://kenkoooo.com/atcoder/resources/contests.json", timeout=6)
        windows = {r["id"]: r for r in load_existing(target)}
        fresh = 0
        for item in rows:
            cid = item.get("id", "")
            start, duration = item.get("start_epoch_second"), item.get("duration_second")
            if not re.fullmatch(r"abc\d{3,4}", cid) or not isinstance(start, int) or not isinstance(duration, int):
                continue
            if 0 < duration <= 86400 and (cid in touched or abs(start - now) <= 14 * 86400):
                windows[cid] = dict(id=cid, start_epoch_second=start, duration_second=duration)
                fresh += 1
        if fresh:
            atomic_write_text(
                target,
                json.dumps([windows[key] for key in sorted(windows)], indent=2) + "\n",
            )
    except (OSError, ValueError, TypeError, AttributeError, KeyError):
        print("ABC 赛程暂未更新，继续使用已核对的场次。")


PENDING_RESULTS = {"WJ", "WR", ""}


def is_pending_result(result: str | None) -> bool:
    """判断 AtCoder 评测结果是否仍处于待判/评测中（如 WJ、WR 或 3/20 进度串）。"""
    val = str(result or "").strip().upper()
    if val in PENDING_RESULTS:
        return True
    return bool(re.fullmatch(r"\d+/\d+", val))


def merge_submission_records(
    existing: list[dict],
    incoming: list[dict],
) -> tuple[list[dict], int, int]:
    """按提交 ID 合并记录：新记录入库，旧待判（WJ/WR）允许被终判覆盖，不产生重复。"""
    by_id: dict[int, dict] = {}
    for s in existing:
        if isinstance(s, dict) and s.get("id") is not None:
            by_id[s["id"]] = s
    added = 0
    updated = 0
    for item in incoming:
        if not isinstance(item, dict) or item.get("id") is None:
            continue
        sid = item["id"]
        if sid not in by_id:
            by_id[sid] = item
            added += 1
        else:
            prev = by_id[sid]
            prev_pending = is_pending_result(prev.get("result"))
            next_pending = is_pending_result(item.get("result"))
            if (prev_pending and not next_pending) or (prev_pending and item.get("result") != prev.get("result")):
                by_id[sid] = item
                updated += 1
    merged = sorted(by_id.values(), key=lambda x: (int(x.get("epoch_second") or 0), int(x.get("id") or 0)))
    return merged, added, updated


def compute_rescan_from_second(
    existing: list[dict],
    history_rows: list[dict],
    lookback_days: int = 14,
    now_ts: int | None = None,
) -> int:
    """计算增量回扫起点：覆盖近期参赛窗口与所有未终判（WJ）记录，避免延迟回填的较早提交被永久跳过。"""
    now_val = int(time.time()) if now_ts is None else int(now_ts)
    cutoff = now_val - lookback_days * 86400
    candidates: list[int] = []
    if existing:
        max_existing = max(int(s.get("epoch_second") or 0) for s in existing)
        candidates.append(max(0, max_existing - 3600))
        for s in existing:
            ep = int(s.get("epoch_second") or 0)
            if ep >= cutoff or is_pending_result(s.get("result")):
                candidates.append(max(0, ep - 60))
    for h in history_rows or []:
        end_ep = parse_atcoder_iso_epoch(h.get("EndTime", ""))
        if end_ep >= cutoff:
            # ABC 时长约 100 分钟，前推 6 小时稳妥覆盖整场与迟到回填
            candidates.append(max(0, end_ep - 6 * 3600))
    return min(candidates) if candidates else 0


def find_unindexed_recent_contests(
    submissions: list[dict],
    history_rows: list[dict],
    lookback_days: int = 14,
    now_ts: int | None = None,
) -> list[str]:
    """找出近 N 天官方赛绩中已参赛、但尚无终判提交记录的比赛 ID（如 Kenkoooo 爬虫滞后或仅有 WJ 待判）。"""
    now_val = int(time.time()) if now_ts is None else int(now_ts)
    cutoff = now_val - lookback_days * 86400
    final_indexed_cids = {
        str(s.get("contest_id", "")).lower()
        for s in submissions
        if not is_pending_result(s.get("result"))
    }
    missing: list[str] = []
    for h in history_rows:
        cid = extract_contest_id(h.get("ContestScreenName", ""))
        end_ep = parse_atcoder_iso_epoch(h.get("EndTime", ""))
        if cid and end_ep >= cutoff and cid not in final_indexed_cids and cid not in missing:
            missing.append(cid)
    return missing


def save_summary(
    user: str,
    submissions: list[dict],
    days: int,
    md_path: Path,
    history_rows: list[dict] | None = None,
) -> None:
    now_ts = int(time.time())
    cutoff = now_ts - days * 86400
    recent = [s for s in submissions if s.get("epoch_second", 0) >= cutoff]
    recent.sort(key=lambda x: x.get("epoch_second", 0), reverse=True)

    result_counts = Counter(s.get("result", "UNK") for s in recent)
    ac_problems = sorted({s["problem_id"] for s in recent if s.get("result") == "AC"})
    non_ac_only = sorted(
        {s["problem_id"] for s in recent if s.get("result") != "AC"} - set(ac_problems)
    )

    hist = list(history_rows or [])
    rated_hist = [h for h in hist if h.get("IsRated")]
    latest_h = rated_hist[-1] if rated_hist else (hist[-1] if hist else None)
    max_rating = max((int(h.get("NewRating") or 0) for h in rated_hist), default=0)
    unindexed_recent = find_unindexed_recent_contests(submissions, hist, lookback_days=max(days, 14))

    lines = [
        f"# AtCoder 提交记录自动汇总（`{user}`）",
        "",
        f"- **更新时间**：{datetime.now().strftime('%Y-%m-%d %H:%M')}",
        f"- **统计窗口**：最近 {days} 天",
        f"- **总提交数**：{len(recent)} 次（历史累计 {len(submissions)} 次）",
        f"- **结果分布**：" + (", ".join(f"`{k}`: {v}" for k, v in result_counts.most_common()) or "无"),
        f"- **窗口内 AC 题数**：{len(ac_problems)} 题",
        f"- **窗口内尝试过但未 AC 题数**：{len(non_ac_only)} 题",
    ]
    if latest_h:
        l_cid = extract_contest_id(latest_h.get("ContestScreenName", ""))
        l_old = int(latest_h.get("OldRating") or 0)
        l_new = int(latest_h.get("NewRating") or 0)
        l_delta = l_new - l_old
        delta_s = f"+{l_delta}" if l_delta >= 0 else str(l_delta)
        lines.append(
            f"- **官方最新 Rating**：`{l_new}`（最新场 `{l_cid}` 排名 #{latest_h.get('Place', '-')}，表现分 `{latest_h.get('Performance', '-')}`，`{l_old} → {l_new}` / `{delta_s}`，历史最高 `{max_rating}`）"
        )
    if unindexed_recent:
        lines.append(
            f"- **⚠️ 爬虫同步延迟提示**：官方赛绩已确认参加 `{'`、`'.join(unindexed_recent)}`，但第三方 Kenkoooo 提交接口尚未索引逐题记录（等待上游补齐或本机 `.env.local` 配置 `ATCODER_REVEL_SESSION` 兜底）。"
        )
    lines.append("")

    if hist:
        lines.append("## 近期正式赛绩（AtCoder 官方实时接口）")
        lines.append("")
        lines.append("| 结束时间 | 比赛 | 排名 | 表现分 | Rating 变化 | 计分 |")
        lines.append("| :--- | :--- | ---: | ---: | :--- | :---: |")
        for h in reversed(hist[-10:]):
            ep = parse_atcoder_iso_epoch(h.get("EndTime", ""))
            dt_s = datetime.fromtimestamp(ep, tz=timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M") if ep else str(h.get("EndTime", ""))[:16]
            cid = extract_contest_id(h.get("ContestScreenName", ""))
            old_r = int(h.get("OldRating") or 0)
            new_r = int(h.get("NewRating") or 0)
            diff = new_r - old_r
            diff_s = f"+{diff}" if diff >= 0 else str(diff)
            rated_s = "Rated" if h.get("IsRated") else "Unrated"
            lines.append(
                f"| {dt_s} | `{cid}` | #{h.get('Place', '-')} | {h.get('Performance', '-')} | `{old_r} → {new_r}` ({diff_s}) | {rated_s} |"
            )
        lines.append("")

    if non_ac_only:
        lines.append("## 近期未 AC 题目（重点关注）")
        for pid in non_ac_only:
            lines.append(f"- `{pid}`")
        lines.append("")

    lines.append("## 近期提交明细（最多显示 40 条）")
    lines.append("")
    lines.append("| 时间 | 比赛 | 题目 | 结果 | 语言 | 耗时(ms) |")
    lines.append("| :--- | :--- | :--- | :---: | :--- | ---: |")
    for s in recent[:40]:
        dt = datetime.fromtimestamp(s["epoch_second"], tz=timezone.utc).astimezone()
        lines.append(
            f"| {dt.strftime('%Y-%m-%d %H:%M')} "
            f"| `{s.get('contest_id', '')}` "
            f"| `{s.get('problem_id', '')}` "
            f"| `{s.get('result', '')}` "
            f"| {s.get('language', '')} "
            f"| {s.get('execution_time', '-')} |"
        )

    atomic_write_text(md_path, "\n".join(lines) + "\n")


def main() -> None:
    parser = argparse.ArgumentParser(description="增量拉取 AtCoder 公开提交记录与官方实时赛绩")
    parser.add_argument("--user", required=True, help="AtCoder 用户名")
    parser.add_argument("--days", type=int, default=14, help="Markdown 汇总统计天数（默认 14 天）")
    args = parser.parse_args()

    SYNC_DIR.mkdir(parents=True, exist_ok=True)
    json_path = SYNC_DIR / f"atcoder_{args.user}.json"
    history_path = SYNC_DIR / f"atcoder_{args.user}_history.json"
    md_path = SYNC_DIR / f"atcoder_{args.user}_summary.md"

    existing = load_existing(json_path)

    # 1. 拉取官方实时赛绩（无需登录，秒级感知最新 ABC 排名/表现分/Rating）
    history_rows, hist_ok = refresh_official_history(args.user, history_path)

    # 2. 增量回扫 Kenkoooo 逐题提交记录（覆盖近期参赛窗口与待判 WJ 记录，防止延迟回填漏抓）
    from_second = compute_rescan_from_second(existing, history_rows, lookback_days=max(args.days, 14))
    all_subs = list(existing)
    fetched_new = 0
    updated_pending = 0
    while True:
        try:
            batch = fetch_batch(args.user, from_second)
        except urllib.error.URLError as e:
            if hist_ok:
                print(f"[警告] Kenkoooo 提交接口请求失败（已保留官方赛绩与旧提交）: {e}")
                break
            raise SystemExit(f"[错误] 网络请求失败: {e}") from e

        if not batch:
            break

        all_subs, batch_new, batch_upd = merge_submission_records(all_subs, batch)
        fetched_new += batch_new
        updated_pending += batch_upd
        max_epoch = max(int(item.get("epoch_second") or 0) for item in batch)
        if len(batch) < 500 or max_epoch < from_second:
            break
        from_second = max_epoch + 1
        time.sleep(1.1)  # 遵守 API 限速礼仪

    # 3. 可选官方登录态兜底：若 Kenkoooo 尚未索引近期比赛或仅存 WJ 待判且本机配了 ATCODER_REVEL_SESSION，自动补齐终判明细
    missing_cids = find_unindexed_recent_contests(all_subs, history_rows, lookback_days=max(args.days, 14))
    official_fallback_added = 0
    if missing_cids:
        revel = load_env_local_value("ATCODER_REVEL_SESSION")
        if revel:
            fb_items = fetch_missing_contest_submissions_with_cookie(args.user, missing_cids, revel)
            all_subs, fb_new, fb_upd = merge_submission_records(all_subs, fb_items)
            official_fallback_added = fb_new + fb_upd
            updated_pending += fb_upd

    atomic_write_text(json_path, json.dumps(all_subs, ensure_ascii=False, indent=2) + "\n")
    save_summary(args.user, all_subs, args.days, md_path, history_rows=history_rows)
    refresh_abc_windows(all_subs, history_rows=history_rows)

    upd_msg = f"，终判更新 {updated_pending} 条" if updated_pending else ""
    extra_msg = f"，官方兜底补齐 {official_fallback_added} 条" if official_fallback_added else ""
    print(f"✅ 同步完成：新增 {fetched_new} 条提交{upd_msg}{extra_msg}，总计 {len(all_subs)} 条；官方赛绩 {len(history_rows)} 场。")
    print(f"📄 汇总已更新: {md_path}")


if __name__ == "__main__":
    main()
