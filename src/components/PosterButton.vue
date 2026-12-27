<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: { type: String, default: 'marigold' },
  size: { type: String, default: 'md' },
  block: { type: Boolean, default: false },
})

const skins = {
  marigold: 'bg-marigold text-ink-900 border-ink-900',
  sindoor: 'bg-sindoor text-paper border-ink-900',
  peacock: 'bg-peacock text-paper border-ink-900',
  paper: 'bg-paper text-ink-900 border-ink-900',
  ghost: 'bg-transparent text-paper border-paper/60 shadow-none',
}

const sizes = {
  sm: 'px-4 py-2 text-base tracking-[0.16em]',
  tile: 'px-2 py-3.5 text-lg tracking-[0.08em]',
  md: 'px-6 py-3 text-xl tracking-[0.18em]',
  lg: 'px-8 py-4 text-2xl tracking-[0.2em]',
}

const classes = computed(() => [
  'relative inline-flex items-center justify-center gap-2 whitespace-nowrap border-[3px] font-condensed font-bold uppercase btn-press select-none',
  'disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-print-sm',
  skins[props.variant] ?? skins.marigold,
  sizes[props.size] ?? sizes.md,
  props.variant === 'ghost' ? '' : 'shadow-print',
  props.block ? 'w-full' : '',
])
</script>

<template>
  <button :class="classes" type="button">
    <slot />
  </button>
</template>
