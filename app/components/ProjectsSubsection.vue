<script setup lang="ts">
import type { CaseStudy } from './CaseStudyModal.vue'
import { ref } from 'vue'
import { localServices } from '~/config/services.data'
import CaseStudyModal from './CaseStudyModal.vue'
import OrderModal from './OrderModal.vue'

const orderModal = ref<InstanceType<typeof OrderModal> | null>(null)
const caseStudyModal = ref<InstanceType<typeof CaseStudyModal> | null>(null)
const activeServiceForOrder = ref(localServices[0])

const caseStudies: CaseStudy[] = [
  {
    id: 'furni-wireframe',
    title: 'Furni Modern E-Commerce Wireframe',
    client: 'Furni Living Kenya',
    industry: 'Retail & E-Commerce',
    deliveryTime: '4 Days',
    image: '/image-project-1.png',
    tagline: 'Streamlined furniture browsing & custom room visualization architecture.',
    challenge: 'High customer drop-off during item customization and complex multi-room quotation workflows on mobile devices.',
    solution: 'Designed a high-clarity 10-screen Figma wireframe system with step-by-step modular room builder, quick 1-tap cart additions, and integrated M-Pesa checkout flows.',
    impactMetrics: [
      { label: 'Drop-off Reduction', value: '-48%', icon: '📉' },
      { label: 'Prototype Screens', value: '12', icon: '📐' },
      { label: 'Client Sign-off', value: '100%', icon: '✅' },
    ],
    techStack: ['Figma UI/UX', 'FigJam User Flows', 'Design System Tokens', 'Mobile-First Layouts'],
    keyFeatures: [
      'Interactive room layout planner user flow',
      'Annotated developer handoff specification',
      'M-Pesa split payment wireframe architecture',
      'Accessible typography & high-contrast tokens',
    ],
    serviceSlug: 'wireframes',
  },
  {
    id: 'beauty-cosmetics',
    title: 'Beauty Cosmetics Clickable Prototype',
    client: 'Glow Naturals East Africa',
    industry: 'Beauty & Direct-To-Consumer',
    deliveryTime: '6 Days',
    image: '/image-project-2.png',
    tagline: 'Interactive prototype with skin-type recommendation quiz & live shopping demo.',
    challenge: 'The founders needed an interactive, tactile mockup to pitch angel investors and test usability with 50 beauty influencers before building the backend.',
    solution: 'Engineered a high-fidelity clickable prototype in Figma with animated micro-interactions, dynamic skin quiz logic, and simulated instant cart checkout.',
    impactMetrics: [
      { label: 'Investor Funding Raised', value: '$45K', icon: '💰' },
      { label: 'Tester Usability Score', value: '96%', icon: '⭐' },
      { label: 'Delivery Time', value: '6 Days', icon: '⚡' },
    ],
    techStack: ['Figma Interactive Components', 'Micro-Animations', 'Brand Style Guide', 'Responsive Mobile Testing'],
    keyFeatures: [
      'Personalized skin-tone & product quiz flow',
      'Simulated real-time basket calculation',
      'One-tap WhatsApp customer support integration',
      'Investor presentation deck prototype',
    ],
    serviceSlug: 'prototypes',
  },
  {
    id: 'safihealth-mvp',
    title: 'SafiHealth Clinic & Telemedicine MVP',
    client: 'SafiHealth Kenya',
    industry: 'HealthTech & Telehealth',
    deliveryTime: '13 Days',
    image: '/image-project-3.png',
    tagline: '14-Day MVP launch enabling instant doctor booking and M-Pesa consultation payments.',
    challenge: 'Urban clinics were losing appointment bookings due to slow manual phone calls and unconfirmed consultation payments.',
    solution: 'Built a lightweight, ultra-fast Nuxt 3 web app connected to Supabase real-time database with Safaricom M-Pesa STK Push automated verification.',
    impactMetrics: [
      { label: 'Active Monthly Patients', value: '8,400+', icon: '👥' },
      { label: 'Booking Time', value: '< 45s', icon: '⏱️' },
      { label: 'Payment Automation', value: '100%', icon: '💳' },
    ],
    techStack: ['Nuxt 3', 'Vue 3', 'Supabase DB', 'M-Pesa Daraja API', 'Tailwind / UnoCSS', 'Vercel Edge'],
    keyFeatures: [
      'Instant doctor availability calendar with slot locking',
      'Lipa na M-Pesa STK push automated payment reconciliation',
      'SMS appointment reminders via Africa\'s Talking',
      'Secure patient medical history vault with role-based auth',
    ],
    serviceSlug: 'mvp',
  },
  {
    id: 'agrisupply-enterprise',
    title: 'AgriSupply Full-Scale Logistics System',
    client: 'GreenAgri Solutions Africa',
    industry: 'AgriTech & Supply Chain',
    deliveryTime: '8 Weeks',
    image: '/image-project-4.png',
    tagline: 'End-to-end enterprise platform managing farm produce aggregation, cold-chain IoT tracking, and vendor payouts.',
    challenge: 'Fragmented spreadsheets caused delayed farmer payouts, lost warehouse inventory, and lack of real-time shipment visibility across 4 regions.',
    solution: 'Designed and deployed a full-scale microservices architecture with role-based staff dashboards, offline-capable mobile dispatch app, and automated bulk M-Pesa farmer disbursements.',
    impactMetrics: [
      { label: 'Annual Produce Tracked', value: '1,200 Tons', icon: '🌾' },
      { label: 'Payout Speed', value: 'Instant', icon: '⚡' },
      { label: 'Uptime Reliability', value: '99.98%', icon: '🛡️' },
    ],
    techStack: ['Nuxt 3 SSR', 'PostgreSQL / Supabase', 'Docker & CI/CD', 'B2C M-Pesa Bulk Payouts', 'Redis Cache', 'Pinia State'],
    keyFeatures: [
      'Real-time warehouse produce intake & weight logging',
      'Automated batch M-Pesa payments to over 1,500 farmers',
      'Multi-branch manager permissions & audit trails',
      'Custom financial reporting with CSV & PDF generation',
    ],
    serviceSlug: 'full-scale-systems',
  },
]

