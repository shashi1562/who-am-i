<script setup>
import { computed, onMounted } from 'vue'
import confetti from 'canvas-confetti'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()

const champion = computed(() => room.matchTable[0] ?? null)
const unfinished = computed(() =>
  room.order
    .filter((uid) => !room.room.progress?.[uid]?.solved)
    .map((uid) => ({ uid, name: room.players[uid]?.name ?? '', actor: room.secretOf(uid)?.actor })),
)
// Gold, silver, bronze — drawn, not emoji, so they match everything else.
const medal = ['text-sunny', 'text-ink-faint', 'text-tangerine']

onMounted(() => {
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
</script>

<template>
  <div class="flex flex-1 flex-col pt-2">
    <h1 class="text-center font-display text-4xl font-bold text-white drop-shadow-[0_3px_0_rgba(74,43,166,0.5)]">
      That's the game!
    </h1>
    <p v-if="champion" class="mt-1 text-center text-sm font-semibold text-white/75">
      {{ champion.uid === room.me ? 'You' : champion.name }} took it with
      {{ champion.total }} points over {{ room.roundsTotal }} round{{
        room.roundsTotal > 1 ? 's' : ''
      }}.
    </p>

    <div class="card mt-5 p-4">
      <ol class="space-y-2.5">
        <li
          v-for="(p, i) in room.matchTable"
          :key="p.uid"
          class="flex items-center gap-3 rounded-3xl px-3 py-3 animate-pop-in"
          :class="i === 0 ? 'bg-sunny/30' : 'bg-surface'"
          :style="{ animationDelay: `${i * 90}ms` }"
        >
          <Icon name="medal" :size="30" :class="medal[i] ?? 'text-ink-faint'" />
          <PlayerAvatar :seed="p.uid" :size="46" ring="done" />
          <div class="min-w-0 flex-1">
            <p class="truncate font-display text-lg font-bold text-ink">
              {{ p.uid === room.me ? 'You' : p.name }}
            </p>
            <p class="text-xs font-semibold text-ink-faint">
              {{ p.total }} point{{ p.total === 1 ? '' : 's' }} across the match
            </p>
          </div>
          <span class="font-display text-3xl font-bold text-violet-700">{{ p.total }}</span>
        </li>
      </ol>
    </div>

    <!-- Nobody walks away without finding out who they were. -->
    <div v-if="unfinished.length" class="card mt-4 p-4">
      <h2 class="font-display text-base font-bold text-ink">And you were…</h2>
      <ul class="mt-3 space-y-2">
        <li
          v-for="u in unfinished"
          :key="u.uid"
          class="flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"
        >
          <PlayerAvatar :seed="u.uid" :size="36" />
          <span class="flex-1 truncate font-display text-sm font-semibold text-ink">
            {{ u.uid === room.me ? 'You' : u.name }}
          </span>
          <span class="rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white">
            {{ u.actor ?? '—' }}
          </span>
        </li>
      </ul>
    </div>

    <div class="mt-auto pb-4 pt-6 safe-b">
      <PopButton tone="grass" size="lg" block @click="room.host()">Open a new room</PopButton>
      <PopButton tone="lilac" size="md" block class="mt-2.5" @click="room.leave()">
        Back to the start
      </PopButton>
    </div>
  </div>
</template>
