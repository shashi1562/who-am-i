<script setup>
import { computed } from 'vue'
import { useGameStore } from '../stores/game.js'
import PosterButton from '../components/PosterButton.vue'
import TimerRing from '../components/TimerRing.vue'
import AnswerTrail from '../components/AnswerTrail.vue'
import { sfx } from '../lib/feedback.js'

const game = useGameStore()

const name = computed(() => game.currentPlayer?.name ?? '')
// Long names would blow the poster apart; step the size down instead.
const nameSize = computed(() => {
  const len = game.turn.card?.n.length ?? 0
  if (len > 24) return 'text-[2rem] leading-[1.05]'
  if (len > 16) return 'text-[2.6rem] leading-[1.02]'
  if (len > 10) return 'text-[3.2rem] leading-none'
  return 'text-[3.9rem] leading-none'
})

function ready() {
  sfx.tap()
  game.turn.status = 'passing'
}
</script>

<template>
  <!-- 1. The player still holds it facing themselves. Nothing secret on screen. -->
  <div v-if="game.turn.status === 'handoff'" class="flex flex-1 flex-col justify-center py-6">
    <p class="label mb-3 text-xs text-sindoor-light">
      Round {{ game.currentRound }} of {{ game.rounds }}
    </p>
    <h2 class="mb-2 font-display text-6xl leading-[0.9] text-paper">{{ name }},</h2>
    <h2 class="mb-6 -rotate-1 font-display text-6xl leading-[0.9] text-marigold">you're up.</h2>

    <div class="mb-8 border-l-[3px] border-marigold bg-ink-800/60 p-4">
      <p class="font-body text-base leading-relaxed text-paper/80">
        An identity has been dealt to you. Hold the phone
        <strong class="text-paper">facing away from you</strong> — up at your forehead, screen
        towards everyone else. Then let someone else tap.
      </p>
    </div>

    <PosterButton variant="marigold" size="lg" block @click="ready">
      I'm holding it up
    </PosterButton>
  </div>

  <!-- 2. Facing the room now, still unrevealed, so a glance costs nothing. -->
  <div
    v-else-if="game.turn.status === 'passing'"
    class="flex flex-1 flex-col items-center justify-center py-6 text-center"
  >
    <p class="label mb-4 text-xs text-paper/45">{{ name }} is holding the phone up</p>
    <h2 class="mb-3 font-display text-5xl leading-none text-marigold">Everyone else</h2>
    <p class="mb-10 max-w-[20rem] font-body text-base leading-relaxed text-paper/70">
      Tap below to show {{ name }}'s identity to the room. Don't read it out loud.
    </p>

    <button
      type="button"
      class="relative grid h-44 w-44 place-items-center rounded-full border-[3px] border-ink-900 bg-sindoor font-condensed text-2xl font-bold uppercase tracking-[0.18em] text-paper shadow-print-lg btn-press"
      @click="game.reveal()"
    >
      <span
        class="pointer-events-none absolute inset-0 rounded-full border-[3px] border-sindoor animate-pulse-ring"
        aria-hidden="true"
      />
      Reveal
    </button>

    <button
      type="button"
      class="mt-10 label text-[0.68rem] text-paper/35 underline-offset-4 hover:text-paper/70 hover:underline"
      @click="game.turn.status = 'handoff'"
    >
      Back
    </button>
  </div>

  <!-- 3. Live. The holder cannot see any of this; the room drives every button. -->
  <div v-else class="flex flex-1 flex-col py-1">
    <div class="mb-3 flex items-center justify-between gap-3">
      <div>
        <p class="label text-[0.65rem] text-paper/40">Secret identity of</p>
        <p class="font-display text-2xl leading-tight text-paper">{{ name }}</p>
      </div>
      <TimerRing
        v-if="game.timerSeconds"
        :remaining="game.turn.remaining"
        :total="game.timerSeconds"
      />
      <div v-else class="label text-[0.65rem] text-paper/35">No timer</div>
    </div>

    <div class="flex flex-1 flex-col justify-center">
    <!-- The card itself -->
    <div class="relative mb-4">
      <div
        class="pointer-events-none absolute -inset-3 -z-10 rays opacity-[0.12] animate-ray-spin"
        aria-hidden="true"
      />
      <div
        class="relative -rotate-1 border-[3px] border-ink-900 bg-paper px-4 py-10 text-center shadow-print-lg animate-stamp-in"
      >
        <div
          class="pointer-events-none absolute inset-0 text-sindoor opacity-[0.09] halftone"
          aria-hidden="true"
        />
        <p class="label relative mb-2 text-[0.65rem] text-ink-900/50">You are</p>
        <h2 class="relative font-display text-ink-900" :class="nameSize">
          {{ game.turn.card?.n }}
        </h2>
      </div>
    </div>

    <!-- Films, once bought -->
    <div v-if="game.revealedFilms.length" class="mb-3">
      <p class="label mb-1.5 text-[0.65rem] text-peacock-light">You acted in</p>
      <div class="space-y-1.5">
        <p
          v-for="(film, i) in game.revealedFilms"
          :key="i"
          class="border-l-[3px] border-peacock bg-peacock/10 px-3 py-2 font-display text-xl leading-tight text-paper animate-rise-in"
        >
          {{ film }}
        </p>
      </div>
    </div>

    <div class="mb-4"><AnswerTrail :answers="game.turn.answers" /></div>
    </div>

    <div class="space-y-2.5 safe-b">
      <div class="flex items-center justify-between">
        <span class="label text-[0.65rem] text-paper/40">Room answers</span>
        <span class="label text-[0.65rem] text-marigold">
          Worth {{ game.livePoints }} pt{{ game.livePoints === 1 ? '' : 's' }} now
        </span>
      </div>

      <div class="grid grid-cols-3 gap-2">
        <PosterButton variant="peacock" size="tile" @click="game.answer('yes')">Yes</PosterButton>
        <PosterButton variant="sindoor" size="tile" @click="game.answer('no')">No</PosterButton>
        <PosterButton variant="paper" size="tile" @click="game.answer('maybe')">Sort of</PosterButton>
      </div>

      <div class="grid grid-cols-[1.4fr_1fr] gap-2">
        <PosterButton variant="marigold" size="tile" @click="game.solve()">
          ✓ Got it
        </PosterButton>
        <PosterButton variant="ghost" size="tile" @click="game.wrongGuess()">
          ✕ Wrong
        </PosterButton>
      </div>

      <div class="flex items-center justify-between pt-1 text-paper/40">
        <button
          type="button"
          class="label text-[0.66rem] transition hover:text-peacock-light disabled:opacity-30"
          :disabled="game.filmsLeft <= 0"
          @click="game.revealFilm()"
        >
          Show a film ({{ game.filmsLeft }} left) −3
        </button>
        <button
          type="button"
          class="label text-[0.66rem] transition hover:text-paper disabled:opacity-30"
          :disabled="!game.turn.answers.length"
          @click="game.undoAnswer()"
        >
          Undo
        </button>
        <button
          type="button"
          class="label text-[0.66rem] transition hover:text-sindoor-light"
          @click="game.giveUp()"
        >
          Give up
        </button>
      </div>
    </div>
  </div>
</template>
