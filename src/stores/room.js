import { defineStore } from 'pinia'
import { createMockTransport } from '../lib/mockTransport.js'
import { createFirebaseTransport } from '../lib/firebaseTransport.js'
import { normaliseRoomCode, isValidRoomCode } from '../lib/room.js'
import { allReady, chooserFor, readyCount, targetFor } from '../lib/picks.js'
import {
  HOST_GRACE_MS,
  answererSeat,
  hostIsAbsent,
  maxFinishers,
  successorHost,
} from '../lib/room.js'
import {
  isTurnExpired,
  matchStandings,
  podiumRank,
  progressFor,
  worthNow,
} from '../lib/online.js'
import { DECKS } from '../data/decks.js'
import { sfx, setMuted } from '../lib/feedback.js'

const PREFS = 'who-am-i:online:v1'
const LAST_ROOM = 'who-am-i:room:v1'

let transport = null
let clock = null

// ?demo=1 keeps the bot-driven mock, for showing the game off without a room
// full of people. Everything else talks to Firebase.
function demoInUrl() {
  try {
    return new URLSearchParams(location.search).has('demo')
  } catch {
    return false
  }
}

/** ?bots=2 shrinks the demo table. Handy for a quick look, and for tests. */
function demoBots() {
  try {
    const n = Number(new URLSearchParams(location.search).get('bots'))
    return Number.isFinite(n) && n >= 2 && n <= 7 ? n : 5
  } catch {
    return 5
  }
}

/** A denied write means the whoamiRooms rules have not been published yet. */
function isPermissionError(e) {
  const s = `${e?.code ?? ''} ${e?.message ?? ''}`.toLowerCase()
  return s.includes('permission') || s.includes('permission_denied')
}

