<script setup>
import { computed } from 'vue'

const props = defineProps({
  remaining: { type: Number, required: true },
  total: { type: Number, required: true },
})

const R = 26
const CIRC = 2 * Math.PI * R

const fraction = computed(() =>
  props.total > 0 ? Math.max(0, Math.min(1, props.remaining / props.total)) : 1,
)
const dash = computed(() => `${CIRC * fraction.value} ${CIRC}`)
const urgent = computed(() => props.remaining <= 10)
const label = computed(() => {
  const s = Math.max(0, props.remaining)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
})
</script>

<template>
  <div class="relative grid h-[68px] w-[68px] place-items-center" role="timer" :aria-label="`${remaining} seconds left`">
    <svg class="absolute inset-0 -rotate-90" viewBox="0 0 64 64">
      <circle cx="32" cy="32" :r="R" fill="none" stroke="rgba(246,235,216,0.18)" stroke-width="6" />
      <circle
        cx="32"
        cy="32"
        :r="R"
        fill="none"
        :stroke="urgent ? '#E23E2E' : '#F7A81B'"
        stroke-width="6"
        stroke-linecap="butt"
        :stroke-dasharray="dash"
        class="transition-[stroke-dasharray] duration-1000 ease-linear"
      />
    </svg>
    <span
      class="font-condensed text-xl font-bold tabular-nums"
      :class="urgent ? 'text-sindoor-light' : 'text-paper'"
    >
      {{ label }}
    </span>
  </div>
</template>
