# Who Am I? — complete rules

A deduction party game for **3–8 players**.

Two ways to play, and the rules below are the same for both:

- **Online** — everyone on their own phone, joined by a room code.
- **Pass &amp; play** — one phone, handed around the table. No internet needed
  once the page has loaded. On the home screen: *"No signal? Pass &amp; play on
  one phone"*.
Every player is dealt a **Telugu actor**. Everyone can see your card except you.
Work out who you are by asking the room yes-or-no questions.

---

## 1. Setting up

The player who creates the room is the **host**, and only the host can change
the settings, deal the cards, or remove somebody from the room.

1. One player taps **Create a room** and gets a **six-character code**
   (letters and numbers; `I`, `O`, `0` and `1` are never used, so nothing is
   misread when it is called across a room).
2. Everyone else enters that code and their name.
3. The **host** chooses the packs, the **number of rounds** and the
   **turn timer**, then taps **Choose identities**.

A **round is one pass of the table**. When the rounds run out the game ends,
even if nobody has finished — so a game always has an end.

If the host removes a player mid-game, that player's card and score go with
them. If they were on turn, or owed somebody an answer, the game moves on
rather than waiting on a player who is no longer there. Drop below three
players and the game ends.

| Pack | Actors | Who is in it |
| --- | --- | --- |
| **Star Power** | 45 | The names everyone at the table already knows |
| **Deep Cuts** | 55 | Character actors, comedians, veterans, newer faces |
| **Full House** | 100 | Both packs together |

Packs are multi-select; at least one must stay on. Each actor carries **2–4
films** (315 credits in total). No identity is dealt twice in one game.

---

## 1a. Choosing for each other

Before every round, **you name the identity for the player on your left**, and
the player on your right names yours. Type any Telugu actor, actress or film
title — or tap **Pick one for me** and take a random one.

A name from the packs brings its films with it, so there are clues to buy.
Anything else — a film title, a character, somebody not in our decks — simply
has none.

You never see what was chosen for you. It is not hidden in the app: the choice
is written straight to the one place its owner cannot read, so it never passes
through your device at all.

Anyone who has not decided when the host starts gets a random one, so a round
is never held up.

## 2. Your card

- You are dealt **one actor**. Everyone else's phone shows it. Yours does not.
- This is **not just hidden in the interface** — your card is never sent to
  your device at all while the game is running. The database rule is
  `secrets/<you>` is readable by everyone *except* you.
- Your card is released to you **only when the game ends**, so you always find
  out who you were.

---

## 3. Taking a turn

Players take turns in the order they joined. On your turn you do
**exactly one** of three things, then the turn passes on.

If the host set a **turn timer**, you have that long to act. Run out and your
turn simply passes — **it costs you nothing**, it is not a punishment for
thinking.

| Action | What it does | Cost |
| --- | --- | --- |
| **Ask a question** | Put a yes/no question to the room | **−1** |
| **Make a guess** | Name the actor you think you are | **−2** if wrong |
| **Reveal a film** | Show the room one of your own films | **−3** |

**Choosing to guess means you do not also ask a question that turn.** That is
the whole tension of the game: information costs tempo.

A wrong guess costs you the turn and 2 points. There is no limit on wrong
guesses other than what they cost you.

---

## 4. Who answers

**One person answers, and only one:** the player sitting to the asker's
**left**. It rotates with the turn, so no single person carries the game and
nobody can quietly skew it.

- They see the asker's card on their own screen, right above the buttons.
- They answer **Yes** or **No**. That is recorded in the public history.
- If the question genuinely cannot be answered yes or no — *"Am I famous?"* —
  they tap **Can't answer that**. The question is **voided**: it leaves no
  trace in the history, costs the asker nothing, and they keep their turn.

That last rule is what keeps every recorded answer strictly binary without
ever forcing anyone to lie.

**Players who have already solved their card keep answering.** They stop
taking turns, but they stay in the answering rotation — otherwise a
three-player game would collapse the moment one person finished.

---

## 5. Scoring

Every card starts worth **15 points**. You spend them as you go:

```
15  −  (1 × questions answered)
    −  (2 × wrong guesses)
    −  (3 × films revealed)
```

- Solve it and you **keep whatever is left**, never less than **3**.
- Never solve it and you score **0**.

The score you would bank right now is shown on your turn as **"worth N"**.

### Worked example

You ask four questions, reveal one film, guess wrong once, then get it:

```
15 − 4 − 3 − 2  =  6 points
```

Someone who guesses right after two questions and nothing else banks **13**.

---

## 6. Winning

The game ends when only the **last one or two players** are still guessing.

| Players | Who gets to finish |
| --- | --- |
| 3–4 | everyone but one (**n − 1**) |
| 5–8 | everyone but two (**n − 2**) |

So with 6 players, four finish; with 8, six do.

- When you solve your card you are **out of the running order** but still
  answer for everyone else.
- The game ends the moment that many have finished — or if everybody solves,
  or the host's round limit runs out.
- **Places are ranked by points, not by who finished first.** Someone who
  solved third with a clean game can still take first.
- Ties break on **fewer turns used**, then on seat order.
- At the end, **every identity is revealed**, including yours — so the players
  who ran out of road still find out who they were.

---

## 7. The public history

Every question and its answer, every film revealed, and every guess right or
wrong is visible to everyone, newest first.

It is safe to show. Knowing that *Rahul* is a comedian tells you nothing about
*your own* card. The one real effect: because no actor is dealt twice, each
revealed identity removes a candidate for everyone still playing — which
quietly gives later finishers a slightly smaller pool to work from.

---

## 8. House rules

The app cannot enforce these. The room does.

- **Answer honestly.** You can see the card; the asker cannot.
- **Yes or no only.** If it is not answerable, bounce it — don't guess on
  their behalf.
- **No hinting with your voice.** A long pause is a hint. So is a laugh.
- **Don't say the films out loud.** Revealing one is a move the asker pays for.
- **Never show someone their own screen**, even as a joke.
- If somebody blurts an identity out, that player forfeits their next turn.

---

## 9. Good questions to open with

Broad questions cost the same as narrow ones, so cut the field in half first:

- *Am I a man?*
- *Am I still acting today?*
- *Am I mainly a hero, rather than a comedian or a villain?*
- *Did I start before 2000?*
- *Have I been in a Rajamouli film?*
- *Is my family already in the film industry?*

Asking *"Am I Mahesh Babu?"* is a **guess**, not a question — and it is priced
like one.

---

## 10. Current limitation

Online rooms need the `whoamiRooms` database rules published for the
`guessmynum` Firebase project. Until then, **Create a room** reports that
online play is not switched on and offers a **demo** that fills the room with
bots on your own device. The rules of play are identical in demo mode, except
that a free-text question you type gets a coin-flip answer — the demo cannot
read your mind, only the deck.
