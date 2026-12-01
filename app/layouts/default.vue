<script setup lang="ts">
import Footer from '~/components/Footer.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-gray-900 selection:bg-cyan-200 selection:text-slate-900">
    <main class="flex-1 w-full">
      <slot />
    </main>
    <Footer />
  </div>
</template>
