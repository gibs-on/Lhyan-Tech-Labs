<script setup lang="ts">
const props = defineProps({
  variant: { type: String, default: 'primary' }
})
</script>

<template>
  <button
    class="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2"
    :class="props.variant === 'primary' ? 'bg-brand-500 text-white shadow-sm hover:shadow-md' : 'bg-white border text-brand-500'"
  >
    <slot />
  </button>
</template>
