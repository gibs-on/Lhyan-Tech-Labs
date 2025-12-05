<script setup lang="ts">
const props = defineProps({
  title: String,
  subtitle: String,
  image: String,
})
</script>

<template>
  <article class="card-shadow p-6 rounded-2xl bg-white">
    <div v-if="props.image" class="mb-4 rounded-lg bg-gray-50 h-44 overflow-hidden">
      <img :src="props.image" alt="" class="h-full w-full object-cover">
    </div>
    <h3 class="text-lg font-semibold mb-1">
      {{ props.title }}
    </h3>
    <p class="text-sm text-gray-600">
      {{ props.subtitle }}
    </p>
    <slot />
  </article>
</template>
