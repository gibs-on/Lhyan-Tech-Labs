<script setup lang="ts">
// import { useRuntimeConfig } from '#app'
import Footer from '~/components/Footer.vue'
import Header from '~/components/Header.vue'
import Hero from '~/components/Hero.vue'
import Projects from '~/components/Projects.vue'
import Services from '~/components/Services.vue'
import Testimonials from '~/components/Testimonials.vue'

// const config = useRuntimeConfig()

useHead({
  title: `Lhyan-Tech — Build with Dreamline`,
  meta: [
    { name: 'description', content: 'We design and build web and mobile software—from wireframes to production-ready systems. Based in Nakuru, Kenya.' },
  ],
})
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Header />
    <main class="flex-1">
      <Hero />
      <Services />
      <Projects />
      <Testimonials />
    </main>
    <Footer />
  </div>
</template>
