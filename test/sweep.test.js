import { describe, expect, it } from 'vitest'
import { staleCodes } from '../src/lib/sweep.js'

const HOUR = 3600_000
const opts = (over) => ({ now: 100 * HOUR, ttlMs: 12 * HOUR, ...over })

describe('staleCodes', () => {
  it('removes rooms past the time to live and leaves fresh ones', () => {
    const index = {
      OLDONE: { at: 100 * HOUR - 13 * HOUR },
      FRESH1: { at: 100 * HOUR - 1 * HOUR },
      EDGE11: { at: 100 * HOUR - 12 * HOUR }, // exactly at the limit: keep
    }
    expect(staleCodes(index, opts())).toEqual(['OLDONE'])
  })

  it('sweeps an entry with a missing or broken timestamp', () => {
    const index = { JUNK01: {}, JUNK02: { at: 'nonsense' }, JUNK03: { at: 0 } }
    expect(staleCodes(index, opts()).sort()).toEqual(['JUNK01', 'JUNK02', 'JUNK03'])
  })

  it('never touches a room it was told to keep', () => {
    const index = { MINE01: { at: 0 }, OTHER1: { at: 0 } }
    expect(staleCodes(index, opts({ keep: ['MINE01'] }))).toEqual(['OTHER1'])
  })

  it('takes the oldest first and respects the limit', () => {
    const index = {
      AAAAAA: { at: 10 * HOUR },
      BBBBBB: { at: 5 * HOUR },
      CCCCCC: { at: 20 * HOUR },
    }
    expect(staleCodes(index, opts({ limit: 2 }))).toEqual(['BBBBBB', 'AAAAAA'])
  })

  it('copes with nothing to sweep', () => {
    expect(staleCodes(null, opts())).toEqual([])
    expect(staleCodes({}, opts())).toEqual([])
  })
})