function openCaseStudy(study: CaseStudy) {
  caseStudyModal.value?.open(study)
}

function orderProjectService(slug: string) {
  const s = localServices.find(item => item.slug === slug) || localServices[0]
  activeServiceForOrder.value = s
  orderModal.value?.open()
}
</script>

<template>
  <section id="projects" class="text-gray-900 py-20 border-b border-gray-200 bg-gray-50 lg:py-28">
    <div class="mx-auto px-6 max-w-7xl lg:px-12">
      <!-- Section Title matching Mockup -->
      <div class="mb-12 flex flex-col gap-4 justify-between sm:flex-row sm:items-end">
        <div>
          <div class="flex gap-2 items-center">
            <h2 class="text-2xl text-slate-900 tracking-tight font-black uppercase sm:text-3xl">
              PROJECTS & CASE STUDIES
            </h2>
          </div>
          <div class="mt-2 rounded bg-[#0099cc] h-1 w-12" />
        </div>
        <p class="text-xs text-slate-500 font-medium max-w-md sm:text-sm">
          Click any project below to inspect the full architecture case study, technology stack, and measurable client results.
        </p>
      </div>

      <!-- Projects 2x2 Grid matching Mockup -->
      <div class="gap-8 grid grid-cols-1 lg:gap-10 md:grid-cols-2">
        <div
          v-for="study in caseStudies"
          :key="study.id"
          class="group border border-gray-200 rounded-2xl bg-white flex flex-col cursor-pointer shadow-sm transition duration-300 overflow-hidden hover:shadow-xl"
          @click="openCaseStudy(study)"
        >
          <!-- Project Banner Image with Hover Badge -->
          <div class="bg-slate-100 w-full aspect-[16/9] relative overflow-hidden">
            <img
              :src="study.image"
              :alt="study.title"
              class="h-full w-full transition duration-500 object-cover group-hover:scale-105"
            >

            <div class="flex gap-2 left-4 top-4 absolute">
              <span class="text-[11px] text-white tracking-wider font-extrabold px-3 py-1 rounded-full bg-slate-900/90 uppercase shadow backdrop-blur-md">
                {{ study.industry }}
              </span>
            </div>

            <!-- View Case Study overlay hint on hover -->
            <div class="bg-slate-950/40 opacity-0 flex transition-opacity duration-300 items-center inset-0 justify-center absolute group-hover:opacity-100">
              <span class="text-xs text-slate-900 tracking-wider font-black px-5 py-2.5 rounded-xl bg-white flex gap-2 uppercase shadow-2xl transform transition items-center group-hover:scale-105">
                <span>🔍</span> Explore Case Study & Metrics
              </span>
            </div>
          </div>

          <!-- Project Content -->
          <div class="p-6 flex flex-1 flex-col justify-between space-y-4 sm:p-7">
            <div>
              <div class="mb-1 flex gap-2 items-center justify-between">
                <span class="text-xs text-[#0099cc] tracking-wider font-bold uppercase">{{ study.client }}</span>
                <span class="text-xs text-slate-400 font-semibold">⏱️ {{ study.deliveryTime }}</span>
              </div>
              <h3 class="text-xl text-slate-900 font-bold transition group-hover:text-[#0099cc]">
                {{ study.title }}
              </h3>
              <p class="text-xs text-gray-600 leading-relaxed font-normal mt-2 sm:text-sm">
                {{ study.tagline }}
              </p>
            </div>

            <!-- Tech badges preview -->
            <div class="pt-1 flex flex-wrap gap-1.5">
              <span
                v-for="(tech, tIdx) in study.techStack.slice(0, 3)"
                :key="tIdx"
                class="text-[10px] text-slate-700 font-bold px-2.5 py-1 border border-slate-200 rounded-md bg-slate-100"
              >
                {{ tech }}
              </span>
              <span v-if="study.techStack.length > 3" class="text-[10px] text-slate-400 font-bold px-2 py-1">
                +{{ study.techStack.length - 3 }} more
              </span>
            </div>

            <div class="pt-2 border-t border-slate-100 flex gap-3 items-center justify-between">
              <button
                type="button"
                class="text-xs text-white font-bold px-5 py-2.5 rounded-lg bg-[#0099cc] flex gap-1.5 shadow-sm transition items-center hover:bg-[#0088b8]"
                @click.stop="openCaseStudy(study)"
              >
                <span>Read Case Study</span>
              </button>

              <button
                type="button"
                class="text-xs text-slate-700 font-bold px-3 py-2 rounded transition hover:text-[#0099cc]"
                @click.stop="orderProjectService(study.serviceSlug)"
              >
                Order Package →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <CaseStudyModal ref="caseStudyModal" @order-package="orderProjectService" />
    <OrderModal ref="orderModal" :service="activeServiceForOrder" />
  </section>
</template>
