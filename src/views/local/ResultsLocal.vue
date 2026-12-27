<script setup>
import { computed, onMounted } from 'vue'
import confetti from 'canvas-confetti'
import { useGameStore } from '../../stores/game.js'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'

const game = useGameStore()
const room = useRoomStore()

const champs = computed(() => game.gameWinners)
const title = computed(() => {
  if (!champs.value.length) return 'Nobody cracked it'
  return champs.value.length > 1 ? "It's a tie!" : `${champs.value[0].name} wins`
})
const medal = ['text-sunny', 'text-ink-faint', 'text-tangerine']

onMounted(() => {
  if (!champs.value.length) return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const burst = (x) =>
    confetti({
      particleCount: 80,
      spread: 75,
      origin: { x, y: 0.4 },
      colors: ['#FFC93C', '#2BC24A', '#FF4D8D', '#4A7DFF', '#FFFFFF'],
      disableForReducedMotion: true,
    })
  burst(0.2)
  setTimeout(() => burst(0.8), 180)
})

function share() {
  const lines = game.leaderboard.map(
    (p, i) => `${i + 1}. ${p.name} — ${p.score} pts (${p.solved}/${p.turns})`,
  )
  const text = `Who Am I? — ${game.deck.name}\n${lines.join('\n')}`
  if (navigator.share) navigator.share({ text }).catch(() => {})
  else navigator.clipboard?.writeText(text).catch(() => {})
}
</script>

<template>
  <div class="flex flex-1 flex-col pt-1">
    <p class="text-center font-display text-sm font-bold uppercase tracking-wide text-white/70">
      {{ game.deck.name }} · {{ game.rounds }} round{{ game.rounds > 1 ? 's' : '' }}
    </p>
    <h1
      class="mt-1 text-center font-display text-4xl font-bold text-white drop-shadow-[0_3px_0_rgba(74,43,166,0.5)]"
    >
      {{ title }}
    </h1>

    <div class="card mt-5 p-4">
      <ol class="space-y-2.5">
        <li
          v-for="(p, i) in game.leaderboard"
          :key="p.name"
          class="flex items-center gap-3 rounded-3xl px-3 py-3 animate-pop-in"
          :class="i === 0 && p.score > 0 ? 'bg-sunny/30' : 'bg-surface'"
          :style="{ animationDelay: `${i * 80}ms` }"
        >
          <span class="w-5 font-display text-xl font-bold" :class="medal[i] ?? 'text-ink-faint'">
            {{ i + 1 }}
          </span>
          <PlayerAvatar :seed="`local-${p.seat}`" :size="42" />
          <div class="min-w-0 flex-1">
            <p class="truncate font-display text-lg font-bold text-ink">{{ p.name }}</p>
            <p class="text-xs font-semibold text-ink-faint">
              {{ p.solved }} of {{ p.turns }} solved · {{ p.questionsAsked }} question{{
                p.questionsAsked === 1 ? '' : 's'
              }}
            </p>
          </div>
          <span class="font-display text-3xl font-bold text-violet-700">{{ p.score }}</span>
        </li>
      </ol>
    </div>

    <div class="mt-auto flex flex-col gap-2.5 pb-4 pt-6 safe-b">
      <PopButton tone="grass" size="lg" block @click="game.playAgain()">
        Same crew, go again
      </PopButton>
      <div class="grid grid-cols-2 gap-2.5">
        <PopButton tone="lilac" size="sm" @click="game.go('setup')">Change players</PopButton>
        <PopButton tone="lilac" size="sm" @click="share">Share scores</PopButton>
      </div>
      <button
        type="button"
        class="pt-1 text-center font-display text-sm font-semibold text-white/55 underline-offset-4 hover:underline"
        @click="room.backToOnline()"
      >
        Back to online
      </button>
    </div>
  </div>
</template>
