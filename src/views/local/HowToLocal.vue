<script setup>
import { useGameStore } from '../../stores/game.js'
import { SCORE } from '../../lib/game.js'
import PopButton from '../../components/PopButton.vue'

const game = useGameStore()

const steps = [
  { n: '1', tone: 'bg-sky', t: 'Hold it facing out', d: 'On your turn, hold the phone up like a headband. The room reads your actor. You never see it.' },
  { n: '2', tone: 'bg-tangerine', t: 'Ask yes-or-no questions', d: '"Am I a hero?" "Was I in Baahubali?" The room answers aloud, then taps Yes, No or Sort of.' },
  { n: '3', tone: 'bg-bubblegum', t: 'Say the name out loud', d: 'The room taps Got it or Wrong. Guessing costs more than asking, so only guess when you mean it.' },
  { n: '4', tone: 'bg-grass', t: 'Pass it on', d: 'Scores go up, the phone goes round. Highest total when the rounds are done wins.' },
]
</script>

<template>
  <div class="flex flex-1 flex-col pt-1">
    <h1 class="text-center font-display text-3xl font-bold text-white">How to play</h1>
    <p class="mt-1 text-center text-sm font-semibold text-white/75">
      One phone, 3–8 people, no internet needed.
    </p>

    <div class="card mt-5 space-y-3 p-4">
      <div v-for="s in steps" :key="s.n" class="flex gap-3">
        <span
          class="grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold text-white shadow-inset"
          :class="s.tone"
          >{{ s.n }}</span
        >
        <div>
          <h2 class="font-display text-base font-bold text-ink">{{ s.t }}</h2>
          <p class="mt-0.5 text-sm leading-snug text-ink-soft">{{ s.d }}</p>
        </div>
      </div>
    </div>

    <div class="card mt-4 p-4">
      <h2 class="font-display text-base font-bold text-ink">The maths</h2>
      <p class="mt-1 text-sm text-ink-soft">
        Every card starts worth <strong>{{ SCORE.BASE }}</strong> points.
      </p>
      <ul class="mt-3 space-y-1.5 text-sm font-semibold">
        <li class="flex justify-between border-b border-surface-sink pb-1.5">
          <span class="text-ink-soft">Question answered</span><span class="text-coral">−{{ SCORE.QUESTION }}</span>
        </li>
        <li class="flex justify-between border-b border-surface-sink pb-1.5">
          <span class="text-ink-soft">Wrong guess</span><span class="text-coral">−{{ SCORE.WRONG }}</span>
        </li>
        <li class="flex justify-between border-b border-surface-sink pb-1.5">
          <span class="text-ink-soft">Film revealed</span><span class="text-coral">−{{ SCORE.FILM }}</span>
        </li>
        <li class="flex justify-between pt-0.5">
          <span class="text-ink-soft">Solve it, keep the rest</span
          ><span class="text-grass">min {{ SCORE.FLOOR }}</span>
        </li>
      </ul>
      <p class="mt-3 text-sm text-ink-soft">
        Run out of time or give up and you score nothing.
      </p>
    </div>

    <div class="mt-auto pb-4 pt-6 safe-b">
      <PopButton tone="grass" size="lg" block @click="game.go('setup')">Got it</PopButton>
    </div>
  </div>
</template>
