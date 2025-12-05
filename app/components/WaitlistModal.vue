<script setup lang="ts">
import type { Database } from '../types/database.types'
import { ref } from 'vue'

type Service = Database['public']['Tables']['services']['Row']

const props = defineProps<{
  service: Service | null
}>()

const isOpen = ref(false)
const name = ref('')
const email = ref('')
const phone = ref('')
const isSubmitting = ref(false)
const submissionError = ref<string | null>(null)
const submissionSuccess = ref(false)

function open() {
  isOpen.value = true
  submissionSuccess.value = false
  submissionError.value = null
}

function close() {
  isOpen.value = false
  // Optionally reset form fields on close
  name.value = ''
  email.value = ''
  phone.value = ''
}

async function submitWaitlist() {
  if (!props.service) {
    submissionError.value = 'No service selected for waitlist.'
    return
  }

  isSubmitting.value = true
  submissionError.value = null

  try {
    await $fetch('/api/waitlist', {
      method: 'POST',
      body: {
        service_id: props.service.id,
        name: name.value,
        email: email.value,
        phone: phone.value || null, // Send null if phone is empty
      },
    })
    submissionSuccess.value = true
    // alert('Thank you for joining the waitlist! We will notify you when the service becomes available.');
  }
  catch (e: any) {
    submissionError.value = e.statusMessage || 'Failed to join waitlist. Please try again.'
    console.error('Waitlist submission error:', e)
  }
  finally {
    isSubmitting.value = false
  }
}

defineExpose({
  open,
  close,
})
</script>

<template>
  <div v-if="isOpen" class="bg-gray-900 bg-opacity-50 flex items-center inset-0 justify-center fixed z-50 overflow-y-auto">
    <div class="mx-auto p-6 rounded-lg bg-white max-w-sm shadow-xl relative">
      <h3 class="text-lg text-gray-900 leading-6 font-medium">
        Join Waitlist for {{ props.service?.name }}
      </h3>
      <div class="mt-4">
        <div v-if="submissionSuccess" class="text-green-600 text-center">
          <p class="text-lg font-semibold">
            Thank you for joining the waitlist!
          </p>
          <p class="text-sm">
            We will notify you when {{ props.service?.name }} becomes available.
          </p>
          <div class="mt-4">
            <button
              type="button"
              class="text-sm text-white font-medium px-4 py-2 border border-transparent rounded-md bg-indigo-600 inline-flex justify-center focus:outline-none hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              @click="close"
            >
              Close
            </button>
          </div>
        </div>
        <form v-else class="space-y-4" @submit.prevent="submitWaitlist">
          <p class="text-sm text-gray-500">
            Enter your details below and we'll notify you when this service becomes available.
            <span v-if="props.service?.next_available_date">Estimated available date: {{ new Date(props.service.next_available_date).toLocaleDateString() }}</span>
          </p>
          <div>
            <label for="waitlist-name" class="text-sm text-gray-700 font-medium block">Name</label>
            <input
              id="waitlist-name"
              v-model="name"
              type="text"
              name="name"
              autocomplete="name"
              required
              class="mt-1 border-gray-300 rounded-md w-full block shadow-sm sm:text-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
          </div>
          <div>
            <label for="waitlist-email" class="text-sm text-gray-700 font-medium block">Email</label>
            <input
              id="waitlist-email"
              v-model="email"
              type="email"
              name="email"
              autocomplete="email"
              required
              class="mt-1 border-gray-300 rounded-md w-full block shadow-sm sm:text-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
          </div>
          <div>
            <label for="waitlist-phone" class="text-sm text-gray-700 font-medium block">Phone (Optional)</label>
            <input
              id="waitlist-phone"
              v-model="phone"
              type="tel"
              name="phone"
              autocomplete="tel"
              class="mt-1 border-gray-300 rounded-md w-full block shadow-sm sm:text-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
          </div>
          <div v-if="submissionError" class="text-sm text-red-500">
            {{ submissionError }}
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
              :disabled="isSubmitting"
              class="text-sm text-white font-medium px-4 py-2 border border-transparent rounded-md bg-indigo-600 inline-flex shadow-sm justify-center focus:outline-none hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              {{ isSubmitting ? 'Joining...' : 'Join Waitlist' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
