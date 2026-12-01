<script setup lang="ts">
import Footer from '~/components/Footer.vue'
import Header from '~/components/Header.vue'
import HeroSection from '~/components/HeroSection.vue'
import ProjectsSubsection from '~/components/ProjectsSubsection.vue'
import ServicesSubsection from '~/components/ServicesSubsection.vue'
import TestimonialsSubsection from '~/components/TestimonialsSubsection.vue'

useHead({
  title: 'Lhyan-Tech — Build with Dreamline',
  meta: [
    { name: 'description', content: 'We design and build web and mobile software—from wireframes to production-ready systems. Based in Nakuru, Kenya.' },
  ],
})
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Header />
    <main class="flex-1">
      <HeroSection />
      <ServicesSubsection />
      <ProjectsSubsection />
      <TestimonialsSubsection />
    </main>
    <Footer />
  </div>
</template>
