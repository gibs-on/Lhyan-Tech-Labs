<script setup lang="ts">
const testimonials = [
  {
    quote: 'Their full-scale system transformed our legacy processes into an automated powerhouse. We\'re now serving twice as many clients with half the manual effort.',
    author: 'Michael Symon\'s',
    title: 'Operations Director, FinServ Kenya',
    image: '/image-profile-1.png',
    rating: 5,
    projectType: 'Full-Scale Enterprise System',
    verified: true,
  },
  {
    quote: 'Partnering with Dreamline was the best decision we made. Their prototypes helped us refine our concept in days, and the MVP launch exceeded every expectation. Our user engagement tripled!',
    author: 'Alice Mwangi',
    title: 'Cofounder & CTO, SafiHealth',
    image: '/image-profile-4.png',
    rating: 5,
    projectType: 'Telemedicine MVP (13 Days)',
    verified: true,
  },
  {
    quote: 'The Dreamline team didn\'t just build our mobile app—they became an extension of our startup. Their user-first design approach turned complex workflows into a delight for our customers.',
    author: 'Ponko Tom',
    title: 'CEO, EduConnect Africa',
    image: '/image-profile-3.png',
    rating: 5,
    projectType: 'Mobile App & Auth Suite',
    verified: true,
  },
  {
    quote: 'Dreamline\'s professionalism and attention to detail are unmatched. From crisp wireframes to a fully scalable web platform, they delivered on time and within budget.',
    author: 'David Abujidra',
    title: 'Product Manager, GreenAgri Solutions',
    image: '/image-profile-2.png',
    rating: 5,
    projectType: 'AgriTech Logistics System',
    verified: true,
  },
  {
    quote: 'As a nonprofit, we need partners who understand impact. Dreamline\'s scalable solutions have helped us reach more communities, faster—while keeping costs in check.',
    author: 'Susan Towohomsa',
    title: 'Executive Director, HopeBridge Foundation',
    image: '/image-profile-5.png',
    rating: 5,
    projectType: 'Community Impact Platform',
    verified: true,
  },
]
</script>

<template>
  <section id="testimonials" class="text-gray-900 py-20 border-b border-gray-200 bg-white lg:py-28">
    <div class="mx-auto px-6 max-w-7xl lg:px-12">
      <!-- Section Title matching Mockup -->
      <div class="mb-12 flex flex-col gap-4 justify-between sm:flex-row sm:items-end">
        <div>
          <div class="flex gap-2 items-center">
            <h2 class="text-2xl text-slate-900 tracking-tight font-black uppercase sm:text-3xl">
              TESTIMONIALS & REVIEWS
            </h2>
          </div>
          <div class="mt-2 rounded bg-[#0099cc] h-1 w-12" />
        </div>
        <div class="text-xs text-slate-600 font-bold px-4 py-2 border border-slate-200 rounded-xl bg-slate-100 flex gap-2 items-center self-start sm:self-auto">
          <span class="text-sm text-amber-500">★★★★★</span>
          <span>5.0 / 5.0 Average Client Satisfaction</span>
        </div>
      </div>

      <!-- Testimonials 2-Column Grid matching Mockup -->
      <div class="gap-6 grid grid-cols-1 items-start lg:gap-8 md:grid-cols-2">
        <div
          v-for="(item, index) in testimonials"
          :key="index"
          class="group p-5 border border-slate-200 rounded-2xl bg-slate-50/90 flex flex-col gap-5 shadow-sm transition sm:p-6 sm:flex-row hover:shadow-md"
        >
          <!-- Author Photo Thumbnail -->
          <div class="border border-slate-300 rounded-xl bg-slate-200 shrink-0 h-20 w-20 relative overflow-hidden sm:h-24 sm:w-24">
            <img
              :src="item.image"
              :alt="item.author"
              class="h-full w-full transition duration-300 object-cover group-hover:scale-105"
            >
          </div>

          <!-- Quote & Attribution -->
          <div class="flex flex-1 flex-col justify-between space-y-3">
            <div>
              <div class="mb-2 flex gap-2 items-center justify-between">
                <div class="text-xs text-amber-400 tracking-wider">
                  ★★★★★
                </div>
                <span class="text-[10px] text-emerald-700 font-bold px-2 py-0.5 rounded-md bg-emerald-100 flex gap-1 items-center">
                  <span>✓</span> Verified Project
                </span>
              </div>
              <p class="text-xs text-slate-700 leading-relaxed font-normal italic sm:text-sm">
                “{{ item.quote }}”
              </p>
            </div>

            <div class="pt-2 border-t border-slate-200/70 flex items-center justify-between">
              <div>
                <div class="text-xs text-slate-900 font-bold sm:text-sm">
                  — {{ item.author }}
                </div>
                <div class="text-[11px] text-slate-500 font-medium mt-0.5">
                  {{ item.title }}
                </div>
              </div>
              <span class="text-[10px] text-[#0099cc] font-bold font-mono px-2 py-1 border border-cyan-200 rounded-md bg-cyan-50">
                {{ item.projectType }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
