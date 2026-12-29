import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { createReviewCenter, reviewStatement } from '../plugins/dsh-oi-coach/review-center.js'

// Entirely synthetic accounts and dates. No OJ, chat, timer, Git or learner-file writes.
export async function testReviewCenter() {
  const workspace = await fs.mkdtemp(path.join(os.tmpdir(), 'oi-review-'))
  const file = p => path.join(workspace, p)
  const save = async (p, obj) => {
    await fs.mkdir(path.dirname(file(p)), { recursive: true })
    await fs.writeFile(file(p), typeof obj === 'string' ? obj : JSON.stringify(obj))
  }
  const date = (day, time = '11:00') => Date.parse(day + 'T' + time + ':00+08:00')
  let now = date('2026-12-05', '21:10')
  const account = 'test-account'
  const create = child => createReviewCenter({
    workspace, child, account, now: () => now,
    writeAtomic: async (dest, text) => {
      await fs.mkdir(path.dirname(dest), { recursive: true })
      await fs.writeFile(dest, text, { flag: 'wx' })
    },
  })
  const child = create(true)
  const parent = create(false)
  const log = 'training/sync_logs/atcoder_' + account + '.json'
  const profile = 'profile/thinking_profile.md'
  const contest = 'abc487'
  const pid = 'abc487_c'
  const sub = (id, time, result, problem = pid, name = account) => ({
    id, epoch_second: time / 1000, user_id: name, problem_id: problem, contest_id: problem.split('_')[0], result,
  })
  const window = (id, day) => ({ id, start_epoch_second: date(day, '20:00') / 1000, duration_second: 6600 })
  const calendar = [window(contest, '2026-12-05'), window('abc485', '2026-11-21'), window('abc483', '2026-11-07'), window('abc482', '2026-10-31')]
  const rows = [
    sub(1, date('2026-12-05', '20:04'), 'AC', 'abc487_a'),
    sub(2, date('2026-12-05', '20:06'), 'WA', 'abc487_b'),
    sub(3, date('2026-12-05', '20:12'), 'AC', 'abc487_b'),
    sub(4, date('2026-12-05', '21:05'), 'WA'),
    sub(5, date('2026-12-05', '21:51'), 'AC', 'abc487_d'),
    sub(6, date('2026-12-06', '20:18'), 'AC'),
  ]
  const get = async (id = contest) => (await child.overview()).items.find(i => i.contest === id)
  const act = async (action, it, fields = {}, asParent = false) => {
    const engine = asParent ? parent : child
    await engine.request({ action, id: it.id, contest: it.contest, ...fields }, asParent)
    return get(it.contest)
  }
  const pick = (contest, letter = 'c') => act('pick', { id: 'root', contest }, { pid: contest + '_' + letter, reason: 'idea' })
  try {
    assert.equal(reviewStatement(String.raw`1 \leq N \leq 500
A_{1,1} \ldots A_{1,N}
\vdots`), '1 ≤ N ≤ 500\nA_{1,1} … A_{1,N}\n⋮')
    assert.equal(reviewStatement(String.raw`\frac{a}{b} + \sum`), '(a)/(b) + ∑')
    assert.equal(reviewStatement(String.raw`A \customOp B`), '')
    await save(log, rows)
    await save('training/sync_logs/abc_contests.json', calendar)
    assert.equal((await child.overview()).blocked, true)
    await assert.rejects(pick(contest), /比赛/)
    now = date('2026-12-05', '22:00')
    const race = (await child.overview()).races[0]
    assert.equal(race.suggested, pid)
    assert.deepEqual(race.choices.map(c => c.pid), ['abc487_a', 'abc487_b', pid])
    await save('training/problem_cache/atcoder_' + pid + '.json', {
      pid, statement: 'Bread\n1\\le N\\le 500\nSample Input 1\nEXPLANATION', note: 'SECRET', latest_code: 'OLD_CODE',
    })
    const profileLine = '- [x] \x60atcoder abc487_c Melonpan\x60（2026-12-05 卡点，2026-12-06 隔日闭卷重写 SECRET 1 发 AC 通过验收）'
    await save(profile, profileLine)
    assert.equal((await get()), undefined)
    now = date('2026-12-09')
    assert.equal((await child.overview()).mainId, undefined)
    assert.equal((await get()).due, '2026-12-12')
    now = date('2026-12-12')
    assert.equal((await child.overview()).mainId, (await get()).id)
    const oral = await act('start', await get())
    const { paper } = await child.request({ action: 'paper', contest, id: oral.id })
    assert.match(paper.statement, /≤/)
    assert.doesNotMatch(JSON.stringify([paper, await child.overview()]), /SECRET|OLD_CODE|EXPLANATION|\\le|test-account/)
    assert.equal(oral.actions.includes('submit'), false)
    const told = await act('tell', oral)
    assert.equal(told.step, 'told')
    assert(!told.actions.includes('confirm'))
    assert(!(await child.overview()).mainId)
    await assert.rejects(act('tell', oral), /已更新/)
    await assert.rejects(child.request({ action: 'confirm', id: told.id, contest }, true), /家长/)
    const transfer = await act('confirm', told, {}, true)
    assert.equal(transfer.due, '2027-01-05')
    assert.equal(transfer.independent, '2026-12-06')
    await save(profile, '')
    assert.deepEqual(await get(), transfer)
    await assert.rejects(act('confirm', told, {}, true), /已更新/)
    await assert.rejects(act('assign', transfer, { pid }, true), /新题/)
    const variant = await act('assign', transfer, { pid: 'abc410_e' }, true)
    await assert.rejects(act('start', variant), /不可用/)
    await assert.rejects(pick('abc410', 'e'), /换题/)

    const unknown = await pick('abc499')
    assert.equal(unknown.pendingEnd, true)
    await assert.rejects(act('start', unknown), /不可用/)
    const unlocked = await act('end', unknown, {}, true)
    assert.equal(unlocked.pendingEnd, false)
    const restored = await act('undo', unlocked)
    assert.equal(restored, undefined)
    const undo = (await child.overview()).cleared.abc499
    await act('skip', { id: undo, contest: 'abc499' })
    await act('skip', { id: 'root', contest: 'abc500' })
    assert.equal((await child.overview()).items.filter(i => i.step === 'skip').length, 2)

    const choice = await pick('abc485')
    await assert.rejects(pick('abc485'), /已更新/)
    assert.equal(choice.due, '2026-12-13')
    now = date('2026-12-13')
    const opened = await act('start', choice)
    const assisted = await act('help', opened)
    assert(!assisted.actions.includes('submit'))
    assert(assisted.actions.includes('learned'))
    let rewrite = await act('learned', assisted)
    assert.equal(rewrite.due, '2026-12-16')
    const hold = await act('pause', rewrite)
    assert.equal(hold.due, rewrite.due)
    await assert.rejects(act('schedule', hold, { day: '2026-12-14' }), /开放日/)
    rewrite = await act('schedule', hold, { day: '2026-12-16' })
    await assert.rejects(act('start', rewrite), /不可用/)
    now = date('2026-12-16')
    rows.push(sub(30, now - 60000, 'AC', 'abc485_c'))
    await save(log, rows)
    const started = await act('start', rewrite)
    await assert.rejects(act('submit', started), /自检/)
    const pending = await act('submit', started, { checked: true })
    assert.equal(pending.step, 'checking')
    now += 120000
    rows.push(sub(31, now, 'AC', 'abc485_c', 'someone-else'), sub(32, now, 'AC', 'abc485_a'),
      sub(33, now, 'WA', 'abc485_c'), sub(29, now, 'AC', 'abc485_c'))
    await save(log, rows)
    await assert.rejects(act('confirm', pending, {}, true), /不可用|新 AC/)
    rows.push(sub(34, now, 'AC', 'abc485_c'))
    await save(log, rows)
    now += 3600000
    const passed = await act('confirm', pending, {}, true)
    assert.equal(passed.step, 'oral')
    assert.equal(passed.independent, '2026-12-16')
    assert.equal(passed.due, '2026-12-23')
    await assert.rejects(act('confirm', pending, {}, true), /已更新/)
    const mock = { mockSessions: { mock1: { status: 'active', startedAt: new Date(now - 1000), endsAt: new Date(now + 10000) } } }
    await save('training/quiz_progress.json', mock)
    assert((await child.overview(mock)).blocked)
    await assert.rejects(pick('abc483'), /模考/)
    await save('training/quiz_progress.json', {})
    const c3 = await pick('abc482')
    now = date('2026-12-17')
    const later = await act('later', c3)
    assert.equal(later.due, '2026-12-18')
    now += 86400000
    const paused = await act('later', later)
    assert(paused.paused)
    const resumed = await act('schedule', paused, { day: '2026-12-20' })
    assert.equal(resumed.paused, false)
    now = date('2026-12-23')
    const stuck = await act('stuck', await act('start', passed))
    assert.equal(stuck.step, 'learn')
    assert.equal(stuck.due, '2026-12-24')
    assert.equal(stuck.independent, '2026-12-16')
    now = date('2027-01-05')
    const done = await act('confirm', await act('tell', await act('start', variant)), {}, true)
    assert.equal(done.step, 'done')
    assert.equal(done.independent, '2026-12-06')
    assert.equal(done.transfer, '2027-01-05')
    // 两台离线设备从相同起点选不同的题，并在同步前分别继续学习。
    const remoteDir = file('training/review_events/mac')
    const winDir = file('training/review_events/win')
    const offline = file('offline')
    const winPick = await pick('abc483', 'd')
    now += 86400000
    const winLearn = await act('learned', await act('start', winPick))
    await fs.rename(winDir, offline)
    const macPick = await act('pick', { id: 'root', contest: 'abc483' }, { pid: 'abc483_b', reason: 'time' }, true)
    now += 86400000
    await act('start', macPick, {}, true)
    await fs.rename(offline, winDir)
    const fork = await get('abc483')
    assert.equal(fork.step, 'conflict')
    assert.deepEqual(fork.actions, [])
    assert(!fork.choices)
    assert((await fs.readdir(remoteDir)).length > 0)
    const macFork = (await parent.overview()).items.find(t => t.contest === 'abc483')
    assert.equal(macFork.choices.length, 2)
    assert.deepEqual(macFork.actions, ['resolve'])
    await assert.rejects(act('schedule', fork, { day: '2027-02-05' }), /不可用/)
    await assert.rejects(act('resolve', fork, { choice: winPick.id }), /家长/)
    await assert.rejects(act('resolve', fork, { choice: 'missing' }, true), /请选择/)
    const resolved = await act('resolve', fork, { choice: winPick.id }, true)
    assert.equal(resolved.id, winLearn.id)
    assert.equal(resolved.step, 'rewrite')
    assert.equal(resolved.pid, 'abc483_d')
    await assert.rejects(act('resolve', fork, { choice: macPick.id }, true), /已更新/)
    // 一端已沿画像做完口述并由家长确认，另一端未同步画像，仍从空白选题。
    const eventDir = file('training/review_events')
    const backup = file('beforeMerge')
    await fs.rename(eventDir, backup)
    const disconnected = await act('skip', { id: 'root', contest })
    await fs.copyFile(path.join(winDir, disconnected.id + '.json'), path.join(backup, 'win', disconnected.id + '.json'))
    await fs.rm(eventDir, { recursive: true })
    await fs.rename(backup, eventDir)
    const mixed = (await parent.overview()).items.find(t => t.contest === contest)
    assert.equal(mixed.step, 'conflict')
    assert.equal(mixed.choices.length, 2)
    const original = mixed.choices.find(c => c.pid === pid)
    assert.equal(original.action, 'start')
    const retained = await act('resolve', mixed, { choice: original.id }, true)
    assert.deepEqual(retained, done)

    // v1.6.2: 官方参赛记录并入复习候选（覆盖无明细、迟到两天、全部通过、只有赛后补题、已手选后再补齐五种情况）
    const histFile = 'training/sync_logs/atcoder_' + account + '_history.json'
    const calExt = [
      ...calendar,
      window('abc488', '2026-12-12'),
      window('abc489', '2026-12-12'),
      window('abc490', '2026-12-12'),
    ]
    await save('training/sync_logs/abc_contests.json', calExt)
    // 场景 1 + 2: abc488 有官方参赛记录 + 赛程，无逐题明细，且迟到两天（12-14）仍提醒待选
    // 场景 3: abc489 全部通过 -> 不主动提醒 recent=false
    // 场景 4: abc490 未参赛仅有赛后补题 -> 不进入候选列表
    await save(histFile, [
      { ContestScreenName: 'abc488.contest.atcoder.jp', EndTime: '2026-12-12T22:40:00+09:00', Place: 6344, Performance: 495 },
      { ContestScreenName: 'abc489.contest.atcoder.jp', EndTime: '2026-12-12T22:40:00+09:00', Place: 1000, Performance: 900 },
    ])
    await save(log, [
      ...rows,
      sub(901, date('2026-12-12', '20:10'), 'AC', 'abc489_a'),
      sub(902, date('2026-12-12', '20:25'), 'AC', 'abc489_b'),
      // abc490 仅有赛后补题（22:30 > 21:50 结束时间）且无官方参赛记录
      sub(903, date('2026-12-12', '22:30'), 'WA', 'abc490_c'),
    ])
    now = date('2026-12-14', '18:00')
    const ov488 = await child.overview()
    const r488 = ov488.races.find(r => r.contest === 'abc488')
    const r489 = ov488.races.find(r => r.contest === 'abc489')
    const r490 = ov488.races.find(r => r.contest === 'abc490')
    assert.ok(r488 && r488.verified && r488.participated && r488.pendingDetails, 'abc488 must appear with verified=true & pendingDetails=true')
    assert.equal(r488.recent, true, '2-days-late abc488 with pendingDetails must still trigger recent reminder')
    assert.equal(ov488.raceId, 'abc488', 'raceId should surface abc488 on home card')
    assert.ok(r489 && r489.recent === false, 'all-passed abc489 must NOT trigger recent reminder')
    assert.equal(r490, undefined, 'upsolve-only unparticipated abc490 must NOT enter candidate races')
    // 场景 5: 手选 abc488_d 后，再补齐 abc488 逐题明细，不覆盖旧记录也不重复推送
    const manual488 = await pick('abc488', 'd')
    assert.equal(manual488.pid, 'abc488_d')
    await save(log, [
      ...rows,
      sub(901, date('2026-12-12', '20:10'), 'AC', 'abc489_a'),
      sub(902, date('2026-12-12', '20:25'), 'AC', 'abc489_b'),
      sub(903, date('2026-12-12', '22:30'), 'WA', 'abc490_c'),
      sub(910, date('2026-12-12', '20:05'), 'AC', 'abc488_a'),
      sub(911, date('2026-12-12', '20:40'), 'WA', 'abc488_c'),
    ])
    const ov488After = await child.overview()
    assert.equal(ov488After.races.find(r => r.contest === 'abc488'), undefined, 'backfilled abc488 must not re-enter races after manual pick')
    assert.equal((await get('abc488')).pid, 'abc488_d', 'backfilled abc488 must preserve manual pick abc488_d')

    // 历史勾选与同日辅导冲突。演示两种已有进度：尚无事件，以及旧设备已暂停口述。
    const seedPid = 'abc490_c'
    const seedDay = '2026-12-13'
    const stamp = (time) => new Date(date(seedDay, time)).toISOString()
    const chat = 'training/chat_history/2026-12-12-resumed.json'
    const turn = (role, text, time) => ({ role, text, ts: stamp(time) })
    await save(log, [...rows, sub(1001, date(seedDay, '20:18'), 'AC', seedPid)])
    await save(profile, '- [x] `atcoder abc490_c`（2026-12-13 闭卷重写 AC 通过）')
    const previous = { mode: 'coach', activeProbKey: seedPid, messages: [
      { role: 'user', text: '昨天的问题', ts: new Date(date('2026-12-12')).toISOString() },
      { role: 'assistant', text: '昨天的讲解', ts: new Date(date('2026-12-12', '11:10')).toISOString() },
      turn('user', '通过后再复盘', '21:00'), turn('assistant', '通过后的讲解', '21:02'),
    ] }
    await save(chat, previous)
    assert.equal((await get('abc490')).step, 'oral', '前一天的辅导和当天通过后的复盘均不污染勾选')
    const before = await act('pause', await get('abc490'))
    const closer = [turn('user', '继续问这道题', '19:58'), turn('assistant', 'SECRET 当天提供了实现指导', '19:59')]
    await save(chat, { ...previous, messages: [...previous.messages.slice(0, 2), ...closer] })
    const suspect = await get('abc490')
    assert.equal(suspect.id, before.id)
    assert.equal(suspect.step, 'rewrite')
    assert.equal(suspect.independent, undefined)
    assert.equal(suspect.paused, true)
    assert.deepEqual(suspect.actions, ['schedule'])
    assert.doesNotMatch(JSON.stringify(await child.overview()), /SECRET/)
    await save(profile, '')
    assert.deepEqual(await get('abc490'), suspect, '历史 anchor 即使离开画像也应核对')
    const postponed = await act('schedule', suspect, { day: '2026-12-18' })
    assert.equal(postponed.step, 'rewrite')
    assert.equal(postponed.due, '2026-12-18')
    await assert.rejects(act('history', postponed, { pid: seedPid, day: seedDay }, true), /辅导/)

    // 听课模式按用户链接分段。纯链接、家长会话和换题后的讲解都不作为本题帮助。
    const link = 'https://atcoder.jp/contests/abc489/tasks/abc489_c'
    await save(log, [...rows, sub(1001, date(seedDay, '20:18'), 'AC', seedPid), sub(1002, date(seedDay, '20:18'), 'AC', 'abc489_c')])
    await save(profile, '- [x] `atcoder abc489_c`（2026-12-13 闭卷重写 AC 通过）')
    const lesson = { mode: 'coach', subMode: 'concept-learn', messages: [
      ...closer, turn('user', link, '20:02'), turn('user', 'https://haoba.vip/p/489', '20:03'),
      turn('assistant', '另一题的辅导', '20:04'),
    ] }
    await save('training/chat_history/parent.json', { ...previous, activeProbKey: 'abc489_c', mode: 'parent', messages: closer })
    await save('training/chat_history/lesson.json', lesson)
    assert.equal((await get('abc489')).step, 'oral')
    lesson.messages.splice(3, 0, turn('assistant', '讲解这一题的关键步骤', '20:03'))
    await save('training/chat_history/lesson.json', lesson)
    const rawSeed = await get('abc489')
    assert.equal(rawSeed.step, 'rewrite')
    assert.equal(rawSeed.due, '2026-12-16')
    assert.equal(rawSeed.independent, undefined)
    const pausedSeed = await act('pause', rawSeed)
    assert(pausedSeed.paused)
    assert.equal(pausedSeed.step, 'rewrite')

    // 后续真实的新 AC 加家长确认仍然有效；重写期间再次得到帮助的 AC 不作为本次证据。
    now = date('2026-12-18')
    const newAttempt = await act('start', postponed)
    const checking = await act('submit', newAttempt, { checked: true })
    now += 240000
    const laterRows = [...rows, sub(1001, date(seedDay, '20:18'), 'AC', seedPid), sub(1003, now, 'AC', seedPid)]
    await save(log, laterRows)
    await save('training/chat_history/new.json', { ...previous, messages: closer.map((m, i) => ({
      ...m, ts: new Date(now - 120000 + 30000 * i).toISOString(),
    })) })
    await assert.rejects(act('confirm', checking, {}, true), /不可用|新 AC/)
    await act('retry', checking, {}, true)
    now = date('2026-12-19')
    const freshStart = await act('start', await get('abc490'))
    const freshPending = await act('submit', freshStart, { checked: true })
    now += 240000
    await save(log, [...laterRows, sub(1004, now, 'AC', seedPid)])
    const verified = await act('confirm', freshPending, {}, true)
    assert.equal(verified.independent, '2026-12-19')
    assert.equal(verified.step, 'oral')

    return 'ABC selection, strict recall, guided retry, evidence, parent review, transfer, delays, official history & mock isolation'
  } finally {
    await fs.rm(workspace, { recursive: true, force: true })
  }
}
