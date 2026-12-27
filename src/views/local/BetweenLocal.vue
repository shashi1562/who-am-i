<script setup>
import { computed } from 'vue'
import { useGameStore } from '../../stores/game.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const game = useGameStore()

const t = computed(() => game.turn)
const name = computed(() => game.currentPlayer?.name ?? '')
const nextName = computed(() => {
  const next = game.schedule[game.cursor + 1]
  return next ? game.players[next.player]?.name : null
})

const verdict = computed(() => {
  if (t.value.solved) return { head: 'Got it!', tone: 'text-grass', icon: 'check' }
  if (t.value.timedOut) return { head: 'Time up.', tone: 'text-coral', icon: 'clock' }
  return { head: 'Gave up.', tone: 'text-coral', icon: 'close' }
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
  <div class="flex flex-1 flex-col pt-1">
    <div class="card p-5 text-center">
      <span
        class="mx-auto grid h-12 w-12 place-items-center rounded-2xl text-white shadow-inset"
        :class="t.solved ? 'bg-grass' : 'bg-coral'"
      >
        <Icon :name="verdict.icon" :size="24" :stroke="3" />
      </span>
      <h1 class="mt-3 font-display text-3xl font-bold" :class="verdict.tone">
        {{ verdict.head }}
      </h1>
      <p class="mt-0.5 text-sm font-semibold text-ink-faint">{{ name }}'s turn</p>

      <div class="mt-4 rounded-3xl bg-surface px-4 py-4">
        <p class="font-display text-xs font-bold uppercase tracking-wide text-ink-faint">
          The actor was
        </p>
        <p class="mt-1 font-display text-2xl font-bold leading-tight text-ink">
          {{ t.card?.n }}
        </p>
      </div>

      <div class="mt-3 flex items-center justify-between rounded-3xl bg-violet-600 px-4 py-3">
        <span class="font-display text-sm font-bold uppercase tracking-wide text-white/80">
          Points this turn
        </span>
        <span class="font-display text-3xl font-bold text-white">+{{ t.points }}</span>
      </div>

      <ul v-if="cost.length" class="mt-3 space-y-1 text-left">
        <li
          v-for="r in cost"
          :key="r.l"
          class="flex justify-between text-sm font-semibold text-ink-soft"
        >
          <span>{{ r.l }} × {{ r.v }}</span><span class="text-coral">−{{ r.v * r.each }}</span>
        </li>
      </ul>
      <p v-else-if="t.solved" class="mt-3 text-sm font-semibold text-grass">
        Straight to it without spending a thing. Showing off.
      </p>
    </div>

    <h2 class="mb-2 mt-5 font-display text-lg font-bold text-white">Scores so far</h2>
    <ol class="space-y-2">
      <li
        v-for="(p, i) in game.leaderboard"
        :key="p.name"
        class="flex items-center gap-3 rounded-3xl px-3 py-2.5"
        :class="p.name === name ? 'bg-sunny/30' : 'bg-white/12'"
      >
        <span class="w-4 font-display text-base font-bold text-white/50">{{ i + 1 }}</span>
        <PlayerAvatar :seed="`local-${p.seat}`" :size="34" />
        <span class="min-w-0 flex-1 truncate font-display text-base font-semibold text-white">
          {{ p.name }}
        </span>
        <span class="font-display text-xs font-semibold text-white/60">
          {{ p.solved }}/{{ p.turns }}
        </span>
        <span class="font-display text-xl font-bold text-sunny">{{ p.score }}</span>
      </li>
    </ol>

    <div class="mt-auto pb-4 pt-6 safe-b">
      <PopButton tone="grass" size="lg" block @click="game.nextTurn()">
        {{ game.isFinalTurn ? 'See who won' : `Pass to ${nextName}` }}
      </PopButton>
    </div>
  </div>
</template>
