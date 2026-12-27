import { liveScore, scoreTurn } from './game.js'

/**
 * The online room reducer.
 *
 * One action per turn — Ask, Guess or Show a film — exactly as the agreed
 * flow has it: choosing to guess means you do not also get a question.
 *
 * Every function here is pure: it takes a room snapshot and returns the next
 * one. That is what lets the Firebase adapter run it inside a transaction, so
 * two players tapping at the same instant can never both consume a turn.
 */

export const ACTIONS = ['ask', 'guess', 'film', 'pass']
export const DEFAULT_ROUNDS = 4

// A round cannot run for ever if nobody ever solves theirs, so the table is
// allowed this many complete passes before the round is called.
export const MAX_PASSES = 10
export const ANSWERS = ['yes', 'no']

function blankProgress() {
  return { turns: 0, questions: 0, wrongGuesses: 0, filmsShown: 0, solved: false, score: 0 }
}

export function progressFor(progress = {}, uid) {
  return { ...blankProgress(), ...(progress[uid] ?? {}) }
}

/** What this player's turn is worth if they name it correctly right now. */
export function worthNow(progress, uid) {
  const p = progressFor(progress, uid)
  return liveScore({
    questions: p.questions,
    wrongGuesses: p.wrongGuesses,
    filmsShown: p.filmsShown,
  })
}

/** Finished players, best game first: points, then fewest turns, then seat. */
export function podiumRank(order, progress = {}, players = {}) {
  return order
    .map((uid, seat) => ({ uid, seat, name: players[uid]?.name ?? '', ...progressFor(progress, uid) }))
    .filter((p) => p.solved)
    .sort((a, b) => b.score - a.score || a.turns - b.turns || a.seat - b.seat)
    .map((p, i) => ({ ...p, place: i + 1 }))
}

export class RoomError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

/**
 * Validate an action against the room as it stands. Returns nothing; throws a
 * RoomError the UI can show. Checked here rather than in the adapter so the
 * same rules apply to a replay, a test and a live tap.
 */
export function assertCanAct(room, action) {
  if (!room || room.status !== 'playing') throw new RoomError('not-playing', 'The game is not running.')
  if (room.turn?.pending && action.type !== 'ask') {
    throw new RoomError('awaiting-answer', 'Wait for your question to be answered.')
  }
  const order = room.order ?? []
  const activeUid = order[room.turn?.seat ?? -1]
  if (!activeUid) throw new RoomError('no-turn', 'Nobody is on turn.')
  // The host can skip somebody who has stalled; nobody else acts for another.
  const hostSkipping = action.type === 'pass' && action.by === room.hostId
  if (action.by !== activeUid && !hostSkipping) {
    throw new RoomError('not-your-turn', 'It is not your turn.')
  }
  if (!ACTIONS.includes(action.type)) throw new RoomError('bad-action', 'Unknown action.')

  if (action.type === 'ask') {
    if (!String(action.question ?? '').trim()) {
      throw new RoomError('empty-question', 'Type the question you asked.')
    }
    if (!ANSWERS.includes(action.answer)) {
      throw new RoomError('bad-answer', 'The answer must be yes or no.')
    }
  }
  if (action.type === 'pass') return // a timed-out turn is always allowed
  if (action.type === 'film') {
    const secret = room.secrets?.[activeUid]
    const shown = progressFor(room.progress, activeUid).filmsShown
    if (!secret || shown >= (secret.films?.length ?? 0)) {
      throw new RoomError('no-films', 'No films left to reveal.')
    }
  }
}

/**
 * Apply one action and hand the turn on. `deps` supplies the seating helpers so
 * this module and room.js do not import each other in a cycle.
 */
