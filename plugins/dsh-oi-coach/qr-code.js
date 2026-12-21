/**
 * Zero-dependency ISO/IEC 18004 QR Code encoder (Byte mode, ECC Level M, Versions 1..6, up to 106 UTF-8 bytes).
 * Used to render offline LAN photo-upload QR codes without calling any external service.
 */

const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)
{
  let x = 1
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x
    GF_LOG[x] = i
    x <<= 1
    if (x & 0x100) x ^= 0x11d
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255]
  }
}

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0
  return GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function rsGeneratorPoly(degree) {
  let poly = [1]
  for (let i = 0; i < degree; i += 1) {
    const next = new Array(poly.length + 1).fill(0)
    const factor = GF_EXP[i]
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j]
      next[j + 1] ^= gfMul(poly[j], factor)
    }
    poly = next
  }
  return poly
}

function rsComputeEcc(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount)
  const rem = new Uint8Array(ecCount)
  for (let i = 0; i < data.length; i += 1) {
    const factor = data[i] ^ rem[0]
    for (let j = 0; j < ecCount - 1; j += 1) {
      rem[j] = rem[j + 1] ^ gfMul(gen[j + 1], factor)
    }
    rem[ecCount - 1] = gfMul(gen[ecCount], factor)
  }
  return rem
}

// ISO/IEC 18004 Table 9 — ECC Level M, Versions 1..6
const QR_VERSIONS_M = [
  { version: 1, size: 21, dataCodewords: 16, blocks: 1, ecPerBlock: 10, align: [] },
  { version: 2, size: 25, dataCodewords: 28, blocks: 1, ecPerBlock: 16, align: [6, 18] },
  { version: 3, size: 29, dataCodewords: 44, blocks: 1, ecPerBlock: 26, align: [6, 22] },
  { version: 4, size: 33, dataCodewords: 64, blocks: 2, ecPerBlock: 18, align: [6, 26] },
  { version: 5, size: 37, dataCodewords: 86, blocks: 2, ecPerBlock: 24, align: [6, 30] },
  { version: 6, size: 41, dataCodewords: 108, blocks: 4, ecPerBlock: 16, align: [6, 34] },
]

function computeFormatBitsM(mask) {
  // ECC Level M = 00 -> 5-bit format data = mask (0..7)
  let d = mask & 0x7
  let rem = d << 10
  for (let i = 14; i >= 10; i -= 1) {
    if ((rem >> i) & 1) rem ^= 0x537 << (i - 10)
  }
  return ((d << 10) | rem) ^ 0x5412
}

function makeBaseMatrix(spec) {
  const n = spec.size
  const modules = Array.from({ length: n }, () => new Uint8Array(n))
  const isFunc = Array.from({ length: n }, () => new Uint8Array(n))

  const setFunc = (r, c, dark) => {
    if (r < 0 || r >= n || c < 0 || c >= n) return
    modules[r][c] = dark ? 1 : 0
    isFunc[r][c] = 1
  }

  const drawFinder = (top, left) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const r = top + dr
        const c = left + dc
        if (r < 0 || r >= n || c < 0 || c >= n) continue
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6
        const dark =
          inOuter &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4))
        setFunc(r, c, dark)
      }
    }
  }

  drawFinder(0, 0)
  drawFinder(0, n - 7)
  drawFinder(n - 7, 0)

  // Timing patterns
  for (let i = 8; i < n - 8; i += 1) {
    setFunc(6, i, i % 2 === 0)
    setFunc(i, 6, i % 2 === 0)
  }

  // Alignment patterns
  const pos = spec.align
  for (let i = 0; i < pos.length; i += 1) {
    for (let j = 0; j < pos.length; j += 1) {
      const cr = pos[i]
      const cc = pos[j]
      if (
        (i === 0 && j === 0) ||
        (i === 0 && j === pos.length - 1) ||
        (i === pos.length - 1 && j === 0)
      ) {
        continue
      }
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc))
          setFunc(cr + dr, cc + dc, dist !== 1)
        }
      }
    }
  }

  // Reserve format info strips & dark module
  for (let i = 0; i <= 8; i += 1) {
    if (i !== 6) {
      setFunc(8, i, false)
      setFunc(i, 8, false)
    }
  }
  for (let i = n - 8; i < n; i += 1) {
    setFunc(8, i, false)
    setFunc(i, 8, false)
  }
  setFunc(n - 8, 8, true)

  return { modules, isFunc }
}

function writeFormatInfo(modules, n, mask) {
  const bits = computeFormatBitsM(mask)
  const bitAt = (idx) => (bits >> idx) & 1

  // Copy 1: around top-left finder
  const tlCoords = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ]
  for (let i = 0; i < 15; i += 1) {
    const [r, c] = tlCoords[i]
    modules[r][c] = bitAt(14 - i)
  }

  // Copy 2: bottom-left (bits 14..8 -> rows n-1..n-7, col 8) and top-right (bits 7..0 -> row 8, cols n-8..n-1)
  for (let i = 0; i < 7; i += 1) {
    modules[n - 1 - i][8] = bitAt(14 - i)
  }
  for (let i = 0; i < 8; i += 1) {
    modules[8][n - 8 + i] = bitAt(7 - i)
  }
}

function maskCond(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0
    case 1: return r % 2 === 0
    case 2: return c % 3 === 0
    case 3: return (r + c) % 3 === 0
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    default: return false
  }
}

