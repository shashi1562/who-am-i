import { describe, expect, it } from 'vitest'
import {
  SCORE,
  buildSchedule,
  dealCards,
  liveScore,
  makePlayer,
  scoreTurn,
  shuffle,
  standings,
  winners,
} from '../src/lib/game.js'
import { DECKS, DECK_LIST } from '../src/data/decks.js'

const seeded = (seq) => {
  let i = 0
  return () => seq[i++ % seq.length]
}

describe('shuffle', () => {
  it('keeps every item and leaves the original alone', () => {
    const src = [1, 2, 3, 4, 5]
    const out = shuffle(src, seeded([0.1, 0.9, 0.4, 0.6]))
    expect(out).not.toBe(src)
    expect(src).toEqual([1, 2, 3, 4, 5])
    expect([...out].sort()).toEqual([1, 2, 3, 4, 5])
  })
})

describe('scoring', () => {
  it('pays the full base for a solve with no spend', () => {
    expect(scoreTurn({ solved: true })).toBe(SCORE.BASE)
  })

  it('charges 1 a question, 2 a wrong guess, 3 a film reveal', () => {
    expect(scoreTurn({ solved: true, questions: 4 })).toBe(11)
    expect(scoreTurn({ solved: true, wrongGuesses: 2 })).toBe(11)
    expect(scoreTurn({ solved: true, filmsShown: 1 })).toBe(12)
    expect(scoreTurn({ solved: true, questions: 3, wrongGuesses: 1, filmsShown: 1 })).toBe(7)
  })

  it('never drops a solve below the floor, however long it took', () => {
    expect(scoreTurn({ solved: true, questions: 99 })).toBe(SCORE.FLOOR)
  })

  it('pays nothing at all for a turn that was not solved', () => {
    expect(scoreTurn({ solved: false })).toBe(0)
    expect(scoreTurn({ solved: false, questions: 1 })).toBe(0)
  })

  it('liveScore matches what a solve would pay right now', () => {
    const spend = { questions: 5, wrongGuesses: 1, filmsShown: 1 }
    expect(liveScore(spend)).toBe(scoreTurn({ solved: true, ...spend }))
  })
})

describe('dealCards', () => {
  const deck = Array.from({ length: 10 }, (_, i) => ({ n: `C${i}`, f: ['A', 'B'] }))

  it('never deals an identity already used this game', () => {
    const used = deck.slice(0, 9).map((c) => c.n)
    const [card] = dealCards(deck, 1, used)
    expect(card.n).toBe('C9')
  })

  it('starts the deck over once it is exhausted', () => {
    const used = deck.map((c) => c.n)
    const dealt = dealCards(deck, 3, used)
    expect(dealt).toHaveLength(3)
    expect(new Set(dealt.map((c) => c.n)).size).toBe(3)
  })

  it('hands out distinct cards within one deal', () => {
    const dealt = dealCards(deck, 5, [])
    expect(new Set(dealt.map((c) => c.n)).size).toBe(5)
  })
})

describe('buildSchedule', () => {
  it('gives every player one turn per round, in a stable order', () => {
    const s = buildSchedule(3, 2)
    expect(s).toHaveLength(6)
    expect(s.map((x) => x.player)).toEqual([0, 1, 2, 0, 1, 2])
    expect(s.map((x) => x.round)).toEqual([1, 1, 1, 2, 2, 2])
  })
})

describe('standings', () => {
  const p = (name, score, questionsAsked) => ({ ...makePlayer(name), score, questionsAsked })

  it('ranks by points, then by fewest questions spent', () => {
    const order = standings([p('A', 10, 9), p('B', 14, 3), p('C', 14, 1)])
    expect(order.map((x) => x.name)).toEqual(['C', 'B', 'A'])
  })

  it('falls back to seating order for a dead heat', () => {
    const order = standings([p('A', 5, 2), p('B', 5, 2)])
    expect(order.map((x) => x.name)).toEqual(['A', 'B'])
  })

  it('does not mutate the players it was given', () => {
    const list = [p('A', 1, 1), p('B', 9, 1)]
    standings(list)
    expect(list.map((x) => x.name)).toEqual(['A', 'B'])
  })
})

describe('winners', () => {
  it('returns everyone tied at the top', () => {
    const list = [
      { ...makePlayer('A'), score: 12, solved: 1 },
      { ...makePlayer('B'), score: 12, solved: 1 },
      { ...makePlayer('C'), score: 4, solved: 1 },
    ]
    expect(winners(list).map((x) => x.name)).toEqual(['A', 'B'])
  })

  it('declares nobody when nobody solved anything', () => {
    expect(winners([makePlayer('A'), makePlayer('B')])).toEqual([])
  })

  it('handles an empty table without inventing a winner', () => {
    expect(winners([])).toEqual([])
  })
})

describe('decks', () => {
  it('every actor has a name and at least two films to spend', () => {
    for (const deck of DECK_LIST) {
      for (const card of deck.cards) {
        expect(card.n.trim().length).toBeGreaterThan(0)
        expect(card.f.length).toBeGreaterThanOrEqual(2)
        expect(card.f.length).toBeLessThanOrEqual(4)
        card.f.forEach((film) => expect(film.trim().length).toBeGreaterThan(1))
      }
    }
  })

  it('never lists the same film twice for one actor', () => {
    for (const card of DECKS.all.cards) {
      expect(new Set(card.f).size).toBe(card.f.length)
    }
  })

  it('holds no duplicate actors, so a game never repeats one', () => {
    for (const deck of DECK_LIST) {
      const names = deck.cards.map((c) => c.n)
      expect(new Set(names).size).toBe(names.length)
    }
  })

  it('is big enough for the longest possible game (8 players, 3 rounds)', () => {
    for (const deck of DECK_LIST) expect(deck.cards.length).toBeGreaterThanOrEqual(24)
  })

  it('mixes both source decks into Full House', () => {
    expect(DECKS.all.cards).toHaveLength(DECKS.stars.cards.length + DECKS.deep.cards.length)
  })

  it('keeps Star Power free of the Deep Cuts names', () => {
    const deep = new Set(DECKS.deep.cards.map((c) => c.n))
    expect(DECKS.stars.cards.some((c) => deep.has(c.n))).toBe(false)
  })
})
