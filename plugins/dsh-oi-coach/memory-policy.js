/**
 * memory-policy.js — 孩子端唯一安全出口、白名单动作投影校验与跨模式线程隔离策略（v1.7.0 / P1）。
 *
 * 核心原则：
 *   1. 孩子端（Windows / oi-coach）绝不消费自由文本弱点、历史比喻、原话引文、情景纪要或 parentNote；
 *      仅允许经人工审核的有限安全动作 ID 枚举（单轮 0～2 个，总文本 ≤160 个 Unicode 字符）。
 *   2. 任意校验失败、过期、损坏或策略版本不兼容一律 fail-closed 返回空数组，绝不回退全量思维画像。
 *   3. 跨模式、跨题目、闭卷复测与策略升级必须通过同一线程隔离键和消息过滤器，防 KV Cache 残留泄题。
 */

export const MEMORY_POLICY_VERSION = 1
export const MAX_BUNDLE_ACTIONS = 5
export const MAX_TURN_ACTIONS = 2
export const MAX_INJECTION_CODEPOINTS = 160

/**
 * 经审核的有限安全动作白名单。
 * 严禁由 LLM 动态生成自由文本 coachAction 或比喻后注入孩子端。
 */
export const SAFE_MEMORY_ACTIONS = Object.freeze({
  KEEP_CURRENT_EXAMPLE: Object.freeze({
    id: 'KEEP_CURRENT_EXAMPLE',
    allowedStages: Object.freeze(['S1', 'S2']),
    generalPref: true,
    template: '先沿用当前小例子拆透这一步，算通前不换新样例。',
  }),
  REDUCE_SYMBOL_DENSITY: Object.freeze({
    id: 'REDUCE_SYMBOL_DENSITY',
    allowedStages: Object.freeze(['S1', 'S2', 'S3', 'S4']),
    generalPref: true,
    template: '禁成人黑话与原始LaTeX；具体数仅作起手破冰，算通后引导孩子亲手改写成常规字母与下标。',
  }),
  ACCEPT_PHOTO_INPUT: Object.freeze({
    id: 'ACCEPT_PHOTO_INPUT',
    allowedStages: Object.freeze(['S2', 'S3', 'S4', 'S5']),
    generalPref: false,
    template: '可用手写草稿拍照代替长篇打字，但仍按三栏核验。',
  }),
  WAIT_FOR_STUDENT: Object.freeze({
    id: 'WAIT_FOR_STUDENT',
    allowedStages: Object.freeze(['S1', 'S2', 'S3', 'S4']),
    generalPref: true,
    template: '一次只留一个问题，留足独立思考空间，不连发提示。',
  }),
  CHECK_EXISTING_LABELS: Object.freeze({
    id: 'CHECK_EXISTING_LABELS',
    allowedStages: Object.freeze(['S2', 'S3', 'S4']),
    generalPref: false,
    template: '先核对孩子自己已提出的变量名与单位，不替他加新变量。',
  }),
})

export const SAFE_ACTION_IDS = Object.freeze(Object.keys(SAFE_MEMORY_ACTIONS))
const SAFE_ACTION_ID_SET = new Set(SAFE_ACTION_IDS)
const S1_GENERAL_ACTION_IDS = new Set(
  Object.values(SAFE_MEMORY_ACTIONS)
    .filter((x) => x.generalPref && x.allowedStages.includes('S1'))
    .map((x) => x.id),
)

export const ALLOWED_BUNDLE_KEYS = new Set([
  'schemaVersion',
  'policyVersion',
  'generationId',
  'sourceRevision',
  'generatedAt',
  'expiresAt',
  'zone',
  'actions',
])

export const ALLOWED_ACTION_ITEM_KEYS = new Set(['actionId', 'priority'])

export const FORBIDDEN_BUNDLE_KEYS = new Set([
  'claim',
  'coachAction',
  'effectiveMetaphors',
  'rawQuote',
  'parentNote',
  'keyBreakthrough',
  'keyFriction',
  'topicTags',
  'algorithmName',
  'problemFamilyId',
  'evidence',
])

const PROTECTED_EXACT_DOCS = new Set([
  'profile/daily_modeling.json',
  'profile/combinatorics_lab.json',
  'profile/geo_quad_lab.json',
  'profile/daily_plan.json',
  'profile/capability_snapshot.json',
  'profile/memory_bundle.json',
  'profile/retest_tasks.json',
])

