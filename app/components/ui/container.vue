<script setup lang="ts">
const props = defineProps({
  as: { type: String, default: 'div' },
})
</script>

<template>
  <component :is="props.as" class="mx-auto px-6 max-w-6xl lg:px-12 sm:px-8">
    <slot />
  </component>
</template>
