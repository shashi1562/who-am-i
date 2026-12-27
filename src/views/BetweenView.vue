<script setup>
import { computed } from 'vue'
import { useGameStore } from '../stores/game.js'
import PosterButton from '../components/PosterButton.vue'
import FilmStrip from '../components/FilmStrip.vue'

const game = useGameStore()

const t = computed(() => game.turn)
const name = computed(() => game.currentPlayer?.name ?? '')
const nextName = computed(() => {
  const next = game.schedule[game.cursor + 1]
  return next ? game.players[next.player]?.name : null
})

const verdict = computed(() => {
  if (t.value.solved) return { head: 'Got it!', tone: 'text-marigold' }
  if (t.value.timedOut) return { head: 'Time up.', tone: 'text-sindoor-light' }
  return { head: 'Gave up.', tone: 'text-sindoor-light' }
})

const cost = computed(() =>
  [
    { l: 'Questions asked', v: t.value.answers.length, each: 1 },
    { l: 'Wrong guesses', v: t.value.wrongGuesses, each: 2 },
    { l: 'Films shown', v: t.value.filmsShown, each: 3 },
  ].filter((r) => r.v > 0),
)
</script>

<template>
  <div class="flex flex-1 flex-col py-2">
    <p class="label mb-1 text-xs text-paper/40">{{ name }}'s turn</p>
    <h2 class="mb-5 font-display text-6xl leading-none" :class="verdict.tone">
      {{ verdict.head }}
    </h2>

    <div class="mb-5 -rotate-1 border-[3px] border-ink-900 bg-paper px-4 py-5 text-center shadow-print">
      <p class="label mb-1.5 text-[0.65rem] text-ink-900/50">The identity was</p>
      <p class="font-display text-[2.4rem] leading-none text-ink-900">{{ t.card?.n }}</p>
    </div>

    <div class="mb-5 flex items-center justify-between border-[3px] border-ink-900 bg-ink-800 px-4 py-3 shadow-print-sm">
      <span class="label text-sm text-paper/60">Points this turn</span>
      <span
        class="font-display text-4xl leading-none"
        :class="t.points > 0 ? 'text-marigold' : 'text-paper/30'"
        >+{{ t.points }}</span
      >
    </div>

    <ul v-if="cost.length" class="mb-5 space-y-1">
      <li
        v-for="r in cost"
        :key="r.l"
        class="flex justify-between font-body text-sm text-paper/50"
      >
        <span>{{ r.l }} × {{ r.v }}</span>
        <span class="text-sindoor-light">−{{ r.v * r.each }}</span>
      </li>
    </ul>
    <p v-else-if="t.solved" class="mb-5 font-body text-sm text-peacock-light">
      Straight to the answer without spending a thing. Showing off.
    </p>

    <FilmStrip />

    <h3 class="label my-3 text-xs text-paper/45">Scores so far</h3>
    <ol class="space-y-1.5">
      <li
        v-for="(p, i) in game.leaderboard"
        :key="p.name"
        class="flex items-center gap-3 border-2 px-3 py-2"
        :class="
          p.name === name ? 'border-marigold/70 bg-marigold/10' : 'border-paper/15 bg-ink-800/40'
        "
      >
        <span class="font-condensed text-sm font-bold text-paper/35">{{ i + 1 }}</span>
        <span class="flex-1 truncate font-body text-base text-paper">{{ p.name }}</span>
        <span class="font-condensed text-xs text-paper/35">{{ p.solved }}/{{ p.turns }}</span>
        <span class="font-display text-2xl leading-none text-marigold">{{ p.score }}</span>
      </li>
    </ol>

    <div class="mt-auto pt-6 safe-b">
      <PosterButton variant="marigold" size="lg" block @click="game.nextTurn()">
        {{ game.isFinalTurn ? 'See who won' : `Pass to ${nextName}` }}
      </PosterButton>
    </div>
  </div>
</template>
