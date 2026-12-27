<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { useGameStore } from './stores/game.js'
import HomeView from './views/HomeView.vue'
import HowToView from './views/HowToView.vue'
import SetupView from './views/SetupView.vue'
import TurnView from './views/TurnView.vue'
import BetweenView from './views/BetweenView.vue'
import ResultsView from './views/ResultsView.vue'

const game = useGameStore()

const views = {
  home: HomeView,
  howto: HowToView,
  setup: SetupView,
  turn: TurnView,
  between: BetweenView,
  results: ResultsView,
}
const current = computed(() => views[game.phase] ?? HomeView)
const inPlay = computed(() => ['turn', 'between'].includes(game.phase))

onMounted(() => game.init())
onBeforeUnmount(() => game.stopTimer())
</script>

<template>
  <!-- Starburst behind everything: the cheap trick every film poster uses. -->
  <div
    class="pointer-events-none fixed left-1/2 top-[-28vh] -z-10 h-[88vh] w-[88vh] -translate-x-1/2 rays opacity-[0.07] animate-ray-spin"
    aria-hidden="true"
  />
  <div
    class="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-56 text-marigold opacity-[0.07] halftone"
    aria-hidden="true"
  />

  <div class="mx-auto flex min-h-[100svh] w-full max-w-[30rem] flex-col px-4">
    <header class="flex items-center justify-between gap-3 py-3">
      <button
        v-if="inPlay"
        type="button"
        class="label text-[0.65rem] text-paper/50 underline-offset-4 hover:text-paper hover:underline"
        @click="game.quitToHome()"
      >
        &larr; Quit
      </button>
      <span v-else class="label text-[0.65rem] text-paper/40">Pass &amp; play · 3–8</span>

      <div class="flex items-center gap-3">
        <span v-if="inPlay" class="label text-[0.65rem] text-paper/50">
          Turn {{ game.turnNumber }}/{{ game.turnsTotal }}
        </span>
        <button
          type="button"
          class="grid h-8 w-8 place-items-center border-2 border-paper/30 text-paper/60 transition hover:border-paper hover:text-paper"
          :aria-pressed="game.muted"
          :aria-label="game.muted ? 'Unmute sounds' : 'Mute sounds'"
          @click="game.setMute(!game.muted)"
        >
          <span class="text-sm leading-none">{{ game.muted ? '🔇' : '🔊' }}</span>
        </button>
      </div>
    </header>

    <main class="flex flex-1 flex-col">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-3"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <component :is="current" :key="game.phase" />
      </Transition>
    </main>
  </div>
</template>
