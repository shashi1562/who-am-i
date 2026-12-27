<script setup>
import { computed } from 'vue'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()

// Who everybody was, now the round is over and it can be told.
const reveals = computed(() =>
  room.order.map((uid) => ({
    uid,
    name: uid === room.me ? 'You' : (room.players[uid]?.name ?? ''),
    actor: room.secretOf(uid)?.actor ?? room.room?.secrets?.[uid]?.actor ?? '—',
    solved: Boolean(room.room?.progress?.[uid]?.solved),
    scored: room.room?.progress?.[uid]?.score ?? 0,
  })),
)
</script>

<template>
  <div class="flex flex-1 flex-col pt-1">
    <p class="text-center font-display text-sm font-bold uppercase tracking-wide text-white/70">
      Round {{ room.roundNo }} of {{ room.roundsTotal }} done
    </p>
    <h1 class="mt-1 text-center font-display text-4xl font-bold text-white drop-shadow-[0_3px_0_rgba(74,43,166,0.5)]">
      Scores so far
    </h1>

    <!-- Running totals, which is what actually matters now. -->
    <div class="card mt-5 p-4">
      <ol class="space-y-2">
        <li
          v-for="(p, i) in room.matchTable"
          :key="p.uid"
          class="flex items-center gap-3 rounded-3xl px-3 py-2.5 animate-pop-in"
          :class="i === 0 ? 'bg-sunny/30' : 'bg-surface'"
          :style="{ animationDelay: `${i * 70}ms` }"
        >
          <span class="w-5 font-display text-lg font-bold text-ink-faint">{{ i + 1 }}</span>
          <PlayerAvatar :seed="p.uid" :size="38" />
          <span class="min-w-0 flex-1 truncate font-display text-base font-bold text-ink">
            {{ p.uid === room.me ? 'You' : p.name }}
          </span>
          <span
            v-if="p.round > 0"
            class="rounded-full bg-grass px-2 py-0.5 font-display text-xs font-bold text-white"
            >+{{ p.round }}</span
          >
          <span class="w-10 text-right font-display text-2xl font-bold text-violet-700">
            {{ p.total }}
          </span>
        </li>
      </ol>
    </div>

    <div class="card mt-4 p-4">
      <h2 class="font-display text-base font-bold text-ink">That round, you were…</h2>
      <ul class="mt-3 space-y-2">
        <li
          v-for="r in reveals"
          :key="r.uid"
          class="flex items-center gap-3 rounded-2xl bg-surface px-3 py-2"
        >
          <PlayerAvatar :seed="r.uid" :size="32" />
          <span class="min-w-0 flex-1 truncate font-display text-sm font-semibold text-ink">
            {{ r.name }}
          </span>
          <Icon
            v-if="r.solved"
            name="check"
            :size="16"
            :stroke="3"
            class="shrink-0 text-grass"
          />
          <span
            class="shrink-0 truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"
            >{{ r.actor }}</span
          >
        </li>
      </ul>
    </div>

    <div class="mt-auto pb-4 pt-6 safe-b">
      <PopButton
        v-if="room.isHost"
        tone="grass"
        size="lg"
        block
        :disabled="room.busy"
        @click="room.openPicking(room.roundNo + 1)"
      >
        Start round {{ room.roundNo + 1 }} of {{ room.roundsTotal }}
      </PopButton>
      <p
        v-else
        class="rounded-2xl bg-white/15 px-4 py-3 text-center text-sm font-semibold text-white"
      >
        Waiting for the host to start round {{ room.roundNo + 1 }}…
      </p>
    </div>
  </div>
</template>
