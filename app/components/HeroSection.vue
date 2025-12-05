<script setup lang="ts">
import AppsIcon from '~/components/icons/AppsIcon.vue'
import ChatIcon from '~/components/icons/ChatIcon.vue'
import GlobeIcon from '~/components/icons/GlobeIcon.vue'
import NetworkIcon from '~/components/icons/NetworkIcon.vue'
import UploadIcon from '~/components/icons/UploadIcon.vue'
import UserIcon from '~/components/icons/UserIcon.vue'
import UsersIcon from '~/components/icons/UsersIcon.vue'
</script>

<template>
  <header class="bg-gray-100 h-screen md:flex">
    <div class="flex flex-col justify-center md:flex-1">
      <div class="p-8 text-center md:text-left">
        <h1 class="text-6xl text-gray-800 leading-none font-black mb-4">
          Lhyan Tech
        </h1>
        <p class="text-lg text-gray-600 mt-4">
          Software Development Dreamline.
        </p>
        <p class="text-sm text-gray-500 mt-10 md:w-96">
          AKA Glitzyken. Software Developer from Lagos, Nigeria with rock-solid
          experience in building complex applications with cutting-edge
          technologies.
        </p>
      </div>
    </div>
    <div class="flex items-center justify-center md:flex-1">
      <div class="group relative">
        <a href="mailto:kenjimmy17@gmail.com" target="_blank">
          <div class="text-2xl text-white font-bold rounded-full bg-indigo-500 flex h-48 w-48 transform transition-transform items-center justify-center relative group-hover:scale-110">
            <div class="text-center">
              let's<br>
              &nbsp;&nbsp;&nbsp;&nbsp;talk
            </div>
          </div>
        </a>
        <div class="opacity-0 flex h-full w-full transition-opacity duration-300 items-center left-0 top-0 justify-center absolute group-hover:opacity-100">
          <div class="absolute" style="transform: rotate(0deg) translate(12rem) rotate(0deg);">
            <UsersIcon class="text-gray-800 h-8 w-8" />
          </div>
          <div class="absolute" style="transform: rotate(51.4deg) translate(12rem) rotate(-51.4deg);">
            <UserIcon class="text-gray-800 h-8 w-8" />
          </div>
          <div class="absolute" style="transform: rotate(102.8deg) translate(12rem) rotate(-102.8deg);">
            <AppsIcon class="text-gray-800 h-8 w-8" />
          </div>
          <div class="absolute" style="transform: rotate(154.2deg) translate(12rem) rotate(-154.2deg);">
            <ChatIcon class="text-gray-800 h-8 w-8" />
          </div>
          <div class="absolute" style="transform: rotate(205.6deg) translate(12rem) rotate(-205.6deg);">
            <UploadIcon class="text-gray-800 h-8 w-8" />
          </div>
          <div class="absolute" style="transform: rotate(257deg) translate(12rem) rotate(-257deg);">
            <NetworkIcon class="text-gray-800 h-8 w-8" />
          </div>
          <div class="absolute" style="transform: rotate(308.4deg) translate(12rem) rotate(-308.4deg);">
            <GlobeIcon class="text-gray-800 h-8 w-8" />
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
