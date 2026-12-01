<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppsIcon from '~/components/icons/AppsIcon.vue'
import ChatIcon from '~/components/icons/ChatIcon.vue'
import GlobeIcon from '~/components/icons/GlobeIcon.vue'
import NetworkIcon from '~/components/icons/NetworkIcon.vue'
import UploadIcon from '~/components/icons/UploadIcon.vue'
import UserIcon from '~/components/icons/UserIcon.vue'
import UsersIcon from '~/components/icons/UsersIcon.vue'
import { localServices } from '~/config/services.data'
import ContactModal from './ContactModal.vue'
import OrderModal from './OrderModal.vue'

const router = useRouter()
const contactModal = ref<InstanceType<typeof ContactModal> | null>(null)
const orderModal = ref<InstanceType<typeof OrderModal> | null>(null)

// Mobile tap-to-reveal state for touch screens
const isTouchRevealed = ref(false)

function openContactModal() {
  contactModal.value?.open()
}

function openOrderModal() {
  orderModal.value?.open()
}

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

function navigateToDeviceConsulting() {
  router.push({ query: { service: 'device-guide-consulting' } })
  scrollToSection('services')
}

// 7 Orbiting Navigation Icons distributed evenly around the circle
const orbitNavItems = [
  {
    name: 'Services',
    description: 'Explore All Packages',
    icon: AppsIcon,
    angle: 0, // Top
    action: () => scrollToSection('services'),
  },
  {
    name: 'Projects',
    description: 'Recent Case Studies',
    icon: GlobeIcon,
    angle: 51.43,
    action: () => scrollToSection('projects'),
  },
  {
    name: 'Device Guide',
    description: 'Hardware Consulting',
    icon: NetworkIcon,
    angle: 102.86,
    action: () => navigateToDeviceConsulting(),
  },
  {
    name: 'Testimonials',
    description: 'Client Reviews',
    icon: UsersIcon,
    angle: 154.29,
    action: () => scrollToSection('testimonials'),
  },
  {
    name: 'Let\'s Chat',
    description: 'Message & WhatsApp',
    icon: ChatIcon,
    angle: 205.71,
    action: () => openContactModal(),
  },
  {
    name: 'Order Package',
    description: 'Order Development Service',
    icon: UploadIcon,
    angle: 257.14,
    action: () => openOrderModal(),
  },
  {
    name: 'Consulting',
    description: 'Expert Advisory',
    icon: UserIcon,
    angle: 308.57,
    action: () => openContactModal(),
  },
]

// Convert polar coordinates to Cartesian position (x, y) relative to center
function getOrbitStyle(angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    '--angle-rad': rad,
    '--cos': Math.cos(rad),
    '--sin': Math.sin(rad),
  }
}
</script>

