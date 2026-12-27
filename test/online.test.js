import { describe, expect, it } from 'vitest'
import {
  CODE_LENGTH,
  answererSeat,
  isGameOver,
  isValidRoomCode,
  makeRoomCode,
  nextSeat,
  normaliseRoomCode,
  podiumSize,
  seatOrder,
} from '../src/lib/room.js'
import {
  RoomError,
  answerPending,
  applyAction,
  askQuestion,
  voidPending,
  podiumRank,
  progressFor,
  startRoom,
  worthNow,
} from '../src/lib/online.js'
import { shuffle } from '../src/lib/game.js'
import { SCORE } from '../src/lib/game.js'

const deps = { nextSeat, isGameOver, shuffle }

const CARDS = Array.from({ length: 20 }, (_, i) => ({
  n: `Actor ${i}`,
  f: [`Film ${i}A`, `Film ${i}B`, `Film ${i}C`],
}))

function room(names = ['Shashi', 'Anusha', 'Ravi']) {
  const players = {}
  names.forEach((name, i) => (players[`u${i}`] = { name, joinedAt: i }))
  const order = seatOrder(players)
  return startRoom({ code: 'ABC234', status: 'lobby', players, order }, CARDS, deps)
}

const act = (r, a) => applyAction(r, { at: 1, ...a }, deps)
const uidOnTurn = (r) => r.order[r.turn.seat]

describe('room codes', () => {
  it('are six readable characters with no I, O, 0 or 1', () => {
    for (let i = 0; i < 200; i++) {
      const c = makeRoomCode()
      expect(c).toHaveLength(CODE_LENGTH)
      expect(c).not.toMatch(/[IO01]/)
      expect(isValidRoomCode(c)).toBe(true)
    }
  })

  it('rejects codes of the wrong shape', () => {
    expect(isValidRoomCode('ABC')).toBe(false)
    expect(isValidRoomCode('ABCDEI')).toBe(false)
    expect(isValidRoomCode('')).toBe(false)
    expect(isValidRoomCode(null)).toBe(false)
  })

  it('forgives lowercase, spaces and overtyping', () => {
    expect(normaliseRoomCode(' ab c-234x ')).toBe('ABC234')
    expect(normaliseRoomCode('abc234EXTRA')).toBe('ABC234')
  })
})

describe('seating', () => {
  it('orders by join time, with uid as a stable tie-break', () => {
    const players = { zed: { joinedAt: 2 }, amy: { joinedAt: 1 }, bob: { joinedAt: 1 } }
    expect(seatOrder(players)).toEqual(['amy', 'bob', 'zed'])
  })

  it('the player to the left answers, and it rotates with the turn', () => {
    const order = ['a', 'b', 'c']
    expect(answererSeat(order, 0)).toBe(1)
    expect(answererSeat(order, 2)).toBe(0)
  })

  it('skips players who have already solved when passing the turn', () => {
    const order = ['a', 'b', 'c']
    const progress = { b: { solved: true } }
    expect(nextSeat(order, progress, 0)).toBe(2)
  })

  it('still lets a solved player answer, it only stops their turns', () => {
    const order = ['a', 'b', 'c']
    expect(answererSeat(order, 0)).toBe(1) // b answers even once b has solved
    expect(nextSeat(order, { b: { solved: true } }, 0)).toBe(2)
  })

  it('returns null when nobody is left guessing', () => {
    const order = ['a', 'b']
    expect(nextSeat(order, { a: { solved: true }, b: { solved: true } }, 0)).toBeNull()
  })
})

describe('podium', () => {
  it('seats 2 places for 3 players and 3 for more', () => {
    expect(podiumSize(3)).toBe(2)
    expect(podiumSize(4)).toBe(3)
    expect(podiumSize(8)).toBe(3)
  })

  it('ends the race as soon as the podium is full', () => {
    const order = ['a', 'b', 'c', 'd']
    expect(isGameOver(order, { a: { solved: true }, b: { solved: true } })).toBe(false)
    expect(
      isGameOver(order, { a: { solved: true }, b: { solved: true }, c: { solved: true } }),
    ).toBe(true)
  })

  it('ends when everyone has solved even if the podium never filled', () => {
    expect(isGameOver(['a', 'b'], { a: { solved: true }, b: { solved: true } })).toBe(true)
  })

  it('ranks by points, not by who finished first', () => {
    const order = ['a', 'b']
    const progress = {
      a: { solved: true, score: 6, turns: 9 }, // finished first, played worse
      b: { solved: true, score: 12, turns: 3 },
    }
    const ranked = podiumRank(order, progress, { a: { name: 'A' }, b: { name: 'B' } })
    expect(ranked.map((p) => p.name)).toEqual(['B', 'A'])
    expect(ranked.map((p) => p.place)).toEqual([1, 2])
  })

  it('leaves unfinished players off the podium', () => {
    const ranked = podiumRank(['a', 'b'], { a: { solved: true, score: 5 } }, {})
    expect(ranked).toHaveLength(1)
  })
})

