export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 8

// Scoring. You start a turn worth BASE and spend it: every question you make
// the room answer costs 1, a wrong guess costs 2, revealing one of your films
// costs 3. Solve it and you keep what is left, never less than FLOOR.
// Fail and you keep nothing.
export const SCORE = { BASE: 15, FLOOR: 3, QUESTION: 1, WRONG: 2, FILM: 3 }

/** Fisher-Yates. Pure: returns a new array, never touches the input. */
export function shuffle(items, rng = Math.random) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** What this turn is worth right now, if the player solves it on this breath. */
export function liveScore({ questions = 0, wrongGuesses = 0, filmsShown = 0 } = {}) {
  const spent =
    questions * SCORE.QUESTION + wrongGuesses * SCORE.WRONG + filmsShown * SCORE.FILM
  return Math.max(SCORE.FLOOR, SCORE.BASE - spent)
}

/** Final points for a finished turn. Only a solve pays. */
export function scoreTurn({ solved, questions = 0, wrongGuesses = 0, filmsShown = 0 } = {}) {
  if (!solved) return 0
  return liveScore({ questions, wrongGuesses, filmsShown })
}

/**
 * Deal one unused identity per player. Identities never repeat inside a game
 * until the deck is exhausted, at which point it starts over.
 */
export function dealCards(deck, count, usedNames = [], rng = Math.random) {
  const used = new Set(usedNames)
  let pool = deck.filter((c) => !used.has(c.n))
  if (pool.length < count) pool = [...deck]
  return shuffle(pool, rng).slice(0, count)
}

/** Build the running order: every player once per round, same order each round. */
export function buildSchedule(playerCount, rounds) {
  const order = []
  for (let r = 0; r < rounds; r++) {
    for (let p = 0; p < playerCount; p++) order.push({ round: r + 1, player: p })
  }
  return order
}

/** Leaderboard: points first, then fewest questions spent, then original order. */
export function standings(players) {
  return [...players]
    .map((p, i) => ({ ...p, seat: i }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      if (a.questionsAsked !== b.questionsAsked) return a.questionsAsked - b.questionsAsked
      return a.seat - b.seat
    })
}

/** Everyone tied at the top. An empty game has no winners, not a false one. */
export function winners(players) {
  if (!players.length) return []
  const top = Math.max(...players.map((p) => p.score))
  if (top <= 0 && players.every((p) => p.solved === 0)) return []
  return players.filter((p) => p.score === top)
}

export function makePlayer(name) {
  return { name, score: 0, solved: 0, questionsAsked: 0, turns: 0 }
}
