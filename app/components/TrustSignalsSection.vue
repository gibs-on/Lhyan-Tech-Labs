<script setup lang="ts">
const stats = [
  { value: '35+', label: 'Delivered Projects', sub: 'Across East Africa & Global', icon: '🚀' },
  { value: '14 Days', label: 'Average MVP Turnaround', sub: 'From blueprint to production', icon: '⚡' },
  { value: '99.8%', label: 'On-Time Milestone Delivery', sub: 'Rigorous weekly sprint reviews', icon: '🎯' },
  { value: '100%', label: 'IP & Code Ownership', sub: 'Full repo & credentials handover', icon: '🛡️' },
]

const partners = [
  { name: 'Safaricom Daraja API', category: 'M-Pesa Certified Developer', icon: '📱' },
  { name: 'FinServ Kenya', category: 'FinTech Enterprise', icon: '💳' },
  { name: 'SafiHealth Clinic', category: 'HealthTech Platform', icon: '🏥' },
  { name: 'EduConnect Africa', category: 'EdTech Startup', icon: '🎓' },
  { name: 'GreenAgri Solutions', category: 'AgriTech Logistics', icon: '🌾' },
  { name: 'HopeBridge NGO', category: 'Impact Platform', icon: '🌍' },
  { name: 'Furni Living Kenya', category: 'E-Commerce Suite', icon: '🛋️' },
  { name: 'Supabase Cloud', category: 'Database Partner', icon: '⚡' },
]

const guarantees = [
  {
    icon: '🔒',
    title: '50% Milestone Protection',
    description: 'Never pay 100% upfront. We work on a 50% kickoff deposit, with the remainder due only upon final milestone testing and delivery.',
  },
  {
    icon: '📜',
    title: '100% IP & Code Ownership',
    description: 'You own every line of code, design asset, and database schema. Full GitHub repository handover upon project sign-off.',
  },
  {
    icon: '🛡️',
    title: 'Free Post-Launch Warranty',
    description: 'Every project includes 14 to 90 days of complimentary bug fixes, uptime monitoring, and engineering handover support.',
  },
  {
    icon: '🇰🇪',
    title: 'M-Pesa & Multi-Currency Ready',
    description: 'Instant Lipa na M-Pesa Buy Goods checkout verification alongside Crypto (USDT/BTC) and international SWIFT transfers.',
  },
]
</script>

<template>
  <section class="text-gray-900 py-16 border-b border-gray-200 bg-white relative overflow-hidden sm:py-20">
    <div class="mx-auto px-6 max-w-7xl relative z-10 space-y-16 lg:px-12">
      <!-- 1. Stats Counter Grid matching Lhyan card aesthetics -->
      <div class="gap-4 grid grid-cols-2 sm:gap-6 lg:grid-cols-4">
        <div
          v-for="(stat, idx) in stats"
          :key="idx"
          class="group p-6 border border-slate-200 rounded-2xl bg-slate-50/90 flex flex-col shadow-sm transition duration-200 justify-between hover:border-[#0099cc]/40 hover:shadow-md"
        >
          <div class="mb-3 flex items-center justify-between">
            <span class="text-2xl sm:text-3xl">{{ stat.icon }}</span>
            <span class="rounded-full bg-[#0099cc] opacity-70 h-2.5 w-2.5 transition group-hover:opacity-100 group-hover:scale-125" />
          </div>
          <div>
            <div class="text-3xl text-slate-900 tracking-tight font-black font-mono transition sm:text-4xl group-hover:text-[#0099cc]">
              {{ stat.value }}
            </div>
            <div class="text-xs text-slate-800 font-bold mt-1 sm:text-sm">
              {{ stat.label }}
            </div>
            <div class="text-[11px] text-slate-500 font-normal mt-0.5">
              {{ stat.sub }}
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Client & Ecosystem Animated Marquee -->
      <div class="p-6 border border-slate-200 rounded-3xl bg-slate-50/70 space-y-4 sm:p-8">
        <div class="text-left sm:text-center">
          <div class="text-[11px] text-[#0099cc] tracking-widest font-extrabold uppercase">
            Trusted Across Kenya & East Africa
          </div>
          <h3 class="text-base text-slate-900 font-black mt-0.5 sm:text-lg">
            Partner Ecosystems & Integrated Platforms
          </h3>
        </div>

        <div class="py-2 w-full [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] relative overflow-hidden">
          <div class="marquee-track flex gap-4 w-max sm:gap-6">
            <!-- Repeat twice for seamless loop -->
            <div
              v-for="(partner, pIdx) in [...partners, ...partners]"
              :key="pIdx"
              class="text-slate-800 px-5 py-3 border border-slate-200 rounded-xl bg-white flex shrink-0 gap-3 shadow-sm transition items-center hover:border-[#0099cc]"
            >
              <span class="text-xl">{{ partner.icon }}</span>
              <div>
                <div class="text-xs text-slate-900 font-bold whitespace-nowrap sm:text-sm">
                  {{ partner.name }}
                </div>
                <div class="text-[10px] text-[#0099cc] tracking-wider font-bold uppercase">
                  {{ partner.category }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Security & Engineering Guarantees Grid -->
      <div class="space-y-8">
        <div>
          <div class="text-xs text-[#0099cc] tracking-wider font-extrabold mb-1 uppercase">
            Client Peace of Mind
          </div>
          <h2 class="text-2xl text-slate-900 tracking-tight font-black uppercase sm:text-3xl">
            THE LHYAN TECH DELIVERY GUARANTEE
          </h2>
          <div class="mt-2 rounded bg-[#0099cc] h-1 w-12" />
        </div>

        <div class="gap-4 grid grid-cols-1 sm:gap-6 lg:grid-cols-4 sm:grid-cols-2">
          <div
            v-for="(item, gIdx) in guarantees"
            :key="gIdx"
            class="p-6 border border-slate-200 rounded-2xl bg-white flex flex-col shadow-sm transition justify-between space-y-3 hover:border-slate-300 hover:shadow-md"
          >
            <div class="space-y-2">
              <span class="text-3xl block">{{ item.icon }}</span>
              <h4 class="text-sm text-slate-900 font-extrabold sm:text-base">
                {{ item.title }}
              </h4>
              <p class="text-xs text-slate-600 leading-relaxed font-normal">
                {{ item.description }}
              </p>
            </div>
            <div class="text-[11px] text-[#0099cc] font-bold pt-3 border-t border-slate-100 flex gap-1.5 items-center">
              <span>✓ Verified Standard</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.marquee-track {
  animation: marquee 30s linear infinite;
}

.marquee-track:hover {
  animation-play-state: paused;
}

@keyframes marquee {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>
