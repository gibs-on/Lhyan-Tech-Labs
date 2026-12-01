<script setup lang="ts">
import { ref } from 'vue'
import { useUiStore } from '~/stores/ui'
import ContactModal from './ContactModal.vue'

const ui = useUiStore()
const contactModal = ref<InstanceType<typeof ContactModal> | null>(null)

const nav = [
  { title: 'Services', href: '#services' },
  { title: 'Cost Estimator', href: '#estimator' },
  { title: 'Projects & Case Studies', href: '#projects' },
  { title: 'Testimonials', href: '#testimonials' },
]

function openContact() {
  ui.closeMobileNav()
  contactModal.value?.open()
}
</script>

<template>
  <header class="border-b border-gray-200 bg-white/95 top-0 sticky z-40 backdrop-blur-md">
    <div class="mx-auto px-6 flex h-18 max-w-7xl items-center justify-between lg:px-12">
      <!-- Brand Logo -->
      <NuxtLink to="/" class="group flex gap-3 items-center">
        <img
          src="/assets/images/ltc-logo.svg"
          alt="Lhyan Technologies Logo"
          class="rounded-xl h-10 w-10 shadow-sm transition object-contain group-hover:scale-105"
        >
        <div class="leading-tight">
          <div class="text-base text-slate-900 tracking-tight font-extrabold">
            Lhyan Technologies
          </div>
          <div class="text-[11px] text-cyan-600 tracking-wider font-semibold uppercase">
            Dreamline Labs
          </div>
        </div>
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav class="gap-7 hidden items-center md:flex">
        <a
          v-for="item in nav"
          :key="item.title"
          :href="item.href"
          class="text-sm text-slate-700 font-medium transition hover:text-[#0099cc]"
        >
          {{ item.title }}
        </a>

        <button
          type="button"
          class="text-xs text-white tracking-wider font-bold ml-2 px-5 py-2.5 rounded-lg bg-[#0099cc] uppercase shadow-sm transition hover:bg-[#0088b8] hover:shadow"
          @click="openContact"
        >
          Let's Talk
        </button>
      </nav>

      <!-- Mobile Nav Toggle -->
      <button
        type="button"
        class="text-slate-700 p-2 hover:text-slate-900 md:hidden"
        aria-label="Toggle Navigation Menu"
        @click="ui.toggleMobileNav()"
      >
        <svg v-if="!ui.mobileNavOpen" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Dropdown -->
    <div v-if="ui.mobileNavOpen" class="px-6 py-5 border-t border-gray-200 bg-white shadow-lg space-y-4 md:hidden">
      <div class="flex flex-col space-y-3">
        <a
          v-for="item in nav"
          :key="item.title"
          :href="item.href"
          class="text-sm text-slate-800 font-semibold py-1"
          @click="ui.closeMobileNav()"
        >
          {{ item.title }}
        </a>
      </div>
      <button
        type="button"
        class="text-xs text-white font-bold py-3 rounded-lg bg-[#0099cc] w-full uppercase shadow"
        @click="openContact"
      >
        Let's Talk
      </button>
    </div>

    <!-- Contact Modal Instance -->
    <ContactModal ref="contactModal" />
  </header>
</template>
