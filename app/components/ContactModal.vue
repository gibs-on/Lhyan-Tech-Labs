<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref(false)
const name = ref('')
const email = ref('')
const phone = ref('')
const preferredTime = ref('')
const message = ref('')
const requestSmsCallback = ref(false)

function open() {
  isOpen.value = true
}

function close() {
  isOpen.value = false
  // Reset form fields on close
  name.value = ''
  email.value = ''
  phone.value = ''
  preferredTime.value = ''
  message.value = ''
  requestSmsCallback.value = false
}

function submitContactForm() {
  // eslint-disable-next-line no-console
  console.log('Contact form submitted:', {
    name: name.value,
    email: email.value,
    phone: phone.value,
    preferredTime: preferredTime.value,
    message: message.value,
    requestSmsCallback: requestSmsCallback.value,
  })
  // TODO: Implement actual API call to send contact inquiry
  // eslint-disable-next-line no-alert
  alert('Thank you for your inquiry! We will get back to you soon.')
  close()
}

defineExpose({
  open,
  close,
})
</script>

<template>
  <div v-if="isOpen" class="bg-gray-900 bg-opacity-50 flex items-center inset-0 justify-center fixed z-50 overflow-y-auto">
    <div class="mx-auto p-6 rounded-lg bg-white max-w-md w-full shadow-xl relative">
      <h3 class="text-lg text-gray-900 leading-6 font-medium">
        Let's Talk
      </h3>
      <div class="mt-4">
        <form class="space-y-4" @submit.prevent="submitContactForm">
          <div>
            <label for="contact-name" class="text-sm text-gray-700 font-medium block">Name</label>
            <input
              id="contact-name"
              v-model="name"
              type="text"
              name="name"
              autocomplete="name"
              required
              class="mt-1 border-gray-300 rounded-md w-full block shadow-sm sm:text-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
          </div>
          <div>
            <label for="contact-email" class="text-sm text-gray-700 font-medium block">Email</label>
            <input
              id="contact-email"
              v-model="email"
              type="email"
              name="email"
              autocomplete="email"
              required
              class="mt-1 border-gray-300 rounded-md w-full block shadow-sm sm:text-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
          </div>
          <div>
            <label for="contact-phone" class="text-sm text-gray-700 font-medium block">Phone</label>
            <input
              id="contact-phone"
              v-model="phone"
              type="tel"
              name="phone"
              autocomplete="tel"
              class="mt-1 border-gray-300 rounded-md w-full block shadow-sm sm:text-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
          </div>
          <div>
            <label for="contact-preferred-time" class="text-sm text-gray-700 font-medium block">Preferred Contact Time</label>
            <input
              id="contact-preferred-time"
              v-model="preferredTime"
              type="text"
              name="preferred-time"
              class="mt-1 border-gray-300 rounded-md w-full block shadow-sm sm:text-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="e.g., Weekdays 9 AM - 5 PM"
            >
          </div>
          <div>
            <label for="contact-message" class="text-sm text-gray-700 font-medium block">Message</label>
            <textarea
              id="contact-message"
              v-model="message"
              name="message"
              rows="4"
              class="mt-1 border-gray-300 rounded-md w-full block shadow-sm sm:text-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div class="flex items-start relative">
            <div class="flex h-5 items-center">
              <input
                id="request-sms-callback"
                v-model="requestSmsCallback"
                name="request-sms-callback"
                type="checkbox"
                class="text-indigo-600 border-gray-300 rounded h-4 w-4 focus:ring-indigo-500"
              >
            </div>
            <div class="text-sm ml-3">
              <label for="request-sms-callback" class="text-gray-700 font-medium">Request SMS Callback</label>
              <p class="text-gray-500">
                I would like to receive an SMS callback.
              </p>
            </div>
          </div>
          <div class="flex justify-end space-x-3">
            <button
              type="button"
              class="text-sm text-gray-700 font-medium px-4 py-2 border border-gray-300 rounded-md bg-white inline-flex shadow-sm justify-center focus:outline-none hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              @click="close"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="text-sm text-white font-medium px-4 py-2 border border-transparent rounded-md bg-indigo-600 inline-flex shadow-sm justify-center focus:outline-none hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
