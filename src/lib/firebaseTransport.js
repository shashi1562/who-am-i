/**
 * The real transport: Firebase Realtime Database, one device per player.
 *
 * It exposes the same surface as mockTransport, so the UI does not know or
 * care which one it is talking to.
 *
 * Two things shape the design:
 *
 * 1. There is no read permission on the room node itself. Read is granted per
 *    child path, because Realtime Database read rules cascade downward and a
 *    read on the room would expose every secret inside it. So this subscribes
 *    to each child separately and reassembles a flat room object locally.
 *
 * 2. Because of that, a transaction cannot run on the room node. Turn handover
 *    runs as a transaction on `turn` alone — the one piece two players can
 *    genuinely race for — and the rest is written as a single multi-path
 *    update immediately after.
 */
import { initializeApp, getApps } from 'firebase/app'
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth'
import {
  getDatabase,
  ref as dbRef,
  get,
  remove,
  set,
  update,
  push,
  onValue,
  onDisconnect,
  runTransaction,
} from 'firebase/database'
import { firebaseConfig, INDEX, ROOMS, ROOM_TTL_MS } from './firebaseConfig.js'
import { staleCodes } from './sweep.js'
import { allReady, randomIdentity, resolveIdentity, targetFor } from './picks.js'
import { DECKS } from '../data/decks.js'
import { shuffle } from './game.js'
import {
  answererSeat,
  isGameOver,
  makeRoomCode,
  nextSeat,
  seatOrder,
  successorHost,
} from './room.js'
import {
  RoomError,
  answerPending,
  applyAction,
  askQuestion,
  beginPlay,
  chatMessage,
  dealRound,
  openChoosing,
  judgeGuess,
  kickPlayer,
  proposeGuess,
  startRoom,
  voidPending,
} from './online.js'

const deps = { nextSeat, isGameOver, shuffle }

let app = null
let authReady = null

function boot() {
  if (!app) app = getApps()[0] ?? initializeApp(firebaseConfig)
  const auth = getAuth(app)
  if (!authReady) {
    authReady = new Promise((resolve, reject) => {
      const stop = onAuthStateChanged(auth, (user) => {
        if (user) {
          stop()
          resolve(user.uid)
        }
      })
      signInAnonymously(auth).catch((e) => {
        stop()
        reject(
          new RoomError(
            'no-auth',
            'Could not sign in. Anonymous sign-in may be off for this Firebase project.',
          ),
        )
      })
    })
  }
  return { db: getDatabase(app), authReady }
}

/** History is push-keyed in the database; the reducer wants an ordered array. */
function historyToArray(obj) {
  if (!obj) return []
  return Object.entries(obj)
    .sort(([ka, a], [kb, b]) => (a.at ?? 0) - (b.at ?? 0) || (ka < kb ? -1 : 1))
    .map(([, v]) => v)
}

