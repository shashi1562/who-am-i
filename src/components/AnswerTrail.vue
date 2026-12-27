<script setup>
defineProps({ answers: { type: Array, required: true } })

const face = {
  yes: { text: 'Y', cls: 'bg-grass text-white' },
  no: { text: 'N', cls: 'bg-coral text-white' },
  maybe: { text: '?', cls: 'bg-white text-ink' },
}
</script>

<template>
  <div>
    <p class="mb-1.5 font-display text-xs font-bold uppercase tracking-wide text-white/60">
      Answers so far — {{ answers.length }} question<span v-if="answers.length !== 1">s</span>
    </p>
    <div v-if="answers.length" class="flex flex-wrap gap-1.5">
      <span
        v-for="(a, i) in answers"
        :key="i"
        class="grid h-8 w-8 place-items-center rounded-xl font-display text-base font-bold shadow-[0_3px_0_rgba(0,0,0,0.18)] animate-pop-in"
        :class="face[a].cls"
        :style="{ animationDelay: `${Math.min(i, 12) * 20}ms` }"
        :title="`Question ${i + 1}: ${a}`"
      >
        {{ face[a].text }}
      </span>
    </div>
    <p v-else class="text-sm font-semibold text-white/55">No questions yet. Start asking.</p>
  </div>
</template>
