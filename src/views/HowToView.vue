<script setup>
import { useGameStore } from '../stores/game.js'
import { SCORE } from '../lib/game.js'
import PosterButton from '../components/PosterButton.vue'

const game = useGameStore()

const steps = [
  {
    k: '01',
    t: 'Hold it facing out',
    d: 'On your turn, take the phone and hold it screen-outwards, like a headband. The room reads your identity. You never see it.',
  },
  {
    k: '02',
    t: 'Ask yes-or-no questions',
    d: '"Am I a hero?" "Am I still acting?" "Was I in Baahubali?" The room answers out loud, then taps Yes, No or Sort of.',
  },
  {
    k: '03',
    t: 'Say the name out loud',
    d: 'When you are ready, guess. The room taps Correct or Wrong. Guessing costs more than asking, so only guess when you mean it.',
  },
  {
    k: '04',
    t: 'Pass it on',
    d: 'Scores go up, the phone goes round. Highest total when every round is done wins the night.',
  },
]
</script>

<template>
  <div class="flex flex-1 flex-col py-2">
    <h2 class="mb-1 font-display text-5xl leading-none text-marigold">How to play</h2>
    <p class="mb-6 font-body text-sm text-paper/60">
      One phone. Three to eight people. Every identity is a Telugu actor.
    </p>

    <ol class="mb-7 space-y-3">
      <li
        v-for="(s, i) in steps"
        :key="s.k"
        class="flex gap-3 border-l-[3px] border-marigold/50 bg-ink-800/50 p-3 animate-rise-in"
        :style="{ animationDelay: `${i * 70}ms` }"
      >
        <span class="font-display text-3xl leading-none text-sindoor-light">{{ s.k }}</span>
        <div>
          <h3 class="label text-sm text-paper">{{ s.t }}</h3>
          <p class="mt-1 font-body text-sm leading-snug text-paper/65">{{ s.d }}</p>
        </div>
      </li>
    </ol>

    <div class="mb-7 border-[3px] border-ink-900 bg-paper p-4 text-ink-900 shadow-print">
      <h3 class="label mb-3 text-sm">The maths</h3>
      <p class="font-body text-sm leading-relaxed">
        Every turn starts worth <strong>{{ SCORE.BASE }} points</strong>. You spend them as you go:
      </p>
      <ul class="mt-3 space-y-1.5 font-body text-sm">
        <li class="flex justify-between border-b border-ink-900/15 pb-1.5">
          <span>Each question answered</span><span class="font-bold">−{{ SCORE.QUESTION }}</span>
        </li>
        <li class="flex justify-between border-b border-ink-900/15 pb-1.5">
          <span>Each wrong guess</span><span class="font-bold">−{{ SCORE.WRONG }}</span>
        </li>
        <li class="flex justify-between border-b border-ink-900/15 pb-1.5">
          <span>Each film you reveal</span><span class="font-bold">−{{ SCORE.FILM }}</span>
        </li>
        <li class="flex justify-between pt-0.5">
          <span>Solve it and you keep the rest</span
          ><span class="font-bold">min {{ SCORE.FLOOR }}</span>
        </li>
      </ul>
      <p class="mt-3 font-body text-sm leading-relaxed">
        Run out of time or give up and you score <strong>zero</strong>.
      </p>
    </div>

    <div class="mb-7 border-2 border-dashed border-peacock/50 p-4">
      <h3 class="label mb-2 text-sm text-peacock-light">House rule</h3>
      <p class="font-body text-sm leading-snug text-paper/70">
        The room must answer honestly, and only with yes, no or sort of. No hints in the
        voice, no naming films out loud, no pointing at the screen. If someone blurts the
        name out, that turn is theirs to lose next round.
      </p>
    </div>

    <div class="mt-auto flex flex-col gap-3 pb-4">
      <PosterButton variant="marigold" size="lg" block @click="game.go('setup')">
        Got it — set up
      </PosterButton>
      <PosterButton variant="ghost" size="sm" block @click="game.go('home')">Back</PosterButton>
    </div>
  </div>
</template>