export function applyAction(room, action, deps) {
  assertCanAct(room, action)

  const { nextSeat, isGameOver } = deps
  const order = room.order ?? []
  const seat = room.turn.seat
  // A host-initiated skip still belongs to the player whose turn was skipped.
  const uid = order[seat]
  const p = progressFor(room.progress, uid)

  // A pass is not a turn you spent; it is a turn you never got to use.
  if (action.type !== 'pass') p.turns += 1

  const entry = {
    seat,
    uid,
    name: room.players?.[uid]?.name ?? '',
    type: action.type,
    at: action.at ?? 0,
  }

  if (action.type === 'ask') {
    p.questions += 1
    entry.question = String(action.question).trim().slice(0, 140)
    entry.answer = action.answer
  }

  if (action.type === 'film') {
    const film = room.secrets[uid].films[p.filmsShown]
    p.filmsShown += 1
    entry.film = film
  }

  if (action.type === 'guess') {
    entry.guess = String(action.guess ?? '').trim().slice(0, 60)
    entry.correct = Boolean(action.correct)
    if (action.correct) {
      p.solved = true
      p.score = scoreTurn({
        solved: true,
        questions: p.questions,
        wrongGuesses: p.wrongGuesses,
        filmsShown: p.filmsShown,
      })
      entry.actor = room.secrets[uid].actor
    } else {
      p.wrongGuesses += 1
    }
  }

  const progress = { ...room.progress, [uid]: p }

  const seatNext = nextSeat(order, progress, seat) ?? seat
  // One pass of the table; only a safety net so a round nobody solves still
  // ends. The seat coming back to or behind where we were means a full circle.
  const passNow = room.turn?.pass ?? 1
  const passNext = seatNext <= seat ? passNow + 1 : passNow

  const roundOver = isGameOver(order, progress) || passNext > MAX_PASSES
  const roundNo = room.roundNo ?? 1
  const lastRound = roundNo >= (room.settings?.rounds ?? DEFAULT_ROUNDS)

  // A finished round pauses the match; only the final one finishes it.
  const status = roundOver ? (lastRound ? 'done' : 'between') : 'playing'

  return {
    ...room,
    progress,
    totals: roundOver ? settleRound({ ...room, progress }) : (room.totals ?? {}),
    history: [...(room.history ?? []), entry],
    status,
    // `pending` is always written explicitly — Realtime Database rejects
    // undefined, so it must be null, never absent.
    turn: {
      seat: roundOver ? seat : seatNext,
      pending: null,
      pass: roundOver ? passNow : passNext,
      // Whoever picks the turn up next has until this moment to act.
      deadline: roundOver ? null : deadlineFrom(room, action.at),
    },
  }
}

/** Deal one unused actor per player and open the first turn. */
/** When the next turn must be acted on by, or null if the timer is off. */
export function deadlineFrom(room, now = Date.now()) {
  const secs = room.settings?.turnSeconds ?? 0
  return secs > 0 ? (now || Date.now()) + secs * 1000 : null
}

/** Has the player on turn run out of time? */
export function isTurnExpired(room, now = Date.now()) {
  const d = room?.turn?.deadline
  return Boolean(d) && now > d && room.status === 'playing'
}

/**
 * Deal one round: a fresh actor for everybody, scores for the round reset,
 * running totals untouched. Used to open the game and to start each round
 * after it.
 */
export function dealRound(room, cards, deps, { roundNo = 1 } = {}) {
  const { shuffle } = deps
  const order = room.order ?? []
  if (order.length < 3) throw new RoomError('too-few', 'You need at least 3 players.')

  // Identities do not repeat across rounds while the deck still has fresh
  // ones; once it runs dry it starts over rather than refusing to deal.
  const used = new Set(room.used ?? [])
  let pool = (cards ?? []).filter((c) => !used.has(c.n))
  if (pool.length < order.length) pool = [...(cards ?? [])]
  if (pool.length < order.length) throw new RoomError('deck-too-small', 'Deck too small.')

  const dealt = shuffle(pool).slice(0, order.length)
  const secrets = {}
  const progress = {}
  order.forEach((uid, i) => {
    secrets[uid] = { actor: dealt[i].n, films: [...dealt[i].f] }
    progress[uid] = blankProgress()
  })

  return {
    ...room,
    status: 'playing',
    roundNo,
    used: [...(room.used ?? []), ...dealt.map((c) => c.n)],
    totals: room.totals ?? {},
    secrets,
    progress,
    history: [],
    turn: { seat: 0, pending: null, pass: 1, deadline: deadlineFrom(room) },
  }
}

