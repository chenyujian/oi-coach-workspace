#!/usr/bin/env python3
"""
零依赖只读抓取 好吧平台（https://haoba.vip/，Hydro 架构）学生训练数据与单题代码版本。
凭据仅从本机 .env.local（已被 .gitignore 忽略）或环境变量读取，绝不写入任何 Git 跟踪文件：
    HAOBA_USERNAME=<用户名>
    HAOBA_PASSWORD=<密码>

支持两种模式：
1. 全量同步（默认）：拉取指定域下全部课程/作业/比赛及去重提交记录，输出到 training/sync_logs/：
   python3 scripts/fetch_haoba.py sync [--domains cpptrain,Cpp2023] [--days 60]
2. 单题深度抓取（含题面、评测记录与每次提交的 .cpp 源码，用于错题复盘）：
   python3 scripts/fetch_haoba.py problem "https://haoba.vip/d/cpptrain/p/5310?tid=..." [--out-dir ...]
"""

from __future__ import annotations

import argparse
import html
import http.client
import http.cookiejar
import json
import os
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter, defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path

BASE = "https://haoba.vip"
REPO_ROOT = Path(__file__).resolve().parent.parent
SYNC_DIR = REPO_ROOT / "training" / "sync_logs"
PENDING_DIR = REPO_ROOT / ".dsh" / "cache"
ARCHIVE_AGE = timedelta(days=180)


def _closed_archive(cached: dict, listed: dict, now: datetime) -> bool:
    """只承认已明确结束且无近期活动的旧课。不能从标题或题号猜年份。"""
    if not cached.get("endAt"):
        return False
    cutoff = now - ARCHIVE_AGE
    for doc in (cached, listed):
        for name in ("beginAt", "endAt", "startAt", "dateSort"):
            raw = doc.get(name)
            if raw is None:
                continue
            try:
                stamp = datetime.fromisoformat(str(raw).replace("Z", "+00:00"))
            except ValueError:
                return False
            if stamp.tzinfo is None or stamp >= cutoff:
                return False
    return True


def _load_json_list(path: Path) -> list[dict]:
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        raise RuntimeError(f"基线 JSON 损坏或不可读，已拒绝覆盖：{path} ({exc})") from exc
    if not isinstance(data, list):
        raise RuntimeError(f"基线 JSON 根结构不是数组，已拒绝覆盖：{path}")
    return data


def _atomic_write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = path.with_suffix(path.suffix + ".tmp")
    tmp_path.write_text(text, encoding="utf-8")
    os.replace(tmp_path, path)

HYDRO_STATUS = {
    0: "Waiting",
    1: "AC",
    2: "WA",
    3: "TLE",
    4: "MLE",
    5: "OLE",
    6: "RE",
    7: "CE",
    8: "SE",
    9: "Canceled",
    10: "Etc",
    11: "Hacked",
    20: "Waiting",
    21: "Fetched",
    22: "Compiling",
    23: "Judging",
}


def load_credentials() -> tuple[str, str]:
    env_vars = dict(os.environ)
    env_file = REPO_ROOT / ".env.local"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            env_vars.setdefault(k.strip(), v.strip())

    user = env_vars.get("HAOBA_USERNAME", "").strip()
    pwd = env_vars.get("HAOBA_PASSWORD", "").strip()
    if not user or not pwd:
        raise RuntimeError(
            "未找到好吧平台凭据。请在工作区根目录创建 .env.local（已在 .gitignore 忽略）并写入：\n"
            "HAOBA_USERNAME=你的用户名\nHAOBA_PASSWORD=你的密码"
        )
    return user, pwd


def status_name(code: int | None) -> str:
    return HYDRO_STATUS.get(code if code is not None else -1, f"S{code}")


def parse_iso_local(ts: str | None) -> str:
    if not ts:
        return "-"
    try:
        dt = datetime.fromisoformat(ts.replace("Z", "+00:00")).astimezone()
        return dt.strftime("%Y-%m-%d %H:%M")
    except Exception:
        return ts[:16]