export function createFirebaseTransport() {
  const { db, authReady: ready } = boot()

  let me = null
  let code = ''
  let unsubs = []
  const secretUnsubs = new Map()
  const listeners = new Set()
  let destroyed = false

  // Local mirror, assembled from the child paths we are allowed to read.
  let mirror = {
    code: '',
    status: 'lobby',
    hostId: null,
    settings: { rounds: 4, turnSeconds: 0 },
    roundNo: 1,
    used: [],
    totals: {},
    players: {},
    progress: {},
    secrets: {},
    history: [],
    chat: [],
    turn: { seat: 0, pending: null },
    order: [],
  }

  const at = (p) => dbRef(db, `${ROOMS}/${code}${p ? `/${p}` : ''}`)
  const emit = () => {
    const snap = { ...mirror, order: seatOrder(mirror.players) }
    mirror.order = snap.order
    listeners.forEach((cb) => cb(snap))
  }

  function watchSecrets() {
    const wanted = new Set(
      Object.keys(mirror.players).filter((uid) => uid !== me || mirror.status === 'done'),
    )
    for (const [uid, off] of secretUnsubs) {
      if (!wanted.has(uid)) {
        off()
        secretUnsubs.delete(uid)
      }
    }
    for (const uid of wanted) {
      if (secretUnsubs.has(uid)) continue
      const off = onValue(
        at(`secrets/${uid}`),
        (s) => {
          if (s.exists()) mirror.secrets[uid] = s.val()
          emit()
        },
        // Our own secret is denied while the room is live. That is the rule
        // working, not a failure, so it must not take the game down.
        () => {},
      )
      secretUnsubs.set(uid, off)
    }
  }

  function attach() {
    const child = (path, apply) =>
      onValue(at(path), (s) => {
        apply(s.val())
        if (path === 'players' || path === 'meta') watchSecrets()
        emit()
      })

    unsubs = [
      child('meta', (v) => {
        mirror.status = v?.status ?? 'lobby'
        mirror.hostId = v?.hostId ?? null
        mirror.settings = v?.settings ?? { rounds: 4, turnSeconds: 0 }
        mirror.roundNo = v?.roundNo ?? 1
        mirror.used = v?.used ?? []
        mirror.totals = v?.totals ?? {}
        mirror.code = code
      }),
      child('players', (v) => {
        mirror.players = v ?? {}
      }),
      child('progress', (v) => {
        mirror.progress = v ?? {}
      }),
      child('turn', (v) => {
        mirror.turn = v ?? { seat: 0, pending: null }
      }),
      child('history', (v) => {
        mirror.history = historyToArray(v)
      }),
      child('chat', (v) => {
        mirror.chat = historyToArray(v)
      }),
    ]
  }

  async function join(roomCode, name) {
    me = await ready
    code = roomCode
    const meta = await get(at('meta'))
    if (!meta.exists()) throw new RoomError('no-room', `No room with the code ${roomCode}.`)

    const players = (await get(at('players'))).val() ?? {}
    const alreadyIn = Boolean(players[me])

    // Somebody who is already in the room is reconnecting, not joining: a
    // refreshed phone must be able to get back to the game it is in.
    if (meta.val().status !== 'lobby' && !alreadyIn) {
      throw new RoomError('in-progress', 'That game has already started.')
    }
    if (!alreadyIn && Object.keys(players).length >= 8) {
      throw new RoomError('full', 'That room is full.')
    }

    await set(at(`players/${me}`), {
      // A reconnecting player keeps the name and seat they already had.
      name: alreadyIn ? players[me].name : String(name || 'Player').slice(0, 14),
      joinedAt: players[me]?.joinedAt ?? Date.now(),
      online: true,
    })
    onDisconnect(at(`players/${me}/online`)).set(false)
    attach()
    return code
  }

  /**
   * Claim the turn, then write the rest. The transaction is what stops two
   * phones consuming the same turn; it aborts if the seat has already moved
   * or the pending question is not the one we acted on.
   */
  async function commit(next, { expectSeat, expectPending }) {
    const claimed = await runTransaction(at('turn'), (cur) => {
      const now = cur ?? { seat: 0, pending: null }
      if (now.seat !== expectSeat) return undefined // somebody else moved first
      const pendingNow = now.pending?.at ?? null
      if ((expectPending ?? null) !== pendingNow) return undefined
      return next.turn
    })
    if (!claimed.committed) {
      throw new RoomError('out-of-sync', 'That turn has already been played. Catching up…')
    }

    const patch = { 'meta/status': next.status, 'meta/totals': next.totals ?? {} }
    for (const uid of Object.keys(next.progress ?? {})) {
      patch[`progress/${uid}`] = next.progress[uid]
    }
    const added = next.history.length - mirror.history.length
    if (added > 0) {
      for (const entry of next.history.slice(-added)) {
        patch[`history/${push(at('history')).key}`] = entry
      }
    }
    await update(at(''), patch)
  }

  const activeUid = () => mirror.order[mirror.turn?.seat ?? -1]
  const answerer = () => mirror.order[answererSeat(mirror.order, mirror.turn.seat)]

  return {
    get me() {
      return me
    },
    get code() {
      return code
    },

    subscribe(cb) {
      listeners.add(cb)
      cb({ ...mirror })
      return () => listeners.delete(cb)
    },

    async create(name, packs, settings) {
      me = await ready
      // Claim the code with a transaction rather than check-then-write: two
      // phones opening a room at the same instant could otherwise both see a
      // free code and both take it. It is also one round trip instead of two.
      for (let tries = 0; tries < 5; tries++) {
        const candidate = makeRoomCode()
        const claim = await runTransaction(
          dbRef(db, `${ROOMS}/${candidate}/meta`),
          (cur) =>
            cur
              ? undefined // somebody is already in there; back off and reroll
              : {
                  status: 'lobby',
                  hostId: me,
                  packs: packs ?? ['stars', 'deep'],
                  settings: settings ?? { rounds: 4, turnSeconds: 0 },
                  createdAt: Date.now(),
                },
        )
        if (!claim.committed) continue

        code = candidate
        // Everything else the room needs, in a single write.
        await update(at(''), {
          turn: { seat: 0, pending: null, round: 1, deadline: null },
          [`players/${me}`]: {
            name: String(name || 'Player').slice(0, 14),
            joinedAt: Date.now(),
            online: true,
          },
        })
        onDisconnect(at(`players/${me}/online`)).set(false)
        attach()

        // Index entry and sweep are both best-effort and deliberately not
        // awaited: cleanup must never slow down or fail opening a room.
        set(dbRef(db, `${INDEX}/${code}`), { at: Date.now() }).catch(() => {})
        sweepAbandoned(code).catch(() => {})

        return code
      }
      throw new RoomError('no-code', 'Could not open a room. Try again.')
    },

    join,

    async start() {
      const order = seatOrder(mirror.players)
      const packs = (await get(at('meta/packs'))).val() ?? ['stars', 'deep']
      const cards = packs.flatMap((id) => DECKS[id]?.cards ?? [])
      const next = startRoom({ ...mirror, order }, cards.length ? cards : DECKS.all.cards, deps)
      set(dbRef(db, `${INDEX}/${code}`), { at: Date.now() }).catch(() => {})
      await update(at(''), {
        'meta/status': 'playing',
        'meta/roundNo': 1,
        'meta/used': next.used ?? [],
        'meta/totals': {},
        turn: next.turn,
        progress: next.progress,
        secrets: next.secrets,
      })
    },

    /** The identities everybody can see — used to avoid handing out a double. */
    takenActors() {
      return Object.values(mirror.secrets ?? {}).map((x) => x?.actor).filter(Boolean)
    },

    /** Who I am choosing for this round. */
    myTarget() {
      return targetFor(mirror.order, me)
    },

    /**
     * Put a random identity on my target straight away, so a round can always
     * start even if somebody never decides. It is overwritten the moment they
     * choose, and I am never the target, so nothing of mine is exposed.
     */
    async seedTarget(cards) {
      const target = targetFor(mirror.order, me)
      if (!target) return
      const already = mirror.secrets?.[target]
      if (already?.actor) return
      const pick = randomIdentity(cards, this.takenActors())
      if (pick) await set(at(`secrets/${target}`), pick)
    },

    /** Name my target, or take whatever they have been seeded with. */
    async choose(name, cards) {
      const target = targetFor(mirror.order, me)
      if (!target) throw new RoomError('no-target', 'There is nobody to choose for.')
      const pick = name ? resolveIdentity(name, cards) : randomIdentity(cards, this.takenActors())
      if (!pick) throw new RoomError('empty-pick', 'Type a name, or take a random one.')
      await update(at(''), { [`secrets/${target}`]: pick, [`players/${me}/ready`]: true })
    },

    /** Host: open the choosing phase for a round. */
    async openPicking(roundNo) {
      const next = openChoosing({ ...mirror }, { roundNo })
      const patch = {
        'meta/status': 'choosing',
        'meta/roundNo': next.roundNo,
        turn: next.turn,
        history: null,
      }
      for (const uid of mirror.order ?? []) patch[`players/${uid}/ready`] = null
      // A new round starts from a clean slate of identities.
      if (roundNo > 1) patch.secrets = null
      await update(at(''), patch)
    },

    /** Host: everybody has one, so play. */
    async beginPlay() {
      const next = beginPlay({ ...mirror })
      const patch = {
        'meta/status': 'playing',
        'meta/used': next.used,
        turn: next.turn,
        progress: next.progress,
        history: null,
      }
      for (const uid of mirror.order ?? []) patch[`players/${uid}/ready`] = null
      await update(at(''), patch)
    },

    everyoneReady() {
      return allReady(mirror.players, mirror.order)
    },

    /** Host deals the next round: new actors, scores carried, feed wiped. */
    async nextRound() {
      const packs = (await get(at('meta/packs'))).val() ?? ['stars', 'deep']
      const cards = packs.flatMap((id) => DECKS[id]?.cards ?? [])
      const next = dealRound({ ...mirror }, cards.length ? cards : DECKS.all.cards, deps, {
        roundNo: (mirror.roundNo ?? 1) + 1,
      })
      await update(at(''), {
        'meta/status': 'playing',
        'meta/roundNo': next.roundNo,
        'meta/used': next.used,
        'meta/totals': next.totals ?? {},
        turn: next.turn,
        progress: next.progress,
        secrets: next.secrets,
        history: null,
      })
    },

    async ask(question) {
      const next = askQuestion(
        { ...mirror, order: mirror.order },
        { by: me, question, answererUid: answerer(), at: Date.now() },
      )
      await set(at('turn'), next.turn)
    },

    async answer(ans) {
      const pendingAt = mirror.turn.pending?.at ?? null
      const next = answerPending({ ...mirror }, { by: me, answer: ans, at: Date.now() }, deps)
      await commit(next, { expectSeat: mirror.turn.seat, expectPending: pendingAt })
    },

    async skipAnswer() {
      const next = voidPending({ ...mirror }, { by: me })
      await set(at('turn'), next.turn)
    },

    /** Put the guess to the judge. We are the one player who cannot rule on it. */
    async guess(name) {
      const next = proposeGuess(
        { ...mirror },
        { by: me, guess: name, answererUid: answerer(), at: Date.now() },
      )
      await set(at('turn'), next.turn)
    },

    async judge(correct) {
      const pendingAt = mirror.turn.pending?.at ?? null
      const next = judgeGuess({ ...mirror }, { by: me, correct, at: Date.now() }, deps)
      await commit(next, { expectSeat: mirror.turn.seat, expectPending: pendingAt })
    },

    /** Host only. The rule allows the write; the reducer decides if it is legal. */
    async kick(uid) {
      const next = kickPlayer({ ...mirror }, { by: me, uid }, deps)
      await update(at(''), {
        [`players/${uid}`]: null,
        [`progress/${uid}`]: null,
        [`secrets/${uid}`]: null,
        turn: next.turn,
        'meta/status': next.status,
      })
    },

    /** The turn timer ran out, or somebody skipped. Costs nothing. */
    async pass() {
      const next = applyAction({ ...mirror }, { by: me, type: 'pass', at: Date.now() }, deps)
      await commit(next, { expectSeat: mirror.turn.seat, expectPending: null })
    },

    async sendChat(text) {
      const msg = chatMessage({
        uid: me,
        name: mirror.players?.[me]?.name ?? '',
        text,
        at: Date.now(),
      })
      if (msg) await set(dbRef(db, `${ROOMS}/${code}/chat/${push(at('chat')).key}`), msg)
    },

    async setSettings(next) {
      await update(at('meta'), { settings: { ...mirror.settings, ...next } })
    },

    async showFilm() {
      const next = applyAction({ ...mirror }, { by: me, type: 'film', at: Date.now() }, deps)
      await commit(next, { expectSeat: mirror.turn.seat, expectPending: null })
    },

    async leave() {
      if (!me || !code) return
      try {
        // Hand the room on before going, so nobody is left in a lobby that
        // can never be dealt.
        if (mirror.hostId === me) {
          const heir = successorHost(mirror.players, mirror.order, me)
          if (heir) await set(at('meta/hostId'), heir)
        }
        await set(at(`players/${me}/online`), false)
      } catch {
        /* already gone */
      }
    },

    /**
     * Take over from a host who vanished without saying goodbye. The
     * transaction is what stops two devices claiming it at once: the second
     * sees the host id already changed and backs off.
     */
    async claimHost(fromUid) {
      const res = await runTransaction(at('meta/hostId'), (cur) =>
        cur === fromUid ? me : undefined,
      )
      return res.committed
    },

    destroy() {
      destroyed = true
      unsubs.forEach((off) => off())
      secretUnsubs.forEach((off) => off())
      secretUnsubs.clear()
      unsubs = []
      listeners.clear()
    },

    get activeUid() {
      return activeUid()
    },
  }
}


/**
 * Remove rooms nobody has touched in a long time, plus their index entries.
 *
 * Runs opportunistically whenever somebody opens a room, which means the
 * database tidies itself in proportion to how much it is used, with no
 * scheduled job and no paid plan. Every step is allowed to fail quietly: a
 * failed sweep must never be visible to somebody trying to play.
 */
export async function sweepAbandoned(keepCode = null, { now = Date.now() } = {}) {
  const { db, authReady: ready } = boot()
  await ready
  const snap = await get(dbRef(db, INDEX))
  const codes = staleCodes(snap.val(), {
    now,
    ttlMs: ROOM_TTL_MS,
    keep: keepCode ? [keepCode] : [],
  })
  const removed = []
  for (const code of codes) {
    try {
      await remove(dbRef(db, `${ROOMS}/${code}`))
      await remove(dbRef(db, `${INDEX}/${code}`))
      removed.push(code)
    } catch {
      // Most likely the rules have not been republished yet. Stop rather than
      // hammer the database with writes that will all be refused.
      break
    }
  }
  return removed
}
