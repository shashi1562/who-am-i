<script setup>
import { computed, ref } from 'vue'
import { useRoomStore } from '../../stores/room.js'
import { MAX_PLAYERS, MIN_PLAYERS } from '../../lib/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()
const copied = ref(false)

const seats = computed(() => {
  const taken = room.order.map((uid) => ({ uid, name: room.players[uid]?.name ?? '' }))
  const empty = Math.max(0, MIN_PLAYERS - taken.length)
  return { taken, empty }
})
const enough = computed(() => room.order.length >= MIN_PLAYERS)
const isHost = computed(() => room.isHost)
const ROUNDS = [2, 3, 4, 6]
const TIMERS = [
  { v: 30, l: '30s' },
  { v: 45, l: '45s' },
  { v: 60, l: '60s' },
  { v: 0, l: 'Off' },
]
const settings = computed(() => room.room?.settings ?? room.settings)

async function copyCode() {
  try {
    await navigator.clipboard.writeText(room.code)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    /* clipboard blocked — the code is on screen anyway */
  }
}
</script>

<template>
  <div class="flex flex-1 flex-col pt-2">
    <h1 class="text-center font-display text-3xl font-bold text-white">Room open</h1>
    <p class="mt-1 text-center text-sm font-semibold text-white/70">
      Share the code. Everyone joins from their own phone.
    </p>

    <div class="card mt-5 p-5 text-center">
      <p class="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">
        Room code
      </p>
      <p class="mt-1 font-display text-[3.2rem] font-bold leading-none tracking-[0.12em] text-violet-700">
        {{ room.code }}
      </p>
      <PopButton tone="lilac" size="sm" class="mt-3" @click="copyCode">
        <Icon :name="copied ? 'check' : 'copy'" :size="17" />
        {{ copied ? 'Copied' : 'Copy code' }}
      </PopButton>
    </div>

    <div class="card mt-4 p-5">
      <div class="flex items-baseline justify-between">
        <h2 class="font-display text-lg font-bold text-ink">In the room</h2>
        <span class="font-display text-sm font-semibold text-ink-faint">
          {{ room.order.length }} / {{ MAX_PLAYERS }}
        </span>
      </div>

      <ul class="mt-4 space-y-2.5">
        <li
          v-for="(p, i) in seats.taken"
          :key="p.uid"
          class="flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5 animate-pop-in"
        >
          <PlayerAvatar :seed="p.uid" :size="40" />
          <span class="flex-1 truncate font-display text-base font-semibold text-ink">
            {{ p.name }}<span v-if="p.uid === room.me" class="text-ink-faint"> (you)</span>
            <span
              v-if="room.players[p.uid]?.online === false"
              class="text-xs font-bold text-ink-faint"
            >
              · offline</span
            >
          </span>
          <span
            v-if="p.uid === (room.room?.hostId ?? room.me)"
            class="rounded-full bg-sunny px-2.5 py-0.5 font-display text-xs font-bold text-ink"
            >HOST</span
          >
          <button
            v-else-if="isHost"
            type="button"
            class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white disabled:opacity-40"
            :aria-label="`Remove ${p.name}`"
            :disabled="room.busy"
            @click="room.kick(p.uid)"
          >
            <Icon name="close" :size="16" :stroke="2.6" />
          </button>
        </li>
        <li
          v-for="n in seats.empty"
          :key="`empty-${n}`"
          class="flex items-center gap-3 rounded-2xl border-2 border-dashed border-surface-sink px-3 py-2.5"
        >
          <span class="grid h-10 w-10 place-items-center rounded-full bg-surface text-ink-faint">?</span>
          <span class="text-sm font-semibold text-ink-faint">Waiting for a player…</span>
        </li>
      </ul>
    </div>

    <div v-if="isHost" class="card mt-4 p-5">
      <h2 class="font-display text-lg font-bold text-ink">Match settings</h2>
      <p class="mt-0.5 text-xs font-semibold text-ink-faint">
        Only you can change these.
      </p>

      <h3 class="mt-4 font-display text-sm font-bold text-ink-soft">
        Rounds
        <span class="font-body font-semibold text-ink-faint">— one pass of the table each</span>
      </h3>
      <div class="mt-2 grid grid-cols-4 gap-2">
        <button
          v-for="n in ROUNDS"
          :key="n"
          type="button"
          class="h-11 rounded-2xl font-display text-lg font-bold transition"
          :class="
            settings.rounds === n
              ? 'bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]'
              : 'bg-surface text-ink-soft'
          "
          :aria-pressed="settings.rounds === n"
          @click="room.setRounds(n)"
        >
          {{ n }}
        </button>
      </div>

      <h3 class="mt-4 font-display text-sm font-bold text-ink-soft">
        Turn timer
        <span class="font-body font-semibold text-ink-faint">— to ask or guess</span>
      </h3>
      <div class="mt-2 grid grid-cols-4 gap-2">
        <button
          v-for="t in TIMERS"
          :key="t.v"
          type="button"
          class="h-11 rounded-2xl font-display text-base font-bold transition"
          :class="
            settings.turnSeconds === t.v
              ? 'bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]'
              : 'bg-surface text-ink-soft'
          "
          :aria-pressed="settings.turnSeconds === t.v"
          @click="room.setTurnSeconds(t.v)"
        >
          {{ t.l }}
        </button>
      </div>
      <p class="mt-2 text-xs leading-snug text-ink-faint">
        Run out of time and your turn simply passes — it costs you nothing.
      </p>
    </div>

    <div v-else class="card mt-4 p-4">
      <p class="text-center text-sm font-semibold text-ink-soft">
        {{ settings.rounds }} rounds ·
        {{ settings.turnSeconds ? `${settings.turnSeconds}s a turn` : 'no turn timer' }}
      </p>
    </div>

    <div class="mt-auto pb-4 pt-6 safe-b">
      <PopButton
        v-if="isHost"
        tone="grass"
        size="lg"
        block
        :disabled="!enough || room.busy"
        @click="room.startGame()"
      >
        Choose identities
      </PopButton>
      <p
        v-else
        class="rounded-2xl bg-white/15 px-4 py-3 text-center text-sm font-semibold text-white"
      >
        Waiting for the host to deal…
      </p>
      <p v-if="isHost && !enough" class="mt-2 text-center text-sm font-semibold text-white/70">
        {{ MIN_PLAYERS - room.order.length }} more to go — you need at least {{ MIN_PLAYERS }}.
      </p>
      <button
        type="button"
        class="mt-3 w-full text-center text-sm font-semibold text-white/55 underline-offset-4 hover:underline"
        @click="room.leave()"
      >
        {{ isHost ? 'Close the room' : 'Leave' }}
      </button>
    </div>
  </div>
</template>
