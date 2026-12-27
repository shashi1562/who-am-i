<script setup>
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useRoomStore } from './stores/room.js'
import Icon from './components/Icon.vue'
import HomeOnline from './views/online/HomeOnline.vue'
import HowToOnline from './views/online/HowToOnline.vue'
import LobbyView from './views/online/LobbyView.vue'
import GameView from './views/online/GameView.vue'
import GameOverView from './views/online/GameOverView.vue'

const room = useRoomStore()

const views = {
  home: HomeOnline,
  howto: HowToOnline,
  lobby: LobbyView,
  game: GameView,
  over: GameOverView,
}
const current = computed(() => views[room.phase] ?? HomeOnline)
const inRoom = computed(() => ['lobby', 'game', 'over'].includes(room.phase))

onMounted(() => room.init())
onBeforeUnmount(() => room.teardown())
</script>

<template>
  <div class="sky-bg" aria-hidden="true" />
  <div class="sky-dots" aria-hidden="true" />

  <div class="mx-auto flex min-h-[100svh] w-full max-w-[30rem] flex-col px-4">
    <header class="flex items-center justify-between gap-2 py-3">
      <button
        v-if="inRoom"
        type="button"
        class="grid h-10 w-10 place-items-center glass text-lg"
        aria-label="Leave the room"
        @click="room.leave()"
      >
        <Icon name="exit" :size="20" />
      </button>
      <span v-else class="pill bg-white/20 text-white">
        <Icon name="globe" :size="16" /> Online · 3–8 players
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
        :aria-pressed="room.muted"
        :aria-label="room.muted ? 'Unmute' : 'Mute'"
        @click="room.setMute(!room.muted)"
      >
        <Icon :name="room.muted ? 'volume-x' : 'volume'" :size="19" />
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
        <component :is="current" :key="room.phase" />
      </Transition>
    </main>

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
