<script setup>
import { useRoomStore } from '../../stores/room.js'
import { SCORE } from '../../lib/game.js'
import PopButton from '../../components/PopButton.vue'

const room = useRoomStore()

const steps = [
  { n: '1', tone: 'bg-sky', t: 'Everyone gets a card', d: 'An actor is dealt to each player. Every other phone shows yours. Yours never shows it to you.' },
  { n: '2', tone: 'bg-tangerine', t: 'One move per turn', d: 'Ask a yes/no question, make a guess, or pay to reveal one of your own films. One of the three — not two.' },
  { n: '3', tone: 'bg-bubblegum', t: 'One person answers', d: 'The player to your left answers, and it rotates. If a question cannot honestly be answered, they bounce it back and it costs you nothing.' },
  { n: '4', tone: 'bg-grass', t: 'Race for the podium', d: 'Solve it and you are out of the running order but still answer for everyone else. When the podium fills, the game ends.' },
]
</script>

<template>
  <div class="flex flex-1 flex-col pt-2">
    <h1 class="text-center font-display text-3xl font-bold text-white">How to play</h1>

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
        Every card starts worth <strong>{{ SCORE.BASE }}</strong> points. You spend as you go.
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
        3 players race for 2 places. 4 or more race for 3. Ranked by points, so the last
        to finish can still win.
      </p>
    </div>

    <div class="mt-auto pb-4 pt-6 safe-b">
      <PopButton tone="grass" size="lg" block @click="room.go('home')">Got it</PopButton>
    </div>
  </div>
</template>
