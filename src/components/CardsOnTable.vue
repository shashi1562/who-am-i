<script setup>
import { ref } from 'vue'
import { useRoomStore } from '../stores/room.js'
import PlayerAvatar from './PlayerAvatar.vue'
import Icon from './Icon.vue'

const room = useRoomStore()
const open = ref(true)
</script>

<template>
  <div class="card p-4">
    <button
      type="button"
      class="flex w-full items-center justify-between gap-2"
      :aria-expanded="open"
      @click="open = !open"
    >
      <h3 class="flex items-center gap-2 font-display text-lg font-bold text-ink">
        <Icon name="cards" :size="20" class="text-violet-600" /> Cards on the table
      </h3>
      <span class="flex items-center gap-2">
        <span class="text-xs font-semibold text-ink-faint">
          {{ open ? 'Hide' : 'Show' }}
        </span>
        <Icon
          name="chevron"
          :size="18"
          class="text-ink-faint transition-transform duration-200"
          :class="open ? 'rotate-180' : ''"
        />
      </span>
    </button>

    <p class="mt-1 text-xs font-semibold text-ink-faint">
      Who is holding which actor. Yours is the one you cannot see.
    </p>

    <ul v-if="open" class="mt-3 space-y-1.5">
      <li
        v-for="uid in room.order"
        :key="uid"
        class="flex items-center gap-2.5 rounded-2xl px-2.5 py-2"
        :class="[
          uid === room.activeUid ? 'bg-sunny/25' : 'bg-surface',
          room.room?.progress?.[uid]?.solved ? 'opacity-60' : '',
          room.players[uid]?.online === false ? 'opacity-50' : '',
        ]"
      >
        <PlayerAvatar
          :seed="uid"
          :size="32"
          :ring="uid === room.activeUid ? 'turn' : ''"
        />
        <span class="min-w-0 flex-1 truncate font-display text-sm font-semibold text-ink">
          {{ uid === room.me ? 'You' : room.players[uid]?.name }}
          <span
            v-if="room.players[uid]?.online === false"
            class="text-xs font-bold text-ink-faint"
            >· offline</span
          >
          <span v-else-if="uid === room.activeUid" class="text-xs font-bold text-tangerine">· on turn</span>
          <span
            v-else-if="room.room?.progress?.[uid]?.solved"
            class="text-xs font-bold text-grass"
            >· solved</span
          >
        </span>

        <span
          v-if="room.secretOf(uid)"
          class="shrink-0 truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"
          :title="room.secretOf(uid).actor"
        >
          {{ room.secretOf(uid).actor }}
        </span>
        <span
          v-else
          class="flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"
          ><Icon name="eye-off" :size="15" /> hidden</span
        >
      </li>
    </ul>
  </div>
</template>
