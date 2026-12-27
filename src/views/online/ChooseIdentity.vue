<script setup>
import { computed } from 'vue'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()

const waiting = computed(() =>
  room.order.filter((uid) => !room.room?.players?.[uid]?.ready).map((uid) => ({
    uid,
    name: uid === room.me ? 'You' : (room.room.players[uid]?.name ?? ''),
  })),
)
const canStart = computed(() => room.isHost && room.order.length >= 3)

/** Take whatever they were seeded with, rather than naming one. */
function pickRandom() {
  room.pickDraft = ''
  room.choosePick()
}
</script>

<template>
  <div class="flex flex-1 flex-col pt-1">
    <p class="text-center font-display text-sm font-bold uppercase tracking-wide text-white/70">
      Round {{ room.roundNo }} of {{ room.roundsTotal }}
    </p>
    <h1 class="mt-1 text-center font-display text-3xl font-bold text-white">
      Who will they be?
    </h1>

    <!-- Choosing -->
    <div v-if="!room.iHaveChosen" class="card mt-5 p-5">
      <div class="flex items-center gap-3">
        <PlayerAvatar :seed="room.myTargetUid ?? 'x'" :size="48" />
        <div class="min-w-0">
          <p class="font-display text-xs font-bold uppercase tracking-wide text-ink-faint">
            You are choosing for
          </p>
          <p class="truncate font-display text-2xl font-bold leading-tight text-ink">
            {{ room.myTargetName }}
          </p>
        </div>
      </div>

      <p class="mt-3 text-sm leading-snug text-ink-soft">
        Any Telugu actor, actress or film title. They will have to work it out from
        yes-or-no questions — so make it fair, and don't say it out loud.
      </p>

      <input
        v-model="room.pickDraft"
        type="text"
        maxlength="60"
        autocomplete="off"
        spellcheck="false"
        placeholder="e.g. Mahesh Babu, or Baahubali"
        class="mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
        @keyup.enter="room.choosePick()"
      />
      <p class="mt-1.5 text-xs text-ink-faint">
        A name from our decks brings its films along as clues. Anything else has none.
      </p>

      <PopButton
        tone="grass"
        size="lg"
        block
        class="mt-3"
        :disabled="!room.pickDraft.trim() || room.busy"
        @click="room.choosePick()"
      >
        Lock it in
      </PopButton>
      <PopButton
        tone="lilac"
        size="md"
        block
        class="mt-2.5"
        :disabled="room.busy"
        @click="pickRandom"
      >
        <Icon name="sparkle" :size="18" /> Pick one for me
      </PopButton>
    </div>

    <!-- Chosen; waiting on the rest -->
    <div v-else class="card mt-5 p-5 text-center">
      <span class="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-grass text-white shadow-inset">
        <Icon name="check" :size="24" :stroke="3" />
      </span>
      <p class="mt-3 font-display text-xl font-bold text-ink">
        Done — {{ room.myTargetName }} is sorted.
      </p>
      <p class="mt-1 text-sm text-ink-soft">
        {{ room.myChooserName }} is choosing yours. You will not see it.
      </p>
    </div>

    <!-- Who is still deciding -->
    <div class="card mt-4 p-4">
      <div class="flex items-baseline justify-between">
        <h2 class="font-display text-base font-bold text-ink">Ready</h2>
        <span class="font-display text-sm font-semibold text-ink-faint">
          {{ room.readyNow }} / {{ room.order.length }}
        </span>
      </div>
      <ul class="mt-3 flex flex-wrap gap-2">
        <li
          v-for="uid in room.order"
          :key="uid"
          class="flex items-center gap-2 rounded-full px-2.5 py-1.5"
          :class="room.room?.players?.[uid]?.ready ? 'bg-grass/20' : 'bg-surface'"
        >
          <PlayerAvatar :seed="uid" :size="26" />
          <span class="font-display text-sm font-semibold text-ink">
            {{ uid === room.me ? 'You' : room.room?.players?.[uid]?.name }}
          </span>
          <Icon
            v-if="room.room?.players?.[uid]?.ready"
            name="check"
            :size="14"
            :stroke="3"
            class="text-grass"
          />
        </li>
      </ul>
    </div>

    <div class="mt-auto pb-4 pt-6 safe-b">
      <PopButton
        v-if="canStart"
        tone="grass"
        size="lg"
        block
        :disabled="room.busy"
        @click="room.beginPlay()"
      >
        {{ room.everyoneChosen ? 'Start the round' : `Start anyway (${room.readyNow}/${room.order.length})` }}
      </PopButton>
      <p
        v-else
        class="rounded-2xl bg-white/15 px-4 py-3 text-center text-sm font-semibold text-white"
      >
        Waiting for the host to start the round…
      </p>
      <p v-if="canStart && !room.everyoneChosen" class="mt-2 text-center text-xs font-semibold text-white/60">
        {{ waiting.map((w) => w.name).join(', ') }} still deciding — start anyway and they
        get a random one.
      </p>
    </div>
  </div>
</template>
