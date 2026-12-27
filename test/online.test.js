import { describe, expect, it } from 'vitest'
import {
  CODE_LENGTH,
  HOST_GRACE_MS,
  answererSeat,
  hostIsAbsent,
  successorHost,
  isGameOver,
  isValidRoomCode,
  makeRoomCode,
  nextSeat,
  normaliseRoomCode,
  maxFinishers,
  seatOrder,
} from '../src/lib/room.js'
import {
  MAX_PASSES,
  RoomError,
  chatMessage,
  dealRound,
  matchStandings,
  judgeGuess,
  proposeGuess,
  isTurnExpired,
  kickPlayer,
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
  it('lets all but one finish up to 4 players, all but two from 5 up', () => {
    expect(maxFinishers(3)).toBe(2)
    expect(maxFinishers(4)).toBe(3)
    expect(maxFinishers(5)).toBe(3)
    expect(maxFinishers(6)).toBe(4)
    expect(maxFinishers(7)).toBe(5)
    expect(maxFinishers(8)).toBe(6)
  })

  it('always leaves at least one player unfinished', () => {
    for (let n = 3; n <= 8; n++) expect(maxFinishers(n)).toBeLessThan(n)
  })

  it('ends the race as soon as enough players have finished', () => {
    const order = ['a', 'b', 'c', 'd']
    expect(isGameOver(order, { a: { solved: true }, b: { solved: true } })).toBe(false)
    expect(
      isGameOver(order, { a: { solved: true }, b: { solved: true }, c: { solved: true } }),
    ).toBe(true)
  })

  it('with 6 players it runs until four are home, not three', () => {
    const order = ['a', 'b', 'c', 'd', 'e', 'f']
    const solved = (...ids) => Object.fromEntries(ids.map((i) => [i, { solved: true }]))
    expect(isGameOver(order, solved('a', 'b', 'c'))).toBe(false)
    expect(isGameOver(order, solved('a', 'b', 'c', 'd'))).toBe(true)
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

  it('closes the ROUND the moment enough players finish', () => {
    let r = room(['A', 'B', 'C', 'D'])
    for (let i = 0; i < 3; i++) {
      r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
    }
    // More rounds remain, so the match pauses rather than ending.
    expect(r.status).toBe('between')
    expect(podiumRank(r.order, r.progress, r.players)).toHaveLength(3)
  })

  it('a 3-player round closes after two solve, leaving one unfinished', () => {
    let r = room()
    r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
    expect(r.status).toBe('playing')
    r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
    expect(r.status).not.toBe('playing')
    expect(r.order.filter((u) => r.progress[u].solved)).toHaveLength(2)
  })

  it('refuses any action once the round is over', () => {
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

describe('admin controls', () => {
  const settings = (over) => ({ rounds: 4, turnSeconds: 0, ...over })
  const roomWith = (names, over) => {
    const players = {}
    names.forEach((n, i) => (players[`u${i}`] = { name: n, joinedAt: i }))
    const order = seatOrder(players)
    return startRoom(
      { code: 'ABC234', status: 'lobby', hostId: 'u0', players, order, settings: settings(over) },
      CARDS,
      deps,
    )
  }

  describe('rounds', () => {
    it('counts a pass each time the table comes full circle', () => {
      let r = roomWith(['A', 'B', 'C'])
      expect(r.turn.pass).toBe(1)
      r = act(r, { by: uidOnTurn(r), type: 'pass' })
      r = act(r, { by: uidOnTurn(r), type: 'pass' })
      expect(r.turn.pass).toBe(1)
      r = act(r, { by: uidOnTurn(r), type: 'pass' }) // wraps to seat 0
      expect(r.turn.pass).toBe(2)
    })

    it('the host setting counts rounds, not passes of the table', () => {
      let r = roomWith(['A', 'B', 'C'], { rounds: 4 })
      expect(r.roundNo).toBe(1)
      r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
      r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
      expect(r.status).toBe('between')
      expect(r.roundNo).toBe(1)
    })

    it('a one-round match ends as soon as that round does', () => {
      let r = roomWith(['A', 'B', 'C', 'D'], { rounds: 1 })
      for (let i = 0; i < 3; i++) {
        r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
      }
      expect(r.status).toBe('done')
    })
  })

  describe('the turn timer', () => {
    it('sets no deadline when the timer is switched off', () => {
      const r = roomWith(['A', 'B', 'C'], { turnSeconds: 0 })
      expect(r.turn.deadline).toBeNull()
      expect(isTurnExpired(r, Date.now() + 999999)).toBe(false)
    })

    it('gives the player on turn a deadline, and renews it on handover', () => {
      const now = 1_000_000
      let r = roomWith(['A', 'B', 'C'], { turnSeconds: 30 })
      expect(r.turn.deadline).toBeGreaterThan(Date.now())
      r = act(r, { by: uidOnTurn(r), type: 'pass', at: now })
      expect(r.turn.deadline).toBe(now + 30_000)
    })

    it('reports an expired turn only while the game is running', () => {
      const now = 1_000_000
      let r = roomWith(['A', 'B', 'C'], { turnSeconds: 30 })
      r = act(r, { by: uidOnTurn(r), type: 'pass', at: now })
      expect(isTurnExpired(r, now + 29_000)).toBe(false)
      expect(isTurnExpired(r, now + 31_000)).toBe(true)
      expect(isTurnExpired({ ...r, status: 'done' }, now + 31_000)).toBe(false)
    })

    it('a pass costs nothing — a timeout must not be a punishment', () => {
      let r = roomWith(['A', 'B', 'C'])
      const by = uidOnTurn(r)
      r = act(r, { by, type: 'pass' })
      const p = progressFor(r.progress, by)
      expect(p).toMatchObject({ turns: 0, questions: 0, wrongGuesses: 0 })
      expect(r.history.at(-1)).toMatchObject({ type: 'pass', uid: by })
    })

    it('a pass is refused from anyone but the player on turn', () => {
      const r = roomWith(['A', 'B', 'C'])
      expect(() => act(r, { by: r.order[1], type: 'pass' })).toThrow(/not your turn/i)
    })
  })

  describe('kicking', () => {
    it('removes the player, their card and their score', () => {
      const r = roomWith(['A', 'B', 'C', 'D'])
      const victim = r.order[3]
      const next = kickPlayer(r, { by: 'u0', uid: victim }, deps)
      expect(next.order).not.toContain(victim)
      expect(next.players[victim]).toBeUndefined()
      expect(next.secrets[victim]).toBeUndefined()
      expect(next.progress[victim]).toBeUndefined()
    })

    it('only the host may do it, and never to themselves', () => {
      const r = roomWith(['A', 'B', 'C', 'D'])
      expect(() => kickPlayer(r, { by: 'u1', uid: 'u2' }, deps)).toThrow(/only the host/i)
      expect(() => kickPlayer(r, { by: 'u0', uid: 'u0' }, deps)).toThrow(/yourself/i)
    })

    it('moves the turn on if the player kicked was holding it', () => {
      let r = roomWith(['A', 'B', 'C', 'D'])
      // Seat 0 is the host, who cannot be removed, so move the turn on first.
      r = act(r, { by: uidOnTurn(r), type: 'pass' })
      const onTurn = uidOnTurn(r)
      expect(onTurn).not.toBe('u0')
      const next = kickPlayer(r, { by: 'u0', uid: onTurn }, deps)
      expect(next.order[next.turn.seat]).not.toBe(onTurn)
      expect(next.order).toContain(next.order[next.turn.seat])
    })

    it('drops a question that nobody is left to answer', () => {
      let r = roomWith(['A', 'B', 'C', 'D'])
      r = askQuestion(r, { by: uidOnTurn(r), question: 'q', answererUid: r.order[1] })
      expect(r.turn.pending).toBeTruthy()
      const next = kickPlayer(r, { by: 'u0', uid: r.order[1] }, deps)
      expect(next.turn.pending).toBeNull()
    })

    it('leaves an unrelated pending question alone', () => {
      let r = roomWith(['A', 'B', 'C', 'D'])
      r = askQuestion(r, { by: uidOnTurn(r), question: 'q', answererUid: r.order[1] })
      const next = kickPlayer(r, { by: 'u0', uid: r.order[3] }, deps)
      expect(next.turn.pending).toMatchObject({ question: 'q' })
    })

    it('ends the game if it drops below three players', () => {
      const r = roomWith(['A', 'B', 'C'])
      const next = kickPlayer(r, { by: 'u0', uid: r.order[2] }, deps)
      expect(next.status).toBe('done')
    })

    it('always leaves the seat pointing at a player who still exists', () => {
      let r = roomWith(['A', 'B', 'C', 'D', 'E'])
      r = act(r, { by: uidOnTurn(r), type: 'pass' })
      r = act(r, { by: uidOnTurn(r), type: 'pass' })
      r = act(r, { by: uidOnTurn(r), type: 'pass' })
      const next = kickPlayer(r, { by: 'u0', uid: r.order[4] }, deps)
      expect(next.turn.seat).toBeLessThan(next.order.length)
      expect(next.order[next.turn.seat]).toBeTruthy()
    })
  })
})

describe('skip and chat', () => {
  const hosted = () => {
    const players = { u0: { name: 'A', joinedAt: 0 }, u1: { name: 'B', joinedAt: 1 }, u2: { name: 'C', joinedAt: 2 } }
    const order = seatOrder(players)
    return startRoom(
      { status: 'lobby', hostId: 'u0', players, order, settings: { rounds: 4, turnSeconds: 0 } },
      CARDS,
      deps,
    )
  }

  it('the player on turn can skip themselves', () => {
    let r = hosted()
    const by = uidOnTurn(r)
    r = act(r, { by, type: 'pass' })
    expect(progressFor(r.progress, by).turns).toBe(0)
    expect(uidOnTurn(r)).not.toBe(by)
  })

  it('the host can skip somebody who has stalled', () => {
    let r = hosted()
    r = act(r, { by: uidOnTurn(r), type: 'pass' }) // move off the host's own seat
    const stalled = uidOnTurn(r)
    expect(stalled).not.toBe('u0')
    r = act(r, { by: 'u0', type: 'pass' })
    expect(uidOnTurn(r)).not.toBe(stalled)
    expect(r.history.at(-1)).toMatchObject({ type: 'pass', uid: stalled })
  })

  it('a non-host still cannot skip anyone else', () => {
    let r = hosted()
    r = act(r, { by: uidOnTurn(r), type: 'pass' })
    const other = r.order.find((u) => u !== uidOnTurn(r) && u !== 'u0')
    expect(() => act(r, { by: other, type: 'pass' })).toThrow(/not your turn/i)
  })

  it('a host skip is still free for the player skipped', () => {
    let r = hosted()
    r = act(r, { by: uidOnTurn(r), type: 'pass' })
    const stalled = uidOnTurn(r)
    r = act(r, { by: 'u0', type: 'pass' })
    expect(progressFor(r.progress, stalled)).toMatchObject({ turns: 0, wrongGuesses: 0 })
  })

  it('trims and caps a chat line, and drops an empty one', () => {
    expect(chatMessage({ uid: 'u', name: 'A', text: '   ' })).toBeNull()
    expect(chatMessage({ uid: 'u', name: 'A', text: '  hi  ' })).toMatchObject({ text: 'hi' })
    expect(chatMessage({ uid: 'u', name: 'A', text: 'x'.repeat(500) }).text).toHaveLength(200)
    expect(chatMessage({ uid: 'u', name: 'A'.repeat(50), text: 'hi' }).name).toHaveLength(14)
  })
})

describe('judging a guess', () => {
  const r3 = () => {
    const players = { u0: { name: 'A', joinedAt: 0 }, u1: { name: 'B', joinedAt: 1 }, u2: { name: 'C', joinedAt: 2 } }
    const order = seatOrder(players)
    return startRoom({ status: 'lobby', hostId: 'u0', players, order, settings: { rounds: 4, turnSeconds: 0 } }, CARDS, deps)
  }
  const propose = (r, over) =>
    proposeGuess(r, { by: uidOnTurn(r), guess: 'Someone', answererUid: r.order[1], ...over })

  it('a guess waits to be judged and does not spend the turn yet', () => {
    let r = r3()
    const by = uidOnTurn(r)
    r = propose(r)
    expect(r.turn.pending).toMatchObject({ type: 'guess', guess: 'Someone', askerUid: by })
    expect(progressFor(r.progress, by).turns).toBe(0)
    expect(r.history).toHaveLength(0)
  })

  it('only the designated judge may rule on it', () => {
    let r = r3()
    r = propose(r)
    expect(() => judgeGuess(r, { by: r.order[2], correct: true }, deps)).toThrow(/someone else/i)
  })

  it('a correct ruling banks the points and names the actor', () => {
    let r = r3()
    const by = uidOnTurn(r)
    r = propose(r)
    r = judgeGuess(r, { by: r.order[1], correct: true }, deps)
    expect(progressFor(r.progress, by).solved).toBe(true)
    expect(r.history.at(-1)).toMatchObject({ type: 'guess', correct: true })
    expect(r.history.at(-1).actor).toBeTruthy()
    expect(r.turn.pending).toBeNull()
  })

  it('a wrong ruling costs two and passes the turn on', () => {
    let r = r3()
    const by = uidOnTurn(r)
    r = propose(r)
    r = judgeGuess(r, { by: r.order[1], correct: false }, deps)
    expect(progressFor(r.progress, by)).toMatchObject({ solved: false, wrongGuesses: 1 })
    expect(uidOnTurn(r)).not.toBe(by)
  })

  it('refuses to answer a guess yes or no, or to void it', () => {
    let r = r3()
    r = propose(r)
    expect(() => answerPending(r, { by: r.order[1], answer: 'yes' }, deps)).toThrow(/guess to judge/i)
    expect(() => voidPending(r, { by: r.order[1] })).toThrow(/right or wrong/i)
  })

  it('will not let a player guess out of turn or twice at once', () => {
    let r = r3()
    expect(() => propose(r, { by: r.order[2] })).toThrow(/not your turn/i)
    r = propose(r)
    expect(() => propose(r)).toThrow(/already/i)
  })

  it('refuses an empty guess', () => {
    const r = r3()
    expect(() => propose(r, { guess: '   ' })).toThrow(/type the name/i)
  })
})

describe('host migration', () => {
  const players = (spec) =>
    Object.fromEntries(spec.map(([uid, online], i) => [uid, { name: uid, joinedAt: i, online }]))

  it('spots a host who has disconnected or been removed', () => {
    expect(hostIsAbsent(players([['a', true]]), 'a')).toBe(false)
    expect(hostIsAbsent(players([['a', false]]), 'a')).toBe(true)
    expect(hostIsAbsent(players([['b', true]]), 'a')).toBe(true) // host gone entirely
    expect(hostIsAbsent({}, null)).toBe(true)
  })

  it('hands over to the earliest joiner who is still connected', () => {
    const p = players([['a', false], ['b', false], ['c', true], ['d', true]])
    expect(successorHost(p, ['a', 'b', 'c', 'd'], 'a')).toBe('c')
  })

  it('never hands the room back to the host who left', () => {
    const p = players([['a', true], ['b', true]])
    expect(successorHost(p, ['a', 'b'], 'a')).toBe('b')
  })

  it('returns nobody when everyone else has gone too', () => {
    const p = players([['a', false], ['b', false]])
    expect(successorHost(p, ['a', 'b'], 'a')).toBeNull()
  })

  it('treats a player with no online flag as present, not absent', () => {
    const p = { a: { joinedAt: 0 }, b: { joinedAt: 1 } }
    expect(hostIsAbsent(p, 'a')).toBe(false)
    expect(successorHost(p, ['a', 'b'], 'a')).toBe('b')
  })

  it('every device picks the same successor from one snapshot', () => {
    const p = players([['a', false], ['b', true], ['c', true]])
    const order = ['a', 'b', 'c']
    const picks = order.map(() => successorHost(p, order, 'a'))
    expect(new Set(picks).size).toBe(1)
  })
})

describe('a match of several rounds', () => {
  const build = (names = ['A', 'B', 'C'], rounds = 3) => {
    const players = {}
    names.forEach((n, i) => (players[`u${i}`] = { name: n, joinedAt: i }))
    const order = seatOrder(players)
    return startRoom(
      { status: 'lobby', hostId: 'u0', players, order, settings: { rounds, turnSeconds: 0 } },
      CARDS,
      deps,
    )
  }
  // Three players: two solving ends the round.
  const finishRound = (r) => {
    while (r.status === 'playing') {
      r = act(r, { by: uidOnTurn(r), type: 'guess', guess: 'x', correct: true })
    }
    return r
  }

  it('pauses between rounds instead of ending the match', () => {
    let r = build(['A', 'B', 'C'], 3)
    expect(r.roundNo).toBe(1)
    r = finishRound(r)
    expect(r.status).toBe('between')
    expect(r.status).not.toBe('done')
  })

  it('only finishes once the last round is played', () => {
    let r = build(['A', 'B', 'C'], 2)
    r = finishRound(r)
    expect(r.status).toBe('between')
    r = dealRound(r, CARDS, deps, { roundNo: 2 })
    r = finishRound(r)
    expect(r.status).toBe('done')
    expect(r.roundNo).toBe(2)
  })

  it('carries scores from one round to the next', () => {
    let r = build(['A', 'B', 'C'], 3)
    r = finishRound(r)
    const afterOne = { ...r.totals }
    expect(Object.values(afterOne).some((v) => v > 0)).toBe(true)

    r = dealRound(r, CARDS, deps, { roundNo: 2 })
    expect(r.totals).toEqual(afterOne) // carried, not reset
    expect(Object.values(r.progress).every((p) => p.score === 0)).toBe(true)
    r = finishRound(r)
    for (const uid of r.order) expect(r.totals[uid]).toBeGreaterThanOrEqual(afterOne[uid] ?? 0)
  })

  it('deals everybody a brand new actor each round', () => {
    let r = build(['A', 'B', 'C'], 3)
    const first = r.order.map((u) => r.secrets[u].actor)
    r = dealRound(finishRound(r), CARDS, deps, { roundNo: 2 })
    const second = r.order.map((u) => r.secrets[u].actor)
    expect(second.some((a) => first.includes(a))).toBe(false)
    expect(new Set(second).size).toBe(3)
  })

  it('wipes the feed and the solved flags for the new round', () => {
    let r = build(['A', 'B', 'C'], 3)
    r = dealRound(finishRound(r), CARDS, deps, { roundNo: 2 })
    expect(r.history).toEqual([])
    expect(Object.values(r.progress).every((p) => !p.solved)).toBe(true)
    expect(r.turn).toMatchObject({ seat: 0, pending: null, pass: 1 })
  })

  it('ends a round nobody solves rather than running for ever', () => {
    let r = build(['A', 'B', 'C'], 3)
    for (let i = 0; i < 200 && r.status === 'playing'; i++) {
      r = act(r, { by: uidOnTurn(r), type: 'pass' })
    }
    expect(r.status).toBe('between')
    expect(r.turn.pass).toBeLessThanOrEqual(MAX_PASSES + 1)
  })

  it('ranks the match on totals, not on the round just played', () => {
    const room = {
      order: ['a', 'b'],
      players: { a: { name: 'A' }, b: { name: 'B' } },
      totals: { a: 30, b: 12 },
      progress: { a: { score: 0 }, b: { score: 14 } },
    }
    expect(matchStandings(room).map((p) => p.name)).toEqual(['A', 'B'])
    expect(matchStandings(room)[0]).toMatchObject({ total: 30, round: 0 })
  })

  it('does not repeat an identity across rounds', () => {
    let r = build(['A', 'B', 'C'], 4)
    const seen = new Set(r.order.map((u) => r.secrets[u].actor))
    for (let n = 2; n <= 4; n++) {
      r = dealRound(finishRound(r), CARDS, deps, { roundNo: n })
      for (const u of r.order) {
        expect(seen.has(r.secrets[u].actor)).toBe(false)
        seen.add(r.secrets[u].actor)
      }
    }
    expect(seen.size).toBe(12)
  })
})
