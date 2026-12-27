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

export const ACTIONS = ['ask', 'guess', 'film']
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
  if (action.by !== activeUid) throw new RoomError('not-your-turn', 'It is not your turn.')
  if (!ACTIONS.includes(action.type)) throw new RoomError('bad-action', 'Unknown action.')

  if (action.type === 'ask') {
    if (!String(action.question ?? '').trim()) {
      throw new RoomError('empty-question', 'Type the question you asked.')
    }
    if (!ANSWERS.includes(action.answer)) {
      throw new RoomError('bad-answer', 'The answer must be yes or no.')
    }
  }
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
  const uid = order[seat]
  const p = progressFor(room.progress, uid)

  p.turns += 1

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
  const over = isGameOver(order, progress)

  return {
    ...room,
    progress,
    history: [...(room.history ?? []), entry],
    status: over ? 'done' : 'playing',
    // When the game ends the seat stops moving, so the final screen can show
    // who was on turn when the podium filled. `pending` is always written
    // explicitly — Firebase rejects undefined, so it must be null, never absent.
    turn: {
      seat: over ? seat : (nextSeat(order, progress, seat) ?? seat),
      pending: null,
    },
  }
}

/** Deal one unused actor per player and open the first turn. */
export function startRoom(room, cards, deps) {
  const { shuffle } = deps
  const order = room.order ?? []
  if (order.length < 3) throw new RoomError('too-few', 'You need at least 3 players.')
  if (order.length > (cards?.length ?? 0)) throw new RoomError('deck-too-small', 'Deck too small.')

  const dealt = shuffle(cards).slice(0, order.length)
  const secrets = {}
  const progress = {}
  order.forEach((uid, i) => {
    secrets[uid] = { actor: dealt[i].n, films: [...dealt[i].f] }
    progress[uid] = blankProgress()
  })

  return {
    ...room,
    status: 'playing',
    secrets,
    progress,
    history: [],
    turn: { seat: 0, pending: null },
  }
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
    turn: { ...room.turn, pending: { question: text.slice(0, 140), askerUid: by, answererUid, at } },
  }
}

/** Step two: the designated answerer says yes or no, and the turn is spent. */
export function answerPending(room, { by, answer, at = 0 }, deps) {
  const pending = room?.turn?.pending
  if (!pending) throw new RoomError('nothing-pending', 'There is no question waiting.')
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
  if (by !== pending.answererUid) throw new RoomError('not-answerer', 'Someone else is answering.')
  return { ...room, turn: { ...room.turn, pending: null } }
}
