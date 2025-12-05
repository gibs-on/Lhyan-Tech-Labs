<script setup lang="ts">
import type { Database } from '../types/database.types' // Adjust path as needed
import { computed, defineAsyncComponent, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// Import modal components
import ContactModal from './ContactModal.vue'
import OrderModal from './OrderModal.vue'
import WaitlistModal from './WaitlistModal.vue' // Corrected import

interface PortfolioItem {
  src: string
  alt: string
  [key: string]: unknown
}

interface FaqItem {
  question?: string
  answer?: string
  [key: string]: unknown
}

type BaseService = Database['public']['Tables']['services']['Row']

interface Service {
  id: number
  name: string
  slug: string
  description: string
  price_kes: number
  duration_days?: number
  max_active_projects?: number
  accepting_projects: boolean
  next_available_date?: string
  deliverables?: string[]
  timeline?: Record<string, unknown>
  icon?: string
  portfolio: PortfolioItem[]
  faqs: FaqItem[]
  created_at?: string
  updated_at?: string
  [key: string]: unknown
}

const route = useRoute()
const router = useRouter()

const services = ref<Service[]>([])
const selectedServiceId = ref<number | null>(null)
const pending = ref(true)
const error = ref<Error | null>(null)

// eslint-disable-next-line unused-imports/no-unused-vars
async function initializeServices() {
  try {
    const data = await $fetch<Service[]>('/api/services')
    if (data) {
      services.value = data.map(service => ({
        ...service,
        portfolio: service.portfolio || [],
        faqs: service.faqs || [],
      }))
      // Set initial selected service based on URL or first service
      if (route.query.service) {
        const serviceBySlug = services.value.find(s => s.slug === route.query.service)
        if (serviceBySlug) {
          selectedServiceId.value = serviceBySlug.id
        }
      }
      if (!selectedServiceId.value && services.value.length > 0 && services.value[0]) {
        selectedServiceId.value = services.value[0].id
      }
    }
  }
  catch (err) {
    error.value = err instanceof Error ? err : new Error('Failed to load services')
  }
  finally {
    pending.value = false
  }
}

const selectedService = computed(() => {
  return services.value.find(service => service.id === selectedServiceId.value) as Service | undefined
})

function selectService(service: Service) {
  selectedServiceId.value = service.id
  router.push({ query: { service: service.slug } })
}

// Handle route changes to update selected service
watch(() => route.query.service, (newSlug) => {
  if (newSlug) {
    const serviceBySlug = services.value.find(s => s.slug === newSlug)
    if (serviceBySlug) {
      selectedServiceId.value = serviceBySlug.id
    }
  }
})

// Dynamic icon component
const DynamicServiceIcon = computed(() => {
  const current = selectedService.value
  if (current?.icon) {
    const iconName = current.icon
    return defineAsyncComponent(() =>
      import(`~/app/components/icons/${iconName}Icon.vue`).catch(() => {
        console.warn(`Icon component ${iconName}Icon.vue not found, using default.`)
        return import('./icons/AppsIcon.vue') // Fallback icon
      }),
    )
  }
  return defineAsyncComponent(() => import('./icons/AppsIcon.vue')) // Default fallback
})

// Modals Refs
const contactModal = ref<InstanceType<typeof ContactModal> | null>(null)
const orderModal = ref<InstanceType<typeof OrderModal> | null>(null)
const waitlistModal = ref<InstanceType<typeof WaitlistModal> | null>(null)

function openContactModal() { contactModal.value?.open() }
function openOrderModal() { orderModal.value?.open() }
function openWaitlistModal() { waitlistModal.value?.open() }
</script>

<template>
  <div class="py-24 bg-gray-100 sm:py-32">
    <div class="mx-auto px-6 max-w-7xl lg:px-8">
      <div class="mx-auto max-w-2xl lg:text-center">
        <h2 class="text-base text-indigo-600 leading-7 font-semibold">
          Our Services
        </h2>
        <p class="text-3xl text-gray-900 tracking-tight font-bold mt-2 sm:text-4xl">
          Everything you need to ship your app
        </p>
        <p class="text-lg text-gray-600 leading-8 mt-6">
          We offer a range of services to bring your ideas to life. From simple wireframes to full-scale systems, we've got you covered.
        </p>
      </div>

      <div class="mx-auto mt-16 max-w-2xl lg:mt-24 lg:gap-x-8 lg:grid lg:grid-cols-3 lg:max-w-none">
        <!-- Left Column: Service Tabs -->
        <div class="lg:col-span-1">
          <h3 class="sr-only">
            Services List
          </h3>
          <ul role="tablist" class="flex flex-col space-y-4 lg:self-start lg:top-8 lg:sticky">
            <li v-for="service in services" :key="service.id" role="presentation">
              <button
                :id="`tab-${service.slug}`"
                role="tab"
                :aria-selected="selectedServiceId === service.id"
                :aria-controls="`panel-${service.slug}`"
                class="p-4 text-left rounded-lg flex w-full transition-colors duration-200 items-center"
                :class="{
                  'bg-indigo-600 text-white shadow': selectedServiceId === service.id,
                  'hover:bg-gray-200 text-gray-700': selectedServiceId !== service.id,
                }"
                @click="selectService(service)"
              >
                <!-- Dynamic Service Icon -->
                <component :is="DynamicServiceIcon" class="mr-3" />
                <div class="flex-auto">
                  <span class="text-lg font-semibold block">{{ service.name }}</span>
                  <span class="text-sm opacity-90 block">KES {{ service.price_kes.toLocaleString() }}</span>
                </div>
              </button>
            </li>
          </ul>
        </div>

        <!-- Right Column: Service Details Panel -->
        <div class="mt-10 lg:mt-0 lg:col-span-2">
          <div v-if="pending" class="text-gray-500 text-center">
            Loading services...
          </div>
          <div v-else-if="error" class="text-red-500 text-center">
            Error loading services.
          </div>
          <div v-else-if="selectedService" :id="`panel-${selectedService.slug}`" role="tabpanel" :aria-labelledby="`tab-${selectedService.slug}`">
            <h2 class="text-3xl text-gray-900 tracking-tight font-bold sm:text-4xl">
              {{ selectedService.name }}
            </h2>
            <p class="text-lg text-gray-600 leading-8 mt-4">
              {{ selectedService.description }}
            </p>

            <!-- Badges and ETA -->
            <div class="mt-6 flex gap-x-4 items-center">
              <span
                class="text-xs font-medium px-2 py-1 rounded-md inline-flex ring-1 ring-inset items-center"
                :class="{
                  'bg-green-50 text-green-700 ring-green-600/20': selectedService.accepting_projects,
                  'bg-red-50 text-red-700 ring-red-600/20': !selectedService.accepting_projects,
                }"
              >
                {{ selectedService.accepting_projects ? 'Open' : 'Temporarily Closed' }}
              </span>
              <span v-if="selectedService.duration_days" class="text-sm text-gray-600">
                Duration: {{ selectedService.duration_days }} days
              </span>
              <span v-if="!selectedService.accepting_projects && selectedService.next_available_date" class="text-sm text-gray-600">
                Next Available: {{ selectedService.next_available_date }}
              </span>
            </div>

            <!-- Deliverables -->
            <div v-if="selectedService.deliverables && Array.isArray(selectedService.deliverables) && selectedService.deliverables.length > 0" class="mt-8">
              <h3 class="text-2xl text-gray-900 tracking-tight font-bold">
                Deliverables
              </h3>
              <ul class="text-gray-600 mt-2 list-disc list-inside">
                <li v-for="(item, index) in selectedService.deliverables" :key="index">
                  {{ item }}
                </li>
              </ul>
            </div>

            <!-- Timeline -->
            <div v-if="selectedService.timeline && typeof selectedService.timeline === 'object' && !Array.isArray(selectedService.timeline)" class="mt-8">
              <h3 class="text-2xl text-gray-900 tracking-tight font-bold">
                Timeline
              </h3>
              <p v-if="selectedService.timeline.description" class="text-gray-600 mt-2">
                {{ selectedService.timeline.description }}
              </p>
              <!-- Further detailed timeline display could go here -->
              <dl class="mt-8">
                <div v-for="(faq, index) in selectedService.faqs" :key="index">
                  <dt class="text-gray-900 font-semibold">
                    {{ typeof faq === 'object' && faq !== null && 'question' in faq ? faq.question : '' }}
                  </dt>
                  <dd class="text-gray-600 mt-1">
                    {{ typeof faq === 'object' && faq !== null && 'answer' in faq ? faq.answer : '' }}
                  </dd>
                </div>
              </dl>
            </div>
            <!-- Example Portfolio Thumbnails -->
            <div v-if="selectedService.portfolio && Array.isArray(selectedService.portfolio) && selectedService.portfolio.length > 0" class="mt-8">
              <h3 class="text-2xl text-gray-900 tracking-tight font-bold">
                Portfolio
              </h3>
              <div class="mt-4 gap-4 grid grid-cols-2 sm:grid-cols-3">
                <div v-for="(item, index) in selectedService.portfolio" :key="index" class="group aspect-w-10 aspect-h-7 rounded-lg bg-gray-100 w-full block overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-100">
                  <img v-if="typeof item === 'object' && item.src" :src="item.src" :alt="item.alt || ''" class="pointer-events-none object-cover group-hover:opacity-75">
                  <p v-if="typeof item === 'object' && item.alt" class="text-sm text-gray-900 font-medium mt-2 block pointer-events-none truncate">
                    {{ item.alt }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Cost Breakdown -->
            <div class="mt-8">
              <h3 class="text-2xl text-gray-900 tracking-tight font-bold">
                Cost Breakdown
              </h3>
              <p class="text-gray-600 mt-2">
                Base Price: KES {{ selectedService.price_kes.toLocaleString() }}
              </p>
              <!-- TODO: Add more detailed cost breakdown from service.details or a new column -->
            </div>

            <!-- CTAs -->
            <div class="mt-10 flex gap-x-6">
              <button
                type="button"
                class="text-sm text-white font-semibold px-3.5 py-2.5 rounded-md bg-indigo-600 shadow-sm focus-visible:outline-2 focus-visible:outline-indigo-600 focus-visible:outline-offset-2 focus-visible:outline hover:bg-indigo-500"
                @click="openOrderModal"
              >
                Order
              </button>
              <button
                type="button"
                class="text-sm text-gray-900 leading-6 font-semibold"
                @click="openContactModal"
              >
                Let's talk <span aria-hidden="true">→</span>
              </button>
            </div>
            <div v-if="!selectedService.accepting_projects" class="mt-6">
              <button
                type="button"
                class="text-sm text-white font-semibold px-3.5 py-2.5 rounded-md bg-yellow-500 shadow-sm focus-visible:outline-2 focus-visible:outline-yellow-500 focus-visible:outline-offset-2 focus-visible:outline hover:bg-yellow-400"
                @click="openWaitlistModal"
              >
                Join Waitlist
              </button>
            </div>
          </div>
          <div v-else class="text-gray-500 text-center">
            Select a service to view details.
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Components -->
  <ContactModal ref="contactModal" />
  <OrderModal ref="orderModal" :service="selectedService ? (selectedService as BaseService) : null" />
  <WaitlistModal ref="waitlistModal" :service="selectedService ? (selectedService as BaseService) : null" />
</template>

<style scoped>
/* Mobile-specific styles for tabs as horizontal scroller/accordion if needed */
@media (max-width: 1023px) {
  ul[role='tablist'] {
    flex-direction: row; /* Horizontal for small screens */
    overflow-x: auto; /* Enable horizontal scrolling */
    white-space: nowrap; /* Prevent wrapping */
    padding-bottom: 1rem; /* Space for scrollbar */
  }

  ul[role='tablist'] li {
    flex-shrink: 0; /* Prevent tabs from shrinking */
    margin-right: 1rem;
  }
}
</style>