class HaobaClient:
    def __init__(self, delay: float = 0.12) -> None:
        self.delay = delay
        self.cj = http.cookiejar.CookieJar()
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.cj))
        self.uid: int | None = None
        self.uname: str = ""

    def login(self, username: str, password: str) -> None:
        # Step 1: visit /login to initialize session cookie
        req_get = urllib.request.Request(
            f"{BASE}/login",
            headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X) Chrome Safari"},
        )
        with self.opener.open(req_get, timeout=25) as resp:
            login_html = resp.read().decode("utf-8", "ignore")
            if re.search(r"captcha|turnstile|recaptcha|hcaptcha|geetest", login_html, re.I):
                raise RuntimeError("检测到登录页存在验证码/人机校验，脚本自动停止，请手动在浏览器登录。")

        # Step 2: submit credentials
        body = urllib.parse.urlencode({
            "uname": username,
            "password": password,
            "rememberme": "on",
            "tfa": "",
            "authnChallenge": "",
        }).encode("utf-8")
        req_post = urllib.request.Request(
            f"{BASE}/login",
            data=body,
            headers={
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X) Chrome Safari",
                "Content-Type": "application/x-www-form-urlencoded",
                "Accept": "application/json",
            },
        )
        with self.opener.open(req_post, timeout=25) as resp:
            _ = resp.read()

        # Step 3: verify login & resolve current uid
        me = self.get_json("/home/security")
        udoc = me.get("udoc") or {}
        if not udoc.get("_id"):
            # Fallback: inspect /d/cpptrain/
            page = self.get_text("/d/cpptrain/")
            m = re.search(r'"_id"\s*:\s*(\d+)', page)
            if not m:
                raise RuntimeError("登录好吧平台失败，请检查 .env.local 中的用户名和密码。")
            self.uid = int(m.group(1))
            self.uname = username
        else:
            self.uid = int(udoc["_id"])
            self.uname = str(udoc.get("uname") or username)

    def get_json(self, path_or_url: str) -> dict:
        url = path_or_url if path_or_url.startswith("http") else f"{BASE}{path_or_url}"
        last_err: Exception | None = None
        for attempt in range(3):
            req = urllib.request.Request(
                url,
                headers={
                    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X) Chrome Safari",
                    "Accept": "application/json",
                    "Accept-Language": "zh-CN,zh;q=0.9",
                },
            )
            try:
                with self.opener.open(req, timeout=30) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                if self.delay > 0:
                    time.sleep(self.delay)
                return data
            except urllib.error.HTTPError as e:
                last_err = e
                if e.code != 429 and e.code < 500:
                    raise
            except (urllib.error.URLError, TimeoutError, OSError, http.client.IncompleteRead) as e:
                last_err = e
            if attempt < 2:
                time.sleep(0.5 * (attempt + 1))
        assert last_err is not None
        raise last_err

    def get_text(self, path_or_url: str) -> str:
        url = path_or_url if path_or_url.startswith("http") else f"{BASE}{path_or_url}"
        last_err: Exception | None = None
        for attempt in range(3):
            req = urllib.request.Request(
                url,
                headers={
                    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X) Chrome Safari",
                    "Accept": "text/html,application/xhtml+xml,*/*;q=0.8",
                    "Accept-Language": "zh-CN,zh;q=0.9",
                },
            )
            try:
                with self.opener.open(req, timeout=30) as resp:
                    text = resp.read().decode("utf-8", "ignore")
                if self.delay > 0:
                    time.sleep(self.delay)
                return text
            except urllib.error.HTTPError as e:
                last_err = e
                if e.code != 429 and e.code < 500:
                    raise
            except (urllib.error.URLError, TimeoutError, OSError, http.client.IncompleteRead) as e:
                last_err = e
            if attempt < 2:
                time.sleep(0.5 * (attempt + 1))
        assert last_err is not None
        raise last_err


def domain_prefix(domain: str) -> str:
    return "" if domain == "system" else f"/d/{domain}"


def fetch_paginated_records(client: HaobaClient, query_path: str, max_pages: int = 25) -> tuple[list[dict], dict[str, dict]]:
    all_rdocs: list[dict] = []
    pdict_merged: dict[str, dict] = {}
    seen: set[str] = set()
    for page in range(1, max_pages + 1):
        sep = "&" if "?" in query_path else "?"
        data = client.get_json(f"{query_path}{sep}page={page}")
        rdocs = data.get("rdocs") or []
        for pid, pinfo in (data.get("pdict") or {}).items():
            pdict_merged[str(pid)] = pinfo
        if not rdocs:
            break
        added = 0
        for r in rdocs:
            rid = str(r.get("_id"))
            if rid not in seen:
                seen.add(rid)
                all_rdocs.append(r)
                added += 1
        if len(rdocs) < 100 or added == 0:
            break
    return all_rdocs, pdict_merged