function evaluatePenalty(modules, n) {
  let score = 0
  // Rule 1: runs of >=5 same color
  for (let r = 0; r < n; r += 1) {
    let runColor = modules[r][0]
    let runLen = 1
    for (let c = 1; c < n; c += 1) {
      if (modules[r][c] === runColor) {
        runLen += 1
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5)
        runColor = modules[r][c]
        runLen = 1
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5)
  }
  for (let c = 0; c < n; c += 1) {
    let runColor = modules[0][c]
    let runLen = 1
    for (let r = 1; r < n; r += 1) {
      if (modules[r][c] === runColor) {
        runLen += 1
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5)
        runColor = modules[r][c]
        runLen = 1
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5)
  }
  // Rule 2: 2x2 blocks
  for (let r = 0; r < n - 1; r += 1) {
    for (let c = 0; c < n - 1; c += 1) {
      const v = modules[r][c]
      if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
        score += 3
      }
    }
  }
  // Rule 3: finder-like 1:1:3:1:1 patterns
  const matchFinderLike = (arr) => {
    let hits = 0
    for (let i = 0; i <= arr.length - 11; i += 1) {
      const p1 =
        arr[i] === 1 && arr[i + 1] === 0 && arr[i + 2] === 1 && arr[i + 3] === 1 && arr[i + 4] === 1 &&
        arr[i + 5] === 0 && arr[i + 6] === 1 && arr[i + 7] === 0 && arr[i + 8] === 0 && arr[i + 9] === 0 && arr[i + 10] === 0
      const p2 =
        arr[i] === 0 && arr[i + 1] === 0 && arr[i + 2] === 0 && arr[i + 3] === 0 && arr[i + 4] === 1 &&
        arr[i + 5] === 0 && arr[i + 6] === 1 && arr[i + 7] === 1 && arr[i + 8] === 1 && arr[i + 9] === 0 && arr[i + 10] === 1
      if (p1 || p2) hits += 1
    }
    return hits * 40
  }
  for (let r = 0; r < n; r += 1) score += matchFinderLike(modules[r])
  const colBuf = new Uint8Array(n)
  for (let c = 0; c < n; c += 1) {
    for (let r = 0; r < n; r += 1) colBuf[r] = modules[r][c]
    score += matchFinderLike(colBuf)
  }
  // Rule 4: dark ratio balance
  let dark = 0
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) dark += modules[r][c]
  }
  const pct = (dark * 100) / (n * n)
  const k = Math.floor(Math.abs(pct - 50) / 5)
  score += k * 10
  return score
}

export function encodeQrMatrix(text) {
  const bytes = Buffer.from(String(text || ''), 'utf8')
  const spec = QR_VERSIONS_M.find((v) => bytes.length + 2 <= v.dataCodewords)
  if (!spec) {
    throw new Error(`QR 编码内容过长（${bytes.length} 字节，上限 106 字节）`)
  }

  // Build bit stream: Byte mode (0100) + 8-bit length + bytes + terminator + pad bytes
  const bits = []
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i -= 1) bits.push((val >> i) & 1)
  }
  pushBits(0b0100, 4)
  pushBits(bytes.length, 8)
  for (let i = 0; i < bytes.length; i += 1) pushBits(bytes[i], 8)

  const maxDataBits = spec.dataCodewords * 8
  const termLen = Math.min(4, maxDataBits - bits.length)
  for (let i = 0; i < termLen; i += 1) bits.push(0)
  while (bits.length % 8 !== 0) bits.push(0)

  const dataCw = []
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0
    for (let j = 0; j < 8; j += 1) b = (b << 1) | bits[i + j]
    dataCw.push(b)
  }
  let padIdx = 0
  while (dataCw.length < spec.dataCodewords) {
    dataCw.push(padIdx % 2 === 0 ? 0xec : 0x11)
    padIdx += 1
  }

  // Split into RS blocks & interleave
  const blockDataLen = Math.floor(spec.dataCodewords / spec.blocks)
  const dataBlocks = []
  const ecBlocks = []
  for (let b = 0; b < spec.blocks; b += 1) {
    const slice = dataCw.slice(b * blockDataLen, (b + 1) * blockDataLen)
    dataBlocks.push(slice)
    ecBlocks.push(rsComputeEcc(slice, spec.ecPerBlock))
  }

  const finalCodewords = []
  for (let i = 0; i < blockDataLen; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) finalCodewords.push(dataBlocks[b][i])
  }
  for (let i = 0; i < spec.ecPerBlock; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) finalCodewords.push(ecBlocks[b][i])
  }

  const { modules: baseModules, isFunc } = makeBaseMatrix(spec)
  const n = spec.size

  // Place data bits in upward/downward 2-column zigzag
  let bitIdx = 0
  const totalBits = finalCodewords.length * 8
  let upward = true
  for (let rightCol = n - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol -= 1
    for (let step = 0; step < n; step += 1) {
      const r = upward ? n - 1 - step : step
      for (let dc = 0; dc < 2; dc += 1) {
        const c = rightCol - dc
        if (isFunc[r][c]) continue
        let bit = 0
        if (bitIdx < totalBits) {
          bit = (finalCodewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1
          bitIdx += 1
        }
        baseModules[r][c] = bit
      }
    }
    upward = !upward
  }

  // Evaluate all 8 masks & pick minimum penalty
  let bestScore = Infinity
  let bestModules = null
  let bestMask = 0
  for (let mask = 0; mask < 8; mask += 1) {
    const candidate = baseModules.map((row) => Uint8Array.from(row))
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (!isFunc[r][c] && maskCond(mask, r, c)) {
          candidate[r][c] ^= 1
        }
      }
    }
    writeFormatInfo(candidate, n, mask)
    const sc = evaluatePenalty(candidate, n)
    if (sc < bestScore) {
      bestScore = sc
      bestModules = candidate
      bestMask = mask
    }
  }

  const rows = bestModules.map((row) => Array.from(row, (v) => (v ? '1' : '0')).join(''))
  return {
    version: spec.version,
    size: n,
    mask: bestMask,
    rows,
  }
}
