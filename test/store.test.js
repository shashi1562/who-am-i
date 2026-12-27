import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useGameStore } from '../src/stores/game.js'
import { SCORE } from '../src/lib/game.js'

// The store makes noise and vibrates; neither exists in happy-dom.
vi.mock('../src/lib/feedback.js', () => ({
  setMuted: vi.fn(),
  sfx: new Proxy({}, { get: () => vi.fn() }),
}))

function seat(store, names, opts = {}) {
  store.names = names
  store.deckId = opts.deckId ?? 'all'
  store.rounds = opts.rounds ?? 1
  store.timerSeconds = opts.timerSeconds ?? 0
  store.startGame()
}

describe('game store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('refuses to start without enough players', () => {
    const g = useGameStore()
    g.names = ['Shashi', 'Anu', '']
    expect(g.canStart).toBe(false)
    g.startGame()
    // The local game now opens on setup; its old home screen is gone.
    expect(g.phase).toBe('setup')
  })

  it('refuses to start when two players share a name', () => {
    const g = useGameStore()
    g.names = ['Anu', 'anu', 'Ravi']
    expect(g.canStart).toBe(false)
  })

  it('deals a turn and schedules everyone once per round', () => {
    const g = useGameStore()
    seat(g, ['Shashi', 'Anu', 'Ravi'], { rounds: 2 })
    expect(g.phase).toBe('turn')
    expect(g.turnsTotal).toBe(6)
    expect(g.currentPlayer.name).toBe('Shashi')
    expect(g.turn.card).toBeTruthy()
    expect(g.turn.status).toBe('handoff')
  })

  it('keeps the identity hidden until the room reveals it', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    expect(g.turn.status).toBe('handoff')
    g.reveal()
    expect(g.turn.status).toBe('live')
  })

  it('ignores answers until the card is live', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    g.answer('yes')
    expect(g.turn.answers).toHaveLength(0)
    g.reveal()
    g.answer('yes')
    g.answer('no')
    expect(g.turn.answers).toEqual(['yes', 'no'])
  })

  it('charges questions, wrong guesses and film reveals against the live score', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    g.reveal()
    g.answer('yes')
    g.answer('no')
    g.wrongGuess()
    g.revealFilm()
    expect(g.livePoints).toBe(SCORE.BASE - 2 - 2 - 3)
  })

  it('stops revealing films once the actor has none left', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    g.reveal()
    const available = g.turn.card.f.length
    for (let i = 0; i < available + 3; i++) g.revealFilm()
    expect(g.turn.filmsShown).toBe(available)
    expect(g.filmsLeft).toBe(0)
    expect(g.revealedFilms).toEqual(g.turn.card.f)
  })

  it('reveals films in order, so the first one shown is the first listed', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    g.reveal()
    g.revealFilm()
    expect(g.revealedFilms).toEqual([g.turn.card.f[0]])
  })

  it('undo takes back the last answer and refunds the point', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    g.reveal()
    g.answer('yes')
    g.answer('maybe')
    g.undoAnswer()
    expect(g.turn.answers).toEqual(['yes'])
    expect(g.livePoints).toBe(SCORE.BASE - 1)
  })

  it('banks points on a solve and moves to the scoreboard', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    g.reveal()
    g.answer('yes')
    g.solve()
    expect(g.phase).toBe('between')
    expect(g.players[0].score).toBe(SCORE.BASE - 1)
    expect(g.players[0].solved).toBe(1)
    expect(g.players[0].turns).toBe(1)
  })

  it('scores nothing for giving up but still spends the turn', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    g.reveal()
    g.answer('no')
    g.giveUp()
    expect(g.players[0].score).toBe(0)
    expect(g.players[0].turns).toBe(1)
    expect(g.players[0].solved).toBe(0)
  })

  it('cannot bank a turn twice', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    g.reveal()
    g.solve()
    g.solve()
    g.giveUp()
    expect(g.players[0].score).toBe(SCORE.BASE)
    expect(g.players[0].turns).toBe(1)
  })

  it('never repeats an identity across a whole game', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], { rounds: 3, deckId: 'stars' })
    const seen = []
    for (let i = 0; i < 24; i++) {
      seen.push(g.turn.card.n)
      g.reveal()
      g.solve()
      g.nextTurn()
    }
    expect(new Set(seen).size).toBe(24)
    expect(g.phase).toBe('results')
  })

  it('runs a full game through to a winner', () => {
    const g = useGameStore()
    seat(g, ['Shashi', 'Anu', 'Ravi'])
    // Shashi solves clean, Anu after four questions, Ravi gives up.
    g.reveal()
    g.solve()
    g.nextTurn()
    g.reveal()
    ;['yes', 'no', 'yes', 'maybe'].forEach((a) => g.answer(a))
    g.solve()
    g.nextTurn()
    g.reveal()
    g.giveUp()
    g.nextTurn()

    expect(g.phase).toBe('results')
    expect(g.leaderboard.map((p) => p.name)).toEqual(['Shashi', 'Anu', 'Ravi'])
    expect(g.gameWinners.map((p) => p.name)).toEqual(['Shashi'])
  })

  it('playAgain resets scores and identities but keeps the crew', () => {
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'])
    g.reveal()
    g.solve()
    g.nextTurn()
    g.playAgain()
    expect(g.phase).toBe('turn')
    expect(g.cursor).toBe(0)
    expect(g.usedNames).toHaveLength(1) // only the freshly dealt card
    expect(g.players.map((p) => p.name)).toEqual(['A', 'B', 'C'])
    expect(g.players.every((p) => p.score === 0 && p.turns === 0)).toBe(true)
  })

  it('remembers the setup between sessions', () => {
    const g = useGameStore()
    g.names = ['Shashi', 'Anu', 'Ravi']
    g.deckId = 'deep'
    g.rounds = 2
    g.timerSeconds = 60
    g.savePrefs()

    setActivePinia(createPinia())
    const fresh = useGameStore()
    fresh.init()
    expect(fresh.names).toEqual(['Shashi', 'Anu', 'Ravi'])
    expect(fresh.deckId).toBe('deep')
    expect(fresh.rounds).toBe(2)
    expect(fresh.timerSeconds).toBe(60)
  })

  it('ignores junk in storage rather than failing to boot', () => {
    localStorage.setItem('who-am-i:prefs:v1', '{not json')
    const g = useGameStore()
    expect(() => g.init()).not.toThrow()
    expect(g.deckId).toBe('all')
  })

  it('runs the clock down and ends the turn at zero', () => {
    vi.useFakeTimers()
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'], { timerSeconds: 60 })
    g.reveal()
    expect(g.turn.remaining).toBe(60)
    vi.advanceTimersByTime(60_000)
    expect(g.turn.timedOut).toBe(true)
    expect(g.turn.solved).toBe(false)
    expect(g.players[0].score).toBe(0)
    expect(g.phase).toBe('between')
    vi.useRealTimers()
  })

  it('leaves the clock alone when the timer is switched off', () => {
    vi.useFakeTimers()
    const g = useGameStore()
    seat(g, ['A', 'B', 'C'], { timerSeconds: 0 })
    g.reveal()
    vi.advanceTimersByTime(300_000)
    expect(g.turn.status).toBe('live')
    vi.useRealTimers()
  })
})
