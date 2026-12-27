import { defineStore } from 'pinia'
import { createMockTransport } from '../lib/mockTransport.js'
import { createFirebaseTransport } from '../lib/firebaseTransport.js'
import { normaliseRoomCode, isValidRoomCode } from '../lib/room.js'
import { answererSeat, podiumSize } from '../lib/room.js'
import { podiumRank, progressFor, worthNow } from '../lib/online.js'
import { DECKS } from '../data/decks.js'
import { sfx, setMuted } from '../lib/feedback.js'

const PREFS = 'who-am-i:online:v1'

let transport = null

// ?demo=1 keeps the bot-driven mock, for showing the game off without a room
// full of people. Everything else talks to Firebase.
function demoInUrl() {
  try {
    return new URLSearchParams(location.search).has('demo')
  } catch {
    return false
  }
}

/** A denied write means the whoamiRooms rules have not been published yet. */
function isPermissionError(e) {
  const s = `${e?.code ?? ''} ${e?.message ?? ''}`.toLowerCase()
  return s.includes('permission') || s.includes('permission_denied')
}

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
    busy: false,
    joinCode: '',
    demo: false,
    demoForced: false,
    // Set when the database turns us away, so the UI can explain why rather
    // than leaving a dead error toast on screen.
    needsRules: false,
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

    newTransport() {
      this.demo = demoInUrl() || this.demoForced
      return this.demo
        ? createMockTransport({ myName: this.myName.trim() || 'You', packs: this.packs })
        : createFirebaseTransport()
    },

    async host() {
      this.save()
      this.teardown()
      await this.guard(async () => {
        transport = this.newTransport()
        transport.subscribe((room) => this.onRoom(room))
        await transport.create(this.myName.trim() || 'Player', this.packs)
        this.me = transport.me
        this.phase = 'lobby'
      })
    },

    /** Fall back to the bot game on this device, deliberately and visibly. */
    async playDemo() {
      this.demoForced = true
      this.needsRules = false
      await this.host()
    },

    async joinRoom() {
      const code = normaliseRoomCode(this.joinCode)
      if (!isValidRoomCode(code)) {
        this.error = 'A room code is six letters and numbers.'
        setTimeout(() => (this.error = ''), 2600)
        return
      }
      this.save()
      this.teardown()
      await this.guard(async () => {
        transport = this.newTransport()
        transport.subscribe((room) => this.onRoom(room))
        await transport.join(code, this.myName.trim() || 'Player')
        this.me = transport.me
        this.phase = 'lobby'
      })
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
      return this.guard(() => transport.start())
    },

    ask(question) {
      this.composing = false
      return this.guard(async () => {
        await transport.ask(question)
        sfx.tap()
      })
    },

    answer(ans) {
      return this.guard(async () => {
        await transport.answer(ans)
        ans === 'yes' ? sfx.yes() : sfx.no()
      })
    },

    skipAnswer() {
      return this.guard(async () => {
        await transport.skipAnswer()
        sfx.maybe()
      })
    },

    guess(name) {
      this.guessing = false
      return this.guard(() => transport.guess(name))
    },

    showFilm() {
      return this.guard(async () => {
        await transport.showFilm()
        sfx.maybe()
      })
    },

    async guard(fn) {
      try {
        this.error = ''
        this.busy = true
        await fn()
      } catch (e) {
        if (isPermissionError(e)) {
          this.needsRules = true
          this.error = ''
        } else {
          this.error = e?.message ?? 'Something went wrong.'
          setTimeout(() => (this.error = ''), 3200)
        }
        sfx.failed()
      } finally {
        this.busy = false
      }
    },

    teardown() {
      transport?.leave?.()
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
