<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'TestimonialsSubsection',
  data() {
    return {
      testimonials: [
        {
          quote: 'Their full-scale system transformed our legacy processes into an automated powerhouse. We\'re now serving twice as many clients with half the manual effort.',
          author: 'Michael Symon\'s',
          title: 'Operations Director, FinServ Kenya',
          image: '/image-profile-1.png',
        },
        {
          quote: 'Dreamline\'s professionalism and attention to detail are unmatched. From crisp wireframes to a fully scalable web platform, they delivered on time and within budget.',
          author: 'David Abujidra',
          title: 'Product Manager, GreenAgri Solutions',
          image: '/image-profile-2.png',
        },
        {
          quote: 'The Dreamline team didn\'t just build our mobile app—they became an extension of our startup. Their user-first design approach turned complex workflows into a delight for our customers.',
          author: 'Ponko Tom',
          title: 'CEO, EduConnect Africa',
          image: '/image-profile-3.png',
        },
        {
          quote: 'Partnering with Dreamline was the best decision we made. Their prototypes helped us refine our concept in days, and the MVP launch exceeded every expectation. Our user engagement tripled!',
          author: 'Alice Mwangi',
          title: 'Cofounder & CTO, SafiHealth',
          image: '/image-profile-4.png',
        },
        {
          quote: 'As a nonprofit, we need partners who understand impact. Dreamline\'s scalable solutions have helped us reach more communities, faster—while keeping costs in check.',
          author: 'Susan Towohomsa',
          title: 'Executive Director, HopeBridge Foundation',
          image: '/image-profile-5.png',
        },
      ],
    }
  },
})
</script>

<template>
  <div class="py-24 bg-gray-100 sm:py-32">
    <div class="mx-auto px-6 max-w-7xl lg:px-8">
      <div class="mx-auto text-center max-w-xl">
        <h2 class="text-lg text-indigo-600 leading-8 tracking-tight font-semibold">
          Testimonials
        </h2>
        <p class="text-3xl text-gray-900 tracking-tight font-bold mt-2 sm:text-4xl">
          We have worked with thousands of amazing people
        </p>
      </div>
      <div class="mx-auto mt-16 max-w-2xl flow-root lg:mx-0 sm:mt-20 lg:max-w-none">
        <div class="sm:text-[0] -mt-8 lg:columns-3 sm:columns-2 sm:-mx-4">
          <div v-for="testimonial in testimonials" :key="testimonial.author" class="pt-8 sm:px-4 sm:w-full sm:inline-block">
            <figure class="text-sm leading-6 p-8 rounded-2xl bg-white">
              <blockquote class="text-gray-600">
                <p>“{{ testimonial.quote }}”</p>
              </blockquote>
              <figcaption class="mt-6 flex gap-x-4 items-center">
                <img class="rounded-full h-10 w-10" :src="testimonial.image" :alt="testimonial.author">
                <div>
                  <div class="text-gray-900 font-semibold">
                    {{ testimonial.author }}
                  </div>
                  <div class="text-gray-600">
                    {{ testimonial.title }}
                  </div>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
