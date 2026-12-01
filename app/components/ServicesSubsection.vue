<script setup lang="ts">
import type { LocalService } from '~/config/services.data'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { localServices } from '~/config/services.data'

// Import modal components
import ContactModal from './ContactModal.vue'
import OrderModal from './OrderModal.vue'
import WaitlistModal from './WaitlistModal.vue'

const route = useRoute()
const router = useRouter()

const services = ref<LocalService[]>(localServices)
const selectedServiceId = ref<number>(1)
const pending = ref(false)
const error = ref<Error | null>(null)

// Sample images modal or lightbox state
const previewImageModalOpen = ref(false)
const previewImageSrc = ref('')

async function initializeServices() {
  try {
    const data = await $fetch<LocalService[]>('/api/services')
    if (data && data.length > 0) {
      services.value = data
    }
  }
  catch (err: any) {
    console.warn('Using local services catalog:', err?.message || err)
    services.value = localServices
  }
  finally {
    // Select by query param or default to first
    if (route.query.service) {
      const match = services.value.find(s => s.slug === route.query.service)
      if (match)
        selectedServiceId.value = match.id
    }
    if (!selectedServiceId.value && services.value.length > 0 && services.value[0]) {
      selectedServiceId.value = services.value[0].id
    }
  }
}

onMounted(() => {
  initializeServices()
})

const selectedService = computed<LocalService>(() => {
  return services.value.find(service => service.id === selectedServiceId.value) || services.value[0] || localServices[0]!
})

function selectService(service: LocalService) {
  selectedServiceId.value = service.id
  router.replace({ query: { ...route.query, service: service.slug } })
}

// Watch query param
watch(() => route.query.service, (newSlug) => {
  if (newSlug) {
    const match = services.value.find(s => s.slug === newSlug)
    if (match)
      selectedServiceId.value = match.id
  }
})

// Modals Refs
const contactModal = ref<InstanceType<typeof ContactModal> | null>(null)
const orderModal = ref<InstanceType<typeof OrderModal> | null>(null)
const waitlistModal = ref<InstanceType<typeof WaitlistModal> | null>(null)

function openContactModal() {
  contactModal.value?.open()
}

function openOrderModal() {
  orderModal.value?.open()
}

function openWaitlistModal() {
  waitlistModal.value?.open()
}

function viewSample(imageSrc: string) {
  previewImageSrc.value = imageSrc
  previewImageModalOpen.value = true
}
</script>

