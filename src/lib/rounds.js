/**
 * Round-based engine.
 *
 * Each round one player is picked as the HOLDER. The secret is shown to them
 * and to nobody else; everyone else takes turns asking yes/no questions or
 * making a guess, and the holder judges. A correct guess is masked in the
 * public feed so the players still going get a fair crack at it.
 *
 * Pure: every function takes a room and returns the next one.
 */
import { shuffle } from './game.js'

export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 8

export const SCORE = {
  FIRST: 10, // first correct guess of the round
  SECOND: 6, // second, where the table is big enough to allow one
  WRONG: 2, // deducted per wrong guess
  HOLDER: 2, // for running the round, win or lose
}

/** 3 players: one winner a round. 4 or more: two. */
export function maxSolvers(playerCount) {
  return playerCount <= 3 ? 1 : 2
}

export class RoundError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

const err = (c, m) => {
  throw new RoundError(c, m)
}

/** Everyone but the holder, in seat order — the people who get to ask. */
export function guessers(room) {
  return (room.order ?? []).filter((uid) => uid !== room.round?.holder)
}

export function activeAsker(room) {
  const g = guessers(room)
  if (!g.length) return null
  return g[(room.round?.askerIndex ?? 0) % g.length]
}

/**
 * Who holds next. A plain random pick can leave somebody holding three times
 * while another never does, so this runs a shuffled rotation: everyone holds
 * once before anyone holds twice.
 */
export function nextHolder(room, rng = Math.random) {
  let queue = room.holderQueue ?? []
  if (!queue.length) queue = shuffle(room.order ?? [], rng)
  return { holder: queue[0], holderQueue: queue.slice(1) }
}

export function startRound(room, deck, rng = Math.random) {
  if ((room.order ?? []).length < MIN_PLAYERS) err('too-few', 'You need at least 3 players.')
  const { holder, holderQueue } = nextHolder(room, rng)
  const used = new Set(room.usedSecrets ?? [])
  let pool = deck.filter((c) => !used.has(c.value))
  if (!pool.length) pool = deck
  const secret = shuffle(pool, rng)[0]

  return {
    ...room,
    status: 'playing',
    holderQueue,
    usedSecrets: [...(room.usedSecrets ?? []), secret.value],
    roundNo: (room.roundNo ?? 0) + 1,
    round: {
      holder,
      secret, // { kind, value }
      askerIndex: 0,
      pending: null,
      feed: [],
      solvedBy: [],
      wrongBy: {},
      questionCount: 0,
      status: 'live',
    },
  }
}

function assertLive(room) {
  if (room?.status !== 'playing' || room.round?.status !== 'live') {
    err('not-live', 'This round is not running.')
  }
}

function assertAsker(room, by) {
  if (by === room.round.holder) err('holder-cannot-ask', 'You are holding the card this round.')
  if (by !== activeAsker(room)) err('not-your-turn', 'It is not your turn to ask.')
  if (room.round.pending) err('awaiting', 'Wait for your last one to be answered.')
}

function assertHolder(room, by) {
  if (by !== room.round.holder) err('not-holder', 'Only the card holder answers.')
  if (!room.round.pending) err('nothing-pending', 'There is nothing waiting on you.')
}

/** Step one of a question: it goes to the holder, and costs nothing yet. */
export function ask(room, { by, text, at = 0 }) {
  assertLive(room)
  assertAsker(room, by)
  const t = String(text ?? '').trim()
  if (!t) err('empty', 'Type your question first.')
  return {
    ...room,
    round: { ...room.round, pending: { type: 'question', by, text: t.slice(0, 140), at } },
  }
}

/** Step one of a guess. Same shape, judged rather than answered. */
export function guess(room, { by, text, at = 0 }) {
  assertLive(room)
  assertAsker(room, by)
  const t = String(text ?? '').trim()
  if (!t) err('empty', 'Type your guess first.')
  if (room.round.solvedBy.includes(by)) err('already-solved', 'You have already got this one.')
  return {
    ...room,
    round: { ...room.round, pending: { type: 'guess', by, text: t.slice(0, 80), at } },
  }
}

function advance(round, guesserCount) {
  return { ...round, pending: null, askerIndex: (round.askerIndex + 1) % Math.max(1, guesserCount) }
}

