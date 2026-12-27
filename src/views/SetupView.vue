<script setup>
import { computed } from 'vue'
import { useGameStore } from '../stores/game.js'
import { DECK_LIST } from '../data/decks.js'
import { MIN_PLAYERS, MAX_PLAYERS } from '../lib/game.js'
import PosterButton from '../components/PosterButton.vue'
import { sfx } from '../lib/feedback.js'

const game = useGameStore()

const TIMERS = [
  { v: 60, l: '60s' },
  { v: 90, l: '90s' },
  { v: 120, l: '2 min' },
  { v: 0, l: 'Off' },
]

const filled = computed(() => game.validNames.length)
const duplicate = computed(() => {
  const n = game.validNames.map((x) => x.toLowerCase())
  return new Set(n).size !== n.length
})
const problem = computed(() => {
  if (duplicate.value) return 'Two players have the same name. Make them different.'
  if (filled.value < MIN_PLAYERS)
    return `Add ${MIN_PLAYERS - filled.value} more player${MIN_PLAYERS - filled.value === 1 ? '' : 's'} — this game needs at least ${MIN_PLAYERS}.`
  return ''
})

function start() {
  sfx.tap()
  game.startGame()
}
</script>

<template>
  <div class="flex flex-1 flex-col py-2">
    <h2 class="mb-1 font-display text-5xl leading-none text-marigold">Who is playing?</h2>
    <p class="mb-5 font-body text-sm text-paper/60">
      {{ MIN_PLAYERS }} to {{ MAX_PLAYERS }} people, all in the same room.
    </p>

    <!-- Players -->
    <div class="mb-6 space-y-2">
      <div v-for="(_, i) in game.names" :key="i" class="flex items-center gap-2">
        <span
          class="grid h-11 w-9 shrink-0 place-items-center border-2 border-ink-900 bg-marigold font-condensed text-lg font-bold text-ink-900"
        >
          {{ i + 1 }}
        </span>
        <input
          v-model="game.names[i]"
          type="text"
          maxlength="14"
          autocomplete="off"
          autocapitalize="words"
          spellcheck="false"
          :placeholder="`Player ${i + 1}`"
          class="h-11 w-full border-2 border-paper/25 bg-ink-800 px-3 font-body text-base text-paper placeholder:text-paper/25 focus:border-marigold focus:outline-none"
        />
        <button
          type="button"
          class="grid h-11 w-9 shrink-0 place-items-center border-2 border-paper/20 text-paper/45 transition hover:border-sindoor hover:text-sindoor-light disabled:opacity-25 disabled:hover:border-paper/20 disabled:hover:text-paper/45"
          :disabled="game.names.length <= MIN_PLAYERS"
          :aria-label="`Remove player ${i + 1}`"
          @click="game.removePlayer(i)"
        >
          ✕
        </button>
      </div>

      <PosterButton
        v-if="game.names.length < MAX_PLAYERS"
        variant="ghost"
        size="sm"
        block
        @click="game.addPlayer()"
      >
        + Add player
      </PosterButton>
    </div>

    <!-- Deck -->
    <h3 class="label mb-2 text-xs text-paper/50">Pick a deck</h3>
    <div class="mb-6 space-y-2">
      <button
        v-for="d in DECK_LIST"
        :key="d.id"
        type="button"
        class="block w-full border-[3px] p-3 text-left transition"
        :class="
          game.deckId === d.id
            ? 'border-ink-900 bg-marigold text-ink-900 shadow-print'
            : 'border-paper/20 bg-ink-800/60 text-paper hover:border-paper/45'
        "
        :aria-pressed="game.deckId === d.id"
        @click="game.deckId = d.id"
      >
        <div class="flex items-baseline justify-between gap-2">
          <span class="label text-sm">{{ d.name }}</span>
          <span
            class="font-condensed text-xs"
            :class="game.deckId === d.id ? 'text-ink-900/60' : 'text-paper/40'"
          >
            {{ d.cards.length }} cards
          </span>
        </div>
        <p
          class="mt-1 font-body text-xs leading-snug"
          :class="game.deckId === d.id ? 'text-ink-900/75' : 'text-paper/50'"
        >
          {{ d.blurb }}
        </p>
      </button>
    </div>

    <!-- Rounds + timer -->
    <div class="mb-6 grid grid-cols-2 gap-4">
      <div>
        <h3 class="label mb-2 text-xs text-paper/50">Rounds</h3>
        <div class="flex gap-1.5">
          <button
            v-for="r in [1, 2, 3]"
            :key="r"
            type="button"
            class="h-10 flex-1 border-2 font-condensed text-base font-bold transition"
            :class="
              game.rounds === r
                ? 'border-ink-900 bg-peacock text-paper shadow-print-sm'
                : 'border-paper/20 text-paper/55 hover:border-paper/45'
            "
            :aria-pressed="game.rounds === r"
            @click="game.rounds = r"
          >
            {{ r }}
          </button>
        </div>
      </div>
      <div>
        <h3 class="label mb-2 text-xs text-paper/50">Turn timer</h3>
        <div class="flex gap-1.5">
          <button
            v-for="t in TIMERS"
            :key="t.v"
            type="button"
            class="h-10 flex-1 border-2 font-condensed text-sm font-bold transition"
            :class="
              game.timerSeconds === t.v
                ? 'border-ink-900 bg-peacock text-paper shadow-print-sm'
                : 'border-paper/20 text-paper/55 hover:border-paper/45'
            "
            :aria-pressed="game.timerSeconds === t.v"
            @click="game.timerSeconds = t.v"
          >
            {{ t.l }}
          </button>
        </div>
      </div>
    </div>

    <p
      v-if="problem"
      class="mb-3 border-l-[3px] border-sindoor bg-sindoor/10 px-3 py-2 font-body text-sm text-sindoor-light"
      role="status"
    >
      {{ problem }}
    </p>

    <div class="mt-auto flex flex-col gap-3 pb-4">
      <PosterButton variant="marigold" size="lg" block :disabled="!game.canStart" @click="start">
        Deal the identities
      </PosterButton>
      <PosterButton variant="ghost" size="sm" block @click="game.go('home')">Back</PosterButton>
    </div>
  </div>
</template>