const PROTECTED_DOC_PREFIXES = [
  'training/review_events/',
  'profile/personal_memory/',
]

function isPlainObject(v) {
  return Boolean(v && typeof v === 'object' && !Array.isArray(v))
}

function containsForbiddenKeyRecursive(node, depth = 0) {
  if (depth > 8 || node === null || typeof node !== 'object') return ''
  if (Array.isArray(node)) {
    for (const item of node) {
      const hit = containsForbiddenKeyRecursive(item, depth + 1)
      if (hit) return hit
    }
    return ''
  }
  for (const k of Object.keys(node)) {
    if (FORBIDDEN_BUNDLE_KEYS.has(k)) return k
    const hit = containsForbiddenKeyRecursive(node[k], depth + 1)
    if (hit) return hit
  }
  return ''
}

function parseIsoTimestampMs(raw) {
  const s = String(raw || '').trim()
  if (!s) return NaN
  return Date.parse(s)
}

/**
 * 严格校验 profile/memory_bundle.json（additionalProperties: false + 过期/版本/白名单硬校验）。
 * 任何失败均 fail-closed 返回 ok:false 与空 actions[]。
 */
export function validateMemoryBundle(raw, { nowMs = Date.now(), expectedZone = 'oi' } = {}) {
  if (!isPlainObject(raw)) {
    return { ok: false, actions: [], reason: 'not_an_object' }
  }
  const forbiddenHit = containsForbiddenKeyRecursive(raw)
  if (forbiddenHit) {
    return { ok: false, actions: [], reason: `forbidden_key:${forbiddenHit}` }
  }
  for (const k of Object.keys(raw)) {
    if (!ALLOWED_BUNDLE_KEYS.has(k)) {
      return { ok: false, actions: [], reason: `unknown_key:${k}` }
    }
  }
  if (raw.schemaVersion !== 1) {
    return { ok: false, actions: [], reason: 'bad_schema_version' }
  }
  if (raw.policyVersion !== MEMORY_POLICY_VERSION) {
    return { ok: false, actions: [], reason: 'policy_version_mismatch' }
  }
  if (typeof raw.generationId !== 'string' || !/^[a-z0-9_.:-]{3,80}$/i.test(raw.generationId)) {
    return { ok: false, actions: [], reason: 'bad_generation_id' }
  }
  if (typeof raw.sourceRevision !== 'string' || raw.sourceRevision.trim().length < 3 || raw.sourceRevision.length > 120) {
    return { ok: false, actions: [], reason: 'bad_source_revision' }
  }
  if (raw.zone !== expectedZone) {
    return { ok: false, actions: [], reason: 'zone_mismatch' }
  }
  const genMs = parseIsoTimestampMs(raw.generatedAt)
  const expMs = parseIsoTimestampMs(raw.expiresAt)
  if (!Number.isFinite(genMs) || !Number.isFinite(expMs)) {
    return { ok: false, actions: [], reason: 'invalid_timestamp' }
  }
  if (expMs <= genMs || expMs <= nowMs) {
    return { ok: false, actions: [], reason: 'expired_bundle' }
  }
  if (!Array.isArray(raw.actions)) {
    return { ok: false, actions: [], reason: 'actions_not_array' }
  }
  if (raw.actions.length > MAX_BUNDLE_ACTIONS) {
    return { ok: false, actions: [], reason: 'too_many_actions' }
  }
  const seen = new Set()
  const cleanActions = []
  for (const item of raw.actions) {
    if (!isPlainObject(item)) {
      return { ok: false, actions: [], reason: 'action_not_object' }
    }
    for (const ak of Object.keys(item)) {
      if (!ALLOWED_ACTION_ITEM_KEYS.has(ak)) {
        return { ok: false, actions: [], reason: `unknown_action_key:${ak}` }
      }
    }
    const actionId = String(item.actionId || '').trim()
    if (!SAFE_ACTION_ID_SET.has(actionId)) {
      return { ok: false, actions: [], reason: `disallowed_action_id:${actionId}` }
    }
    if (typeof item.priority !== 'number' || !Number.isFinite(item.priority) || item.priority < 0 || item.priority > 100) {
      return { ok: false, actions: [], reason: 'bad_priority' }
    }
    if (seen.has(actionId)) {
      return { ok: false, actions: [], reason: `duplicate_action_id:${actionId}` }
    }
    seen.add(actionId)
    cleanActions.push({ actionId, priority: item.priority })
  }
  return {
    ok: true,
    generationId: raw.generationId,
    sourceRevision: raw.sourceRevision,
    policyVersion: raw.policyVersion,
    zone: raw.zone,
    expiresAt: raw.expiresAt,
    actions: cleanActions,
    reason: 'ok',
  }
}

