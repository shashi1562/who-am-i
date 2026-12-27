<script setup>
import { computed } from 'vue'

const props = defineProps({
  tone: { type: String, default: 'grass' },
  size: { type: String, default: 'md' },
  block: { type: Boolean, default: false },
})

// Each tone carries its own darker bottom edge via the --pop custom property.
const tones = {
  grass: 'bg-grass text-white [--pop:theme(colors.grass.deep)]',
  coral: 'bg-coral text-white [--pop:theme(colors.coral.deep)]',
  tangerine: 'bg-tangerine text-white [--pop:theme(colors.tangerine.deep)]',
  sky: 'bg-sky text-white [--pop:theme(colors.sky.deep)]',
  sunny: 'bg-sunny text-ink [--pop:theme(colors.sunny.deep)]',
  violet: 'bg-violet-600 text-white [--pop:theme(colors.violet.800)]',
  lilac: 'bg-surface-sink text-violet-700 [--pop:#CFC3EF]',
  white: 'bg-white text-violet-700 [--pop:#D9CFF2]',
}

const sizes = {
  sm: 'px-4 py-2 text-base',
  md: 'px-5 py-3 text-lg',
  lg: 'px-6 py-4 text-2xl',
}

const classes = computed(() => [
  'pop',
  tones[props.tone] ?? tones.grass,
  sizes[props.size] ?? sizes.md,
  props.block ? 'w-full' : '',
])
</script>

<template>
  <button :class="classes" type="button"><slot /></button>
</template>
