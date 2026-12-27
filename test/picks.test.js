import { describe, expect, it } from 'vitest'
import {
  allReady,
  chooserFor,
  randomIdentity,
  readyCount,
  resolveIdentity,
  targetFor,
} from '../src/lib/picks.js'

const CARDS = [
  { n: 'Mahesh Babu', f: ['Pokiri', 'Okkadu'] },
  { n: 'Anushka Shetty', f: ['Arundhati'] },
  { n: 'Nani', f: ['Jersey'] },
]

describe('who chooses for whom', () => {
  const order = ['a', 'b', 'c']

  it('you choose for the player on your left, and it wraps', () => {
    expect(targetFor(order, 'a')).toBe('b')
    expect(targetFor(order, 'c')).toBe('a')
  })

  it('and the player on your right chooses for you', () => {
    expect(chooserFor(order, 'b')).toBe('a')
    expect(chooserFor(order, 'a')).toBe('c')
  })

  it('never has you choosing for yourself', () => {
    for (const uid of order) expect(targetFor(order, uid)).not.toBe(uid)
  })

  it('gives everybody exactly one chooser and one target', () => {
    const targets = order.map((u) => targetFor(order, u))
    expect(new Set(targets).size).toBe(order.length)
    const choosers = order.map((u) => chooserFor(order, u))
    expect(new Set(choosers).size).toBe(order.length)
  })

  it('has nobody to choose for in a room of one', () => {
    expect(targetFor(['a'], 'a')).toBeNull()
    expect(targetFor(order, 'zz')).toBeNull()
  })
})

describe('readiness', () => {
  const order = ['a', 'b', 'c']
  it('counts who has decided', () => {
    const players = { a: { ready: true }, b: {}, c: { ready: true } }
    expect(readyCount(players, order)).toBe(2)
    expect(allReady(players, order)).toBe(false)
    expect(allReady({ a: { ready: true }, b: { ready: true }, c: { ready: true } }, order)).toBe(true)
  })
  it('is not ready when the room is empty', () => {
    expect(allReady({}, [])).toBe(false)
  })
})

describe('resolving a typed name', () => {
  it('borrows the films when the name is somebody in the deck', () => {
    expect(resolveIdentity('mahesh babu', CARDS)).toEqual({
      actor: 'Mahesh Babu',
      films: ['Pokiri', 'Okkadu'],
      chosen: true,
    })
  })

  it('takes anything else as typed, with no films to buy', () => {
    expect(resolveIdentity('  Baahubali  ', CARDS)).toEqual({
      actor: 'Baahubali',
      films: [],
      chosen: true,
    })
  })

  it('refuses an empty name', () => {
    expect(resolveIdentity('   ', CARDS)).toBeNull()
    expect(resolveIdentity(null, CARDS)).toBeNull()
  })

  it('caps a silly long one', () => {
    expect(resolveIdentity('x'.repeat(200), CARDS).actor).toHaveLength(60)
  })
})

describe('a random identity', () => {
  it('avoids anything already in play', () => {
    const taken = ['Mahesh Babu', 'nani']
    for (let i = 0; i < 40; i++) {
      expect(randomIdentity(CARDS, taken).actor).toBe('Anushka Shetty')
    }
  })

  it('comes with its films', () => {
    expect(randomIdentity(CARDS, ['Mahesh Babu', 'Nani']).films).toEqual(['Arundhati'])
  })

  it('starts over rather than failing when everything is taken', () => {
    const all = CARDS.map((c) => c.n)
    expect(randomIdentity(CARDS, all)).not.toBeNull()
  })

  it('marks itself as not hand-picked', () => {
    expect(randomIdentity(CARDS, []).chosen).toBe(false)
  })
})
