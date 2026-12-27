<script setup>
import { computed, onMounted } from 'vue'
import confetti from 'canvas-confetti'
import { useGameStore } from '../stores/game.js'
import PosterButton from '../components/PosterButton.vue'
import FilmStrip from '../components/FilmStrip.vue'

const game = useGameStore()

const champs = computed(() => game.gameWinners)
const title = computed(() => {
  if (!champs.value.length) return 'Nobody cracked it'
  return champs.value.length > 1 ? 'A tie!' : `${champs.value[0].name} wins`
})

const totals = computed(() => {
  const solved = game.players.reduce((a, p) => a + p.solved, 0)
  const asked = game.players.reduce((a, p) => a + p.questionsAsked, 0)
  return { solved, asked, turns: game.schedule.length }
})

onMounted(() => {
  if (!champs.value.length) return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const shoot = (x) =>
    confetti({
      particleCount: 70,
      spread: 72,
      startVelocity: 42,
      origin: { x, y: 0.42 },
      colors: ['#F7A81B', '#E23E2E', '#179A98', '#F6EBD8'],
      disableForReducedMotion: true,
    })
  shoot(0.2)
  setTimeout(() => shoot(0.8), 180)
  setTimeout(() => shoot(0.5), 380)
})

function share() {
  const lines = game.leaderboard.map(
    (p, i) => `${i + 1}. ${p.name} — ${p.score} pts (${p.solved}/${p.turns})`,
  )
  const text = `Who Am I? — ${game.deck.name}\n${lines.join('\n')}`
  if (navigator.share) {
    navigator.share({ text }).catch(() => {})
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => {})
  }
}
</script>

<template>
  <div class="flex flex-1 flex-col py-2">
    <p class="label mb-2 text-xs text-sindoor-light">
      {{ game.deck.name }} · {{ game.rounds }} round{{ game.rounds > 1 ? 's' : '' }}
    </p>
    <h2 class="mb-1 -rotate-1 font-display text-[3.4rem] leading-[0.9] text-marigold">
      {{ title }}
    </h2>
    <p v-if="champs.length > 1" class="mb-5 font-body text-base text-paper/70">
      {{ champs.map((c) => c.name).join(' and ') }} finished level on
      {{ champs[0].score }} points.
    </p>
    <p v-else class="mb-5 font-body text-base text-paper/70">
      {{
        champs.length
          ? `${champs[0].score} points, ${champs[0].solved} identit${champs[0].solved === 1 ? 'y' : 'ies'} cracked.`
          : 'Not a single identity guessed. Try an easier deck.'
      }}
    </p>

    <FilmStrip />

    <ol class="my-4 space-y-2">
      <li
        v-for="(p, i) in game.leaderboard"
        :key="p.name"
        class="flex items-center gap-3 border-[3px] px-3 py-2.5 animate-rise-in"
        :class="
          i === 0 && p.score > 0
            ? 'border-ink-900 bg-marigold text-ink-900 shadow-print'
            : 'border-paper/15 bg-ink-800/50 text-paper'
        "
        :style="{ animationDelay: `${i * 70}ms` }"
      >
        <span class="font-display text-3xl leading-none" :class="i === 0 && p.score > 0 ? 'text-ink-900/60' : 'text-paper/25'">
          {{ i + 1 }}
        </span>
        <div class="min-w-0 flex-1">
          <p class="truncate font-body text-lg font-semibold leading-tight">{{ p.name }}</p>
          <p
            class="font-condensed text-xs"
            :class="i === 0 && p.score > 0 ? 'text-ink-900/60' : 'text-paper/40'"
          >
            {{ p.solved }} of {{ p.turns }} solved · {{ p.questionsAsked }} question{{ p.questionsAsked === 1 ? '' : 's' }}
          </p>
        </div>
        <span class="font-display text-4xl leading-none">{{ p.score }}</span>
      </li>
    </ol>

    <div class="mb-6 grid grid-cols-3 gap-2 text-center">
      <div v-for="s in [
        { l: 'Turns', v: totals.turns },
        { l: 'Solved', v: totals.solved },
        { l: 'Questions', v: totals.asked },
      ]" :key="s.l" class="border-2 border-paper/15 py-2">
        <p class="font-display text-2xl leading-none text-paper">{{ s.v }}</p>
        <p class="label mt-1 text-[0.6rem] text-paper/40">{{ s.l }}</p>
      </div>
    </div>

    <div class="mt-auto flex flex-col gap-2.5 pb-4 safe-b">
      <PosterButton variant="marigold" size="lg" block @click="game.playAgain()">
        Same crew, go again
      </PosterButton>
      <div class="grid grid-cols-2 gap-2.5">
        <PosterButton variant="ghost" size="sm" @click="game.go('setup')">Change players</PosterButton>
        <PosterButton variant="ghost" size="sm" @click="share">Share scores</PosterButton>
      </div>
    </div>
  </div>
</template>
