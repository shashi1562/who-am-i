<script setup>
import { computed } from 'vue'
import { useGameStore } from '../../stores/game.js'
import { useRoomStore } from '../../stores/room.js'
import { DECK_LIST } from '../../data/decks.js'
import { MIN_PLAYERS, MAX_PLAYERS } from '../../lib/game.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const game = useGameStore()
const room = useRoomStore()

const TIMERS = [
  { v: 60, l: '60s' },
  { v: 90, l: '90s' },
  { v: 120, l: '2m' },
  { v: 0, l: 'Off' },
]
const TONES = ['bg-tangerine', 'bg-sky', 'bg-violet-600']

const filled = computed(() => game.validNames.length)
const problem = computed(() => {
  const n = game.validNames.map((x) => x.toLowerCase())
  if (new Set(n).size !== n.length) return 'Two players share a name — make them different.'
  if (filled.value < MIN_PLAYERS) {
    const short = MIN_PLAYERS - filled.value
    return `Add ${short} more player${short === 1 ? '' : 's'}.`
  }
  return ''
})
</script>

<template>
  <div class="flex flex-1 flex-col pt-1">
    <h1 class="text-center font-display text-3xl font-bold text-white">Pass &amp; play</h1>
    <p class="mt-1 text-center text-sm font-semibold text-white/75">
      One phone, passed around the room.
    </p>

    <div class="card mt-5 p-5">
      <div class="flex items-baseline justify-between">
        <h2 class="font-display text-lg font-bold text-ink">Who's playing?</h2>
        <span class="font-display text-sm font-semibold text-ink-faint">
          {{ filled }} / {{ MAX_PLAYERS }}
        </span>
      </div>

      <div class="mt-3 space-y-2">
        <div v-for="(_, i) in game.names" :key="i" class="flex items-center gap-2">
          <PlayerAvatar :seed="`local-${i}`" :size="38" />
          <input
            v-model="game.names[i]"
            type="text"
            maxlength="14"
            autocomplete="off"
            autocapitalize="words"
            spellcheck="false"
            :placeholder="`Player ${i + 1}`"
            class="h-11 w-full rounded-2xl border-2 border-surface-sink bg-surface px-3 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
          />
          <button
            type="button"
            class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white disabled:opacity-30"
            :disabled="game.names.length <= MIN_PLAYERS"
            :aria-label="`Remove player ${i + 1}`"
            @click="game.removePlayer(i)"
          >
            <Icon name="close" :size="15" :stroke="2.6" />
          </button>
        </div>
      </div>

      <PopButton
        v-if="game.names.length < MAX_PLAYERS"
        tone="lilac"
        size="sm"
        block
        class="mt-3"
        @click="game.addPlayer()"
      >
        + Add player
      </PopButton>
    </div>

    <div class="mt-4">
      <h2 class="mb-2 font-display text-lg font-bold text-white">Pick a deck</h2>
      <div class="space-y-2">
        <button
          v-for="(d, i) in DECK_LIST"
          :key="d.id"
          type="button"
          class="relative block w-full rounded-3xl p-4 text-left text-white transition-transform active:scale-[0.98]"
          :class="[TONES[i], game.deckId === d.id ? 'shadow-float' : 'opacity-55 saturate-50']"
          :aria-pressed="game.deckId === d.id"
          @click="game.deckId = d.id"
        >
          <span
            v-if="game.deckId === d.id"
            class="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-white text-grass"
            ><Icon name="check" :size="15" :stroke="3"
          /></span>
          <p class="font-display text-xl font-bold leading-tight">{{ d.name }}</p>
          <p class="mt-1 pr-8 text-xs leading-snug text-white/85">{{ d.blurb }}</p>
          <span class="mt-2 inline-block rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-bold">
            {{ d.cards.length }} actors
          </span>
        </button>
      </div>
    </div>

    <div class="card mt-4 p-5">
      <h2 class="font-display text-lg font-bold text-ink">Match settings</h2>

      <h3 class="mt-3 font-display text-sm font-bold text-ink-soft">
        Rounds <span class="font-body font-semibold text-ink-faint">— turns each</span>
      </h3>
      <div class="mt-2 grid grid-cols-3 gap-2">
        <button
          v-for="n in [1, 2, 3]"
          :key="n"
          type="button"
          class="h-11 rounded-2xl font-display text-lg font-bold transition"
          :class="
            game.rounds === n
              ? 'bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]'
              : 'bg-surface text-ink-soft'
          "
          :aria-pressed="game.rounds === n"
          @click="game.rounds = n"
        >
          {{ n }}
        </button>
      </div>

      <h3 class="mt-4 font-display text-sm font-bold text-ink-soft">Turn timer</h3>
      <div class="mt-2 grid grid-cols-4 gap-2">
        <button
          v-for="t in TIMERS"
          :key="t.v"
          type="button"
          class="h-11 rounded-2xl font-display text-base font-bold transition"
          :class="
            game.timerSeconds === t.v
              ? 'bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]'
              : 'bg-surface text-ink-soft'
          "
          :aria-pressed="game.timerSeconds === t.v"
          @click="game.timerSeconds = t.v"
        >
          {{ t.l }}
        </button>
      </div>
    </div>

    <p
      v-if="problem"
      class="mt-4 rounded-2xl bg-coral px-4 py-3 text-center font-display text-sm font-bold text-white"
      role="status"
    >
      {{ problem }}
    </p>

    <div class="mt-auto pb-4 pt-6 safe-b">
      <PopButton tone="grass" size="lg" block :disabled="!game.canStart" @click="game.startGame()">
        Deal the cards
      </PopButton>
      <div class="mt-2.5 grid grid-cols-2 gap-2.5">
        <PopButton tone="lilac" size="sm" @click="game.go('howto')">How to play</PopButton>
        <PopButton tone="lilac" size="sm" @click="room.backToOnline()">Back</PopButton>
      </div>
    </div>
  </div>
</template>
