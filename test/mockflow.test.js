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

describe('choosing for each other, every round', () => {
  const setup = () => {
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
    vi.advanceTimersByTime(5000)
    return { t, state }
  }
  const cards = [
    { n: 'Mahesh Babu', f: ['Pokiri'] },
    { n: 'Nani', f: ['Jersey'] },
    { n: 'Anushka Shetty', f: ['Arundhati'] },
    { n: 'Prabhas', f: ['Mirchi'] },
    { n: 'Samantha', f: ['Eega'] },
    { n: 'Rana Daggubati', f: ['Leader'] },
  ]

  it('puts my typed name on my target and never on me', () => {
    const { t, state } = setup()
    t.openPicking(1)
    expect(state.room.status).toBe('choosing')

    const target = t.myTarget()
    expect(target).not.toBe(t.me)
    t.choose('Mahesh Babu', cards)

    expect(state.room.secrets[target]).toMatchObject({ actor: 'Mahesh Babu', chosen: true })
    expect(state.room.secrets[target].films).toEqual(['Pokiri'])
    expect(state.room.players[t.me].ready).toBe(true)
    // Mine was chosen by somebody else, and is not what I typed.
    expect(state.room.secrets[t.me]?.actor).not.toBe('Mahesh Babu')
    t.destroy()
    vi.useRealTimers()
  })

  it('takes a name that is not in the deck, with no films to buy', () => {
    const { t, state } = setup()
    t.openPicking(1)
    const target = t.myTarget()
    t.choose('Baahubali', cards)
    expect(state.room.secrets[target]).toMatchObject({ actor: 'Baahubali', films: [] })
    t.destroy()
    vi.useRealTimers()
  })

  it('a random pick is marked as not hand-picked', () => {
    const { t, state } = setup()
    t.openPicking(1)
    const target = t.myTarget()
    t.choose(null, cards)
    expect(state.room.secrets[target].chosen).toBe(false)
    expect(state.room.secrets[target].actor).toBeTruthy()
    t.destroy()
    vi.useRealTimers()
  })

  it('everybody is ready, and I can see every identity except my own', () => {
    const { t, state } = setup()
    t.openPicking(1)
    t.choose('Nani', cards)
    expect(t.everyoneReady()).toBe(true)
    t.beginPlay()

    // The transport withholds my own card, so two of three are visible to me.
    const visible = state.room.order
      .filter((u) => u !== t.me)
      .map((u) => state.room.secrets[u]?.actor)
    expect(visible.filter(Boolean)).toHaveLength(2)
    expect(new Set(visible).size).toBe(2)
    expect(state.room.secrets[t.me]).toBeUndefined() // mine, still hidden
    t.destroy()
    vi.useRealTimers()
  })

  it('chooses afresh for round two instead of reusing round one', () => {
    const { t, state } = setup()
    t.openPicking(1)
    t.choose('Nani', cards)
    t.beginPlay()
    const firstTarget = t.myTarget()
    expect(state.room.secrets[firstTarget].actor).toBe('Nani')

    // Play the round out so the match moves on.
    let guard = 0
    while (state.room.status === 'playing' && guard++ < 400) {
      vi.advanceTimersByTime(500)
      const p = state.room.turn.pending
      if (p && p.answererUid === t.me) {
        p.type === 'guess' ? t.judge(true) : t.answer('yes')
      } else if (state.room.order[state.room.turn.seat] === t.me && !p) {
        t.pass()
      }
    }
    expect(state.room.status).toBe('between')

    t.openPicking(2)
    expect(state.room.status).toBe('choosing')
    // Round one's identities are gone; nobody is holding anything yet.
    expect(state.room.secrets[firstTarget]).toBeUndefined()
    expect(state.room.players[t.me].ready).toBeFalsy()

    t.choose('Samantha', cards)
    expect(state.room.secrets[t.myTarget()].actor).toBe('Samantha')
    t.destroy()
    vi.useRealTimers()
  })
})