<template>
  <section id="services" class="text-gray-900 py-20 border-b border-gray-200 bg-white lg:py-28">
    <div class="mx-auto px-6 max-w-7xl lg:px-12">
      <!-- Section Title matching Mockup -->
      <div class="mb-12">
        <h2 class="text-2xl text-slate-900 tracking-tight font-black uppercase sm:text-3xl">
          SERVICES
        </h2>
        <div class="mt-2 rounded bg-[#0099cc] h-1 w-12" />
      </div>

      <div class="gap-10 grid grid-cols-1 items-start lg:grid-cols-12">
        <!-- Left Sidebar: Service Tabs matching mockup styling -->
        <div class="space-y-2 lg:col-span-4">
          <div class="p-2 border border-slate-200 rounded-2xl bg-slate-50/80 shadow-sm">
            <div class="text-[11px] text-slate-400 tracking-widest font-bold px-4 py-2 uppercase">
              Select a Service
            </div>

            <ul role="tablist" class="space-y-1">
              <li v-for="service in services" :key="service.id">
                <button
                  :id="`tab-${service.slug}`"
                  type="button"
                  role="tab"
                  :aria-selected="selectedServiceId === service.id"
                  class="group text-base font-bold px-5 py-3.5 text-left rounded-xl flex w-full transition-all duration-150 items-center justify-between"
                  :class="selectedServiceId === service.id
                    ? 'bg-[#bce5e9] text-slate-950 shadow-sm border border-[#a0d7dc]'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'"
                  @click="selectService(service)"
                >
                  <span class="truncate">{{ service.name }}</span>
                  <span
                    v-if="service.category === 'consulting'"
                    class="text-[10px] font-bold px-2 py-0.5 rounded-md uppercase"
                    :class="selectedServiceId === service.id ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-700'"
                  >
                    Guide
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <!-- Quick consultation prompt -->
          <div class="text-slate-900 p-5 border border-[#b8e6ee] rounded-2xl shadow-sm from-[#eaf7f9] to-[#d7f1f5] bg-gradient-to-br space-y-2">
            <div class="text-xs text-[#0099cc] tracking-wider font-black uppercase">
              Custom Inquiry?
            </div>
            <p class="text-xs text-slate-600 leading-relaxed font-medium">
              Need a custom tech consultation or tailored architecture? Talk directly with our lead developers.
            </p>
            <button
              type="button"
              class="text-xs text-slate-900 font-bold mt-2 px-3 py-2 border border-slate-300 rounded-lg bg-white w-full shadow-sm transition hover:bg-slate-50"
              @click="openContactModal"
            >
              Contact Lead Engineer →
            </button>
          </div>
        </div>

        <!-- Right Main Panel: Service Details matching mockup -->
        <div v-if="selectedService" class="space-y-8 lg:col-span-8">
          <!-- Header info -->
          <div class="space-y-3">
            <div class="flex flex-wrap gap-4 items-center justify-between">
              <h3 class="text-3xl text-slate-900 tracking-tight font-extrabold sm:text-4xl">
                {{ selectedService.name }}
              </h3>
              <span
                class="text-xs font-semibold px-3 py-1 rounded-full inline-flex gap-1.5 items-center"
                :class="selectedService.accepting_projects ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'"
              >
                <span class="rounded-full h-2 w-2" :class="selectedService.accepting_projects ? 'bg-emerald-500' : 'bg-rose-500'" />
                {{ selectedService.accepting_projects ? 'Accepting Orders' : 'Waitlist Only' }}
              </span>
            </div>

            <p class="text-base text-gray-700 leading-relaxed font-normal max-w-2xl">
              {{ selectedService.description }}
            </p>

            <!-- Pricing Tag matching mockup -->
            <div class="pt-2 flex gap-3 items-baseline">
              <span class="text-2xl text-slate-900 font-black font-mono sm:text-3xl">
                KES {{ selectedService.price_kes?.toLocaleString() }}
              </span>
              <span class="text-xs text-gray-500 font-medium">
                (Est. {{ selectedService.duration_days }} days delivery)
              </span>
            </div>
          </div>

          <!-- Preview / Mockup Graphic Container -->
          <div class="group p-4 border border-slate-200 rounded-2xl bg-slate-100 shadow-sm relative overflow-hidden sm:p-6">
            <div class="border border-slate-200/80 rounded-xl bg-white flex w-full aspect-[16/9] shadow-inner items-center justify-center overflow-hidden">
              <img
                v-if="selectedService.portfolio && selectedService.portfolio[0]"
                :src="selectedService.portfolio[0].src"
                :alt="selectedService.portfolio[0].alt || selectedService.name"
                class="h-full w-full cursor-pointer transition duration-300 object-cover object-top group-hover:scale-[1.02]"
                @click="viewSample(selectedService.portfolio[0].src)"
              >
              <div v-else class="text-gray-400 p-8 text-center">
                <span class="text-4xl mb-2 block">📐</span>
                <span class="text-sm font-medium">Interactive Preview Available</span>
              </div>
            </div>

            <!-- Action Buttons matching Mockup: [Samples] [Order] in Cyan -->
            <div class="mt-6 flex flex-wrap gap-4 items-center">
              <button
                v-if="selectedService.portfolio && selectedService.portfolio[0]"
                type="button"
                class="text-sm text-white font-bold px-6 py-2.5 rounded-lg bg-[#0099cc] shadow-sm transition hover:bg-[#0088b8] hover:shadow"
                @click="viewSample(selectedService.portfolio[0].src)"
              >
                Samples
              </button>

              <button
                v-if="selectedService.accepting_projects"
                type="button"
                class="text-sm text-white font-bold px-8 py-2.5 rounded-lg bg-[#0099cc] shadow-md transform transition hover:bg-[#0088b8] hover:shadow-lg active:translate-y-0 hover:-translate-y-0.5"
                @click="openOrderModal"
              >
                Order
              </button>

              <button
                v-else
                type="button"
                class="text-sm text-white font-bold px-8 py-2.5 rounded-lg bg-amber-600 shadow transition hover:bg-amber-700"
                @click="openWaitlistModal"
              >
                Join Waitlist
              </button>

              <button
                type="button"
                class="text-xs text-slate-700 font-semibold px-4 py-2.5 rounded-lg transition hover:text-slate-950 hover:bg-slate-200"
                @click="openContactModal"
              >
                Ask a Question →
              </button>
            </div>
          </div>

          <!-- Included Deliverables Grid -->
          <div v-if="selectedService.deliverables?.length" class="pt-2 space-y-3">
            <h4 class="text-sm text-slate-900 tracking-wider font-bold uppercase">
              Included Deliverables
            </h4>
            <div class="gap-2.5 grid grid-cols-1 sm:grid-cols-2">
              <div
                v-for="(item, index) in selectedService.deliverables"
                :key="index"
                class="text-xs text-slate-800 font-medium p-3 border border-slate-200 rounded-xl bg-slate-50 flex gap-3 items-center"
              >
                <span class="text-[10px] text-emerald-700 font-bold rounded-full bg-emerald-100 flex shrink-0 h-5 w-5 items-center justify-center">
                  ✓
                </span>
                <span>{{ item }}</span>
              </div>
            </div>
          </div>

          <!-- FAQ Accordion -->
          <div v-if="selectedService.faqs?.length" class="pt-2 space-y-3">
            <h4 class="text-sm text-slate-900 tracking-wider font-bold uppercase">
              Frequently Asked Questions
            </h4>
            <div class="space-y-2">
              <details
                v-for="(faq, fIndex) in selectedService.faqs"
                :key="fIndex"
                class="group p-4 border border-slate-200 rounded-xl bg-slate-50 transition open:bg-indigo-50/40"
              >
                <summary class="text-sm text-slate-900 font-semibold list-none flex cursor-pointer items-center justify-between">
                  <span>{{ faq.question }}</span>
                  <span class="text-base text-indigo-600 transition-transform group-open:rotate-180">▼</span>
                </summary>
                <p class="text-xs text-gray-600 leading-relaxed font-normal mt-2.5">
                  {{ faq.answer }}
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sample Image Lightbox Modal -->
    <div
      v-if="previewImageModalOpen"
      class="p-4 bg-black/80 flex items-center inset-0 justify-center fixed z-50 backdrop-blur-sm"
      @click="previewImageModalOpen = false"
    >
      <div class="p-2 rounded-2xl bg-white max-w-4xl w-full shadow-2xl relative overflow-hidden" @click.stop>
        <div class="p-3 border-b border-gray-200 flex items-center justify-between">
          <span class="text-sm text-gray-800 font-bold">Sample Preview</span>
          <button
            type="button"
            class="text-lg text-gray-500 font-bold px-2 hover:text-black"
            @click="previewImageModalOpen = false"
          >
            ✕
          </button>
        </div>
        <div class="p-2 flex max-h-[80vh] items-center justify-center overflow-auto">
          <img :src="previewImageSrc" alt="Sample full preview" class="rounded-lg h-auto max-w-full object-contain">
        </div>
      </div>
    </div>

    <!-- Modals -->
    <ContactModal ref="contactModal" />
    <OrderModal ref="orderModal" :service="selectedService" />
    <WaitlistModal ref="waitlistModal" :service="selectedService" />
  </section>
</template>