describe('starting a room', () => {
  it('deals one distinct actor per player and opens on seat 0', () => {
    const r = room(['A', 'B', 'C', 'D'])
    expect(r.status).toBe('playing')
    expect(r.turn.seat).toBe(0)
    const actors = r.order.map((uid) => r.secrets[uid].actor)
    expect(new Set(actors).size).toBe(4)
    expect(r.order.every((uid) => progressFor(r.progress, uid).turns === 0)).toBe(true)
  })

  it('refuses to start below three players', () => {
    expect(() => room(['A', 'B'])).toThrow(RoomError)
  })

  it('refuses a deck smaller than the table', () => {
    const players = { a: { joinedAt: 0 }, b: { joinedAt: 1 }, c: { joinedAt: 2 } }
    expect(() =>
      startRoom({ players, order: seatOrder(players) }, CARDS.slice(0, 2), deps),
    ).toThrow(RoomError)
  })
})

describe('taking a turn', () => {
  it('records the question and its answer in the public history', () => {
    let r = room()
    r = act(r, { by: uidOnTurn(r), type: 'ask', question: 'Am I a hero?', answer: 'yes' })
    expect(r.history).toHaveLength(1)
    expect(r.history[0]).toMatchObject({ type: 'ask', question: 'Am I a hero?', answer: 'yes' })
  })

  it('passes the turn on after every action', () => {
    let r = room()
    expect(r.turn.seat).toBe(0)
    r = act(r, { by: uidOnTurn(r), type: 'ask', question: 'q', answer: 'no' })
    expect(r.turn.seat).toBe(1)
  })

  it('refuses an action from anyone but the player on turn', () => {
    const r = room()
    expect(() => act(r, { by: r.order[1], type: 'ask', question: 'q', answer: 'yes' })).toThrow(
      /not your turn/i,
    )
  })

  it('refuses an empty question or a non-binary answer', () => {
    const r = room()
    const by = uidOnTurn(r)
    expect(() => act(r, { by, type: 'ask', question: '   ', answer: 'yes' })).toThrow(/question/i)
    expect(() => act(r, { by, type: 'ask', question: 'q', answer: 'maybe' })).toThrow(/yes or no/i)
  })

  it('a guess costs the turn and cannot be combined with a question', () => {
    let r = room()
    const by = uidOnTurn(r)
    r = act(r, { by, type: 'guess', guess: 'Someone', correct: false })
    expect(progressFor(r.progress, by)).toMatchObject({ turns: 1, questions: 0, wrongGuesses: 1 })
    expect(r.history[0].type).toBe('guess')
  })

  it('reveals films in order and stops when they run out', () => {
    let r = room()
    const by = uidOnTurn(r)
    const films = r.secrets[by].films
    for (let i = 0; i < films.length; i++) {
      // Walk the turn back round to the same player each time.
      while (uidOnTurn(r) !== by) {
        r = act(r, { by: uidOnTurn(r), type: 'ask', question: 'q', answer: 'no' })
      }
      r = act(r, { by, type: 'film' })
    }
    expect(r.history.filter((h) => h.type === 'film').map((h) => h.film)).toEqual(films)
    while (uidOnTurn(r) !== by) {
      r = act(r, { by: uidOnTurn(r), type: 'ask', question: 'q', answer: 'no' })
    }
    expect(() => act(r, { by, type: 'film' })).toThrow(/no films/i)
  })

  it('scores a correct guess on what the player spent', () => {
    let r = room()
    const by = uidOnTurn(r)
    r = act(r, { by, type: 'ask', question: 'q1', answer: 'yes' })
    while (uidOnTurn(r) !== by) {
      r = act(r, { by: uidOnTurn(r), type: 'ask', question: 'q', answer: 'no' })
    }
    const expected = worthNow(r.progress, by)
    r = act(r, { by, type: 'guess', guess: r.secrets[by].actor, correct: true })
    expect(progressFor(r.progress, by).solved).toBe(true)
    expect(progressFor(r.progress, by).score).toBe(expected)
    expect(expected).toBe(SCORE.BASE - 1)
  })

  it('names the actor in the history once it is correctly guessed', () => {
    let r = room()
    const by = uidOnTurn(r)
    const actor = r.secrets[by].actor
    r = act(r, { by, type: 'guess', guess: actor, correct: true })
    expect(r.history.at(-1)).toMatchObject({ correct: true, actor })
  })

  it('never gives a solved player another turn', () => {
    let r = room(['A', 'B', 'C', 'D'])
    const first = uidOnTurn(r)
    r = act(r, { by: first, type: 'guess', guess: 'x', correct: true })
    for (let i = 0; i < 12; i++) {
      if (r.status !== 'playing') break
      expect(uidOnTurn(r)).not.toBe(first)
      r = act(r, { by: uidOnTurn(r), type: 'ask', question: 'q', answer: 'no' })
    }
  })

  it('closes the room the moment the podium fills', () => {
    let r = room(['A', 'B', 'C', 'D'])
    for (let i = 0; i < 3; i++) {
      r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
    }
    expect(r.status).toBe('done')
    expect(podiumRank(r.order, r.progress, r.players)).toHaveLength(3)
  })

  it('a 3-player room closes after two solve, leaving one unfinished', () => {
    let r = room()
    r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
    expect(r.status).toBe('playing')
    r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
    expect(r.status).toBe('done')
    expect(r.order.filter((u) => r.progress[u].solved)).toHaveLength(2)
  })

  it('refuses any action once the room is done', () => {
    let r = room()
    r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
    r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
    expect(() => act(r, { by: r.order[2], type: 'ask', question: 'q', answer: 'yes' })).toThrow(
      /not running/i,
    )
  })

  it('does not mutate the room it was handed', () => {
    const r = room()
    const before = JSON.stringify(r)
    act(r, { by: uidOnTurn(r), type: 'ask', question: 'q', answer: 'yes' })
    expect(JSON.stringify(r)).toBe(before)
  })

  it('trims an over-long question rather than storing it whole', () => {
    let r = room()
    r = act(r, { by: uidOnTurn(r), type: 'ask', question: 'x'.repeat(400), answer: 'yes' })
    expect(r.history[0].question.length).toBe(140)
  })
})

