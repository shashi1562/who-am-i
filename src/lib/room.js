import { podiumRank } from './online.js'

// No I, O, 0 or 1 — people read these codes aloud across a room.
export const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
export const CODE_LENGTH = 6
export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 8

export function makeRoomCode(rng = Math.random) {
  let code = ''
  for (let i = 0; i < CODE_LENGTH; i++) {
    code += CODE_ALPHABET[Math.floor(rng() * CODE_ALPHABET.length)]
  }
  return code
}

export function isValidRoomCode(code) {
  if (typeof code !== 'string' || code.length !== CODE_LENGTH) return false
  return [...code].every((c) => CODE_ALPHABET.includes(c))
}

/** People type codes in lowercase and paste spaces. Be forgiving. */
export function normaliseRoomCode(input) {
  return String(input ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, CODE_LENGTH)
}

/**
 * Seats are stable for the life of the room: earliest joiner first, uid as the
 * tie-break so every device computes the same order from the same snapshot.
 */
export function seatOrder(players = {}) {
  return Object.entries(players)
    .map(([uid, p]) => ({ uid, joinedAt: p?.joinedAt ?? 0 }))
    .sort((a, b) => a.joinedAt - b.joinedAt || (a.uid < b.uid ? -1 : 1))
    .map((p) => p.uid)
}

/**
 * How many players are allowed to finish before the game is called.
 *
 * Up to 4 players, everybody but one gets there; from 5 up, everybody but
 * two. The game therefore ends when only the last one or two are still
 * guessing, rather than at a fixed podium: with 8 players that is 6
 * finishers, not 3.
 */
export function maxFinishers(playerCount) {
  return playerCount <= 4 ? playerCount - 1 : playerCount - 2
}

/**
 * The next player still guessing, starting after `fromSeat`. Solved players
 * are skipped. Returns null when nobody is left to take a turn.
 */
export function nextSeat(order, progress = {}, fromSeat = -1) {
  const n = order.length
  for (let step = 1; step <= n; step++) {
    const seat = (fromSeat + step + n) % n
    if (!progress[order[seat]]?.solved) return seat
  }
  return null
}

/**
 * Whoever sits to the active player's left answers, rotating with the turn so
 * no single person carries the game. Solved players keep answering — they just
 * stop taking turns — which is what keeps a 3-player game viable after the
 * first person finishes.
 */
export function answererSeat(order, activeSeat) {
  if (order.length < 2) return null
  return (activeSeat + 1) % order.length
}

/** Over once enough players have finished, or nobody is left guessing. */
export function isGameOver(order, progress = {}) {
  const solved = order.filter((uid) => progress[uid]?.solved).length
  if (solved >= maxFinishers(order.length)) return true
  return order.every((uid) => progress[uid]?.solved)
}

/** Finished players, best game first. Points, then fewest turns, then seat. */
export function podium(order, progress = {}, players = {}) {
  return podiumRank(order, progress, players)
}

/** How long a host may be gone before somebody else takes over. */
export const HOST_GRACE_MS = 15000

/** Is the host missing — removed, or disconnected? */
export function hostIsAbsent(players = {}, hostId) {
  if (!hostId) return true
  const host = players[hostId]
  return !host || host.online === false
}

/**
 * Who should take over: the earliest-joined player who is still connected.
 * Every device computes the same answer from the same snapshot, so only one
 * of them tries to claim it, and a transaction settles even that.
 */
export function successorHost(players = {}, order = [], hostId) {
  return (
    order.find((uid) => uid !== hostId && players[uid] && players[uid].online !== false) ?? null
  )
}
