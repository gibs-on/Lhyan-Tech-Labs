<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'ProjectsSubsection',
  data() {
    return {
      projects: [
        {
          name: 'Furni Website Wireframe',
          description: 'Basic visual layouts that map out the structure and content of an app or website—like a digital blueprint.',
          price: 'KES 10,200',
          image: '/image-project-1.png',
          url: '#',
        },
        {
          name: 'Beauty Cosmetics Prototypes',
          description: 'Interactive mockups that simulate how the product will work, used for early feedback and testing.',
          price: 'KES 12,580',
          image: '/image-project-2.png',
          url: '#',
        },
        {
          name: 'MVP (Minimum Viable Product)',
          description: 'A simplified version of the product with just enough features to launch, validate the idea, and gather user feedback.',
          price: 'KES 75,700',
          image: '/image-project-3.png',
          url: '#',
        },
        {
          name: 'Full-scale systems',
          description: 'Complete, production-ready software solutions built for performance, security, and long-term use.',
          price: 'KES 800,800',
          image: '/image-project-4.png',
          url: '#',
        },
      ],
    }
  },
})
</script>

<template>
  <div class="py-24 bg-gray-100 sm:py-32">
    <div class="mx-auto px-6 max-w-7xl lg:px-8">
      <div class="mx-auto max-w-2xl lg:text-center">
        <h2 class="text-base text-indigo-600 leading-7 font-semibold">
          Our Projects
        </h2>
        <p class="text-3xl text-gray-900 tracking-tight font-bold mt-2 sm:text-4xl">
          Check out some of our recent work
        </p>
        <p class="text-lg text-gray-600 leading-8 mt-6">
          We've helped businesses of all sizes launch their products and grow their brands.
        </p>
      </div>
      <div class="mx-auto mt-16 max-w-2xl lg:mt-24 sm:mt-20 lg:max-w-none">
        <div class="gap-8 grid lg:grid-cols-2 sm:grid-cols-2">
          <div v-for="project in projects" :key="project.name" class="rounded-lg bg-white shadow-lg overflow-hidden">
            <img class="h-64 w-full object-cover" :src="project.image" :alt="project.name">
            <div class="p-6">
              <h3 class="text-xl text-gray-900 font-semibold">
                {{ project.name }}
              </h3>
              <p class="text-gray-600 mt-2">
                {{ project.description }}
              </p>
              <p class="text-lg text-indigo-600 font-medium mt-4">
                {{ project.price }}
              </p>
              <div class="mt-6">
                <a :href="project.url" class="text-base text-indigo-600 font-semibold hover:text-indigo-500">
                  Visit Site
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
