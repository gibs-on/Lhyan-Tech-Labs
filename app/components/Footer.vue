<script setup lang="ts">
</script>

<template>
  <footer class="text-white py-10 bg-gray-900">
    <div class="mx-auto px-6 gap-6 grid grid-cols-1 max-w-6xl lg:px-12 sm:px-8 md:grid-cols-3">
      <div>
        <h3 class="font-semibold">
          Lhyan Technologies
        </h3>
        <p class="text-sm text-gray-300 mt-2">
          From Nakuru, Kenya — we design and build web and mobile software to turn your ideas into experiences.
        </p>
      </div>
      <div>
        <h4 class="font-semibold">
          Services
        </h4>
        <ul class="text-sm text-gray-300 mt-2 space-y-1">
          <li>Wireframes</li>
          <li>Prototypes</li>
          <li>MVP</li>
          <li>Full-scale systems</li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold">
          Contact
        </h4>
        <p class="text-sm text-gray-300 mt-2">
          Email: hello@lhyan.example
        </p>
        <p class="text-sm text-gray-300">
          Phone: +254 7xx xxx xxx
        </p>
      </div>
    </div>

    <div class="text-sm text-gray-500 mt-8 text-center">
      © {{ new Date().getFullYear() }} Lhyan Technologies — All rights reserved.
    </div>
  </footer>
</template>
