/**
 * Which rooms a sweep should remove.
 *
 * Pure, so the rule about what counts as abandoned is testable without a
 * database. `index` is the raw whoamiIndex snapshot: code -> { at }.
 */
export function staleCodes(index, { now = Date.now(), ttlMs, limit = 25, keep = [] } = {}) {
  if (!index || typeof index !== 'object') return []
  const spared = new Set(keep)
  return Object.entries(index)
    .filter(([code, entry]) => {
      if (spared.has(code)) return false
      const at = Number(entry?.at)
      // An entry with no usable timestamp is junk; treat it as sweepable so a
      // bad write cannot pin a room in the database for ever.
      if (!Number.isFinite(at) || at <= 0) return true
      return now - at > ttlMs
    })
    .sort((a, b) => (Number(a[1]?.at) || 0) - (Number(b[1]?.at) || 0))
    .slice(0, limit)
    .map(([code]) => code)
}
