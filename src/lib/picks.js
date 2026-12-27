/**
 * Choosing identities for each other.
 *
 * Before every round each player names who the person on their left will be,
 * or takes a random one. Two consequences shape the design:
 *
 * 1. You must never see what was chosen FOR you. So a pick is never stored as
 *    a pick: the chooser writes it straight into `secrets/<target>`, the one
 *    path its owner is forbidden from reading. There is nothing to leak,
 *    because the choice only ever exists where the target cannot look.
 * 2. Readiness has to be public so everyone can see who is still deciding.
 *    It lives on `players/<uid>/ready`, which is already readable and
 *    writable, so none of this needs a database rules change.
 */

/** You choose for the player on your left — the same rotation as answering. */
export function targetFor(order = [], uid) {
  const i = order.indexOf(uid)
  if (i < 0 || order.length < 2) return null
  return order[(i + 1) % order.length]
}

/** Who is choosing for me — the player on my right. */
export function chooserFor(order = [], uid) {
  const i = order.indexOf(uid)
  if (i < 0 || order.length < 2) return null
  return order[(i - 1 + order.length) % order.length]
}

export function isReady(players = {}, uid) {
  return Boolean(players?.[uid]?.ready)
}

export function readyCount(players = {}, order = []) {
  return order.filter((uid) => isReady(players, uid)).length
}

export function allReady(players = {}, order = []) {
  return order.length > 0 && order.every((uid) => isReady(players, uid))
}

/**
 * Turn a typed name into an identity. If it matches somebody in the deck we
 * borrow their films, so a hand-picked actor still has clues to buy. Anything
 * else — a film title, a character, someone not in the deck — simply has none.
 */
export function resolveIdentity(name, cards = []) {
  const text = String(name ?? '').trim()
  if (!text) return null
  const hit = cards.find((c) => c.n.toLowerCase() === text.toLowerCase())
  return hit
    ? { actor: hit.n, films: [...hit.f], chosen: true }
    : { actor: text.slice(0, 60), films: [], chosen: true }
}

/** A random identity nobody in this room is already holding. */
export function randomIdentity(cards = [], taken = [], rng = Math.random) {
  const lower = new Set(taken.filter(Boolean).map((t) => String(t).toLowerCase()))
  let pool = cards.filter((c) => !lower.has(c.n.toLowerCase()))
  if (!pool.length) pool = [...cards]
  if (!pool.length) return null
  const card = pool[Math.floor(rng() * pool.length)]
  return { actor: card.n, films: [...card.f], chosen: false }
}
