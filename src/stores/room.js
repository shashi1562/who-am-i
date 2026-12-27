import { defineStore } from 'pinia'
import { createMockTransport } from '../lib/mockTransport.js'
import { answererSeat, podiumSize } from '../lib/room.js'
import { podiumRank, progressFor, worthNow } from '../lib/online.js'
import { DECKS } from '../data/decks.js'
import { sfx, setMuted } from '../lib/feedback.js'

const PREFS = 'who-am-i:online:v1'

let transport = null

export const useRoomStore = defineStore('room', {
  state: () => ({
    phase: 'home', // home | howto | lobby | game | over
    myName: '',
    packs: ['stars', 'deep'],
    room: null,
    me: null,
    error: '',
    tab: 'history', // history | players | board
    composing: false, // the ask sheet is open
    guessing: false, // the guess sheet is open
    muted: false,
  }),

  getters: {
    connected: (s) => Boolean(s.room),
    code: (s) => s.room?.code ?? '',
    order: (s) => s.room?.order ?? [],
    players: (s) => s.room?.players ?? {},
    history: (s) => s.room?.history ?? [],
    pending: (s) => s.room?.turn?.pending ?? null,
    activeUid: (s) => s.room?.order?.[s.room?.turn?.seat ?? -1] ?? null,
    isMyTurn() {
      return this.activeUid === this.me
    },
    answererUid(s) {
      if (!s.room || s.room.order.length < 2) return null
      return s.room.order[answererSeat(s.room.order, s.room.turn.seat)]
    },
    /** Am I the one who owes an answer right now? */
    iAnswer(s) {
      return Boolean(s.room?.turn?.pending && s.room.turn.pending.answererUid === s.me)
    },
    myProgress(s) {
      return progressFor(s.room?.progress, s.me)
    },
    myWorth(s) {
      return s.room ? worthNow(s.room.progress, s.me) : 0
    },
    /**
     * My own card is withheld by the server while the game runs, so this is
     * null for me until the room is done — then it arrives and I learn it.
     */
    secretOf: (s) => (uid) =>
      uid === s.me && s.room?.status !== 'done' ? null : (s.room?.secrets?.[uid] ?? null),
    myFilms(s) {
      // I can see the films I have paid to reveal, from the public history.
      return (s.room?.history ?? [])
        .filter((h) => h.uid === s.me && h.type === 'film')
        .map((h) => h.film)
    },
    filmsLeft(s) {
      const total = 4 // the deck never carries more than four
      const card = s.room?.secrets?.[s.me]
      const known = card?.films?.length ?? total
      return Math.max(0, known - this.myProgress.filmsShown)
    },
    standings(s) {
      return [...(s.room?.order ?? [])]
        .map((uid, seat) => ({
          uid,
          seat,
          name: s.room.players[uid]?.name ?? '',
          ...progressFor(s.room.progress, uid),
        }))
        .sort((a, b) => b.score - a.score || a.turns - b.turns || a.seat - b.seat)
    },
    podium(s) {
      return s.room ? podiumRank(s.room.order, s.room.progress, s.room.players) : []
    },
    placesLeft(s) {
      if (!s.room) return 0
      const solved = s.room.order.filter((u) => s.room.progress?.[u]?.solved).length
      return Math.max(0, podiumSize(s.room.order.length) - solved)
    },
    packCards(s) {
      return s.packs.flatMap((id) => DECKS[id]?.cards ?? [])
    },
  },

  actions: {
    init() {
      try {
        const p = JSON.parse(localStorage.getItem(PREFS) ?? 'null')
        if (p?.myName) this.myName = String(p.myName).slice(0, 14)
        if (Array.isArray(p?.packs) && p.packs.length) {
          this.packs = p.packs.filter((id) => DECKS[id])
        }
        if (typeof p?.muted === 'boolean') this.setMute(p.muted)
      } catch {
        /* nothing saved, or storage unavailable */
      }
    },

    save() {
      try {
        localStorage.setItem(
          PREFS,
          JSON.stringify({ myName: this.myName, packs: this.packs, muted: this.muted }),
        )
      } catch {
        /* private mode */
      }
    },

    setMute(v) {
      this.muted = v
      setMuted(v)
      this.save()
    },

    togglePack(id) {
      const next = this.packs.includes(id)
        ? this.packs.filter((p) => p !== id)
        : [...this.packs, id]
      if (!next.length) return // at least one pack must stay on
      this.packs = next
      sfx.tap()
      this.save()
    },

    go(phase) {
      this.phase = phase
    },

    host() {
      this.save()
      this.teardown()
      transport = createMockTransport({
        myName: this.myName.trim() || 'You',
        packs: this.packs,
      })
      this.me = transport.me
      transport.subscribe((room) => this.onRoom(room))
      transport.create()
      this.phase = 'lobby'
    },

    onRoom(room) {
      const wasPlaying = this.room?.status === 'playing'
      this.room = room
      if (!room) return
      if (room.status === 'playing' && this.phase === 'lobby') this.phase = 'game'
      if (room.status === 'done' && wasPlaying) {
        this.phase = 'over'
        sfx.solved()
      }
    },

    startGame() {
      this.guard(() => transport.start())
    },

    ask(question) {
      this.guard(() => {
        transport.ask(question)
        this.composing = false
        sfx.tap()
      })
    },

    answer(ans) {
      this.guard(() => {
        transport.answer(ans)
        ans === 'yes' ? sfx.yes() : sfx.no()
      })
    },

    skipAnswer() {
      this.guard(() => {
        transport.skipAnswer()
        sfx.maybe()
      })
    },

    guess(name) {
      this.guard(() => {
        transport.guess(name)
        this.guessing = false
      })
    },

    showFilm() {
      this.guard(() => {
        transport.showFilm()
        sfx.maybe()
      })
    },

    guard(fn) {
      try {
        this.error = ''
        fn()
      } catch (e) {
        this.error = e?.message ?? 'Something went wrong.'
        sfx.failed()
        setTimeout(() => (this.error = ''), 2600)
      }
    },

    teardown() {
      transport?.destroy()
      transport = null
      this.room = null
      this.me = null
    },

    leave() {
      this.teardown()
      this.phase = 'home'
    },
  },
})