/** Opening the game is just dealing round one. */
export function startRoom(room, cards, deps) {
  return dealRound({ ...room, used: [], totals: {} }, cards, deps, { roundNo: 1 })
}

/** Add this round's scores to the running totals. */
export function settleRound(room) {
  const totals = { ...(room.totals ?? {}) }
  for (const uid of room.order ?? []) {
    totals[uid] = (totals[uid] ?? 0) + (progressFor(room.progress, uid).score ?? 0)
  }
  return totals
}

/** Cumulative table across every round played so far. */
export function matchStandings(room) {
  const totals = room.totals ?? {}
  return (room.order ?? [])
    .map((uid, seat) => ({
      uid,
      seat,
      name: room.players?.[uid]?.name ?? '',
      total: totals[uid] ?? 0,
      round: progressFor(room.progress, uid).score ?? 0,
      solved: progressFor(room.progress, uid).solved,
    }))
    .sort((a, b) => b.total - a.total || a.seat - b.seat)
}


/**
 * Step one of a question: the player on turn puts it to the room. This does
 * not spend the turn — the turn is only consumed once somebody answers, so a
 * question nobody can answer costs nothing.
 */
export function askQuestion(room, { by, question, answererUid, at = 0 }) {
  if (!room || room.status !== 'playing') throw new RoomError('not-playing', 'The game is not running.')
  const activeUid = (room.order ?? [])[room.turn?.seat ?? -1]
  if (!activeUid || by !== activeUid) throw new RoomError('not-your-turn', 'It is not your turn.')
  if (room.turn?.pending) throw new RoomError('already-asking', 'You already have a question out.')
  const text = String(question ?? '').trim()
  if (!text) throw new RoomError('empty-question', 'Type the question you asked.')
  if (!answererUid || answererUid === by) throw new RoomError('bad-answerer', 'Someone else must answer.')

  return {
    ...room,
    turn: {
      ...room.turn,
      pending: { type: 'question', question: text.slice(0, 140), askerUid: by, answererUid, at },
    },
  }
}

/**
 * A guess cannot be judged by the person making it: they are the one player
 * forbidden from reading their own card. So it goes to the same player who
 * answers their questions, who can see it.
 */
export function proposeGuess(room, { by, guess, answererUid, at = 0 }) {
  if (!room || room.status !== 'playing') throw new RoomError('not-playing', 'The game is not running.')
  const activeUid = (room.order ?? [])[room.turn?.seat ?? -1]
  if (!activeUid || by !== activeUid) throw new RoomError('not-your-turn', 'It is not your turn.')
  if (room.turn?.pending) throw new RoomError('already-asking', 'You already have one out.')
  const text = String(guess ?? '').trim()
  if (!text) throw new RoomError('empty-guess', 'Type the name you are guessing.')
  if (!answererUid || answererUid === by) throw new RoomError('bad-answerer', 'Someone else must judge it.')

  return {
    ...room,
    turn: {
      ...room.turn,
      pending: { type: 'guess', guess: text.slice(0, 60), askerUid: by, answererUid, at },
    },
  }
}

/** The judge says whether the guess was right, and the turn is spent. */
export function judgeGuess(room, { by, correct, at = 0 }, deps) {
  const pending = room?.turn?.pending
  if (!pending || pending.type !== 'guess') throw new RoomError('nothing-pending', 'There is no guess waiting.')
  if (by !== pending.answererUid) throw new RoomError('not-answerer', 'Someone else is judging.')

  const cleared = { ...room, turn: { ...room.turn, pending: null } }
  return applyAction(
    cleared,
    { by: pending.askerUid, type: 'guess', guess: pending.guess, correct: Boolean(correct), at },
    deps,
  )
}

/** Step two: the designated answerer says yes or no, and the turn is spent. */
export function answerPending(room, { by, answer, at = 0 }, deps) {
  const pending = room?.turn?.pending
  if (!pending) throw new RoomError('nothing-pending', 'There is no question waiting.')
  if (pending.type === 'guess') throw new RoomError('wrong-kind', 'That one is a guess to judge.')
  if (by !== pending.answererUid) throw new RoomError('not-answerer', 'Someone else is answering.')
  if (!ANSWERS.includes(answer)) throw new RoomError('bad-answer', 'The answer must be yes or no.')

  const cleared = { ...room, turn: { ...room.turn, pending: null } }
  return applyAction(
    cleared,
    { by: pending.askerUid, type: 'ask', question: pending.question, answer, at },
    deps,
  )
}

