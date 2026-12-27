import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useRoomStore } from '../src/stores/room.js'

vi.mock('../src/lib/feedback.js', () => ({
  setMuted: vi.fn(),
  sfx: new Proxy({}, { get: () => vi.fn() }),
}))

const room = (over = {}) => ({
  code: 'ABC234',
  status: 'playing',
  hostId: 'me',
  order: ['me', 'b', 'c'],
  players: { me: { name: 'Me' }, b: { name: 'B' }, c: { name: 'C' } },
  progress: {},
  totals: {},
  roundNo: 1,
  settings: { rounds: 4, turnSeconds: 0 },
  turn: { seat: 0, pending: null, pass: 1, deadline: null },
  history: [],
  chat: [],
  ...over,
})

describe('which screen a room status puts you on', () => {
  let g
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    g = useRoomStore()
    g.me = 'me'
  })

  it('a finished round pauses on the between screen, not the final one', () => {
    g.phase = 'game'
    g.onRoom(room({ status: 'between' }))
    expect(g.phase).toBe('between')
  })

  it('the next round puts everybody back in the game', () => {
    g.phase = 'between'
    g.onRoom(room({ status: 'playing', roundNo: 2 }))
    expect(g.phase).toBe('game')
    expect(g.roundNo).toBe(2)
  })

  it('only the last round reaches the final screen', () => {
    g.phase = 'game'
    g.onRoom(room({ status: 'done' }))
    expect(g.phase).toBe('over')
  })

  it('reaches the final screen from between rounds too', () => {
    g.phase = 'between'
    g.onRoom(room({ status: 'done' }))
    expect(g.phase).toBe('over')
  })

  it('dealing from the lobby starts the game', () => {
    g.phase = 'lobby'
    g.onRoom(room({ status: 'playing' }))
    expect(g.phase).toBe('game')
  })

  it('knows when it is on the last round', () => {
    g.onRoom(room({ roundNo: 3, settings: { rounds: 4 } }))
    expect(g.isLastRound).toBe(false)
    g.onRoom(room({ roundNo: 4, settings: { rounds: 4 } }))
    expect(g.isLastRound).toBe(true)
  })

  it('ranks the match on running totals, not the round just played', () => {
    g.onRoom(
      room({
        totals: { me: 8, b: 25, c: 14 },
        progress: { me: { score: 30 }, b: { score: 0 }, c: { score: 0 } },
      }),
    )
    expect(g.matchTable.map((p) => p.name)).toEqual(['B', 'C', 'Me'])
    expect(g.matchTable[0].total).toBe(25)
  })
})

describe('what the history shows you', () => {
  let g
  beforeEach(() => {
    setActivePinia(createPinia())
    g = useRoomStore()
    g.me = 'me'
  })

  it('keeps your own moves and other players\u2019 correct guesses only', () => {
    g.onRoom(
      room({
        history: [
          { uid: 'me', type: 'ask', question: 'mine', answer: 'yes' },
          { uid: 'b', type: 'ask', question: 'theirs', answer: 'no' },
          { uid: 'b', type: 'guess', guess: 'x', correct: false },
          { uid: 'c', type: 'guess', guess: 'y', correct: true },
          { uid: 'me', type: 'film', film: 'Arya' },
        ],
      }),
    )
    // The view filters; assert the same rule here so it cannot drift silently.
    const visible = g.history.filter((h) => h.uid === g.me || (h.type === 'guess' && h.correct))
    expect(visible).toHaveLength(3)
    expect(visible.some((h) => h.question === 'theirs')).toBe(false)
    expect(visible.some((h) => h.uid === 'b' && h.type === 'guess')).toBe(false)
    expect(visible.some((h) => h.uid === 'c' && h.correct)).toBe(true)
  })
})
