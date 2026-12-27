<script setup>
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useRoomStore } from './stores/room.js'
import { useGameStore } from './stores/game.js'
import Icon from './components/Icon.vue'
import HomeOnline from './views/online/HomeOnline.vue'
import HowToOnline from './views/online/HowToOnline.vue'
import LobbyView from './views/online/LobbyView.vue'
import GameView from './views/online/GameView.vue'
import GameOverView from './views/online/GameOverView.vue'
import BetweenRounds from './views/online/BetweenRounds.vue'
import ChooseIdentity from './views/online/ChooseIdentity.vue'
import SetupLocal from './views/local/SetupLocal.vue'
import HowToLocal from './views/local/HowToLocal.vue'
import TurnLocal from './views/local/TurnLocal.vue'
import BetweenLocal from './views/local/BetweenLocal.vue'
import ResultsLocal from './views/local/ResultsLocal.vue'

const room = useRoomStore()
const game = useGameStore()

const onlineViews = {
  home: HomeOnline,
  howto: HowToOnline,
  lobby: LobbyView,
  choosing: ChooseIdentity,
  game: GameView,
  between: BetweenRounds,
  over: GameOverView,
}
const localViews = {
  setup: SetupLocal,
  howto: HowToLocal,
  turn: TurnLocal,
  between: BetweenLocal,
  results: ResultsLocal,
}

const isLocal = computed(() => room.mode === 'local')
const current = computed(() =>
  isLocal.value ? (localViews[game.phase] ?? SetupLocal) : (onlineViews[room.phase] ?? HomeOnline),
)
const viewKey = computed(() => (isLocal.value ? `local-${game.phase}` : room.phase))
const inRoom = computed(() =>
  !isLocal.value && ['lobby', 'choosing', 'game', 'between', 'over'].includes(room.phase),
)
const inLocalGame = computed(() => isLocal.value && game.phase !== 'setup')

onMounted(() => {
  room.init()
  game.init()
})
onBeforeUnmount(() => {
  room.teardown()
  game.stopTimer()
})
</script>

<template>
  <div class="sky-bg" aria-hidden="true" />
  <div class="sky-dots" aria-hidden="true" />

  <div class="mx-auto flex min-h-[100svh] w-full max-w-[30rem] flex-col px-4">
    <header class="flex items-center justify-between gap-2 py-3">
      <button
        v-if="inRoom || inLocalGame"
        type="button"
        class="grid h-10 w-10 place-items-center glass text-lg"
        :aria-label="inRoom ? 'Leave the room' : 'Back to setup'"
        @click="inRoom ? room.leave() : game.quitToHome()"
      >
        <Icon name="exit" :size="20" />
      </button>
      <span v-else-if="isLocal" class="pill bg-white/20 text-white">
        <Icon name="users" :size="16" /> Pass &amp; play
      </span>
      <span v-else class="pill bg-white/20 text-white">
        <Icon name="globe" :size="16" /> Online · 3–8 players
      </span>

      <span v-if="inLocalGame" class="pill bg-white/20 text-white">
        Turn {{ game.turnNumber }} / {{ game.turnsTotal }}
      </span>
      <div v-if="inRoom" class="flex min-w-0 flex-1 items-center justify-center gap-2">
        <span class="pill bg-white/20 text-white">
          Room <strong class="tracking-widest text-sunny">{{ room.code }}</strong>
        </span>
        <span class="pill bg-white/20 text-white">
          <span class="h-2 w-2 rounded-full bg-grass" />
          {{ room.order.length }}
        </span>
      </div>

      <button
        type="button"
        class="grid h-10 w-10 place-items-center glass text-base"
        :aria-pressed="isLocal ? game.muted : room.muted"
        :aria-label="(isLocal ? game.muted : room.muted) ? 'Unmute' : 'Mute'"
        @click="isLocal ? game.setMute(!game.muted) : room.setMute(!room.muted)"
      >
        <Icon :name="(isLocal ? game.muted : room.muted) ? 'volume-x' : 'volume'" :size="19" />
      </button>
    </header>

    <!-- Only shown when the bot mock is actually the transport in use. -->
    <p
      v-if="inRoom && room.demo"
      class="mb-2 rounded-xl bg-black/20 px-3 py-1.5 text-center text-[0.7rem] font-semibold text-white/70"
    >
      Demo mode — the other players are bots on this device
    </p>

    <main class="flex flex-1 flex-col">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="opacity-0 translate-y-3"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <component :is="current" :key="viewKey" />
      </Transition>
    </main>

    <!-- Something good worth saying, such as inheriting the room. -->
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 translate-y-2"
      leave-active-class="transition duration-200"
      leave-to-class="opacity-0"
    >
      <p
        v-if="room.notice"
        class="fixed inset-x-4 bottom-24 z-50 mx-auto max-w-[26rem] rounded-2xl bg-violet-600 px-4 py-3 text-center font-display text-sm font-bold text-white shadow-float"
        role="status"
      >
        {{ room.notice }}
      </p>
    </Transition>

    <!-- Errors from the reducer surface here rather than in a silent console. -->
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 translate-y-2"
      leave-active-class="transition duration-200"
      leave-to-class="opacity-0"
    >
      <p
        v-if="room.error"
        class="fixed inset-x-4 bottom-24 z-50 mx-auto max-w-[26rem] rounded-2xl bg-coral px-4 py-3 text-center font-display text-sm font-bold text-white shadow-float"
        role="status"
      >
        {{ room.error }}
      </p>
    </Transition>
  </div>
</template>
