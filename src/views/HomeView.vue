<script setup>
import { computed } from 'vue'
import { useGameStore } from '../stores/game.js'
import { DECKS } from '../data/decks.js'
import { shuffle } from '../lib/game.js'
import PosterButton from '../components/PosterButton.vue'
import FilmStrip from '../components/FilmStrip.vue'

const game = useGameStore()

// A marquee of real names from the deck — the cast list on the poster.
const marquee = computed(() => {
  const picks = shuffle(DECKS.all.cards).slice(0, 22).map((c) => c.n)
  return [...picks, ...picks]
})
const total = DECKS.all.cards.length
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="flex flex-1 flex-col justify-center py-4">
      <!-- Title block: deliberately off-grid, like a pasted-on poster. -->
      <div class="relative mb-8 animate-rise-in">
        <p
          class="label mb-2 ml-1 text-xs text-sindoor-light"
          style="animation-delay: 60ms"
        >
          Tonight only · One phone · 3–8 people
        </p>

        <h1 class="relative select-none leading-[0.78]">
          <span
            class="block -rotate-2 font-display text-[4.6rem] text-paper drop-shadow-[6px_6px_0_rgba(18,7,5,0.95)] xs:text-[5.4rem]"
            >WHO</span
          >
          <span
            class="-mt-1 block rotate-1 pl-10 font-display text-[4.6rem] text-marigold drop-shadow-[6px_6px_0_rgba(18,7,5,0.95)] xs:text-[5.4rem]"
            >AM I?</span
          >
        </h1>

        <div
          class="mt-5 inline-block -rotate-1 border-[3px] border-ink-900 bg-sindoor px-3 py-1 shadow-print-sm"
        >
          <span class="label text-sm text-paper">Guess your own identity</span>
        </div>
      </div>

      <p class="mb-7 max-w-[26rem] font-body text-[1.05rem] leading-relaxed text-paper/75">
        Everyone gets a secret identity — a Telugu actor.
        <span class="text-paper">Everyone can see yours except you.</span>
        Ask the room yes-or-no questions until you work out who you are. Stuck? Buy one of
        your own films. Fewer questions, more points.
      </p>

      <div class="flex flex-col gap-3">
        <PosterButton variant="marigold" size="lg" block @click="game.go('setup')">
          Start a game
        </PosterButton>
        <PosterButton variant="ghost" size="md" block @click="game.go('howto')">
          How to play
        </PosterButton>
      </div>

      <div class="mt-7 grid grid-cols-2 gap-3">
        <div
          v-for="d in [DECKS.stars, DECKS.deep]"
          :key="d.id"
          class="border-2 border-paper/20 bg-ink-800/60 p-3"
        >
          <p class="label text-[0.68rem] text-marigold">{{ d.name }}</p>
          <p class="mt-1 font-body text-xs leading-snug text-paper/55">{{ d.blurb }}</p>
        </div>
      </div>
    </div>

    <!-- Cast marquee -->
    <div class="-mx-4 mt-auto">
      <FilmStrip />
      <div class="overflow-hidden bg-ink-800/70 py-2">
        <div class="flex w-max animate-ticker gap-5 whitespace-nowrap">
          <span
            v-for="(name, i) in marquee"
            :key="i"
            class="label text-[0.7rem] text-paper/35"
          >
            {{ name }} <span class="text-marigold/60">★</span>
          </span>
        </div>
      </div>
      <FilmStrip />
      <p class="py-3 text-center font-body text-[0.7rem] text-paper/30">
        {{ total }} actors · 315 films · no internet needed after it loads
      </p>
    </div>
  </div>
</template>