/**
 * 依据 8 模式权限矩阵，从已校验 bundle 中按需选取 0～2 个安全动作模板（总文本 ≤160 个 Unicode 字符）。
 * 注意：parent pin / locked / mastered 均不得绕过本矩阵。
 */
export function selectSafeMemoryInjection(
  rawBundle,
  {
    mode = 'coach',
    subMode = '',
    stage = 'S1',
    isBugClinicPureTypo = false,
    isMockOrContest = false,
    nowMs = Date.now(),
    expectedZone = 'oi',
  } = {},
) {
  const empty = { text: '', actionIds: [], generationId: '', reason: 'suppressed' }
  if (mode !== 'coach') return { ...empty, reason: 'non_coach_mode' }
  if (subMode === 'closed-book-retest') return { ...empty, reason: 'closed_book_retest' }
  if (subMode === 'stress-gen') return { ...empty, reason: 'stress_gen' }
  if (isMockOrContest) return { ...empty, reason: 'mock_or_contest' }
  if (isBugClinicPureTypo) return { ...empty, reason: 'pure_typo_zero_hint' }

  const checked = validateMemoryBundle(rawBundle, { nowMs, expectedZone })
  if (!checked.ok || checked.actions.length === 0) {
    return { ...empty, reason: checked.ok ? 'empty_actions' : checked.reason }
  }

  const normStage = ['S1', 'S2', 'S3', 'S4', 'S5'].includes(String(stage || '').toUpperCase())
    ? String(stage).toUpperCase()
    : 'S1'

  const eligible = checked.actions
    .filter((a) => {
      const def = SAFE_MEMORY_ACTIONS[a.actionId]
      if (!def || !def.allowedStages.includes(normStage)) return false
      if (normStage === 'S1' && !S1_GENERAL_ACTION_IDS.has(a.actionId)) return false
      return true
    })
    .sort((a, b) => b.priority - a.priority || a.actionId.localeCompare(b.actionId))
    .slice(0, MAX_TURN_ACTIONS)

  if (eligible.length === 0) {
    return { ...empty, generationId: checked.generationId, reason: 'no_stage_match' }
  }

  const header = '【安全教学偏好】'
  const chosenIds = []
  const snippets = []
  for (const act of eligible) {
    const def = SAFE_MEMORY_ACTIONS[act.actionId]
    const nextText = `${header}${[...snippets, def.template].join('')}`
    if (Array.from(nextText).length <= MAX_INJECTION_CODEPOINTS) {
      chosenIds.push(act.actionId)
      snippets.push(def.template)
    }
  }
  if (chosenIds.length === 0) {
    return { ...empty, generationId: checked.generationId, reason: 'over_budget' }
  }
  return {
    text: `${header}${snippets.join('')}`,
    actionIds: chosenIds,
    generationId: checked.generationId,
    reason: 'ok',
  }
}

export function resolveContextScope({ mode = 'coach', subMode = '' } = {}) {
  const m = String(mode || 'coach').trim().toLowerCase()
  const sm = String(subMode || '').trim().toLowerCase()
  if (m === 'parent') return 'parent'
  if (sm === 'closed-book-retest') return 'exam'
  if (sm === 'stress-gen') return 'stress'
  if (sm === 'gesp8-obj-review') return 'obj_review'
  if (sm === 'concept-learn') return 'concept'
  return 'coach'
}

