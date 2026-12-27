import { describe, expect, it } from 'vitest'
import {
  SCORE,
  activeAsker,
  answer,
  ask,
  endRound,
  guess,
  guessers,
  isGameOver,
  judge,
  kick,
  maxSolvers,
  passTurn,
  settleRound,
  standings,
  startRound,
} from '../src/lib/rounds.js'

const DECK = Array.from({ length: 30 }, (_, i) => ({ kind: 'actor', value: `Actor ${i}` }))
const seeded = () => 0.01 // deterministic shuffle

function room(n = 5, rounds = 3) {
  const players = {}
  const order = []
  for (let i = 0; i < n; i++) {
    players[`u${i}`] = { name: `P${i}`, joinedAt: i }
    order.push(`u${i}`)
  }
  return startRound(
    { hostId: 'u0', players, order, settings: { rounds }, scores: {} },
    DECK,
    seeded,
  )
}

const holderOf = (r) => r.round.holder
const qa = (r, value = 'no') => {
  const by = activeAsker(r)
  r = ask(r, { by, text: 'Am I a hero?' })
  return answer(r, { by: holderOf(r), value })
}

describe('round setup', () => {
  it('picks one holder and hides nothing from them', () => {
    const r = room(5)
    expect(r.round.holder).toBeTruthy()
    expect(r.round.secret.value).toMatch(/^Actor/)
    expect(guessers(r)).toHaveLength(4)
    expect(guessers(r)).not.toContain(r.round.holder)
  })

  it('everyone holds once before anyone holds twice', () => {
    let r = room(4, 8)
    const held = [r.round.holder]
    for (let i = 0; i < 3; i++) {
      r = endRound(r)
      r = settleRound(r)
      r = startRound(r, DECK, seeded)
      held.push(r.round.holder)
    }
    expect(new Set(held).size).toBe(4)
  })

  it('never repeats a secret while the deck has fresh ones', () => {
    let r = room(3, 6)
    const seen = [r.round.secret.value]
    for (let i = 0; i < 5; i++) {
      r = settleRound(endRound(r))
      r = startRound(r, DECK, seeded)
      seen.push(r.round.secret.value)
    }
    expect(new Set(seen).size).toBe(seen.length)
  })

  it('refuses to start under three players', () => {
    expect(() => room(2)).toThrow(/at least 3/i)
  })
})

describe('asking and answering', () => {
  it('the holder cannot ask their own question', () => {
    const r = room(5)
    expect(() => ask(r, { by: holderOf(r), text: 'q' })).toThrow(/holding the card/i)
  })

  it('only the player on turn may ask', () => {
    const r = room(5)
    const notTurn = guessers(r).find((u) => u !== activeAsker(r))
    expect(() => ask(r, { by: notTurn, text: 'q' })).toThrow(/not your turn/i)
  })

  it('records the question and passes to the next guesser', () => {
    let r = room(5)
    const first = activeAsker(r)
    r = qa(r, 'yes')
    expect(r.round.feed.at(-1)).toMatchObject({ by: first, type: 'question', answer: 'yes' })
    expect(activeAsker(r)).not.toBe(first)
  })

  it('refuses a second question while one is waiting', () => {
    let r = room(5)
    r = ask(r, { by: activeAsker(r), text: 'q' })
    expect(() => ask(r, { by: activeAsker(r), text: 'q2' })).toThrow(/wait/i)
  })

  it('only the holder may answer', () => {
    let r = room(5)
    r = ask(r, { by: activeAsker(r), text: 'q' })
    const notHolder = guessers(r)[0]
    expect(() => answer(r, { by: notHolder, value: 'yes' })).toThrow(/holder/i)
  })

  it('skips a turn without leaving a trace', () => {
    let r = room(5)
    const first = activeAsker(r)
    r = passTurn(r)
    expect(r.round.feed).toHaveLength(0)
    expect(activeAsker(r)).not.toBe(first)
  })

  it('the asking turn wraps round the guessers only', () => {
    let r = room(4)
    const seen = []
    for (let i = 0; i < 6; i++) {
      seen.push(activeAsker(r))
      r = passTurn(r)
    }
    expect(seen).not.toContain(holderOf(r))
    expect(new Set(seen).size).toBe(3)
  })
})