/** The holder answers a question yes or no. */
export function answer(room, { by, value, at = 0 }) {
  assertLive(room)
  assertHolder(room, by)
  const p = room.round.pending
  if (p.type !== 'question') err('wrong-kind', 'That one is a guess, not a question.')
  if (!['yes', 'no'].includes(value)) err('bad-answer', 'Answer yes or no.')

  const entry = { by: p.by, type: 'question', text: p.text, answer: value, at }
  const round = advance(
    { ...room.round, feed: [...room.round.feed, entry], questionCount: room.round.questionCount + 1 },
    guessers(room).length,
  )
  return { ...room, round }
}

/**
 * The holder judges a guess. A correct one is written to the feed masked, so
 * the players still going cannot simply read the answer off the dashboard.
 */
export function judge(room, { by, correct, at = 0 }) {
  assertLive(room)
  assertHolder(room, by)
  const p = room.round.pending
  if (p.type !== 'guess') err('wrong-kind', 'That one is a question, not a guess.')

  const entry = {
    by: p.by,
    type: 'guess',
    correct: Boolean(correct),
    at,
    // Masked for everyone; the holder's own screen shows the real word anyway.
    text: correct ? '•'.repeat(Math.min(12, p.text.length)) : p.text,
  }

  let round = { ...room.round, feed: [...room.round.feed, entry] }
  if (correct) {
    round.solvedBy = [...round.solvedBy, p.by]
  } else {
    round.wrongBy = { ...round.wrongBy, [p.by]: (round.wrongBy[p.by] ?? 0) + 1 }
  }

  const cap = maxSolvers((room.order ?? []).length)
  if (round.solvedBy.length >= cap) {
    round.status = 'over'
    round.pending = null
    return { ...room, round }
  }
  return { ...room, round: advance(round, guessers(room).length) }
}

/** Nobody answered in time, or the asker passed. The turn simply moves on. */
export function passTurn(room) {
  assertLive(room)
  return { ...room, round: advance(room.round, guessers(room).length) }
}

/** End a round nobody cracked. */
export function endRound(room) {
  assertLive(room)
  return { ...room, round: { ...room.round, status: 'over', pending: null } }
}

/** Apply the round's points. Call once, when the round is over. */
export function settleRound(room) {
  if (room.round?.status !== 'over') err('not-over', 'The round is still running.')
  const scores = { ...(room.scores ?? {}) }
  const add = (uid, n) => (scores[uid] = (scores[uid] ?? 0) + n)

  room.round.solvedBy.forEach((uid, i) => add(uid, i === 0 ? SCORE.FIRST : SCORE.SECOND))
  for (const [uid, n] of Object.entries(room.round.wrongBy ?? {})) add(uid, -n * SCORE.WRONG)
  add(room.round.holder, SCORE.HOLDER)

  const summary = {
    roundNo: room.roundNo,
    holder: room.round.holder,
    secret: room.round.secret,
    solvedBy: room.round.solvedBy,
    questions: room.round.questionCount,
  }
  return { ...room, scores, history: [...(room.history ?? []), summary] }
}

export function isGameOver(room) {
  return (room.roundNo ?? 0) >= (room.settings?.rounds ?? 5) && room.round?.status === 'over'
}

/** Standings: points, then fewest rounds held, then seat. */
export function standings(room) {
  const held = {}
  for (const h of room.history ?? []) held[h.holder] = (held[h.holder] ?? 0) + 1
  return (room.order ?? [])
    .map((uid, seat) => ({
      uid,
      seat,
      name: room.players?.[uid]?.name ?? '',
      score: room.scores?.[uid] ?? 0,
      held: held[uid] ?? 0,
    }))
    .sort((a, b) => b.score - a.score || a.held - b.held || a.seat - b.seat)
}

/** Admin removes somebody. If they were holding, the round is abandoned. */
export function kick(room, { by, uid }) {
  if (by !== room.hostId) err('not-host', 'Only the host can remove a player.')
  if (uid === room.hostId) err('not-self', 'You cannot remove yourself.')
  const players = { ...room.players }
  delete players[uid]
  const order = (room.order ?? []).filter((u) => u !== uid)
  const next = {
    ...room,
    players,
    order,
    holderQueue: (room.holderQueue ?? []).filter((u) => u !== uid),
  }
  if (room.round?.holder === uid && room.round.status === 'live') {
    return { ...next, round: { ...room.round, status: 'abandoned', pending: null } }
  }
  if (room.round?.status === 'live') {
    const g = order.filter((u) => u !== room.round.holder)
    return { ...next, round: { ...room.round, askerIndex: room.round.askerIndex % Math.max(1, g.length) } }
  }
  return next
}