export function normalizeCanonicalProblemKey(rawKey) {
  return String(rawKey || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .slice(0, 120)
}

export function buildThreadIsolationKey({
  mode = 'coach',
  subMode = '',
  problemKey = '',
  attemptId = '',
  policyVersion = MEMORY_POLICY_VERSION,
  memoryGenerationId = '',
} = {}) {
  const normMode = String(mode || 'coach').trim().toLowerCase()
  const normSubMode = String(subMode || '').trim().toLowerCase()
  return {
    mode: normMode,
    subMode: normSubMode,
    problemKey: normalizeCanonicalProblemKey(problemKey),
    attemptId: String(attemptId || '').trim().slice(0, 80),
    policyVersion: Number(policyVersion || MEMORY_POLICY_VERSION),
    contextScope: resolveContextScope({ mode: normMode, subMode: normSubMode }),
    memoryGenerationId: String(memoryGenerationId || '').trim().slice(0, 80),
  }
}

/**
 * 严格判定是否允许复用既有 Codex 线程。
 * 换题、进闭卷、切模式、策略版本变化、尝试 ID 变化或记忆投影代次变化一律返回 false，强制新建隔离线程。
 */
export function canReuseIsolatedThread(prevScope, nextKey) {
  if (!isPlainObject(prevScope) || !isPlainObject(nextKey)) return false
  if (prevScope.mode !== nextKey.mode) return false
  if (prevScope.subMode !== nextKey.subMode) return false
  if (prevScope.contextScope !== nextKey.contextScope) return false
  if (Number(prevScope.policyVersion) !== Number(nextKey.policyVersion)) return false
  if (String(prevScope.problemKey || '') !== String(nextKey.problemKey || '')) return false
  if (String(prevScope.attemptId || '') !== String(nextKey.attemptId || '')) return false
  if (String(prevScope.memoryGenerationId || '') !== String(nextKey.memoryGenerationId || '')) return false
  // 若目标为闭卷复测，必须具有显式匹配的 attemptId 与 exam 作用域
  if (nextKey.contextScope === 'exam' && (!nextKey.attemptId || prevScope.contextScope !== 'exam')) {
    return false
  }
  // 题目无法可靠识别时，为防串题残留，仅当双方均无题号且非考试模式才允许（普通闲聊）
  if (!nextKey.problemKey && nextKey.contextScope === 'exam') {
    return false
  }
  return true
}

/**
 * 跨通道（Codex CLI 新建/失败重建、agy 降级、OpenAI HTTP、跨设备 carryHistory）共用的历史消息过滤器。
 * 闭卷复测模式下，严禁带入此前普通辅导/提示轮的历史消息。
 */
export function filterPriorMessagesForContext(
  priorMessages,
  {
    subMode = '',
    contextScope = '',
    attemptId = '',
    prevContextScope = '',
    prevAttemptId = '',
    problemKey = '',
    prevProblemKey = '',
  } = {},
) {
  const list = Array.isArray(priorMessages) ? priorMessages : []
  const effectiveScope = contextScope || resolveContextScope({ subMode })
  if (effectiveScope === 'exam' || String(subMode || '').trim() === 'closed-book-retest') {
    const cleanAttempt = String(attemptId || '').trim()
    const cleanPrevAttempt = String(prevAttemptId || '').trim()
    if (!cleanAttempt || prevContextScope !== 'exam' || cleanPrevAttempt !== cleanAttempt) {
      return []
    }
    return list.filter((m) => {
      if (!m || (m.role !== 'user' && m.role !== 'assistant')) return false
      if (m.contextScope && m.contextScope !== 'exam') return false
      if (m.attemptId && String(m.attemptId) !== cleanAttempt) return false
      return true
    })
  }
  if (effectiveScope === 'stress') {
    return list.slice(-4)
  }
  const normCurProb = normalizeCanonicalProblemKey(problemKey)
  const normPrevProb = normalizeCanonicalProblemKey(prevProblemKey)
  if (effectiveScope === 'coach' && normCurProb && normPrevProb && normCurProb !== normPrevProb) {
    return []
  }
  return list
}

export function isProtectedDocPath(lowerRel, realLowerRel) {
  const a = String(lowerRel || '').replace(/\\/g, '/').toLowerCase()
  const b = String(realLowerRel || '').replace(/\\/g, '/').toLowerCase()
  if (PROTECTED_EXACT_DOCS.has(a) || PROTECTED_EXACT_DOCS.has(b)) return true
  return PROTECTED_DOC_PREFIXES.some((prefix) => a.startsWith(prefix) || b.startsWith(prefix))
}