/**
 * The escape hatch for a question that cannot honestly be answered yes or no.
 * It leaves no trace in the history and costs the asker nothing, which is what
 * keeps the recorded answers strictly binary without forcing anyone to lie.
 */
export function voidPending(room, { by }) {
  const pending = room?.turn?.pending
  if (!pending) throw new RoomError('nothing-pending', 'There is no question waiting.')
  if (pending.type === 'guess') throw new RoomError('wrong-kind', 'A guess is right or wrong, not unanswerable.')
  if (by !== pending.answererUid) throw new RoomError('not-answerer', 'Someone else is answering.')
  return { ...room, turn: { ...room.turn, pending: null } }
}


/**
 * The host removes somebody. Their card and score go with them. If they were
 * on turn, or owed an answer, the game is nudged along so nobody is left
 * waiting on a player who is no longer there.
 */
export function kickPlayer(room, { by, uid }, deps) {
  if (by !== room.hostId) throw new RoomError('not-host', 'Only the host can remove a player.')
  if (uid === room.hostId) throw new RoomError('not-self', 'You cannot remove yourself.')
  if (!room.players?.[uid]) throw new RoomError('no-player', 'They have already left.')

  const players = { ...room.players }
  delete players[uid]
  const order = (room.order ?? []).filter((u) => u !== uid)
  const progress = { ...room.progress }
  delete progress[uid]
  const secrets = { ...room.secrets }
  delete secrets[uid]

  const next = { ...room, players, order, progress, secrets }
  if (room.status !== 'playing') return next

  if (order.length < 3) {
    return { ...next, status: 'done', turn: { ...room.turn, pending: null } }
  }

  const wasOnTurn = room.order?.[room.turn?.seat] === uid
  const owedAnswer = room.turn?.pending?.answererUid === uid
  const askedIt = room.turn?.pending?.askerUid === uid

  let seat = room.turn?.seat ?? 0
  if (wasOnTurn || seat >= order.length) {
    seat = deps.nextSeat(order, progress, Math.min(seat, order.length - 1) - 1) ?? 0
  }

  return {
    ...next,
    status: deps.isGameOver(order, progress) ? 'done' : 'playing',
    turn: {
      seat,
      // A question nobody is left to answer is dropped, not left hanging.
      pending: wasOnTurn || owedAnswer || askedIt ? null : room.turn.pending,
      round: room.turn?.round ?? 1,
      deadline: deadlineFrom(room),
    },
  }
}


/** A chat line, trimmed and capped. Returns null when there is nothing to say. */
export function chatMessage({ uid, name, text, at = 0 }) {
  const body = String(text ?? '').trim()
  if (!body) return null
  return { uid, name: String(name ?? '').slice(0, 14), text: body.slice(0, 200), at }
}


/**
 * Open the choosing phase for a round. Identities are not dealt here: each
 * player writes one for the person on their left, so there is no moment at
 * which anybody's own card passes through their own device.
 */
export function openChoosing(room, { roundNo = 1 } = {}) {
  if ((room.order ?? []).length < 3) throw new RoomError('too-few', 'You need at least 3 players.')
  return {
    ...room,
    status: 'choosing',
    roundNo,
    totals: room.totals ?? {},
    history: [],
    turn: { seat: 0, pending: null, pass: 1, deadline: null },
  }
}

/** Everyone has an identity; start playing for real. */
export function beginPlay(room) {
  const order = room.order ?? []
  const progress = {}
  for (const uid of order) progress[uid] = blankProgress()
  const dealt = order.map((uid) => room.secrets?.[uid]?.actor).filter(Boolean)
  return {
    ...room,
    status: 'playing',
    progress,
    history: [],
    used: [...new Set([...(room.used ?? []), ...dealt])],
    turn: { seat: 0, pending: null, pass: 1, deadline: deadlineFrom(room) },
  }
}
