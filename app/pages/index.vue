<script lang="ts">
import { defineComponent } from 'vue'
import HeroSection from '~/components/HeroSection.vue'
import ProjectsSubsection from '~/components/ProjectsSubsection.vue'
import ServicesSubsection from '~/components/ServicesSubsection.vue'
import TestimonialsSubsection from '~/components/TestimonialsSubsection.vue'

export default defineComponent({
  name: 'IndexPage',
  components: {
    HeroSection,
    ServicesSubsection,
    ProjectsSubsection,
    TestimonialsSubsection,
  },
})
</script>

<template>
  <div>
    <HeroSection />
    <ServicesSubsection />
    <ProjectsSubsection />
    <TestimonialsSubsection />
  </div>
</template>