def resolve_activity_detail(
    client: HaobaClient, prefix: str, tid: str, rule: str
) -> tuple[str, dict | None, bool, bool]:
    order = []
    if rule == "course":
        order = ["course", "homework", "contest"]
    elif rule == "homework":
        order = ["homework", "course", "contest"]
    else:
        order = ["contest", "course", "homework"]

    had_other_error = False
    had_forbidden = False
    for kind in order:
        try:
            d = client.get_json(f"{prefix}/{kind}/{tid}")
            if d.get("tdoc"):
                return kind, d, False, False
        except urllib.error.HTTPError as e:
            if e.fp is not None:
                e.close()
            if e.code == 403:
                had_forbidden = True
            elif e.code in (401, 429) or e.code >= 500:
                had_other_error = True
            continue
        except (urllib.error.URLError, TimeoutError, OSError, http.client.IncompleteRead):
            had_other_error = True
            continue
        except Exception:
            had_other_error = True
            continue
    return order[0], None, had_other_error, had_forbidden


def run_sync(args: argparse.Namespace, client: HaobaClient | None = None) -> int:
    if client is None:
        user, pwd = load_credentials()
        client = HaobaClient(delay=args.delay)
        print("1/4 登录好吧平台 (https://haoba.vip) ...")
        client.login(user, pwd)
    uid = args.uid or client.uid
    if not uid:
        raise RuntimeError("未能解析用户 UID。")
    print(f"   已登录：{client.uname} (UID {uid})")

    rec_path = SYNC_DIR / f"haoba_uid{uid}_records.json"
    act_path = SYNC_DIR / f"haoba_uid{uid}_activities.json"
    md_path = SYNC_DIR / f"haoba_uid{uid}_summary.md"
    try:
        existing_records = _load_json_list(rec_path)
        existing_activities = _load_json_list(act_path)
    except RuntimeError as exc:
        print(f"[ABORT] {exc}")
        return 2
    existing_rec_count = len(existing_records)
    existing_act_count = len(existing_activities)
    known_activities = {
        (str(a.get("domain") or ""), str(a.get("tid") or "")): a
        for a in existing_activities
        if isinstance(a, dict)
    }
    now = datetime.now(timezone.utc)
    restricted: set[tuple[str, str]] = set()

    domains = [d.strip() for d in args.domains.split(",") if d.strip()]
    all_activities: list[dict] = []
    records_by_id: dict[str, dict] = {}
    pdict_all: dict[str, dict] = {}
    domain_stats: dict[str, dict] = {}
    failed_domains: list[str] = []
    failed_activities: list[str] = []
    skipped_forbidden: list[str] = []

    for dom in domains:
        prefix = domain_prefix(dom)
        print(f"2/4 同步域 `{dom}` 的个人页与公共提交 ...")
        try:
            prof = client.get_json(f"{prefix}/user/{uid}")
            profile_uid = (prof.get("udoc") or {}).get("_id")
            if profile_uid is not None and str(profile_uid) != str(uid):
                raise RuntimeError("个人页账号与同步目标不符")
            gen_rdocs, gen_pdict = fetch_paginated_records(client, f"{prefix}/record?uidOrName={uid}")
        except Exception as exc:
            print(f"   [失败] 域 {dom} 访问/分页失败: {exc}")
            failed_domains.append(dom)
            continue

        for p in prof.get("pdocs") or []:
            pid = str(p.get("docId") or p.get("_id"))
            pdict_all[f"{dom}:{pid}"] = {
                "domain": dom,
                "pid": pid,
                "title": p.get("title", ""),
                "tag": p.get("tag") or [],
            }

        for pid, pinfo in gen_pdict.items():
            pdict_all[f"{dom}:{pid}"] = {
                "domain": dom,
                "pid": str(pid),
                "title": pinfo.get("title", ""),
                "tag": pinfo.get("tag") or [],
            }
        for r in gen_rdocs:
            r["_domain"] = dom
            records_by_id[str(r["_id"])] = r

        tdocs = prof.get("tdocs") or []
        print(f"3/4 拉取域 `{dom}` 全部 {len(tdocs)} 个课程/作业/比赛明细与专属提交 ...")
        dom_acts = 0
        for idx, t in enumerate(tdocs, 1):
            tid = str(t.get("docId") or t.get("_id"))
            rule = str(t.get("rule") or "")
            kind, detail, had_net_err, had_forbidden = resolve_activity_detail(client, prefix, tid, rule)
            if had_net_err:
                print(f"   [失败] 活动 {dom}:{tid} 明细拉取网络异常")
                failed_activities.append(f"{dom}:{tid}")
                continue
            if not detail:
                if had_forbidden:
                    cached = known_activities.get((dom, tid))
                    if cached is not None:
                        if str(client.uid) == str(uid) and _closed_archive(cached, t, now):
                            # 由 Rule C 直接保留原始活动和历史提交。不要计入本次新抓条数。
                            restricted.add((dom, tid))
                            print(f"   [历史受限] {dom}:{tid} 明细 403，沿用本地快照")
                            continue
                        print(f"   [失败] 已收录活动 {dom}:{tid} 明细返回 403 Forbidden")
                        failed_activities.append(f"{dom}:{tid}")
                        continue
                    skipped_forbidden.append(f"{dom}:{tid}")
                    continue
                continue

            tdoc = detail.get("tdoc") or {}
            tsdoc = detail.get("tsdoc") or {}
            act_pdict = detail.get("pdict") or {}
            for pid, pinfo in act_pdict.items():
                pdict_all[f"{dom}:{pid}"] = {
                    "domain": dom,
                    "pid": str(pid),
                    "title": pinfo.get("title", ""),
                    "tag": pinfo.get("tag") or [],
                }

            try:
                act_rdocs, rec_pdict = fetch_paginated_records(
                    client, f"{prefix}/record?tid={tid}&uidOrName={uid}", max_pages=10
                )
            except urllib.error.HTTPError as exc:
                if exc.code == 403:
                    # Hydro restricts /record?tid=<homework> to teachers; fall back to tsdoc.journal
                    # since resolve_activity_detail already succeeded. Rule B/C still guard counts & history.
                    act_rdocs, rec_pdict = [], {}
                else:
                    print(f"   [失败] 活动 {dom}:{tid} 提交分页失败: {exc}")
                    failed_activities.append(f"{dom}:{tid}")
                    continue
            except Exception as exc:
                print(f"   [失败] 活动 {dom}:{tid} 提交分页失败: {exc}")
                failed_activities.append(f"{dom}:{tid}")
                continue

            for pid, pinfo in rec_pdict.items():
                pdict_all.setdefault(f"{dom}:{pid}", {
                    "domain": dom,
                    "pid": str(pid),
                    "title": pinfo.get("title", ""),
                    "tag": pinfo.get("tag") or [],
                })

            recs_by_pid: defaultdict[str, list[dict]] = defaultdict(list)
            for r in act_rdocs:
                r["_domain"] = dom
                records_by_id[str(r["_id"])] = r
                recs_by_pid[str(r.get("pid"))].append(r)

            journal_by_pid: defaultdict[str, list[dict]] = defaultdict(list)
            for j in tsdoc.get("journal") or []:
                journal_by_pid[str(j.get("pid"))].append(j)

            pids = [str(x) for x in (tdoc.get("pids") or act_pdict.keys())]
            prob_entries = []
            for pid in pids:
                precs = recs_by_pid.get(pid, [])
                jlist = journal_by_pid.get(pid, [])
                pmeta = pdict_all.get(f"{dom}:{pid}") or act_pdict.get(pid) or {}
                best_score = None
                best_status = None
                verdicts = []
                if precs:
                    ordered = sorted(precs, key=lambda x: x.get("judgeAt") or "")
                    verdicts = [status_name(x.get("status")) for x in ordered]
                    best_rec = max(precs, key=lambda x: (x.get("score") or 0, 1 if x.get("status") == 1 else 0))
                    best_score = best_rec.get("score")
                    best_status = status_name(best_rec.get("status"))
                elif jlist:
                    verdicts = [status_name(x.get("status")) for x in jlist]
                    best_j = max(jlist, key=lambda x: (x.get("score") or 0, 1 if x.get("status") == 1 else 0))
                    best_score = best_j.get("score")
                    best_status = status_name(best_j.get("status"))

                prob_entries.append({
                    "pid": pid,
                    "title": pmeta.get("title", ""),
                    "tags": pmeta.get("tag") or [],
                    "submissions": max(len(precs), len(jlist)),
                    "bestScore": best_score,
                    "bestStatus": best_status,
                    "verdicts": verdicts,
                })

            # Determine best activity date
            latest_rec_dt = max((r.get("judgeAt") or "" for r in act_rdocs), default="")
            date_sort = latest_rec_dt or tsdoc.get("startAt") or tdoc.get("beginAt") or ""
            all_activities.append({
                "domain": dom,
                "tid": tid,
                "kind": kind,
                "rule": rule,
                "title": tdoc.get("title") or t.get("title", ""),
                "beginAt": tdoc.get("beginAt"),
                "endAt": tdoc.get("endAt"),
                "startAt": tsdoc.get("startAt"),
                "progress": tsdoc.get("progress"),
                "dateSort": date_sort,
                "problems": prob_entries,
            })
            dom_acts += 1
            if idx % 25 == 0 or idx == len(tdocs):
                print(f"   [{dom}] 进度: {idx}/{len(tdocs)} (累计去重提交 {len(records_by_id)} 条)")

        if not dom_acts and any(d == dom for d, _ in restricted):
            print(f"   [失败] 域 {dom} 无任何可访问的活动，无法确认权限状态")
            failed_domains.append(dom)
        domain_stats[dom] = {
            "activities": dom_acts,
            "publicRecords": len(gen_rdocs),
        }

    if skipped_forbidden:
        print(f"   [跳过] 共跳过 {len(skipped_forbidden)} 场无权限历史活动 (403)")

    # Rule A: 除上述已确认的历史权限限制外，域或活动抓取失败即中止
    if failed_domains or failed_activities:
        print(
            f"[ABORT] 好吧抓取不完整（failed_domains={failed_domains}, failed_activities={len(failed_activities)}），已保留现有快照不覆盖。"
        )
        return 2

    # Rule B: 结果空集合或条数骤降（< 80%）时暂存待核验，绝不覆盖现有快照
    fresh_rec_count = len(records_by_id)
    fresh_act_count = len(all_activities)
    rec_drop = existing_rec_count > 0 and (fresh_rec_count == 0 or fresh_rec_count < int(existing_rec_count * 0.8))
    act_drop = existing_act_count > 0 and (fresh_act_count == 0 or fresh_act_count < int(existing_act_count * 0.8))
    if rec_drop or act_drop:
        PENDING_DIR.mkdir(parents=True, exist_ok=True)
        pending_path = PENDING_DIR / f"haoba_uid{uid}_pending_verify.json"
        _atomic_write_text(
            pending_path,
            json.dumps(
                {
                    "stagedAt": datetime.now().isoformat(timespec="seconds"),
                    "baseline": {"records": existing_rec_count, "activities": existing_act_count},
                    "fresh": {"records": fresh_rec_count, "activities": fresh_act_count},
                    "records": sorted(records_by_id.values(), key=lambda x: x.get("judgeAt") or ""),
                    "activities": all_activities,
                },
                ensure_ascii=False,
                indent=2,
            ),
        )
        print(
            f"[BLOCKED] 好吧抓取结果条数骤降（records: {existing_rec_count}->{fresh_rec_count}, activities: {existing_act_count}->{fresh_act_count}），已保留旧快照并暂存待核验。"
        )
        return 3

    # Rule C: 以现有快照为底做增量叠加，允许同 _id 重判更新并保留历史
    merged_records: dict[str, dict] = {}
    for r in existing_records:
        if isinstance(r, dict) and r.get("_id") is not None:
            merged_records[str(r["_id"])] = r
    for rid, r in records_by_id.items():
        previous = merged_records.get(rid, {})
        prior_key = (previous.get("_domain"), previous.get("contest"))
        if prior_key in restricted:
            # 公共记录可能省略课程关联。保留受限活动的已知字段，仍接收同题重判。
            if r.get("_domain") != prior_key[0] or str(r.get("pid")) != str(previous.get("pid")):
                print("[ABORT] 历史受限活动的提交与本次记录域或题号冲突，已保留现有快照。")
                return 2
            r = {**previous, **r, "contest": prior_key[1]}
        merged_records[rid] = r

    merged_activities = known_activities.copy()
    for key in restricted:
        for p in known_activities[key].get("problems") or []:
            pdict_all.setdefault(f"{key[0]}:{p['pid']}", {"title": p.get("title", ""), "tag": p.get("tags", [])})
    for a in all_activities:
        merged_activities[(str(a.get("domain") or ""), str(a.get("tid") or ""))] = a

    final_records = sorted(merged_records.values(), key=lambda x: x.get("judgeAt") or "")
    final_activities = list(merged_activities.values())

    print("4/4 保存 JSON 与生成 Markdown 汇总 ...")
    SYNC_DIR.mkdir(parents=True, exist_ok=True)
    _atomic_write_text(act_path, json.dumps(final_activities, ensure_ascii=False, indent=2))
    _atomic_write_text(rec_path, json.dumps(final_records, ensure_ascii=False, indent=2))

    write_summary(uid, client.uname, domains, domain_stats, final_activities, final_records, pdict_all, args.days, md_path, restricted)

    if restricted:
        print(f"   [历史受限] 共 {len(restricted)} 场已结束超过 180 天的活动保留旧快照")
    print(f"✅ 好吧平台同步完成：活动 {len(final_activities)} 场（新抓 {fresh_act_count}），去重提交 {len(final_records)} 条（新抓 {fresh_rec_count}）！")
    print(f"📄 汇总已生成: {md_path}")
    return 0


