<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const nav = [
  { title: 'Services', href: '#services' },
  { title: 'Projects', href: '#projects' },
  { title: 'Testimonials', href: '#testimonials' },
]
</script>

<template>
  <header class="bg-white shadow-sm top-0 sticky z-40">
    <div class="mx-auto px-6 flex h-16 max-w-6xl items-center justify-between lg:px-12 sm:px-8">
      <NuxtLink to="/" class="flex gap-3 items-center">
        <div class="bg-brand-500 text-white font-bold rounded-full flex h-10 w-10 items-center justify-center">
          L
        </div>
        <div class="leading-tight">
          <div class="text-sm font-semibold">
            Lhyan Technologies
          </div>
          <div class="text-xs text-gray-500">
            Dreamline
          </div>
        </div>
      </NuxtLink>

      <nav class="gap-6 hidden items-center md:flex">
        <a v-for="item in nav" :key="item.title" :href="item.href" class="hover:text-brand-500 text-sm text-gray-700">
          {{ item.title }}
        </a>
        <NuxtLink to="#contact" class="ml-4">
          <button class="bg-brand-500 text-white px-4 py-2 rounded-lg">
            Contact
          </button>
        </NuxtLink>
      </nav>

      <button class="p-2 md:hidden" :aria-expanded="ui.mobileNavOpen" @click="ui.toggleMobileNav()">
        <svg v-if="!ui.mobileNavOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h16M4 16h16" /></svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" stroke="currentColor" fill="none"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>

    <transition name="fade">
      <div v-if="ui.mobileNavOpen" class="border-t md:hidden">
        <div class="px-6 py-4 space-y-3">
          <a v-for="item in nav" :key="item.title" :href="item.href" class="text-gray-700 py-2 block" @click="ui.closeMobileNav()">{{ item.title }}</a>
          <a href="#contact" @click="ui.closeMobileNav()"><button class="bg-brand-500 text-white py-2 rounded-lg w-full">Contact</button></a>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
