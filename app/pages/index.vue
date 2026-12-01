<script setup lang="ts">
import CostEstimatorSection from '~/components/CostEstimatorSection.vue'
import HeroSection from '~/components/HeroSection.vue'
import ProjectsSubsection from '~/components/ProjectsSubsection.vue'
import ServicesSubsection from '~/components/ServicesSubsection.vue'
import TestimonialsSubsection from '~/components/TestimonialsSubsection.vue'
import TrustSignalsSection from '~/components/TrustSignalsSection.vue'

useHead({
  title: 'Lhyan Technologies | Software Development Dreamline & Consulting',
  meta: [
    {
      name: 'description',
      content: 'Lhyan Technologies — Software Development Dreamline and Device Guide Consulting based in Nairobi, Kenya. Order wireframes, prototypes, MVP, and full-scale systems.',
    },
  ],
})
</script>

<template>
  <div>
    <HeroSection />
    <TrustSignalsSection />
    <ServicesSubsection />
    <CostEstimatorSection />
    <ProjectsSubsection />
    <TestimonialsSubsection />
  </div>
</template>