def write_summary(
    uid: int,
    uname: str,
    domains: list[str],
    domain_stats: dict[str, dict],
    activities: list[dict],
    records: list[dict],
    pdict: dict[str, dict],
    days: int,
    md_path: Path,
    restricted: set[tuple[str, str]] | None = None,
) -> None:
    restricted = restricted or set()
    available = [a for a in activities if (a["domain"], a["tid"]) not in restricted]
    all_verdicts = Counter(status_name(r.get("status")) for r in records)
    now_ts = time.time()
    cutoff = now_ts - days * 86400
    recent = []
    for r in records:
        ts = r.get("judgeAt") or ""
        try:
            ep = datetime.fromisoformat(ts.replace("Z", "+00:00")).timestamp()
        except Exception:
            ep = 0
        if ep >= cutoff:
            recent.append(r)
    recent_verdicts = Counter(status_name(r.get("status")) for r in recent)

    ac_pids = {(r.get("_domain"), str(r.get("pid"))) for r in records if r.get("status") == 1}
    attempted_pids = {(r.get("_domain"), str(r.get("pid"))) for r in records}

    # Tag friction
    tag_fail: Counter[str] = Counter()
    tag_ac: Counter[str] = Counter()
    for dom, pid in ac_pids:
        for tg in (pdict.get(f"{dom}:{pid}") or {}).get("tag") or []:
            tag_ac[tg] += 1
    for r in records:
        if r.get("status") != 1:
            key = f"{r.get('_domain')}:{r.get('pid')}"
            for tg in (pdict.get(key) or {}).get("tag") or []:
                tag_fail[tg] += 1

    # Unfinished & unsubmitted from recent/active activities
    unfinished = []
    unsubmitted_recent = []
    for a in sorted(available, key=lambda x: x.get("dateSort") or "", reverse=True):
        ds = (a.get("dateSort") or "")[:10]
        for p in a.get("problems") or []:
            is_ac = p.get("bestStatus") == "AC" or p.get("bestScore") == 100
            if not is_ac and p.get("submissions", 0) > 0:
                unfinished.append((ds, a["domain"], a["title"], f"{p['pid']} {p['title']}", p.get("bestScore") or 0, p["submissions"], p.get("tags") or []))
            elif not is_ac and p.get("submissions", 0) == 0 and ds >= "2026-09-01":
                unsubmitted_recent.append((ds, a["domain"], a["title"], f"{p['pid']} {p['title']}", p.get("tags") or []))

    dom_summary = ", ".join(f"`{d}`({domain_stats.get(d, {}).get('activities', 0)}场)" for d in domains)
    lines = [
        f"# 好吧平台（haoba.vip）全量同步汇总（{uname} / UID `{uid}`）",
        "",
        f"- **更新时间**：{datetime.now().strftime('%Y-%m-%d %H:%M')}",
        f"- **同步域**：{dom_summary}",
        f"- **活动总数**：**{len(activities)}** 场（课程 {sum(1 for a in activities if a['kind']=='course')} / 作业 {sum(1 for a in activities if a['kind']=='homework')} / 比赛 {sum(1 for a in activities if a['kind']=='contest')}）",
        f"- **去重提交总数**：**{len(records)}** 条（尝试独立题 **{len(attempted_pids)}** 道，已 AC **{len(ac_pids)}** 道）",
        "- **全历史提交结果分布**：" + (", ".join(f"`{k}`: {v}" for k, v in all_verdicts.most_common()) or "无"),
        f"- **近 {days} 天提交数**：{len(recent)} 次（"
        + (", ".join(f"`{k}`: {v}" for k, v in recent_verdicts.most_common()) or "无")
        + "）",
        "",
        "## 一、近期课程/作业/比赛完成度（最近 25 场）",
        "",
        "| 域 | 类型 | 活动名称 | 最近日期 | 题数 | AC | 未满分 | 未交 | 提交数 |",
        "| :--- | :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |",
    ]
    if restricted:
        names = "、".join(
            f"`{a['domain']}` {a['title']}" for a in activities if (a["domain"], a["tid"]) in restricted
        )
        lines.insert(4, f"- **历史数据受限**（403）共 {len(restricted)} 场，仅保留旧快照，不参与本次待补统计。{names}")
    for a in sorted(available, key=lambda x: x.get("dateSort") or "", reverse=True)[:25]:
        probs = a.get("problems") or []
        n_ac = sum(1 for p in probs if p.get("bestStatus") == "AC" or p.get("bestScore") == 100)
        n_unsub = sum(1 for p in probs if p.get("submissions", 0) == 0)
        n_part = len(probs) - n_ac - n_unsub
        n_subs = sum(p.get("submissions", 0) for p in probs)
        lines.append(
            f"| `{a['domain']}` | {a['kind']} | {a['title']} | {(a.get('dateSort') or '-')[:10]} "
            f"| {len(probs)} | {n_ac} | {n_part} | {n_unsub} | {n_subs} |"
        )

    lines.extend([
        "",
        f"## 二、已提交但未满分题目（共 {len(unfinished)} 题，显示最近 35 题）",
        "",
        "| 日期 | 活动名称 | 题目 | 最高分 | 提交次数 | 标签 |",
        "| :--- | :--- | :--- | ---: | ---: | :--- |",
    ])
    for ds, dom, act, pname, best, subs, tags in unfinished[:35]:
        lines.append(f"| {ds or '-'} | {act} | {pname} | {best} | {subs} | {', '.join(tags[:4])} |")

    lines.extend([
        "",
        f"## 三、2026 年 9 月以来课程/模拟赛未提交题目（共 {len(unsubmitted_recent)} 题，显示前 30 题）",
        "",
        "| 日期 | 活动名称 | 题目 | 标签 |",
        "| :--- | :--- | :--- | :--- |",
    ])
    for ds, dom, act, pname, tags in unsubmitted_recent[:30]:
        lines.append(f"| {ds or '-'} | {act} | {pname} | {', '.join(tags[:4])} |")

    if tag_ac or tag_fail:
        lines.extend([
            "",
            "## 四、高频已过与高摩擦标签",
            "",
            "- **高频已过标签 Top 15**：" + (", ".join(f"`{k}`({v})" for k, v in tag_ac.most_common(15)) or "无"),
            "- **非 AC 高摩擦标签 Top 15**：" + (", ".join(f"`{k}`({v})" for k, v in tag_fail.most_common(15)) or "无"),
        ])

    tid_title = {(a["domain"], a["tid"]): a["title"] for a in activities}
    lines.extend([
        "",
        "## 五、最近 30 条提交明细",
        "",
        "| 时间 | 域 | 题目 | 分数 | 结果 | 所属课程/作业 |",
        "| :--- | :--- | :--- | ---: | :---: | :--- |",
    ])
    for r in sorted(records, key=lambda x: x.get("judgeAt") or "", reverse=True)[:30]:
        dom = r.get("_domain", "")
        pid = str(r.get("pid"))
        ptitle = (pdict.get(f"{dom}:{pid}") or {}).get("title", "")
        cid = str(r.get("contest") or "")
        act = tid_title.get((dom, cid), "-") if cid and cid != "000000000000000000000000" else "-"
        lines.append(
            f"| {parse_iso_local(r.get('judgeAt'))} | `{dom}` | `{pid}` {ptitle} "
            f"| {r.get('score', '-')} | `{status_name(r.get('status'))}` | {act} |"
        )

    md_path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def run_problem(args: argparse.Namespace) -> int:
    user, pwd = load_credentials()
    client = HaobaClient(delay=0.12)
    client.login(user, pwd)
    uid = args.uid or client.uid

    parsed = urllib.parse.urlparse(args.url)
    qs = urllib.parse.parse_qs(parsed.query)
    tid = qs.get("tid", [""])[0]
    m_dom = re.search(r"/d/([^/]+)", parsed.path)
    dom = m_dom.group(1) if m_dom else "system"
    prefix = domain_prefix(dom)
    m_pid = re.search(r"/p/([^/?#]+)", parsed.path)
    pid_slug = m_pid.group(1) if m_pid else "problem"

    pjson = client.get_json(args.url)
    pdoc = pjson.get("pdoc") or {}
    tdoc = pjson.get("tdoc") or {}
    pid = str(pdoc.get("docId") or pdoc.get("pid") or pid_slug)
    title = pdoc.get("title") or pid
    content = pdoc.get("content") or ""
    if isinstance(content, str) and content.strip().startswith("{"):
        try:
            content = json.loads(content).get("zh", content)
        except Exception:
            pass

    out_dir = Path(args.out_dir) if args.out_dir else (REPO_ROOT / "training" / "oj" / f"haoba-{pid}")
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "submissions").mkdir(exist_ok=True)

    (out_dir / "problem.md").write_text(
        f"# {pid}. {title}\n\n- URL: {args.url}\n- Domain: `{dom}`\n- Course/Homework: {tdoc.get('title') or '-'}\n- Tags: {', '.join(pdoc.get('tag') or [])}\n\n## Statement\n\n{content}\n",
        encoding="utf-8",
    )

    q = f"{prefix}/record?pid={urllib.parse.quote(pid)}&uidOrName={uid}"
    if tid:
        q += f"&tid={urllib.parse.quote(tid)}"
    rdocs, _ = fetch_paginated_records(client, q, max_pages=5)
    rdocs.sort(key=lambda x: x.get("judgeAt") or "")

    exported = []
    for idx, r in enumerate(rdocs, 1):
        rid = str(r.get("_id"))
        rec_url = f"{prefix}/record/{rid}" + (f"?tid={urllib.parse.quote(tid)}" if tid else "")
        code = ""
        try:
            rj = client.get_json(rec_url)
            code = (rj.get("rdoc") or {}).get("code") or ""
        except Exception:
            page = client.get_text(rec_url)
            m_code = re.search(r'<pre class="line-numbers"><code[^>]*>(.*?)</code></pre>', page, re.S)
            code = html.unescape(m_code.group(1)) if m_code else ""

        entry = {
            "order": idx,
            "rid": rid,
            "judgeAt": parse_iso_local(r.get("judgeAt")),
            "score": r.get("score"),
            "status": status_name(r.get("status")),
            "timeMs": round(r.get("time") or 0),
            "memoryKB": r.get("memory"),
            "lang": r.get("lang"),
        }
        if code:
            fname = f"{idx:02d}_{rid}_{entry['score']}_{entry['status']}.cpp"
            (out_dir / "submissions" / fname).write_text(code, encoding="utf-8")
            entry["codeFile"] = f"submissions/{fname}"
        exported.append(entry)

    (out_dir / "records.json").write_text(
        json.dumps({"pid": pid, "title": title, "domain": dom, "records": exported}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"✅ 已导出单题与 {len(exported)} 份提交代码到: {out_dir}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="好吧平台 (haoba.vip) 只读数据同步与单题分析工具")
    sub = parser.add_subparsers(dest="cmd")

    p_sync = sub.add_parser("sync", help="全量同步课程/作业/比赛与提交记录")
    p_sync.add_argument("--domains", default="cpptrain,Cpp2023", help="逗号分隔的域名列表（默认 cpptrain,Cpp2023）")
    p_sync.add_argument("--uid", type=int, help="可选：指定 UID（默认自动读取当前登录账号）")
    p_sync.add_argument("--days", type=int, default=60, help="近期统计窗口天数（默认 60）")
    p_sync.add_argument("--delay", type=float, default=0.12, help="请求间隔秒数（默认 0.12）")

    p_prob = sub.add_parser("problem", help="导出单题题面、评测记录与每次提交的 .cpp 代码")
    p_prob.add_argument("url", help="题目 URL（建议保留 tid=... 参数）")
    p_prob.add_argument("--uid", type=int, help="可选：指定 UID")
    p_prob.add_argument("--out-dir", help="可选：导出目录")

    args = parser.parse_args()
    if args.cmd == "problem":
        return run_problem(args)
    if args.cmd is None:
        args.domains = "cpptrain,Cpp2023"
        args.uid = None
        args.days = 60
        args.delay = 0.12
    return run_sync(args)


if __name__ == "__main__":
    raise SystemExit(main())
