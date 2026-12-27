import { defineStore } from 'pinia'
import { DECKS } from '../data/decks.js'
import {
  MIN_PLAYERS,
  MAX_PLAYERS,
  buildSchedule,
  dealCards,
  liveScore,
  makePlayer,
  scoreTurn,
  standings,
  winners,
} from '../lib/game.js'
import { sfx, setMuted } from '../lib/feedback.js'

const PREFS_KEY = 'who-am-i:prefs:v1'

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY)
    if (!raw) return null
    const p = JSON.parse(raw)
    return p && typeof p === 'object' ? p : null
  } catch {
    return null
  }
}

function freshTurn() {
  return {
    card: null,
    answers: [], // 'yes' | 'no' | 'maybe', in the order the room gave them
    filmsShown: 0,
    wrongGuesses: 0,
    status: 'handoff', // handoff -> live -> over
    solved: false,
    gaveUp: false,
    timedOut: false,
    remaining: 0,
    points: 0,
  }
}

let ticker = null

export const useGameStore = defineStore('game', {
  state: () => ({
    phase: 'home', // home | howto | setup | turn | between | results
    names: ['', '', ''],
    deckId: 'all',
    rounds: 1,
    timerSeconds: 90, // 0 = no timer
    muted: false,
    players: [],
    schedule: [],
    cursor: 0,
    usedNames: [],
    turn: freshTurn(),
  }),

  getters: {
    deck: (s) => DECKS[s.deckId] ?? DECKS.all,
    slot: (s) => s.schedule[s.cursor] ?? null,
    currentPlayer(s) {
      return this.slot ? s.players[this.slot.player] : null
    },
    currentRound() {
      return this.slot ? this.slot.round : 0
    },
    questionCount: (s) => s.turn.answers.length,
    livePoints: (s) =>
      liveScore({
        questions: s.turn.answers.length,
        wrongGuesses: s.turn.wrongGuesses,
        filmsShown: s.turn.filmsShown,
      }),
    filmsLeft: (s) => (s.turn.card ? s.turn.card.f.length - s.turn.filmsShown : 0),
    revealedFilms: (s) => (s.turn.card ? s.turn.card.f.slice(0, s.turn.filmsShown) : []),
    turnNumber: (s) => s.cursor + 1,
    turnsTotal: (s) => s.schedule.length,
    isFinalTurn: (s) => s.cursor >= s.schedule.length - 1,
    leaderboard: (s) => standings(s.players),
    gameWinners: (s) => winners(s.players),
    validNames: (s) => s.names.map((n) => n.trim()).filter(Boolean),
    canStart() {
      const n = this.validNames
      const unique = new Set(n.map((x) => x.toLowerCase()))
      return n.length >= MIN_PLAYERS && n.length <= MAX_PLAYERS && unique.size === n.length
    },
  },

  actions: {
    init() {
      const p = loadPrefs()
      if (!p) return
      if (Array.isArray(p.names) && p.names.length) this.names = p.names.slice(0, MAX_PLAYERS)
      if (DECKS[p.deckId]) this.deckId = p.deckId
      if ([1, 2, 3].includes(p.rounds)) this.rounds = p.rounds
      if ([0, 60, 90, 120].includes(p.timerSeconds)) this.timerSeconds = p.timerSeconds
      if (typeof p.muted === 'boolean') this.setMute(p.muted)
    },

    savePrefs() {
      try {
        localStorage.setItem(
          PREFS_KEY,
          JSON.stringify({
            names: this.names,
            deckId: this.deckId,
            rounds: this.rounds,
            timerSeconds: this.timerSeconds,
            muted: this.muted,
          }),
        )
      } catch {
        /* private mode, full quota — the game still plays fine */
      }
    },

    setMute(value) {
      this.muted = value
      setMuted(value)
      this.savePrefs()
    },

    go(phase) {
      this.phase = phase
    },

    addPlayer() {
      if (this.names.length < MAX_PLAYERS) this.names.push('')
    },
    removePlayer(i) {
      if (this.names.length > MIN_PLAYERS) this.names.splice(i, 1)
    },

    startGame() {
      if (!this.canStart) return
      this.savePrefs()
      this.players = this.validNames.map(makePlayer)
      this.schedule = buildSchedule(this.players.length, this.rounds)
      this.cursor = 0
      this.usedNames = []
      this.beginTurn()
      this.phase = 'turn'
    },

    beginTurn() {
      this.stopTimer()
      const [card] = dealCards(this.deck.cards, 1, this.usedNames)
      this.turn = freshTurn()
      this.turn.card = card
      this.turn.remaining = this.timerSeconds
      if (card) this.usedNames.push(card.n)
    },

    // The player points the screen away; the room taps this.
    reveal() {
      if (this.turn.status === 'live' || this.turn.status === 'over') return
      this.turn.status = 'live'
      sfx.reveal()
      this.startTimer()
    },

    startTimer() {
      this.stopTimer()
      if (!this.timerSeconds) return
      ticker = setInterval(() => {
        if (this.turn.status !== 'live') return this.stopTimer()
        this.turn.remaining -= 1
        if (this.turn.remaining <= 5 && this.turn.remaining > 0) sfx.tick()
        if (this.turn.remaining <= 0) this.endTurn({ solved: false, timedOut: true })
      }, 1000)
    },

    stopTimer() {
      if (ticker) clearInterval(ticker)
      ticker = null
    },

    answer(kind) {
      if (this.turn.status !== 'live') return
      this.turn.answers.push(kind)
      sfx[kind]?.()
    },

    undoAnswer() {
      if (this.turn.status !== 'live' || !this.turn.answers.length) return
      this.turn.answers.pop()
      sfx.tap()
    },

    revealFilm() {
      if (this.turn.status !== 'live' || this.filmsLeft <= 0) return
      this.turn.filmsShown += 1
      sfx.maybe()
    },

    wrongGuess() {
      if (this.turn.status !== 'live') return
      this.turn.wrongGuesses += 1
      sfx.no()
    },

    solve() {
      this.endTurn({ solved: true })
    },
    giveUp() {
      this.endTurn({ solved: false, gaveUp: true })
    },

    endTurn({ solved, gaveUp = false, timedOut = false }) {
      if (this.turn.status === 'over') return
      this.stopTimer()
      const t = this.turn
      t.status = 'over'
      t.solved = solved
      t.gaveUp = gaveUp
      t.timedOut = timedOut
      t.points = scoreTurn({
        solved,
        questions: t.answers.length,
        wrongGuesses: t.wrongGuesses,
        filmsShown: t.filmsShown,
      })

      const player = this.currentPlayer
      if (player) {
        player.score += t.points
        player.turns += 1
        player.questionsAsked += t.answers.length
        if (solved) player.solved += 1
      }

      solved ? sfx.solved() : sfx.failed()
      this.phase = 'between'
    },

    nextTurn() {
      if (this.isFinalTurn) {
        this.phase = 'results'
        return
      }
      this.cursor += 1
      this.beginTurn()
      this.phase = 'turn'
    },

    playAgain() {
      // Same people, same settings, fresh identities.
      this.players = this.players.map((p) => makePlayer(p.name))
      this.schedule = buildSchedule(this.players.length, this.rounds)
      this.cursor = 0
      this.usedNames = []
      this.beginTurn()
      this.phase = 'turn'
    },

    quitToHome() {
      this.stopTimer()
      this.phase = 'home'
    },
  },
})
