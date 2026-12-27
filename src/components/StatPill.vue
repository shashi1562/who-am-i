<script setup>
defineProps({
  tone: { type: String, default: 'glass' },
})
</script>

<template>
  <span
    class="pill"
    :class="tone === 'glass' ? 'bg-white/20 text-white' : 'bg-surface-sink text-violet-700'"
  >
    <slot />
  </span>
</template>
