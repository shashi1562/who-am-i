/**
 * A stand-in for the Firebase adapter, so the UI can be built and demonstrated
 * before any rules are published. It exposes exactly the surface the real
 * adapter will: subscribe to a room, send an action, get an error back.
 *
 * Bots fill the other seats. Questions they ask are drawn from templates that
 * can actually be checked against the deck, so bot-to-bot answers are honest.
 * A question YOU type is free text the mock cannot evaluate, so a bot answers
 * it with a coin flip — the one place this mock is not a real game.
 */
import { DECKS } from '../data/decks.js'
import { shuffle } from './game.js'
import { answererSeat, isGameOver, makeRoomCode, nextSeat, seatOrder } from './room.js'
import { allReady, randomIdentity, resolveIdentity, targetFor } from './picks.js'
import {
  answerPending,
  applyAction,
  askQuestion,
  beginPlay,
  chatMessage,
  dealRound,
  openChoosing,
  judgeGuess,
  kickPlayer,
  progressFor,
  proposeGuess,
  startRoom,
  voidPending,
} from './online.js'

const BOT_NAMES = ['Rahul', 'Priya', 'Arun', 'Sneha', 'Kiran', 'Divya', 'Teja']

const deps = { nextSeat, isGameOver, shuffle }

// Templates a bot can both ask and answer truthfully from deck data alone.
const TEMPLATES = [
  {
    build: (card, deck) => {
      const other = deck[Math.floor(Math.random() * deck.length)]
      const film = other.f[Math.floor(Math.random() * other.f.length)]
      return { question: `Was I in ${film}?`, truth: card.f.includes(film) }
    },
  },
  {
    build: (card) => ({
      question: 'Do I have more than two films listed?',
      truth: card.f.length > 2,
    }),
  },
  {
    build: (card) => ({
      question: 'Does my name start with a letter before M?',
      truth: card.n[0].toUpperCase() < 'M',
    }),
  },
  {
    build: (card) => ({
      question: 'Am I one of the big household names?',
      truth: DECKS.stars.cards.some((c) => c.n === card.n),
    }),
  },
  {
    build: (card) => ({ question: 'Is my name one word?', truth: !card.n.includes(' ') }),
  },
]