export const useRoomStore = defineStore('room', {
  state: () => ({
    mode: 'online', // online | local
    phase: 'home', // home | howto | lobby | choosing | game | between | over
    myName: '',
    packs: ['stars', 'deep'],
    room: null,
    me: null,
    error: '',
    tab: 'history', // history | players | board | chat
    chatDraft: '',
    pickDraft: '',
    chatSeen: 0, // how many messages were read when the chat tab was last open
    passing: false,
    composing: false, // the ask sheet is open
    guessing: false, // the guess sheet is open
    muted: false,
    busy: false,
    joinCode: '',
    demo: false,
    demoForced: false,
    settings: { rounds: 4, turnSeconds: 45 },
    now: Date.now(), // ticks once a second so the countdown re-renders
    hostGoneSince: 0,
    notice: '',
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
    pendingIsGuess: (s) => s.room?.turn?.pending?.type === 'guess',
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
      return Math.max(0, maxFinishers(s.room.order.length) - solved)
    },
    packCards(s) {
      return s.packs.flatMap((id) => DECKS[id]?.cards ?? [])
    },
    isHost: (s) => Boolean(s.room) && (!s.room.hostId || s.room.hostId === s.me),
    /** The player I name an identity for, and the one naming mine. */
    myTargetUid: (s) => targetFor(s.room?.order ?? [], s.me),
    myTargetName(s) {
      return s.room?.players?.[this.myTargetUid]?.name ?? ''
    },
    myChooserName: (s) =>
      s.room?.players?.[chooserFor(s.room?.order ?? [], s.me)]?.name ?? 'someone',
    iHaveChosen: (s) => Boolean(s.room?.players?.[s.me]?.ready),
    readyNow: (s) => readyCount(s.room?.players, s.room?.order ?? []),
    everyoneChosen: (s) => allReady(s.room?.players, s.room?.order ?? []),
    chat: (s) => s.room?.chat ?? [],
    unreadChat(s) {
      if (s.tab === 'chat') return 0
      return Math.max(0, (s.room?.chat?.length ?? 0) - s.chatSeen)
    },
    /** Can I move this turn along? Mine to skip, or the host clearing a stall. */
    canSkip(s) {
      if (s.room?.status !== 'playing' || s.room?.turn?.pending) return false
      return this.isMyTurn || this.isHost
    },
    roundNo: (s) => s.room?.roundNo ?? 1,
    isLastRound(s) {
      return this.roundNo >= this.roundsTotal
    },
    /** Running totals across every round, best first. */
    matchTable: (s) => (s.room ? matchStandings(s.room) : []),
    roundsTotal: (s) => s.room?.settings?.rounds ?? s.settings.rounds,
    /** Whole seconds left on the current turn, or null when the timer is off. */
    secondsLeft(s) {
      const d = s.room?.turn?.deadline
      if (!d || s.room?.status !== 'playing') return null
      return Math.max(0, Math.ceil((d - s.now) / 1000))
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
      if (p?.settings) this.settings = { ...this.settings, ...p.settings }
      this.startClock()
      this.resume()
      } catch {
        /* nothing saved, or storage unavailable */
      }
    },

    save() {
      try {
        localStorage.setItem(
          PREFS,
          JSON.stringify({
            myName: this.myName,
            packs: this.packs,
            muted: this.muted,
            settings: this.settings,
          }),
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

    /** Hand over to the pass-and-play game on this one device. */
    goLocal() {
      this.teardown()
      this.mode = 'local'
      sfx.tap()
    },

    backToOnline() {
      this.mode = 'online'
      this.phase = 'home'
      sfx.tap()
    },

    newTransport() {
      this.demo = demoInUrl() || this.demoForced
      return this.demo
        ? createMockTransport({
            myName: this.myName.trim() || 'You',
            packs: this.packs,
            settings: this.settings,
            botCount: demoBots(),
          })
        : createFirebaseTransport()
    },

    rememberRoom(code) {
      try {
        code ? localStorage.setItem(LAST_ROOM, code) : localStorage.removeItem(LAST_ROOM)
      } catch {
        /* private mode */
      }
    },

    /**
     * A refreshed phone should land back in the game it was in, not on the
     * home screen. Anonymous sign-in keeps the same uid across a reload, so
     * the room still knows who we are.
     */
    async resume() {
      if (demoInUrl()) return
      let code = null
      try {
        code = localStorage.getItem(LAST_ROOM)
      } catch {
        return
      }
      if (!isValidRoomCode(code ?? '')) return
      this.busy = true
      try {
        transport = this.newTransport()
        transport.subscribe((r) => this.onRoom(r))
        this.startClock()
        await transport.join(code, this.myName.trim() || 'Player')
        this.me = transport.me
        this.phase = this.room?.status === 'lobby' ? 'lobby' : 'game'
      } catch {
        // The room is gone, or we were removed from it. Start fresh, quietly:
        // this runs on load, so an error toast here would be baffling.
        this.rememberRoom(null)
        this.teardown()
        this.phase = 'home'
      } finally {
        this.busy = false
      }
    },

    async host() {
      this.save()
      this.teardown()
      await this.guard(async () => {
        transport = this.newTransport()
        transport.subscribe((room) => this.onRoom(room))
        this.startClock()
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
        this.startClock()
        await transport.join(code, this.myName.trim() || 'Player')
        this.me = transport.me
        this.rememberRoom(code)
        this.phase = this.room?.status === 'lobby' ? 'lobby' : 'game'
      })
    },

    onRoom(room) {
      this.room = room
      if (!room) return
      if (this.tab === 'chat') this.chatSeen = room.chat?.length ?? 0
      if (!hostIsAbsent(room.players, room.hostId)) this.hostGoneSince = 0

      // The screen follows the room's current state, not what it was a moment
      // ago. Anything else strands a player who rejoins a finished game.
      if (room.status === 'done') {
        if (this.phase !== 'over') {
          this.phase = 'over'
          sfx.solved()
        }
      } else if (room.status === 'between') {
        if (this.phase !== 'between') {
          this.phase = 'between'
          sfx.solved()
        }
      } else if (room.status === 'choosing') {
        if (this.phase !== 'choosing') {
          this.phase = 'choosing'
          this.pickDraft = ''
        }
        // Make sure my target always has something, so a round can start even
        // if I never decide. Overwritten the moment I choose.
        if (!this.iHaveChosen) transport?.seedTarget?.(this.packCards)
      } else if (room.status === 'playing' && ['lobby', 'choosing', 'between'].includes(this.phase)) {
        this.phase = 'game'
      }
    },

    startGame() {
      return this.openPicking(1)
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

    /** Rule on the guess put to me. I can see their card; they cannot. */
    judge(correct) {
      return this.guard(async () => {
        await transport.judge(correct)
        correct ? sfx.solved() : sfx.no()
      })
    },

    setRounds(n) {
      this.settings = { ...this.settings, rounds: n }
      this.save()
      if (this.room?.status === 'lobby' && this.isHost) {
        this.guard(() => transport.setSettings({ rounds: n }))
      }
    },

    setTurnSeconds(n) {
      this.settings = { ...this.settings, turnSeconds: n }
      this.save()
      if (this.room?.status === 'lobby' && this.isHost) {
        this.guard(() => transport.setSettings({ turnSeconds: n }))
      }
    },

    kick(uid) {
      return this.guard(() => transport.kick(uid))
    },

    /** Host: open the choosing phase (round 1 from the lobby, or the next). */
    openPicking(roundNo) {
      return this.guard(() => transport.openPicking(roundNo))
    },

    choosePick() {
      const name = this.pickDraft.trim()
      return this.guard(async () => {
        await transport.choose(name || null, this.packCards)
        this.pickDraft = ''
        sfx.reveal()
      })
    },

    beginPlay() {
      return this.guard(() => transport.beginPlay())
    },

    sendChat() {
      const text = this.chatDraft.trim()
      if (!text) return
      this.chatDraft = ''
      return this.guard(() => transport.sendChat(text))
    },

    openTab(id) {
      this.tab = id
      if (id === 'chat') this.chatSeen = this.chat.length
      sfx.tap()
    },

    /** Manual version of what the timer does on its own. */
    skipTurn() {
      return this.passTurn()
    },

    /**
     * The clock belongs to the device whose turn it is: only that player
     * passes, so two phones cannot both burn the same turn.
     */
    startClock() {
      if (clock) return
      clock = setInterval(() => {
        this.now = Date.now()
        // Before the playing-only guard: a host who leaves the LOBBY is the
        // case that strands everybody, because nobody else can deal.
        this.checkHost()
        if (!this.room || this.room.status !== 'playing') return
        if (!this.isMyTurn || this.pending) return
        if (isTurnExpired(this.room, this.now)) this.passTurn()
      }, 1000)
    },

    /**
     * If the host has gone, the earliest-joined player still connected takes
     * over. A grace period keeps a brief blip from shuffling the host around.
     */
    checkHost() {
      if (this.demo || !this.room || this.room.status === 'done') return
      const { players, order, hostId } = this.room
      if (!hostIsAbsent(players, hostId)) {
        this.hostGoneSince = 0
        return
      }
      if (!this.hostGoneSince) {
        this.hostGoneSince = this.now
        return
      }
      if (this.now - this.hostGoneSince < HOST_GRACE_MS) return
      if (successorHost(players, order, hostId) !== this.me) return

      this.hostGoneSince = 0
      this.guard(async () => {
        if (await transport.claimHost(hostId)) {
          this.notice = "The host left — you're running the room now."
          setTimeout(() => (this.notice = ''), 7000)
          sfx.reveal()
        }
      })
    },

    passTurn() {
      if (this.passing) return
      this.passing = true
      return this.guard(() => transport.pass()).finally(() => (this.passing = false))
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
          // Long enough to read and act on: a mistyped room code is the most
          // common one, and three seconds is easy to miss.
          setTimeout(() => (this.error = ''), 6500)
        }
        sfx.failed()
      } finally {
        this.busy = false
      }
    },

    teardown() {
      if (clock) clearInterval(clock)
      clock = null
      transport?.leave?.()
      transport?.destroy()
      transport = null
      this.room = null
      this.me = null
    },

    leave() {
      this.rememberRoom(null)
      this.teardown()
      this.phase = 'home'
    },
  },
})
