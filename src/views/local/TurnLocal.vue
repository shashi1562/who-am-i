<script setup>
import { computed } from 'vue'
import { useGameStore } from '../../stores/game.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'
import AnswerTrail from '../../components/AnswerTrail.vue'
import { sfx } from '../../lib/feedback.js'

const game = useGameStore()

const name = computed(() => game.currentPlayer?.name ?? '')
const seed = computed(() => `local-${game.slot?.player ?? 0}`)

// Long names would blow the card apart; step the size down instead.
const nameSize = computed(() => {
  const len = game.turn.card?.n.length ?? 0
  if (len > 22) return 'text-[1.9rem] leading-[1.1]'
  if (len > 15) return 'text-[2.4rem] leading-[1.05]'
  return 'text-[3rem] leading-none'
})

const clock = computed(() => {
  const s = Math.max(0, game.turn.remaining)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
})

function ready() {
  sfx.tap()
  game.turn.status = 'passing'
}
</script>

<template>
  <!-- 1. Still facing the holder. Nothing secret on screen. -->
  <div v-if="game.turn.status === 'handoff'" class="flex flex-1 flex-col justify-center pb-6">
    <div class="card p-6 text-center">
      <PlayerAvatar :seed="seed" :size="76" class="mx-auto animate-bob" />
      <p class="mt-3 font-display text-sm font-bold uppercase tracking-wide text-violet-600">
        Round {{ game.currentRound }} of {{ game.rounds }}
      </p>
      <h1 class="mt-1 font-display text-4xl font-bold leading-tight text-ink">
        {{ name }}, you're up
      </h1>
      <p class="mt-3 text-sm leading-relaxed text-ink-soft">
        Hold the phone <strong class="text-ink">facing away from you</strong> — up at your
        forehead, screen towards everyone else. Then let someone else tap.
      </p>
      <PopButton tone="grass" size="lg" block class="mt-5" @click="ready">
        I'm holding it up
      </PopButton>
    </div>
  </div>

  <!-- 2. Facing the room, still unrevealed, so a glance costs nothing. -->
  <div
    v-else-if="game.turn.status === 'passing'"
    class="flex flex-1 flex-col items-center justify-center pb-6 text-center"
  >
    <p class="font-display text-sm font-bold uppercase tracking-wide text-white/70">
      {{ name }} is holding the phone up
    </p>
    <h1 class="mt-2 font-display text-4xl font-bold text-white">Everyone else</h1>
    <p class="mt-2 max-w-[20rem] text-sm font-semibold text-white/80">
      Tap to show {{ name }}'s actor to the room. Don't read it out loud.
    </p>

    <button
      type="button"
      class="mt-9 grid h-44 w-44 place-items-center rounded-full bg-coral font-display text-2xl font-bold uppercase tracking-wide text-white shadow-[0_8px_0_theme(colors.coral.deep)] transition active:translate-y-[5px] active:shadow-[0_3px_0_theme(colors.coral.deep)]"
      @click="game.reveal()"
    >
      Reveal
    </button>

    <button
      type="button"
      class="mt-8 font-display text-sm font-semibold text-white/60 underline-offset-4 hover:underline"
      @click="game.turn.status = 'handoff'"
    >
      Back
    </button>
  </div>

  <!-- 3. Live. The holder cannot see this; the room drives every button. -->
  <div v-else class="flex flex-1 flex-col pb-2">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <PlayerAvatar :seed="seed" :size="36" ring="turn" />
        <div>
          <p class="font-display text-xs font-bold uppercase tracking-wide text-white/60">
            Secret actor of
          </p>
          <p class="font-display text-lg font-bold leading-tight text-white">{{ name }}</p>
        </div>
      </div>
      <span
        v-if="game.timerSeconds"
        class="pill"
        :class="game.turn.remaining <= 10 ? 'bg-coral text-white' : 'bg-white/20 text-white'"
      >
        <Icon name="clock" :size="14" /> {{ clock }}
      </span>
    </div>

    <div class="flex flex-1 flex-col justify-center">
      <div class="card mt-4 px-4 py-9 text-center">
        <p class="font-display text-xs font-bold uppercase tracking-wide text-ink-faint">
          You are
        </p>
        <h2 class="mt-2 font-display font-bold text-ink" :class="nameSize">
          {{ game.turn.card?.n }}
        </h2>
      </div>

      <div v-if="game.revealedFilms.length" class="mt-3 space-y-1.5">
        <p class="font-display text-xs font-bold uppercase tracking-wide text-white/60">
          You acted in
        </p>
        <p
          v-for="(film, i) in game.revealedFilms"
          :key="i"
          class="rounded-2xl bg-white/15 px-3 py-2 font-display text-lg font-bold text-white animate-pop-in"
        >
          {{ film }}
        </p>
      </div>

      <div class="mt-4"><AnswerTrail :answers="game.turn.answers" /></div>
    </div>

    <div class="space-y-2.5 pb-1 safe-b">
      <div class="flex items-center justify-between">
        <span class="font-display text-xs font-bold uppercase tracking-wide text-white/60">
          Room answers
        </span>
        <span class="pill bg-white/20 text-white">
          <Icon name="star" :size="13" /> worth {{ game.livePoints }}
        </span>
      </div>

      <div class="grid grid-cols-3 gap-2">
        <PopButton tone="grass" size="sm" @click="game.answer('yes')">Yes</PopButton>
        <PopButton tone="coral" size="sm" @click="game.answer('no')">No</PopButton>
        <PopButton tone="white" size="sm" @click="game.answer('maybe')">Sort of</PopButton>
      </div>

      <div class="grid grid-cols-[1.3fr_1fr] gap-2">
        <PopButton tone="sunny" size="md" @click="game.solve()">
          <Icon name="check" :size="19" :stroke="3" /> Got it
        </PopButton>
        <PopButton tone="violet" size="md" @click="game.wrongGuess()">
          <Icon name="close" :size="19" :stroke="3" /> Wrong
        </PopButton>
      </div>

      <div class="flex items-center justify-between pt-1 font-display text-xs font-bold text-white/60">
        <button
          type="button"
          class="transition hover:text-white disabled:opacity-40"
          :disabled="game.filmsLeft <= 0"
          @click="game.revealFilm()"
        >
          Show a film ({{ game.filmsLeft }}) −3
        </button>
        <button
          type="button"
          class="transition hover:text-white disabled:opacity-40"
          :disabled="!game.turn.answers.length"
          @click="game.undoAnswer()"
        >
          Undo
        </button>
        <button type="button" class="transition hover:text-coral" @click="game.giveUp()">
          Give up
        </button>
      </div>
    </div>
  </div>
</template>
