<script setup lang="ts">
import { mpesaConfig } from '~/config/payment.config'
</script>

<template>
  <footer class="text-white pb-12 pt-16 border-t border-slate-800 bg-slate-950">
    <div class="mx-auto px-6 gap-10 grid grid-cols-1 max-w-7xl lg:px-12 md:grid-cols-4">
      <!-- Brand & Mission -->
      <div class="space-y-4 md:col-span-1">
        <div class="flex gap-3 items-center">
          <img
            src="/assets/images/ltc-logo.svg"
            alt="Lhyan Technologies Logo"
            class="rounded-lg h-9 w-9 shadow-sm object-contain"
          >
          <div class="text-base text-white tracking-tight font-extrabold">
            Lhyan Technologies
          </div>
        </div>
        <p class="text-xs text-gray-400 leading-relaxed">
          From Nairobi & Nakuru, Kenya — we design and build web and mobile software to turn your boldest ideas into seamless digital experiences.
        </p>
        <div class="text-xs text-cyan-400 pt-1 flex gap-2 items-center">
          <span>📍</span>
          <span>Nairobi / Nakuru, Kenya</span>
        </div>
      </div>

      <!-- Software Services -->
      <div class="space-y-3">
        <h4 class="text-xs text-gray-300 tracking-wider font-bold uppercase">
          Software Services
        </h4>
        <ul class="text-xs text-gray-400 space-y-2">
          <li><a href="#services" class="transition hover:text-white">Wireframes & User Flows</a></li>
          <li><a href="#services" class="transition hover:text-white">Interactive Prototypes</a></li>
          <li><a href="#services" class="transition hover:text-white">MVP (14-Day Delivery)</a></li>
          <li><a href="#services" class="transition hover:text-white">Full-Scale Systems</a></li>
          <li><a href="#services" class="transition hover:text-white">Software Solutions & Design</a></li>
        </ul>
      </div>

      <!-- Device Guide Consulting -->
      <div class="space-y-3">
        <h4 class="text-xs text-gray-300 tracking-wider font-bold uppercase">
          Device Guide Consulting
        </h4>
        <ul class="text-xs text-gray-400 space-y-2">
          <li><a href="#services" class="transition hover:text-white">Hardware Selection Advisory</a></li>
          <li><a href="#services" class="transition hover:text-white">Developer Workstation Setup</a></li>
          <li><a href="#services" class="transition hover:text-white">Remote Fleet Optimization</a></li>
          <li><a href="#services" class="transition hover:text-white">Security & Benchmark Guides</a></li>
        </ul>
      </div>

      <!-- Accepted Payment Info -->
      <div class="space-y-3">
        <h4 class="text-xs text-gray-300 tracking-wider font-bold uppercase">
          Payment Options
        </h4>
        <div class="text-xs p-3.5 border border-slate-800 rounded-xl bg-slate-900 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-gray-400">M-Pesa Buy Goods:</span>
            <span class="text-emerald-400 font-bold font-mono">Till {{ mpesaConfig.tillNumber }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-gray-400">Crypto Wallets:</span>
            <span class="text-indigo-300 font-semibold">USDT, BTC, ETH</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-gray-400">Cards & Bank:</span>
            <span class="text-gray-300">Direct Wire / Card</span>
          </div>
        </div>
        <p class="text-[11px] text-gray-500">
          Official receipts and invoices are generated and emailed instantly after verification.
        </p>
      </div>
    </div>

    <!-- Bottom copyright -->
    <div class="text-xs text-gray-500 mx-auto mt-12 px-6 pt-6 border-t border-slate-900 flex flex-col gap-4 max-w-7xl items-center justify-between lg:px-12 sm:flex-row">
      <div>
        © {{ new Date().getFullYear() }} Lhyan Technologies (Dreamline Labs). All rights reserved.
      </div>
      <div class="flex gap-6 items-center">
        <a href="#services" class="hover:text-gray-400">Privacy Policy</a>
        <a href="#services" class="hover:text-gray-400">Terms of Service</a>
        <a href="mailto:kenjimmy17@gmail.com" class="hover:text-gray-400">Support</a>
      </div>
    </div>
  </footer>
</template>
