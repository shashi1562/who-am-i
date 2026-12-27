<script setup>
defineProps({ answers: { type: Array, required: true } })

const face = {
  yes: { text: 'Y', cls: 'bg-peacock text-paper' },
  no: { text: 'N', cls: 'bg-sindoor text-paper' },
  maybe: { text: '?', cls: 'bg-paper text-ink-900' },
}
</script>

<template>
  <div>
    <p class="label mb-1.5 text-[0.65rem] text-paper/50">
      Your answers so far — {{ answers.length }} question<span v-if="answers.length !== 1">s</span>
    </p>
    <div v-if="answers.length" class="flex flex-wrap gap-1.5">
      <span
        v-for="(a, i) in answers"
        :key="i"
        class="grid h-7 w-7 place-items-center border-2 border-ink-900 font-condensed text-base font-bold shadow-print-sm animate-stamp-in"
        :class="face[a].cls"
        :style="{ animationDelay: `${Math.min(i, 12) * 18}ms` }"
        :title="`Question ${i + 1}: ${a}`"
      >
        {{ face[a].text }}
      </span>
    </div>
    <p v-else class="font-body text-sm text-paper/40">
      No questions yet. Start asking.
    </p>
  </div>
</template>
