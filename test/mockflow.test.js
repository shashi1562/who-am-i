import { describe, expect, it, vi } from 'vitest'
import { createMockTransport } from '../src/lib/mockTransport.js'

vi.mock('../src/lib/feedback.js', () => ({
  setMuted: vi.fn(),
  sfx: new Proxy({}, { get: () => vi.fn() }),
}))

/** Run the mock with fake timers until a condition holds, or we give up. */
function drive(t, state, predicate, maxMs = 600_000) {
  let elapsed = 0
  while (elapsed < maxMs) {
    if (predicate(state.room)) return elapsed
    vi.advanceTimersByTime(500)
    elapsed += 500
    // Anything waiting on the human is answered immediately.
    const p = state.room?.turn?.pending
    if (p && p.answererUid === t.me) {
      p.type === 'guess' ? t.judge(true) : t.answer('yes')
      continue
    }
    const active = state.room?.order?.[state.room.turn.seat]
    if (active === t.me && !p && state.room.status === 'playing') t.pass()
  }
  return null
}

describe('a demo round actually ends', () => {
  it('reaches the between screen and then the next round', () => {
    vi.useFakeTimers()
    const t = createMockTransport({
      myName: 'Shashi',
      botCount: 2,
      settings: { rounds: 2, turnSeconds: 0 },
      speed: 200,
    })
    const state = { room: null }
    t.subscribe((r) => (state.room = r))
    t.create()
    vi.advanceTimersByTime(5000) // bots trickle in
    expect(state.room.order).toHaveLength(3)

    t.start()
    expect(state.room.status).toBe('playing')

    const took = drive(t, state, (r) => r?.status === 'between')
    expect(took).not.toBeNull()
    expect(state.room.status).toBe('between')
    expect(state.room.roundNo).toBe(1)

    const totalsAfterOne = { ...state.room.totals }
    const firstActors = state.room.order.map((u) => state.room.secrets[u]?.actor)

    t.nextRound()
    expect(state.room.status).toBe('playing')
    expect(state.room.roundNo).toBe(2)
    expect(state.room.totals).toEqual(totalsAfterOne)
    const secondActors = state.room.order.map((u) => state.room.secrets[u]?.actor)
    expect(secondActors.filter(Boolean).some((a) => firstActors.includes(a))).toBe(false)

    const took2 = drive(t, state, (r) => r?.status === 'done')
    expect(took2).not.toBeNull()
    t.destroy()
    vi.useRealTimers()
  })
})
