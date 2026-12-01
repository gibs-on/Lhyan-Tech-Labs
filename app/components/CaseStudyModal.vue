<script setup lang="ts">
import { ref } from 'vue'

export interface CaseStudy {
  id: string
  title: string
  client: string
  industry: string
  deliveryTime: string
  image: string
  tagline: string
  challenge: string
  solution: string
  impactMetrics: { label: string, value: string, icon: string }[]
  techStack: string[]
  keyFeatures: string[]
  serviceSlug: string
  liveUrl?: string
}

const emit = defineEmits<{
  (e: 'order-package', serviceSlug: string): void
}>()
const isOpen = ref(false)
const activeStudy = ref<CaseStudy | null>(null)
const previewDevice = ref<'desktop' | 'tablet' | 'mobile'>('desktop')

function open(study: CaseStudy) {
  activeStudy.value = study
  previewDevice.value = 'desktop'
  isOpen.value = true
}

function close() {
  isOpen.value = false
}

function triggerOrder() {
  if (activeStudy.value) {
    emit('order-package', activeStudy.value.serviceSlug)
    close()
  }
}

defineExpose({
  open,
  close,
})
</script>

<template>
  <div v-if="isOpen && activeStudy" class="p-3 bg-slate-950/85 flex items-center inset-0 justify-center fixed z-50 overflow-y-auto backdrop-blur-md lg:p-8 sm:p-6">
    <div class="border-2 border-white/60 rounded-[32px] bg-white flex flex-col max-h-[94vh] max-w-5xl w-full shadow-2xl relative overflow-hidden sm:rounded-[40px]">
      <!-- Modal Header -->
      <div class="text-white px-6 py-6 border-b border-white/10 flex items-center justify-between from-slate-900 to-[#0099cc] via-slate-800 bg-gradient-to-r sm:px-10">
        <div>
          <div class="flex gap-2.5 items-center">
            <span class="text-xs text-cyan-200 tracking-wider font-bold px-2.5 py-0.5 rounded-md bg-cyan-400/20 uppercase">
              {{ activeStudy.industry }}
            </span>
            <span class="text-xs text-slate-300 font-medium">• {{ activeStudy.deliveryTime }} Turnaround</span>
          </div>
          <h3 class="text-2xl text-white tracking-tight font-black mt-1 sm:text-3xl">
            {{ activeStudy.title }}
          </h3>
        </div>

        <button
          type="button"
          aria-label="Close Case Study Modal"
          class="text-lg text-gray-300 font-bold p-2.5 rounded-full transition hover:text-white hover:bg-white/15"
          @click="close"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Modal Content Body -->
      <div class="text-slate-800 p-6 flex-1 overflow-y-auto space-y-8 sm:p-10">
        <!-- Impact Metrics Grid -->
        <div class="gap-3.5 grid grid-cols-2 sm:grid-cols-3">
          <div
            v-for="(metric, idx) in activeStudy.impactMetrics"
            :key="idx"
            class="p-4 text-center border border-[#b8e6ee] rounded-2xl from-[#eaf7f9] to-[#d7f1f5] bg-gradient-to-br"
          >
            <span class="text-2xl mb-1 block">{{ metric.icon }}</span>
            <div class="text-2xl text-slate-900 font-black font-mono sm:text-3xl">
              {{ metric.value }}
            </div>
            <div class="text-xs text-slate-600 tracking-wider font-bold mt-0.5 uppercase">
              {{ metric.label }}
            </div>
          </div>
        </div>

        <!-- Interactive Screen Preview with Viewport Switcher -->
        <div class="text-slate-900 p-5 border border-slate-200 rounded-3xl bg-slate-50 space-y-4 sm:p-7">
          <div class="flex flex-col gap-3 justify-between sm:flex-row sm:items-center">
            <div>
              <span class="text-xs text-[#0099cc] tracking-widest font-black uppercase">Interactive Visual Showcase</span>
              <div class="text-sm text-slate-600 font-medium">
                Responsive multi-device testing preview
              </div>
            </div>

            <!-- Device Switcher Controls -->
            <div class="p-1 border border-slate-200 rounded-xl bg-white flex gap-1.5 shadow-sm items-center self-start">
              <button
                type="button"
                class="text-xs font-bold px-3 py-1.5 rounded-lg flex gap-1.5 transition items-center"
                :class="previewDevice === 'desktop' ? 'bg-[#0099cc] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'"
                @click="previewDevice = 'desktop'"
              >
                <span>🖥️</span> Desktop
              </button>
              <button
                type="button"
                class="text-xs font-bold px-3 py-1.5 rounded-lg flex gap-1.5 transition items-center"
                :class="previewDevice === 'tablet' ? 'bg-[#0099cc] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'"
                @click="previewDevice = 'tablet'"
              >
                <span>📱</span> Tablet
              </button>
              <button
                type="button"
                class="text-xs font-bold px-3 py-1.5 rounded-lg flex gap-1.5 transition items-center"
                :class="previewDevice === 'mobile' ? 'bg-[#0099cc] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'"
                @click="previewDevice = 'mobile'"
              >
                <span>📲</span> Mobile
              </button>
            </div>
          </div>

          <!-- Dynamic Device Frame -->
          <div class="py-4 border border-slate-200 rounded-2xl bg-slate-100/80 flex min-h-[300px] items-center justify-center overflow-hidden">
            <div
              class="border-4 border-slate-300 rounded-xl bg-white shadow-xl transition-all duration-300 overflow-hidden"
              :class="{
                'w-full max-w-3xl aspect-[16/10]': previewDevice === 'desktop',
                'w-[460px] aspect-[4/3]': previewDevice === 'tablet',
                'w-[280px] aspect-[9/16]': previewDevice === 'mobile',
              }"
            >
              <img
                :src="activeStudy.image"
                :alt="activeStudy.title"
                class="h-full w-full transition duration-500 object-cover object-top hover:scale-105"
              >
            </div>
          </div>
        </div>

        <!-- Challenge vs Solution 2-Column Split -->
        <div class="gap-6 grid grid-cols-1 md:grid-cols-2">
          <!-- The Challenge -->
          <div class="p-6 border-2 border-slate-200 rounded-2xl bg-slate-50 space-y-2.5">
            <div class="flex gap-2 items-center">
              <span class="text-xs text-amber-700 font-black rounded-full bg-amber-100 flex h-6 w-6 items-center justify-center">⚠️</span>
              <h4 class="text-base text-slate-900 tracking-wide font-extrabold uppercase">
                The Challenge
              </h4>
            </div>
            <p class="text-sm text-slate-700 leading-relaxed font-normal">
              {{ activeStudy.challenge }}
            </p>
          </div>

          <!-- The Lhyan Tech Solution -->
          <div class="p-6 border-2 border-emerald-200 rounded-2xl bg-emerald-50/70 space-y-2.5">
            <div class="flex gap-2 items-center">
              <span class="text-xs text-emerald-700 font-black rounded-full bg-emerald-100 flex h-6 w-6 items-center justify-center">🚀</span>
              <h4 class="text-base text-slate-900 tracking-wide font-extrabold uppercase">
                The Engineering Solution
              </h4>
            </div>
            <p class="text-sm text-slate-700 leading-relaxed font-normal">
              {{ activeStudy.solution }}
            </p>
          </div>
        </div>

        <!-- Technologies & Core Features -->
        <div class="space-y-4">
          <div>
            <h4 class="text-xs text-slate-500 tracking-wider font-black mb-2.5 uppercase">
              Technology Stack & Architecture:
            </h4>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(tech, tIdx) in activeStudy.techStack"
                :key="tIdx"
                class="text-xs text-slate-800 font-bold px-3.5 py-1.5 border border-slate-300 rounded-xl bg-slate-100 flex gap-1.5 items-center"
              >
                <span class="rounded-full bg-[#0099cc] h-2 w-2" />
                {{ tech }}
              </span>
            </div>
          </div>

          <div>
            <h4 class="text-xs text-slate-500 tracking-wider font-black mb-2.5 uppercase">
              Delivered Feature Highlights:
            </h4>
            <div class="gap-2.5 grid grid-cols-1 sm:grid-cols-2">
              <div
                v-for="(feat, fIdx) in activeStudy.keyFeatures"
                :key="fIdx"
                class="text-xs text-slate-800 font-semibold p-3 border border-slate-200 rounded-xl bg-slate-50 flex gap-2.5 items-center"
              >
                <span class="text-xs text-[#0099cc] font-black rounded-full bg-cyan-100 flex shrink-0 h-5 w-5 items-center justify-center">✓</span>
                <span>{{ feat }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Footer CTA -->
      <div class="px-6 py-5 border-t border-slate-200 bg-slate-50 flex flex-col gap-4 items-center justify-between sm:px-10 sm:flex-row">
        <button
          type="button"
          class="text-sm text-slate-600 font-bold transition hover:text-slate-900"
          @click="close"
        >
          ← Back to Projects
        </button>

        <div class="flex gap-3 w-full items-center sm:w-auto">
          <button
            type="button"
            class="text-sm text-white font-black px-8 py-3.5 rounded-xl bg-[#0099cc] flex-1 shadow-lg transform transition hover:bg-[#0088b8] sm:flex-initial active:translate-y-0 hover:-translate-y-0.5"
            @click="triggerOrder"
          >
            Order a Similar System →
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
