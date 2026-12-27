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
const isHost = computed(() => !room.room?.hostId || room.room.hostId === room.me)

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
          </span>
          <span
            v-if="i === 0"
            class="rounded-full bg-sunny px-2.5 py-0.5 font-display text-xs font-bold text-ink"
            >HOST</span
          >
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

    <div class="mt-auto pb-4 pt-6 safe-b">
      <PopButton
        v-if="isHost"
        tone="grass"
        size="lg"
        block
        :disabled="!enough || room.busy"
        @click="room.startGame()"
      >
        Deal the cards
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
