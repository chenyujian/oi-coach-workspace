#!/usr/bin/env node
/**
 * Isolated shadow replay test against the real read-only workspace and
 * a temporary copy of Mac-only qiqi-personal-memory/.
 *
 * Guarantees zero mutation of both repos while verifying schema, action cap,
 * forbidden-key absence, and zero raw LaTeX in projected bundle output.
 */

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DEFAULT_REPO_ROOT = path.resolve(__dirname, '..')
const DEFAULT_MEM_REPO = path.resolve(DEFAULT_REPO_ROOT, '..', 'qiqi-personal-memory')

const FORBIDDEN_KEYS = new Set([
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

function findForbidden(node) {
  if (!node || typeof node !== 'object') return ''
  if (Array.isArray(node)) {
    for (const x of node) {
      const hit = findForbidden(x)
      if (hit) return hit
    }
    return ''
  }
  for (const [k, v] of Object.entries(node)) {
    if (FORBIDDEN_KEYS.has(k)) return k
    const hit = findForbidden(v)
    if (hit) return hit
  }
  return ''
}

export async function testMemoryReplay({ REPO_ROOT = DEFAULT_REPO_ROOT, MEMORY_REPO = DEFAULT_MEM_REPO } = {}) {
  if (!existsSync(MEMORY_REPO)) {
    return 'skipped (Mac-only qiqi-personal-memory repo not present on this host)'
  }
  const pyBin = existsSync('/opt/homebrew/bin/python3.14')
    ? '/opt/homebrew/bin/python3.14'
    : process.platform === 'win32'
      ? 'python'
      : 'python3'

  const tmpMem = await fs.mkdtemp(path.join(os.tmpdir(), 'qiqi-mem-replay-'))
  const bundleFile = path.join(REPO_ROOT, 'profile', 'memory_bundle.json')
  const bundleExistedBefore = existsSync(bundleFile)
  try {
    await fs.cp(MEMORY_REPO, tmpMem, { recursive: true })
    const stdout = execFileSync(
      pyBin,
      [
        path.join(REPO_ROOT, 'scripts', 'memory', 'pipeline.py'),
        '--workspace',
        REPO_ROOT,
        '--memory-repo',
        tmpMem,
        '--shadow',
      ],
      { encoding: 'utf8', timeout: 30_000 },
    )
    const res = JSON.parse(stdout)
    assert.equal(res.ok, true, `Shadow replay failed: ${stdout}`)
    assert.equal(res.shadow, true, 'Replay must run in shadow mode')
    assert.equal(res.bundle?.published, false, 'Shadow replay must NOT publish bundle')
    const bundle = res.bundle?.bundle
    assert.ok(bundle && typeof bundle === 'object', 'Missing projected bundle in shadow output')
    assert.equal(bundle.schemaVersion, 1)
    assert.equal(bundle.policyVersion, 1)
    assert.equal(bundle.zone, 'oi')
    assert.ok(Array.isArray(bundle.actions) && bundle.actions.length <= 5, 'Bundle actions must be <= 5')
    assert.equal(findForbidden(bundle), '', `Forbidden key leaked into bundle: ${findForbidden(bundle)}`)
    const rawStr = JSON.stringify(bundle)
    assert.ok(!/\$[^$]+\$|\\(?:le|ge|times|frac)\b/.test(rawStr), 'Bundle must not contain raw LaTeX')
    assert.equal(existsSync(bundleFile), bundleExistedBefore, 'Shadow replay must NOT create/delete live memory_bundle.json')
    return `shadow replay ok (totalObs=${res.totalObservations}, newObs=${res.newObservations}, concepts=${res.derivedConcepts}, projectedActions=${bundle.actions.length}, processedChats=${res.processedChats})`
  } finally {
    await fs.rm(tmpMem, { recursive: true, force: true }).catch(() => {})
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const msg = await testMemoryReplay({ REPO_ROOT: DEFAULT_REPO_ROOT })
  console.log(`PASS: ${msg}`)
}