describe('the ask handshake', () => {
  const ask = (r, over) =>
    askQuestion(r, { by: uidOnTurn(r), question: 'Am I a hero?', answererUid: r.order[1], ...over })

  it('putting a question out does not yet spend the turn', () => {
    let r = room()
    const by = uidOnTurn(r)
    r = ask(r)
    expect(r.turn.pending).toMatchObject({ question: 'Am I a hero?', askerUid: by })
    expect(progressFor(r.progress, by).turns).toBe(0)
    expect(r.history).toHaveLength(0)
  })

  it('only the designated answerer may answer it', () => {
    let r = room()
    r = ask(r)
    expect(() => answerPending(r, { by: r.order[2], answer: 'yes' }, deps)).toThrow(/someone else/i)
  })

  it('answering commits the question and passes the turn on', () => {
    let r = room()
    const by = uidOnTurn(r)
    r = ask(r)
    r = answerPending(r, { by: r.order[1], answer: 'no' }, deps)
    expect(r.turn.pending).toBeNull()
    expect(r.history.at(-1)).toMatchObject({ question: 'Am I a hero?', answer: 'no' })
    expect(progressFor(r.progress, by).turns).toBe(1)
    expect(r.turn.seat).toBe(1)
  })

  it('voiding leaves no trace and costs the asker nothing', () => {
    let r = room()
    const by = uidOnTurn(r)
    r = ask(r)
    r = voidPending(r, { by: r.order[1] })
    expect(r.turn.pending).toBeNull()
    expect(r.history).toHaveLength(0)
    expect(progressFor(r.progress, by).turns).toBe(0)
    expect(uidOnTurn(r)).toBe(by)
  })

  it('refuses a second question while one is still out', () => {
    let r = room()
    r = ask(r)
    expect(() => ask(r)).toThrow(/already/i)
  })

  it('blocks guessing while a question is awaiting an answer', () => {
    let r = room()
    r = ask(r)
    expect(() => act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })).toThrow(
      /wait/i,
    )
  })

  it('will not let a player answer their own question', () => {
    const r = room()
    const by = uidOnTurn(r)
    expect(() => askQuestion(r, { by, question: 'q', answererUid: by })).toThrow(/someone else/i)
  })
})

describe('firebase safety', () => {
  it('never produces an undefined value anywhere in the room', () => {
    let r = room()
    r = askQuestion(r, { by: uidOnTurn(r), question: 'q', answererUid: r.order[1] })
    r = answerPending(r, { by: r.order[1], answer: 'yes' }, deps)
    r = act(r, { by: uidOnTurn(r), type: 'film' })
    r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })

    const walk = (v, path = 'room') => {
      if (v === undefined) throw new Error(`undefined at ${path}`)
      if (v && typeof v === 'object') {
        for (const [k, child] of Object.entries(v)) walk(child, `${path}.${k}`)
      }
    }
    expect(() => walk(r)).not.toThrow()
    expect(r.turn.pending).toBeNull()
  })
})
