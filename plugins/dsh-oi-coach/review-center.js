// ABC 周复习。学习事件按设备分目录，只追加。读取时从同场上一个版本串联，
// 不用同步时间判断先后，也不把“通过了”推断成“独立通过了”。
import fs from 'node:fs/promises'
import path from 'node:path'
import { createHash, randomUUID } from 'node:crypto'

const ABC = /^abc\d{3,4}$/
const TASK = /^(abc\d{3,4})_[a-h]$/
const accountKey = name => createHash('sha256').update(name).digest('hex').slice(0, 16)
const DAY = 86400000
const localDay = (ms) => new Date(ms + 8 * 3600000).toISOString().slice(0, 10)
const plus = (day, n) => new Date(Date.parse(day) + n * DAY).toISOString().slice(0, 10)
const weekday = (day) => new Date(day).getUTCDay()
const last = (a, b) => a > b ? a : b
const recallOn = (day) => [6, 7, 8, 9].map(n => plus(day, n)).find(d => weekday(d) === 6) || plus(day, 7)
const PARENT = new Set(['end', 'history', 'confirm', 'retry', 'assign', 'resolve'])
const STUDY = new Set(['learn', 'rewrite', 'oral', 'variant'])
const REASONS = ['idea', 'code', 'time', 'again']
const isDate = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v)) && plus(v, 0) === v
const isOpen = (s) => Boolean(s.opened && STUDY.has(s.step))
const attemptPid = (s) => s.variant || s.pid

function requireThat(ok, message, status = 400) {
  if (!ok) throw Object.assign(new Error(message), { status })
}

async function read(file, fallback) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'))
  } catch (err) {
    if (err.code === 'ENOENT') return fallback
    throw err
  }
}

async function logFiles(dir, side) {
  const folder = path.join(dir, side)
  const files = await fs.readdir(folder, { withFileTypes: true }).catch(err => {
    if (err.code === 'ENOENT') return []
    throw err
  })
  const events = []
  for (const f of files) {
    if (!f.isFile() || !/^[\da-f-]{36}\.json$/.test(f.name)) continue
    const e = await read(path.join(folder, f.name), null)
    if (!e || e.id + '.json' !== f.name || !ABC.test(e.contest) || !Number.isSafeInteger(e.at)) continue
    if (PARENT.has(e.action) && side !== 'mac') continue
    events.push({ ...e, side })
  }
  return events
}