<template>
  <!-- Outer Full-Screen Height Section centering the 90vw Hero Card -->
  <section class="py-4 bg-slate-100/90 flex min-h-[100dvh] min-h-screen w-full items-center justify-center overflow-x-hidden sm:py-6">
    <!-- Hero Card explicitly set to 90vw across all screen sizes -->
    <header class="text-gray-900 mx-auto border border-white/60 rounded-[32px] flex min-h-[calc(100vh-2rem)] w-[90vw] shadow-2xl items-center relative overflow-hidden from-[#9ed2d9] to-[#b7e4e8] via-[#a8dbe0] bg-gradient-to-br sm:rounded-[44px] sm:min-h-[calc(100vh-3rem)]">
      <!-- Background Custom Hero Icon SVG radiating behind let's talk button -->
      <div class="opacity-75 flex h-[540px] w-[540px] pointer-events-none items-center right-0 top-1/2 justify-center absolute sm:opacity-90 lg:h-[880px] lg:w-[880px] sm:h-[720px] sm:w-[720px] -translate-y-1/2 lg:right-6 sm:right-2">
        <img
          src="/assets/images/hero-icon.svg"
          alt="Lhyan Tech Hero Decorative Shape"
          class="h-full w-full pointer-events-none select-none object-contain"
        >
      </div>

      <!-- Inner Responsive Content Grid (fills card with proportional horizontal spacing) -->
      <div class="px-6 py-12 gap-12 grid grid-cols-1 w-full items-center relative z-10 lg:px-20 lg:py-16 md:px-16 sm:px-12 xl:px-24 lg:gap-16 lg:grid-cols-12">
        <!-- Left Side: Welcome Pill, Headline, Copy & Services CTA -->
        <div class="text-left space-y-6 lg:col-span-7 sm:space-y-7">
          <!-- Black Pill Badge from mockup -->
          <div class="text-xs text-white tracking-wide font-bold px-4 py-1.5 rounded-full bg-slate-900 inline-block shadow-sm sm:text-sm sm:px-5">
            Welcome
          </div>

          <div class="space-y-2">
            <h1 class="text-4xl text-slate-900 leading-[1.05] tracking-tight font-black lg:text-[60px] sm:text-5xl xl:text-[68px]">
              Lhyan Technologies
            </h1>
            <p class="text-lg text-slate-800 tracking-tight font-bold pt-1 sm:text-2xl xl:text-3xl">
              Software Development Dreamline.
            </p>
          </div>

          <p class="text-sm text-slate-800 leading-relaxed font-normal opacity-95 max-w-2xl lg:text-lg sm:text-base">
            Call us Lhyan Tech, from Nairobi, Kenya. We design and build web and mobile software — from wireframes, prototypes, MVP to full-scale systems. Let us turn your ideas into seamless digital experiences.
          </p>

          <!-- Action CTA Buttons: [SERVICES] and [CALCULATE ESTIMATE] -->
          <div class="pt-3 flex flex-wrap gap-3.5 items-center">
            <button
              type="button"
              class="text-xs text-white tracking-wider font-black px-8 py-4 rounded-xl bg-[#0099cc] uppercase shadow-lg transform transition duration-150 sm:text-sm hover:bg-[#0088b8] hover:shadow-xl active:translate-y-0 hover:-translate-y-0.5"
              @click="scrollToSection('services')"
            >
              SERVICES
            </button>

            <button
              type="button"
              class="text-xs text-slate-900 tracking-wider font-black px-7 py-4 border border-slate-900/20 rounded-xl bg-white/90 flex gap-2 uppercase shadow-md transform transition duration-150 items-center sm:text-sm hover:bg-white hover:shadow-lg active:translate-y-0 hover:-translate-y-0.5"
              @click="scrollToSection('estimator')"
            >
              <span>⚡</span> ESTIMATE SCOPE
            </button>
          </div>
        </div>

        <!-- Right Side: "Let's Talk" Feature with Elevated Ambient Glow -->
        <div class="py-8 flex items-center justify-center relative sm:py-12 lg:col-span-5">
          <!-- Master Hover Group wrapper (Hover triggers icon appearance & glow intensification) -->
          <div
            class="group/lets-talk flex h-[340px] w-[340px] cursor-pointer select-none items-center justify-center relative lg:h-[480px] lg:w-[480px] sm:h-[420px] sm:w-[420px]"
            :class="{ 'is-revealed': isTouchRevealed }"
          >
            <!-- Ambient Elevated Multi-Layered Cyan / Teal Glow Aura -->
            <div class="rounded-full opacity-60 pointer-events-none transition-all duration-500 absolute animate-pulse from-[#0099cc]/40 to-teal-400/40 via-cyan-300/30 bg-gradient-to-tr blur-2xl group-hover/lets-talk:opacity-100 group-hover/lets-talk:scale-110 -inset-6 sm:blur-3xl group-hover/lets-talk:-inset-12 sm:-inset-10 sm:group-hover/lets-talk:-inset-16" />

            <!-- Secondary Concentric Soft Elevation Ring -->
            <div class="rounded-full bg-cyan-200/35 h-48 w-48 pointer-events-none transition-transform duration-500 absolute blur-xl lg:h-64 lg:w-64 sm:h-56 sm:w-56 group-hover/lets-talk:scale-115" />

            <!-- Central "let's talk" Dark Circle with elevated 3D shadow -->
            <button
              type="button"
              aria-label="Open Let's Talk Contact Form"
              class="text-white border-4 border-white/50 rounded-full flex flex-col h-40 w-40 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6),0_0_35px_rgba(0,157,207,0.35)] transform transition-all duration-300 items-center justify-center relative z-20 from-neutral-700 to-neutral-900 via-neutral-800 bg-gradient-to-br focus:outline-none group-hover/lets-talk:border-white/80 lg:h-54 lg:w-54 sm:h-48 sm:w-48 focus:ring-4 focus:ring-cyan-300 group-hover/lets-talk:shadow-[0_25px_70px_-10px_rgba(0,0,0,0.7),0_0_50px_rgba(0,157,207,0.6)] active:scale-95 group-hover/lets-talk:scale-105"
              @click="openContactModal"
            >
              <span class="text-base leading-tight tracking-tight font-medium opacity-90 sm:text-xl">let's</span>
              <span class="text-3xl text-cyan-300 leading-tight tracking-tight font-black sm:text-4xl">talk</span>
              <span class="text-[9px] text-cyan-200/70 tracking-widest font-semibold mt-1 uppercase sm:text-[10px] group-hover/lets-talk:text-cyan-200">
                Click here
              </span>
            </button>

            <!-- 7 Orbiting Navigation Icons: Hidden by default, Visible & Expanding ONLY on Hover -->
            <div
              class="opacity-0 pointer-events-none scale-75 transition-all duration-400 ease-out inset-0 absolute group-hover/lets-talk:opacity-100 group-hover/lets-talk:pointer-events-auto group-hover/lets-talk:scale-100"
              :class="{ 'opacity-100 pointer-events-auto scale-100': isTouchRevealed }"
            >
              <div
                v-for="(item, idx) in orbitNavItems"
                :key="idx"
                class="orbit-node transition-all duration-300 ease-out left-1/2 top-1/2 absolute -translate-x-1/2 -translate-y-1/2"
                :style="getOrbitStyle(item.angle)"
              >
                <!-- Clickable Circular Icon Button with Tooltip -->
                <button
                  type="button"
                  :aria-label="item.name"
                  class="group text-slate-800 border border-white/80 rounded-full bg-white/95 flex h-11 w-11 shadow-md transform transition duration-200 items-center justify-center relative hover:text-[#0099cc] focus:outline-none hover:bg-white lg:h-14 lg:w-14 sm:h-13 sm:w-13 focus:ring-2 focus:ring-[#0099cc] hover:shadow-2xl active:scale-95 hover:scale-120"
                  @click.stop="item.action"
                >
                  <component :is="item.icon" class="h-5 w-5 transition-transform duration-200 lg:h-7 lg:w-7 sm:h-6 sm:w-6 group-hover:rotate-12" />

                  <!-- Floating Tooltip Label on Hover -->
                  <div class="text-[10px] text-white font-bold px-2.5 py-1 rounded-md bg-slate-900/95 opacity-0 pointer-events-none whitespace-nowrap shadow-lg transition-opacity duration-150 left-1/2 absolute z-30 backdrop-blur-sm sm:text-xs group-hover:opacity-100 -translate-x-1/2 -bottom-8">
                    {{ item.name }}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modals -->
      <ContactModal ref="contactModal" />
      <OrderModal ref="orderModal" :service="localServices[0]" />
    </header>
  </section>
</template>

<style scoped>
/* Precise circular orbit placement with responsive radius */
.orbit-node {
  /* Default radius for mobile */
  --orbit-radius: 136px;
  transform: translate(
    calc(-50% + (var(--cos) * var(--orbit-radius))),
    calc(-50% + (var(--sin) * var(--orbit-radius)))
  );
}

@media (min-width: 640px) {
  .orbit-node {
    /* Radius for tablets */
    --orbit-radius: 168px;
  }

  .group\/lets-talk:hover .orbit-node,
  .is-revealed .orbit-node {
    --orbit-radius: 182px;
  }
}

@media (min-width: 1024px) {
  .orbit-node {
    /* Radius for desktop */
    --orbit-radius: 188px;
  }

  .group\/lets-talk:hover .orbit-node,
  .is-revealed .orbit-node {
    --orbit-radius: 202px;
  }
}
</style>
