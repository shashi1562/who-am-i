# Who Am I?

A pass-and-play party game for 3–8 people in the same room. Everyone is dealt a
secret identity — a Telugu actor. **Everyone can see yours except you.** Ask the
room yes-or-no questions until you work out who you are. Stuck? Buy one of your
own films, at a price.

One phone. No accounts, no rooms, no internet once it has loaded.

## How a turn works

1. **Hold it facing out.** The player takes the phone and holds it up like a
   headband, screen towards the room.
2. **Someone else taps Reveal.** The identity appears for everyone but the
   person holding it.
3. **Ask yes-or-no questions.** *"Am I a hero?" "Am I still acting?" "Was I in
   Baahubali?"* The room answers aloud, then taps **Yes**, **No** or **Sort
   of**. Every answer is logged as a Y / N / ? chip so the player can keep
   track.
4. **Guess out loud.** The room taps **Got it** or **Wrong**.
5. **Pass it on.** Scores update, the phone goes round.

## Scoring

Every turn starts worth **15 points** and you spend them as you go:

| Action | Cost |
| --- | --- |
| Each question answered | −1 |
| Each wrong guess | −2 |
| Each film revealed | −3 |

Solve it and you keep whatever is left, never less than **3**. Run out of time
or give up and you score **nothing**. Ties are broken by who spent the fewest
questions.

## Decks

| Deck | Actors | What's in it |
| --- | --- | --- |
| **Star Power** | 45 | The names everyone at the table already knows |
| **Deep Cuts** | 55 | Character actors, comedians, veterans and newer faces |
| **Full House** | 100 | Both decks shuffled together |

100 actors, 315 film credits. Identities never repeat inside a single game, and
each actor carries 2–4 films that can be bought one at a time as clues.

## Settings

- 3–8 players
- 1, 2 or 3 rounds — everyone gets one turn per round
- Turn timer: 60s, 90s, 2 min, or off
- Sound and haptics toggle

Player names, deck, rounds and timer are remembered between sessions.

## Running it

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # 41 unit tests over the game logic, deck and store
npm run build
```

To preview exactly what GitHub Pages serves:

```bash
GITHUB_PAGES=true npm run build
GITHUB_PAGES=true npx vite preview
```

## Stack

Vue 3 + Vite + Pinia + Tailwind. No backend, no analytics, no third-party
runtime beyond `canvas-confetti`. State lives in memory; only the setup
preferences touch `localStorage`.

Pushing to `main` builds, runs the tests, and deploys to GitHub Pages via
`.github/workflows/deploy.yml`.

## Design

Hand-painted South Indian film poster: marigold and vermillion on theatre ink,
halftone dots, paper grain, hard screen-print shadows and film-strip
perforations. Type is *Rozha One* for display, *Khand* for labels and *Mukta*
for body — all faces with Devanagari roots.

## A note on the deck

Clues are film credits and nothing else — no personal details, no gossip, only
widely documented, publicly known work. The deck is curated rather than scraped,
so every title is one the actor is actually known for.