// 只留下题号和教练回复时刻。按用户贴出的链接切换题目，听课中无链接的部分不归到最后一题。
function guidanceTimes(chat) {
  if (!chat || chat.mode === 'parent' || /^dsh-/.test(chat.id) || /^(?:native-dsh|dsh-native)$/.test(chat.source) ||
      !['', 'coach', 'gesp8-coach', 'concept-learn'].includes(chat.subMode || '') || !Array.isArray(chat.messages)) return []
  const times = []
  const taskLink = /https?:\/\/atcoder\.jp\/contests\/[a-z0-9_-]+\/tasks\/(abc\d{3,4}_[a-h])(?![a-z0-9_/-])/i
  let pid = ''
  if (chat.subMode !== 'concept-learn') {
    const active = String(chat.activeProbKey || '').toLowerCase().replace(/^atcoder[:_-]/, '')
    pid = TASK.test(active) ? active : taskLink.exec(chat.previewQuery)?.[1].toLowerCase() || ''
  }
  let asked = false
  for (const msg of chat.messages) {
    const text = String(msg?.text || msg?.content || '').trim()
    if (msg?.role === 'user') {
      const links = text.match(/https?:\/\/(?:www\.)?(?:atcoder\.jp|haoba\.vip|oilibaitian\.cn|luogu\.com\.cn)\/[^\s<>"')\]}，。、；！？]+/gi)
      if (links) pid = links.length === 1 ? taskLink.exec(links[0])?.[1].toLowerCase() || '' : ''
      else if (/^(?:(?:已|已经)?AC(?:了)?[!！。，.\s]*$|换(?:一)?题|下一题|另(?:一)?题|开始新题)/i.test(text)) pid = ''
      asked = true
    } else if (msg?.role === 'assistant' && asked) {
      const at = Date.parse(msg.ts || msg.timestamp)
      if (pid && text && !msg.error && Number.isFinite(at) &&
          !/无法(?:访问|读取|打开)|请(?:先)?粘贴题面|^(?:收到|好的|OK)[。!！.]*$/i.test(text)) times.push({ pid, at })
      asked = false
    }
  }
  return times
}

// 复习中心轮询时只重新解析有变动的文件，缓存不保留会话正文。
function guidanceReader(dir) {
  let cache = new Map()
  return async () => {
    const files = await fs.readdir(dir, { withFileTypes: true }).catch(err => {
      if (err.code === 'ENOENT') return []
      throw err
    })
    const next = new Map()
    const byPid = new Map()
    for (const f of files) {
      if (!f.isFile() || !f.name.endsWith('.json') || f.name.startsWith('dsh-')) continue
      const file = path.join(dir, f.name)
      const info = await fs.stat(file).catch(err => {
        if (err.code === 'ENOENT') return null
        throw err
      })
      if (!info) continue
      const version = [info.ino, info.size, info.mtimeMs, info.ctimeMs].join('-')
      let entry = cache.get(f.name)
      if (entry?.version !== version) entry = { version, times: guidanceTimes(await read(file, null)) }
      next.set(f.name, entry)
      for (const { pid, at } of entry.times) {
        if (!byPid.has(pid)) byPid.set(pid, [])
        byPid.get(pid).push(at)
      }
    }
    cache = next
    return (row, since) => byPid.get(row.pid)?.some(at => at <= row.at &&
      (since === undefined ? localDay(at) === row.day : at >= since)) || false
  }
}

// 历史勾选只作为初始进度。若同日 AC 前有本题辅导，保留原事件链、暂停和延期，等待独立重写。
// 明确核验过的重写有 proof，不因旧会话重复降级。
function requireRewrite(s) {
  if (!s?.independent || s.proof) return s
  const due = plus(s.independent, 3)
  const userDue = s.changed && s.due && s.due !== recallOn(s.independent) ? s.due : ''
  return { id: s.id, contest: s.contest, pid: s.pid, selected: s.selected, changed: s.changed,
    step: 'rewrite', due: userDue ? last(due, userDue) : due,
    paused: s.paused, delays: s.delays, endChecked: s.endChecked, recheckSeed: true }
}

// 只提取已勾选、日期明确、同日确有该题 AC 的闭卷重写。绝不下发画像原文。
function checkedSeeds(profile, rows, today) {
  const found = new Map()
  for (const line of profile.split(/\r?\n/)) {
    const match = /^-\s+\[x\]\s+\x60atcoder\s+(abc\d{3,4}_[a-h])\b/i.exec(line.trim())
    if (!match) continue
    const pid = match[1].toLowerCase()
    const days = [...line.matchAll(/\d{4}-\d{2}-\d{2}/g)]
    const marker = days.at(-1)
    if (!marker || !/闭卷.{0,12}重写.{0,35}AC.{0,8}(通过|验收)/i.test(line.slice(marker.index))) continue
    const day = marker[0]
    if (!isDate(day) || day > today || !rows.some(r => r.pid === pid && r.ac && r.day === day)) continue
    const contest = pid.split('_')[0]
    found.set(contest, { contest, pid, id: 'checked-' + pid + '-' + day, step: 'oral', independent: day, due: recallOn(day), selected: day })
  }
  return found
}

// 两台电脑从同一版本做出不同决定时，停在分叉点。只有家长能选定分支。
// 分叉标识包含全部子事件，迟到的新分支会使原决定自然失效。
function replay(events, seeds, today) {
  const groups = new Map()
  for (const e of events) {
    if (!groups.has(e.contest)) groups.set(e.contest, new Map())
    const byPrev = groups.get(e.contest)
    // 旧清单初始化的第一条事件也是场次的根。另一端在同步画像前选题时，
    // 两个起点必须一起进入冲突处理，不能靠有没有清单决定舍弃哪一端。
    const anchored = e.anchor && isDate(e.anchor.day) && TASK.test(e.anchor.pid) &&
      e.anchor.pid.startsWith(e.contest + '_') && e.prev === 'checked-' + e.anchor.pid + '-' + e.anchor.day
    const prev = anchored ? 'root' : e.prev
    if (!byPrev.has(prev)) byPrev.set(prev, [])
    byPrev.get(prev).push(e)
  }
  const states = new Map()
  const accepted = []
  for (const contest of new Set([...groups.keys(), ...seeds.keys()])) {
    const byPrev = groups.get(contest)
    const seed = seeds.get(contest)
    let s = byPrev?.has('root') ? null : seed
    if (!byPrev && seed?.independent < plus(today, -45)) continue
    const seen = new Set()
    while (byPrev?.has(s?.id || 'root')) {
      const branches = byPrev.get(s?.id || 'root')
      let event = branches[0]
      if (branches.length > 1) {
        const ids = branches.map(b => b.id).sort().join('|')
        const forkId = 'fork-' + createHash('sha256').update(ids).digest('hex')
        const decisions = byPrev.get(forkId) || []
        const decision = decisions.find(d => d.action === 'resolve' && d.side === 'mac')
        event = branches.find(b => b.id === decision?.choice)
        if (!event) {
          const choices = branches.map(b => ({
            id: b.id, pid: b.pid || b.anchor?.pid || s?.pid, action: b.action, side: b.side, day: localDay(b.at),
          }))
          s = { contest, id: forkId, step: 'conflict', paused: true, conflict: true, choices }
          break
        }
        accepted.push(decision)
      }
      if (seen.has(event.id)) break
      seen.add(event.id)
      if (!s && event.anchor) {
        const { pid, day } = event.anchor
        s = { contest, pid, id: event.prev, step: 'oral', independent: day, due: recallOn(day), selected: day }
      }
      if (event.recheckSeed) s = requireRewrite(s)
      s = advance(s, event)
      if (s.recheckSeed) delete s.recheckSeed
      accepted.push(event)
    }
    if (s) states.set(contest, s)
  }
  return { states, accepted }
}

function advance(prev, e) {
  const day = localDay(e.at)
  const base = { id: e.id, contest: e.contest, changed: day }
  const s = { ...prev, ...base }
  const reset = { opened: null, baseline: null, account: null, paused: false, delays: 0, conflict: false }
  const independent = d => ({ ...s, ...reset, independent: d, step: 'oral', due: recallOn(d), misses: 0 })
  switch (e.action) {
    case 'skip': case 'undo':
      return { ...base, step: e.action === 'skip' ? 'skip' : 'empty' }
    case 'pick':
      return { ...base, pid: e.pid, reason: e.reason, selected: day, step: 'learn', due: plus(day, 1) }
    case 'end':
      return { ...s, endChecked: true }
    case 'history':
      return { ...independent(e.day), pid: e.pid, selected: s.selected || e.day, endChecked: true, proof: e.proof }
    case 'start':
      return { ...s, opened: e.at, baseline: e.baseline, account: e.account, delays: 0 }
    case 'later': case 'pause':
      return { ...s, due: last(s.due, plus(day, 1)), paused: e.action === 'pause' || !!s.delays, delays: (s.delays || 0) + 1 }
    case 'schedule':
      return { ...s, paused: false, conflict: false, delays: 0, due: e.day }
    case 'help': case 'stuck': case 'retry': {
      const misses = (s.misses || 0) + 1
      return { ...s, ...reset, misses, paused: misses >= 2, step: s.variant ? 'variant' : 'learn',
        opened: e.action === 'help' ? e.at : null, due: e.action === 'help' ? day : plus(day, 1), assisted: e.action === 'help' }
    }
    case 'learned':
      return { ...s, ...reset, step: 'rewrite', assisted: false, due: plus(day, 3) }
    case 'submit':
      return { ...s, step: 'checking', reported: day }
    case 'recheck':
      return { ...s, ...reset, step: s.variant ? 'variant' : 'oral', due: day, reported: null }
    case 'tell':
      return { ...s, ...reset, step: 'told', reported: day }
    case 'confirm':
      if (s.step === 'checking') return { ...independent(e.day), proof: e.proof, assisted: false }
      if (s.variant) return { ...s, step: 'done', transfer: day, due: null }
      return { ...s, step: 'transfer', oral: day, misses: 0, due: last(plus(s.independent, 30), plus(day, 7)) }
    case 'assign':
      return { ...s, ...reset, step: 'variant', variant: e.pid, due: last(day, s.due) }
    default:
      throw new Error('无法识别的复习记录')
  }
}

function rowsFor(raw, account) {
  return raw.filter(r => r?.user_id === account && TASK.test(r.problem_id) && r.contest_id === r.problem_id.split('_')[0]
    && Number.isSafeInteger(r.epoch_second) && Number.isSafeInteger(r.id)
    && !/^(?:WJ|WR|\d+\/\d+)?$/i.test(String(r.result || '').trim()))
    .map(r => ({ pid: r.problem_id, contest: r.contest_id, at: r.epoch_second * 1000,
      day: localDay(r.epoch_second * 1000), id: r.id, ac: r.result === 'AC' }))
    .sort((a, b) => a.at - b.at || a.id - b.id)
}

function raceWindows(windows) {
  const result = new Map()
  for (const w of Array.isArray(windows) ? windows : []) {
    if (!ABC.test(w?.id) || !Number.isSafeInteger(w.start_epoch_second) ||
        !Number.isSafeInteger(w.duration_second) || w.duration_second <= 0 || w.duration_second > 86400) continue
    const start = w.start_epoch_second * 1000
    result.set(w.id, { start, end: start + w.duration_second * 1000 })
  }
  return result
}

function historyRaces(raw, time) {
  const result = new Map()
  for (const h of Array.isArray(raw) ? raw : []) {
    const screen = String(h?.ContestScreenName || '').trim().toLowerCase()
    const cid = screen.split('.')[0]
    if (!ABC.test(cid)) continue
    const endAt = Date.parse(String(h?.EndTime || ''))
    if (!Number.isFinite(endAt) || endAt > time) continue
    result.set(cid, {
      endAt,
      place: Number.isFinite(Number(h?.Place)) ? Number(h.Place) : null,
      performance: Number.isFinite(Number(h?.Performance)) ? Number(h.Performance) : null,
    })
  }
  return result
}

function proofFor(s, context) {
  if (s.step !== 'checking' || !s.opened || s.account !== accountKey(context.account) || s.assisted) return null
  return context.rows.find(r => r.pid === s.pid && r.ac && r.at > s.opened && r.at <= context.now &&
    r.id > s.baseline && !context.used.has(r.id) && !context.guided(r, s.opened)) || null
}

function permitted(s, ctx) {
  if (ctx.blocked) return []
  if (s.conflict) return ['resolve']
  const w = ctx.windows.get(s.contest)
  const known = w ? w.end <= ctx.now : s.endChecked || s.independent
  if (w && !known) return []
  if (s.step === 'skip') return ['undo']
  if (s.step === 'empty') return []
  const initial = s.step === 'learn' && !s.opened && !s.misses && !s.independent
  const undo = initial ? ['undo'] : []
  if (!known) return [...undo, 'end', 'history']
  if (s.paused) return ['schedule']
  if (s.step === 'done') return []
  if (s.step === 'told') return ['confirm', 'retry', ...(plus(s.reported, 7) <= ctx.today ? ['recheck'] : [])]
  if (s.step === 'checking') return ['retry', 'stuck', ...(proofFor(s, ctx) ? ['confirm'] : [])]
  if (s.step === 'transfer') return ['assign']
  const list = [...undo, 'pause', 'schedule']
  if (initial || (s.step === 'rewrite' && !s.opened)) list.push('history')
  if (!STUDY.has(s.step) || s.due > ctx.today) return list
  list.push('later')
  if (!isOpen(s)) {
    if (s.step !== 'rewrite' || ctx.writes < 2) list.push('start')
    return list
  }
  list.push('stuck')
  if (s.step === 'oral' || s.step === 'variant') return [...list, 'tell']
  if (s.step === 'learn') list.push('learned')
  if (!s.assisted) list.push('submit', 'help')
  return list
}

function publicItem(s, ctx) {
  const actions = permitted(s, ctx)
  const proof = proofFor(s, ctx)
  return {
    id: s.id, contest: s.contest, pid: s.pid, step: s.step, variant: s.variant, opened: isOpen(s),
    reason: s.reason, due: s.due, selected: s.selected, reported: s.reported, changed: s.changed,
    independent: s.independent, oral: s.oral, transfer: s.transfer,
    proofDay: proof?.day, paused: !!s.paused, conflict: !!s.conflict, assisted: !!s.assisted,
    choices: ctx.child ? undefined : s.choices,
    pendingEnd: actions.includes('end'), actions: actions.filter(a => !ctx.child || !PARENT.has(a)),
  }
}

function summary(ctx) {
  const { today, rows, states, windows, history = new Map(), now, accepted } = ctx
  const { blocked, refreshAt } = ctx
  if (blocked) return { today, blocked, refreshAt, items: [], races: [] }
  const items = [...states.values()].filter(s => s.step !== 'empty' && !(windows.get(s.contest)?.end > now))
    .map(s => publicItem(s, ctx))
    .sort((a, b) => Number(b.opened) - Number(a.opened) || (a.due || 'z').localeCompare(b.due || 'z') || a.contest.localeCompare(b.contest))
  const served = accepted.some(e => localDay(e.at) === today &&
    ['later', 'pause', 'stuck', 'tell', 'submit', 'learned', 'pick', 'skip'].includes(e.action))
  const active = items.find(i => i.opened && i.actions.includes('stuck'))
  const main = active || (!served && items.find(i => i.actions.includes('start') && (i.step !== 'rewrite' || !ctx.writes)))
  const latestRowAt = new Map()
  for (const r of rows) latestRowAt.set(r.contest, Math.max(latestRowAt.get(r.contest) || 0, r.at))
  const contestSet = new Set([...rows.map(r => r.contest), ...history.keys()])
  const contests = [...contestSet].sort((a, b) => {
    const endA = windows.get(a)?.end || history.get(a)?.endAt || latestRowAt.get(a) || 0
    const endB = windows.get(b)?.end || history.get(b)?.endAt || latestRowAt.get(b) || 0
    return endB - endA || b.localeCompare(a)
  })
  const races = []
  for (const contest of contests) {
    const w = windows.get(contest)
    const h = history.get(contest)
    const s = states.get(contest)
    if ((s && s.step !== 'empty') || w?.end > now) continue
    const relevant = rows.filter(r => r.contest === contest && (!w || (r.at >= w.start && r.at < w.end)))
    const participated = Boolean(h)
    if (!relevant.length && !participated) continue
    const choices = [...new Set(relevant.map(r => r.pid))].sort().map(pid => ({
      pid, passed: w ? relevant.some(r => r.pid === pid && r.ac) : null,
    }))
    const pick = choices.find(t => t.passed === false)
    const pendingDetails = participated && relevant.length === 0
    const endMs = w?.end || h?.endAt || 0
    const withinWeek = endMs > 0 && localDay(endMs) >= plus(today, -6)
    const recent = !!w && withinWeek && !s && (Boolean(pick) || pendingDetails)
    races.push({
      contest,
      id: s?.id || 'root',
      verified: !!w,
      participated,
      pendingDetails,
      choices,
      suggested: pick?.pid,
      recent,
    })
    if (races.length === 10) break
  }
  const recent = races.find(r => r.recent)
  return { today, blocked: false, refreshAt, items, races, served, writes: ctx.writes,
    mainId: main?.id, raceId: !active && !served ? recent?.contest : undefined,
    // 手工输入赛号时也必须引用撤销后的最新版。
    cleared: Object.fromEntries([...states].filter(([, s]) => s.step === 'empty').map(([k, s]) => [k, s.id])),
  }
}

function makeEvent(body, ctx, parent) {
  const { action, contest, id, pid, reason, day } = body
  requireThat(typeof contest === 'string' && ABC.test(contest), '请填写 ABC 场次')
  const s = ctx.states.get(contest)
  requireThat(id === (s?.id || 'root'), '这场安排已更新，请刷新再试', 409)
  requireThat(!PARENT.has(action) || parent, '需要家长端验证', 403)
  const w = ctx.windows.get(contest)
  requireThat(!w || w.end <= ctx.now, '比赛尚未结束', 409)
  const e = { id: randomUUID(), prev: id, contest, action, at: ctx.now }
  if (s?.id.startsWith('checked-')) e.anchor = { pid: s.pid, day: s.selected }
  if (s?.recheckSeed) e.recheckSeed = true
  const fresh = !s || s.step === 'empty'
  if (fresh) {
    requireThat(['pick', 'skip', 'history'].includes(action), '请先选题')
  } else {
    requireThat(permitted(s, ctx).includes(action), '这一步现在不可用，请刷新核对', 409)
  }
  if (action === 'resolve') {
    requireThat(s.choices.some(c => c.id === body.choice), '请选择待核对的分支')
    e.choice = body.choice
  }
  if (action === 'pick' || action === 'history') {
    requireThat(typeof pid === 'string' && TASK.test(pid) && pid.startsWith(contest + '_'), '请选本场的一题')
    requireThat(![...ctx.states.values()].some(t => t.variant === pid), '这题已用作换题检查')
    e.pid = pid
  }
  if (action === 'pick') {
    requireThat(REASONS.includes(reason), '请选一个卡点')
    e.reason = reason
  }
  if (action === 'history') {
    requireThat(fresh || s.pid === pid, '请核对题号')
    requireThat(isDate(day) && day <= ctx.today, '请核对独立通过日期')
    const record = ctx.rows.find(r => r.pid === pid && r.day === day && r.ac && r.at <= ctx.now && !ctx.used.has(r.id))
    requireThat(record, '这天还没有同步到本题的通过记录，请核实日期或等待同步', 409)
    requireThat(!ctx.guided(record), '当天通过前有本题辅导记录，请另选独立重写的日期。', 409)
    e.day = day
    e.proof = record.id
  }
  if (action === 'schedule') {
    requireThat(isDate(day) && day >= ctx.today && day >= s.due, '请选择不早于开放日的日期')
    e.day = day
  }
  if (action === 'start') {
    e.baseline = Math.max(0, ...ctx.rows.filter(r => r.pid === s.pid).map(r => r.id))
    e.account = accountKey(ctx.account)
    e.kind = s.step
  }
  if (action === 'submit') {
    requireThat(body.checked === true, '请先完成上机前自检并独立提交')
  }
  if (action === 'confirm' && s.step === 'checking') {
    const proof = proofFor(s, ctx)
    requireThat(proof, '没有本次开始后的新 AC', 409)
    e.day = proof.day
    e.proof = proof.id
  }
  if (action === 'assign') {
    requireThat(typeof pid === 'string' && TASK.test(pid), '请输入另一道 ABC 题号')
    requireThat(!ctx.rows.some(r => r.pid === pid) && ![...ctx.states.values()].some(t => t.pid === pid || t.variant === pid), '请选择未练过的新题')
    requireThat(!(ctx.windows.get(pid.split('_')[0])?.end > ctx.now), '新题的比赛尚未结束')
    e.pid = pid
  }
  return e
}

// 复习卡只允许受限题号和题干。缓存缺失时可看 OJ 原题，绝不使用错题卡或讲义兜底。
export function reviewStatement(raw) {
  const text = String(raw || '').split(/^\s*(?:#{1,6}\s*)?(?:Sample\s+(?:Input|Output)|Explanation|Editorial|Solution|题解|解题思路|样例|参考代码|解析)/im)[0]
    .replace(/\\(?:leq?|geq?|times|ldots|cdots|vdots|ddots|dots|neq|lt|gt|sum|cdot|div|pm|infty)\b/g, token =>
      ({ le: '≤', leq: '≤', ge: '≥', geq: '≥', times: '×', lt: '<', gt: '>', neq: '≠',
        vdots: '⋮', ddots: '⋱', sum: '∑', cdot: '·', div: '÷', pm: '±', infty: '∞' })[token.slice(1)] || '…')
    .replace(/\\(?:d?frac)\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\$/g, '').trim()
  // 无法无损显示时，保留原题入口，不拼出一道条件被改动或截断的题。
  return /\\[a-zA-Z]+/.test(text) || text.length > 7000 ? '' : text
}

export function createReviewCenter({ workspace, child, account, writeAtomic, now = Date.now }) {
  const base = path.join(workspace, 'training')
  const dir = path.join(base, 'review_events')
  const sync = path.join(base, 'sync_logs')
  const readGuidance = guidanceReader(path.join(base, 'chat_history'))
  async function context(quiz) {
    const time = now()
    const today = localDay(time)
    const [raw, historyRaw, calendar, mac, win, profile] = await Promise.all([
      read(path.join(sync, 'atcoder_' + account + '.json'), []),
      read(path.join(sync, 'atcoder_' + account + '_history.json'), []),
      read(path.join(sync, 'abc_contests.json'), []),
      logFiles(dir, 'mac'), logFiles(dir, 'win'),
      fs.readFile(path.join(workspace, 'profile', 'thinking_profile.md'), 'utf8').catch(() => ''),
    ])
    const rows = rowsFor(raw, account).filter(r => r.at <= time)
    const windows = raceWindows(calendar)
    const history = historyRaces(historyRaw, time)
    const { states, accepted } = replay([...mac, ...win], checkedSeeds(profile, rows, today), today)
    const guided = await readGuidance()
    for (const [contest, s] of states) {
      if (!s.independent || s.proof) continue
      const ac = rows.find(r => r.ac && r.pid === s.pid && r.day === s.independent)
      if (ac && guided(ac)) states.set(contest, requireRewrite(s))
    }
    const week = plus(today, -((weekday(today) + 6) % 7))
    const writes = accepted.filter(e => e.action === 'start' && e.kind === 'rewrite' && localDay(e.at) >= week).length
    const periods = [...windows.values(), ...Object.values(quiz?.mockSessions || {})
      .filter(s => s?.status !== 'finished')
      .map(s => ({ start: Date.parse(s?.startedAt), end: Date.parse(s?.endsAt) }))]
    const blocked = periods.some(w => w.start <= time && w.end > time)
    const midnight = Date.parse(plus(today, 1) + 'T00:00:00+08:00')
    const refreshAt = Math.min(midnight, ...periods.flatMap(w => [w.start, w.end]).filter(t => t > time))
    return { today, now: time, rows, windows, history, states, accepted, writes, child, account, guided,
      used: new Set(accepted.map(e => e.proof).filter(Boolean)), blocked, refreshAt }
  }
  async function overview(quiz) {
    return summary(await context(quiz))
  }
  async function request(body, parent = false) {
    const ctx = await context(await read(path.join(base, 'quiz_progress.json'), {}))
    requireThat(!ctx.blocked, '比赛或模考中，结束后再复习', 409)
    if (body.action === 'paper') {
      const s = ctx.states.get(body.contest)
      requireThat(s && s.id === body.id && isOpen(s) && permitted(s, ctx).includes('stuck'), '请先开启本次复习', 409)
      const pid = attemptPid(s)
      requireThat(TASK.test(pid) && !(ctx.windows.get(pid.split('_')[0])?.end > ctx.now), '题目还未开放', 409)
      const card = await read(path.join(base, 'problem_cache', 'atcoder_' + pid + '.json'), null)
      const statement = card?.pid === pid ? reviewStatement(card.statement_zh || card.statement) : ''
      return { paper: { pid, statement } }
    }
    const e = makeEvent(body, ctx, !child && parent)
    const file = path.join(dir, child ? 'win' : 'mac', e.id + '.json')
    await writeAtomic(file, JSON.stringify(e) + '\n')
    return { review: await overview(await read(path.join(base, 'quiz_progress.json'), {})) }
  }
  return { overview, request, needsParent: action => PARENT.has(action) }
}