export function createMockTransport({
  myName = 'You',
  botCount = 5,
  packs = ['stars', 'deep'],
  settings = { rounds: 4, turnSeconds: 0 },
  speed = 1700,
} = {}) {
  const listeners = new Set()
  let room = null
  let timer = null
  let destroyed = false

  const me = 'u0'
  const cards = () => {
    const picked = packs.flatMap((id) => DECKS[id]?.cards ?? [])
    return picked.length ? picked : DECKS.all.cards
  }

  // Always hand out a fresh, filtered copy: it keeps your own card hidden
  // and guarantees a new object reference so Vue actually re-renders.
  const emit = () => {
    const snap = visible()
    listeners.forEach((cb) => cb(snap))
  }

  function setRoom(next) {
    room = next
    emit()
    schedule()
  }

  /**
   * Everything the local device is allowed to see. Your own card is withheld
   * while the game runs — not hidden in the UI, actually never sent — and
   * released once the room is done so you still find out who you were.
   */
  function visible() {
    if (!room) return null
    const over = room.status === 'done'
    const secrets = {}
    for (const [uid, s] of Object.entries(room.secrets ?? {})) {
      if (uid !== me || over) secrets[uid] = s
    }
    return { ...room, secrets }
  }

  function create() {
    const players = { [me]: { name: myName, joinedAt: Date.now() } }
    room = {
      code: makeRoomCode(),
      status: 'lobby',
      hostId: me,
      settings,
      players,
      order: [me],
      progress: {},
      secrets: {},
      history: [],
      chat: [],
      turn: { seat: 0, pending: null },
    }
    emit()
    // Bots trickle in, so the lobby actually feels like people joining.
    for (let i = 0; i < botCount; i++) {
      setTimeout(() => {
        if (destroyed || !room || room.status !== 'lobby') return
        const uid = `b${i}`
        const players = {
          ...room.players,
          [uid]: { name: BOT_NAMES[i % BOT_NAMES.length], joinedAt: Date.now() + i },
        }
        setRoom({ ...room, players, order: seatOrder(players) })
      }, 600 + i * 750)
    }
    return room.code
  }

  function start() {
    setRoom(startRoom(room, cards(), deps))
  }

  // ---- actions from the local player -------------------------------------
  const activeUid = () => room?.order?.[room.turn.seat]
  const answererUid = () => room?.order?.[answererSeat(room.order, room.turn.seat)]

  const api = {
    me,
    get code() {
      return room?.code ?? ''
    },
    subscribe(cb) {
      listeners.add(cb)
      cb(visible())
      return () => listeners.delete(cb)
    },
    create,
    join() {
      throw new Error('Demo mode runs on this device only — drop ?demo=1 to join a real room.')
    },
    start,
    ask(question) {
      setRoom(askQuestion(room, { by: me, question, answererUid: answererUid(), at: Date.now() }))
    },
    answer(ans) {
      setRoom(answerPending(room, { by: me, answer: ans, at: Date.now() }, deps))
    },
    skipAnswer() {
      setRoom(voidPending(room, { by: me }))
    },
    sendChat(text) {
      const msg = chatMessage({ uid: me, name: room.players[me]?.name ?? 'You', text, at: Date.now() })
      if (msg) setRoom({ ...room, chat: [...(room.chat ?? []), msg] })
    },
    takenActors() {
      return Object.values(room.secrets ?? {}).map((x) => x?.actor).filter(Boolean)
    },
    myTarget() {
      return targetFor(room.order, me)
    },
    seedTarget(cards) {
      const target = targetFor(room.order, me)
      if (!target || room.secrets?.[target]?.actor) return
      const pick = randomIdentity(cards, this.takenActors())
      if (pick) setRoom({ ...room, secrets: { ...room.secrets, [target]: pick } })
    },
    choose(name, cards) {
      const target = targetFor(room.order, me)
      const pick = name ? resolveIdentity(name, cards) : randomIdentity(cards, this.takenActors())
      if (!pick) throw new Error('Type a name, or take a random one.')
      const players = { ...room.players, [me]: { ...room.players[me], ready: true } }
      setRoom({ ...room, players, secrets: { ...room.secrets, [target]: pick } })
      // The bots make their minds up straight away.
      botsChoose(cards)
    },
    openPicking(roundNo) {
      const players = Object.fromEntries(
        Object.entries(room.players).map(([k, v]) => [k, { ...v, ready: false }]),
      )
      const next = openChoosing({ ...room, players }, { roundNo })
      setRoom(roundNo > 1 ? { ...next, secrets: {} } : next)
    },
    beginPlay() {
      const next = beginPlay({ ...room })
      const players = Object.fromEntries(
        Object.entries(next.players).map(([k, v]) => [k, { ...v, ready: false }]),
      )
      setRoom({ ...next, players })
    },
    everyoneReady() {
      return allReady(room.players, room.order)
    },
    nextRound() {
      setRoom(dealRound(room, cards(), deps, { roundNo: (room.roundNo ?? 1) + 1 }))
    },
    kick(uid) {
      setRoom(kickPlayer(room, { by: me, uid }, deps))
    },
    pass() {
      setRoom(applyAction(room, { by: me, type: 'pass', at: Date.now() }, deps))
    },
    setSettings(next) {
      setRoom({ ...room, settings: { ...room.settings, ...next } })
    },
    guess(name) {
      setRoom(
        proposeGuess(room, { by: me, guess: name, answererUid: answererUid(), at: Date.now() }),
      )
    },
    judge(correct) {
      setRoom(judgeGuess(room, { by: me, correct, at: Date.now() }, deps))
    },
    showFilm() {
      setRoom(applyAction(room, { by: me, type: 'film', at: Date.now() }, deps))
    },
    leave() {},
    claimHost() {
      return false // demo mode has one real device; nothing to hand over
    },
    destroy() {
      destroyed = true
      clearTimeout(timer)
      listeners.clear()
    },
  }

  // ---- bots ---------------------------------------------------------------
  /** Bots pick for whoever is on their left, so a round is never held up. */
  function botsChoose(cards) {
    if (!room || room.status !== 'choosing') return
    let next = room
    for (const uid of room.order) {
      if (uid === me || next.players[uid]?.ready) continue
      const target = targetFor(next.order, uid)
      if (!target) continue
      const taken = Object.values(next.secrets ?? {}).map((x) => x?.actor).filter(Boolean)
      const pick = randomIdentity(cards, taken)
      if (!pick) continue
      next = {
        ...next,
        secrets: { ...next.secrets, [target]: pick },
        players: { ...next.players, [uid]: { ...next.players[uid], ready: true } },
      }
    }
    setRoom(next)
  }

  function schedule() {
    clearTimeout(timer)
    if (destroyed || !room || room.status !== 'playing') return

    const pending = room.turn.pending
    // A bot owes an answer.
    if (pending && pending.answererUid !== me) {
      timer = setTimeout(() => botAnswers(pending), speed * 0.7)
      return
    }
    if (pending) return // waiting on the human

    const uid = activeUid()
    if (!uid || uid === me) return // the human's move
    timer = setTimeout(botActs, speed)
  }

  function botAnswers(pending) {
    if (destroyed || room?.turn?.pending !== pending) return

    if (pending.type === 'guess') {
      // The judge can see the card, so this ruling is honest.
      const card = room.secrets[pending.askerUid]
      const correct =
        String(pending.guess).trim().toLowerCase() === String(card?.actor).toLowerCase()
      setRoom(judgeGuess(room, { by: pending.answererUid, correct, at: Date.now() }, deps))
      return
    }

    const truth = typeof pending.truth === 'boolean' ? pending.truth : Math.random() < 0.45
    setRoom(answerPending(room, { by: pending.answererUid, answer: truth ? 'yes' : 'no', at: Date.now() }, deps))
  }

  const BOT_LINES = [
    'anyone got a clue?',
    'this one is hard 😅',
    'I think I know it',
    'ask about the films',
    'no way, really?',
    'ok one more question',
  ]

  function maybeBotChats() {
    if (destroyed || !room || room.status !== 'playing') return
    if (Math.random() > 0.22) return
    const bots = room.order.filter((u) => u !== me)
    const uid = bots[Math.floor(Math.random() * bots.length)]
    const msg = chatMessage({
      uid,
      name: room.players[uid]?.name ?? '',
      text: BOT_LINES[Math.floor(Math.random() * BOT_LINES.length)],
      at: Date.now(),
    })
    if (msg) setRoom({ ...room, chat: [...(room.chat ?? []), msg] })
  }

  function botActs() {
    maybeBotChats()
    if (destroyed || room?.status !== 'playing') return
    const uid = activeUid()
    if (!uid || uid === me) return

    const card = room.secrets[uid]
    const p = progressFor(room.progress, uid)
    const deck = cards()

    // The longer a bot has been going, the likelier it commits to a guess.
    const guessOdds = Math.min(0.55, 0.05 + p.turns * 0.12)
    if (p.turns >= 2 && Math.random() < guessOdds) {
      const right = Math.random() < 0.65
      const wrong = deck[Math.floor(Math.random() * deck.length)].n
      setRoom(
        proposeGuess(room, {
          by: uid,
          guess: right ? card.actor : wrong,
          answererUid: room.order[answererSeat(room.order, room.turn.seat)],
          at: Date.now(),
        }),
      )
      return
    }

    if (p.filmsShown < card.films.length && Math.random() < 0.18) {
      setRoom(applyAction(room, { by: uid, type: 'film', at: Date.now() }, deps))
      return
    }

    const tpl = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)]
    const { question, truth } = tpl.build({ n: card.actor, f: card.films }, deck)
    const next = askQuestion(room, {
      by: uid,
      question,
      answererUid: room.order[answererSeat(room.order, room.turn.seat)],
      at: Date.now(),
    })
    // Carry the known truth alongside the pending question so whoever answers
    // it — bot or human — is answering the same fact.
    next.turn.pending.truth = truth
    setRoom(next)
  }

  return api
}
