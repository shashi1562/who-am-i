<script setup>
import { computed } from 'vue'

const props = defineProps({
  seed: { type: String, required: true },
  size: { type: Number, default: 56 },
  ring: { type: String, default: '' }, // '' | 'turn' | 'done' | 'dim'
})

// Stable hash so a player keeps the same face on every device and every reload.
function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

const BACKDROPS = ['#4FC3E8', '#FF4D8D', '#2BC24A', '#C9B6F5', '#FF8A3D', '#FFC93C', '#7C5CE6', '#43C8BE']
const SKINS = ['#F3C9A0', '#E0A878', '#C98A5B', '#9C6336']
const HAIRS = ['#2A2545', '#4A3120', '#8C5A2B', '#1C1C1C', '#5C3A1E']

const h = computed(() => hash(props.seed))
const backdrop = computed(() => BACKDROPS[h.value % BACKDROPS.length])
const skin = computed(() => SKINS[Math.floor(h.value / 7) % SKINS.length])
const hair = computed(() => HAIRS[Math.floor(h.value / 31) % HAIRS.length])
const style = computed(() => Math.floor(h.value / 101) % 6)

const ringClass = computed(
  () =>
    ({
      turn: 'outline outline-[3px] outline-offset-0 outline-sunny animate-ring-pulse',
      done: 'outline outline-[3px] outline-offset-0 outline-grass',
      dim: 'opacity-45 grayscale',
    })[props.ring] ?? '',
)
</script>

<template>
  <span
    class="relative inline-block shrink-0 overflow-hidden rounded-full"
    :class="ringClass"
    :style="{ width: `${size}px`, height: `${size}px`, background: backdrop }"
  >
    <svg viewBox="0 0 100 100" class="h-full w-full" aria-hidden="true">
      <!-- shoulders -->
      <ellipse cx="50" cy="104" rx="34" ry="28" fill="#FFFFFF" opacity="0.92" />
      <!-- head -->
      <circle cx="50" cy="52" r="26" :fill="skin" />
      <!-- hair, one of six -->
      <template v-if="style === 0">
        <path d="M24 50a26 26 0 0 1 52 0c0-18-12-26-26-26S24 32 24 50Z" :fill="hair" />
      </template>
      <template v-else-if="style === 1">
        <path d="M23 52c0-20 12-30 27-30s27 10 27 30c0-8-6-12-12-10-5-8-25-10-32 0-6-2-10 2-10 10Z" :fill="hair" />
      </template>
      <template v-else-if="style === 2">
        <circle cx="34" cy="38" r="11" :fill="hair" />
        <circle cx="50" cy="31" r="12" :fill="hair" />
        <circle cx="66" cy="38" r="11" :fill="hair" />
      </template>
      <template v-else-if="style === 3">
        <path d="M24 54c-2-22 10-32 26-32s28 10 26 32c-4-4-4-14-10-16-6 6-30 6-34 0-6 2-6 12-8 16Z" :fill="hair" />
        <path d="M22 56c-4 10-2 22 4 26-2-12-1-20-4-26Z" :fill="hair" />
        <path d="M78 56c4 10 2 22-4 26 2-12 1-20 4-26Z" :fill="hair" />
      </template>
      <template v-else-if="style === 4">
        <path d="M26 44c6-14 42-14 48 0-6-4-14 2-24 2s-18-6-24-2Z" :fill="hair" />
        <path d="M50 20l6 10h-12l6-10Z" :fill="hair" />
      </template>
      <template v-else>
        <path d="M25 48c0-16 11-26 25-26s25 10 25 26c-3-6-9-9-13-6-6-5-18-5-24 0-4-3-10 0-13 6Z" :fill="hair" />
      </template>
      <!-- face -->
      <circle cx="41" cy="52" r="3.2" fill="#2A2545" />
      <circle cx="59" cy="52" r="3.2" fill="#2A2545" />
      <path d="M42 62q8 7 16 0" stroke="#2A2545" stroke-width="3" stroke-linecap="round" fill="none" />
    </svg>
  </span>
</template>