describe('guessing', () => {
  it('masks a correct guess in the public feed', () => {
    let r = room(5)
    const by = activeAsker(r)
    r = guess(r, { by, text: r.round.secret.value })
    r = judge(r, { by: holderOf(r), correct: true })
    const entry = r.round.feed.at(-1)
    expect(entry.correct).toBe(true)
    expect(entry.text).toMatch(/^•+$/)
    expect(entry.text).not.toContain('Actor')
  })

  it('leaves a wrong guess readable, since it gives nothing away', () => {
    let r = room(5)
    r = guess(r, { by: activeAsker(r), text: 'Somebody Else' })
    r = judge(r, { by: holderOf(r), correct: false })
    expect(r.round.feed.at(-1)).toMatchObject({ correct: false, text: 'Somebody Else' })
  })

  it('a 3-player round ends on the first correct guess', () => {
    let r = room(3)
    expect(maxSolvers(3)).toBe(1)
    r = guess(r, { by: activeAsker(r), text: 'x' })
    r = judge(r, { by: holderOf(r), correct: true })
    expect(r.round.status).toBe('over')
    expect(r.round.solvedBy).toHaveLength(1)
  })

  it('a 5-player round keeps going until a second player gets it', () => {
    let r = room(5)
    expect(maxSolvers(5)).toBe(2)
    r = judge(guess(r, { by: activeAsker(r), text: 'x' }), { by: holderOf(r), correct: true })
    expect(r.round.status).toBe('live')
    r = judge(guess(r, { by: activeAsker(r), text: 'x' }), { by: holderOf(r), correct: true })
    expect(r.round.status).toBe('over')
    expect(r.round.solvedBy).toHaveLength(2)
  })

  it('will not let the same player solve twice', () => {
    let r = room(5)
    const by = activeAsker(r)
    r = judge(guess(r, { by, text: 'x' }), { by: holderOf(r), correct: true })
    // walk the turn back round to them
    while (activeAsker(r) !== by) r = passTurn(r)
    expect(() => guess(r, { by, text: 'x' })).toThrow(/already/i)
  })

  it('refuses any move once the round is over', () => {
    let r = room(3)
    r = judge(guess(r, { by: activeAsker(r), text: 'x' }), { by: holderOf(r), correct: true })
    expect(() => ask(r, { by: guessers(r)[0], text: 'q' })).toThrow(/not running/i)
  })
})

describe('scoring', () => {
  it('pays 10 for the first correct guess and 6 for the second', () => {
    let r = room(5)
    const a = activeAsker(r)
    r = judge(guess(r, { by: a, text: 'x' }), { by: holderOf(r), correct: true })
    const b = activeAsker(r)
    r = judge(guess(r, { by: b, text: 'x' }), { by: holderOf(r), correct: true })
    r = settleRound(r)
    expect(r.scores[a]).toBe(SCORE.FIRST)
    expect(r.scores[b]).toBe(SCORE.SECOND)
  })

  it('docks 2 for each wrong guess', () => {
    let r = room(5)
    const by = activeAsker(r)
    r = judge(guess(r, { by, text: 'nope' }), { by: holderOf(r), correct: false })
    while (activeAsker(r) !== by) r = passTurn(r)
    r = judge(guess(r, { by, text: 'nope again' }), { by: holderOf(r), correct: false })
    r = settleRound(endRound(r))
    expect(r.scores[by]).toBe(-2 * SCORE.WRONG)
  })

  it('pays the holder for running the round either way', () => {
    let r = room(5)
    const h = holderOf(r)
    r = settleRound(endRound(r))
    expect(r.scores[h]).toBe(SCORE.HOLDER)
  })

  it('records what the secret was once the round is settled', () => {
    let r = room(5)
    const secret = r.round.secret.value
    r = settleRound(endRound(r))
    expect(r.history.at(-1)).toMatchObject({ secret: { value: secret } })
  })

  it('will not settle a round that is still running', () => {
    expect(() => settleRound(room(5))).toThrow(/still running/i)
  })

  it('ranks by points, then by fewest rounds held', () => {
    const r = {
      order: ['a', 'b'],
      players: { a: { name: 'A' }, b: { name: 'B' } },
      scores: { a: 10, b: 10 },
      history: [{ holder: 'a' }],
    }
    expect(standings(r).map((p) => p.name)).toEqual(['B', 'A'])
  })
})

describe('the admin', () => {
  it('lets the host remove somebody', () => {
    const r = room(5)
    const victim = guessers(r).at(-1)
    const next = kick(r, { by: 'u0', uid: victim })
    expect(next.order).not.toContain(victim)
    expect(next.players[victim]).toBeUndefined()
  })

  it('refuses a kick from anyone else', () => {
    const r = room(5)
    expect(() => kick(r, { by: 'u1', uid: 'u2' })).toThrow(/only the host/i)
  })

  it('will not let the host remove themselves', () => {
    const r = room(5)
    expect(() => kick(r, { by: 'u0', uid: 'u0' })).toThrow(/yourself/i)
  })

  it('abandons the round if the holder is removed mid-round', () => {
    const r = room(5)
    const next = kick(r, { by: 'u0', uid: holderOf(r) })
    expect(next.round.status).toBe('abandoned')
  })

  it('keeps the asking turn valid after someone leaves', () => {
    let r = room(5)
    r = passTurn(r)
    r = passTurn(r)
    const next = kick(r, { by: 'u0', uid: guessers(r).at(-1) })
    expect(activeAsker(next)).toBeTruthy()
    expect(guessers(next)).toContain(activeAsker(next))
  })
})

describe('the match', () => {
  it('runs for the number of rounds the host set', () => {
    let r = room(4, 2)
    r = settleRound(endRound(r))
    expect(isGameOver(r)).toBe(false)
    r = startRound(r, DECK, seeded)
    r = settleRound(endRound(r))
    expect(isGameOver(r)).toBe(true)
  })
})
