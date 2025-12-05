<script setup lang="ts">
import type { Database } from '../types/database.types'
import { computed, ref, watch } from 'vue'

type Service = Database['public']['Tables']['services']['Row']

const props = defineProps<{
  service: Service | null
}>()

const isOpen = ref(false)
const currentStep = ref(1) // 1: Details, 2: Review, 3: Payment, 4: Confirmation
const totalSteps = 4

// Form data
const clientName = ref('')
const clientEmail = ref('')
const clientPhone = ref('')
const serviceDetailsInput = ref('') // Placeholder for dynamic fields
const acceptTerms = ref(false)
const mpesaPhoneNumber = ref('')

// Order state
const orderId = ref<number | null>(null)
const depositAmount = ref<number | null>(null)
const isOrderCreating = ref(false)
const orderCreationError = ref<string | null>(null)
const isPaymentInitiating = ref(false)
const paymentInitiationError = ref<string | null>(null)
const paymentInitiated = ref(false)
const checkoutRequestID = ref<string | null>(null)

function open() {
  isOpen.value = true
  currentStep.value = 1 // Reset to first step when opening
  resetForm()
}

function close() {
  isOpen.value = false
  resetForm()
}

function resetForm() {
  clientName.value = ''
  clientEmail.value = ''
  clientPhone.value = ''
  serviceDetailsInput.value = ''
  acceptTerms.value = false
  mpesaPhoneNumber.value = ''
  orderId.value = null
  depositAmount.value = null
  isOrderCreating.value = false
  orderCreationError.value = null
  isPaymentInitiating.value = false
  paymentInitiationError.value = null
  paymentInitiated.value = false
  checkoutRequestID.value = null
}

function nextStep() {
  if (currentStep.value < totalSteps) {
    currentStep.value++
  }
}

function prevStep() {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

async function createOrder() {
  if (!props.service) {
    orderCreationError.value = 'No service selected.'
    return
  }
  isOrderCreating.value = true
  orderCreationError.value = null

  try {
    const response = await $fetch('/api/orders', {
      method: 'POST',
      body: {
        service_id: props.service.id,
        client_name: clientName.value,
        client_email: clientEmail.value,
        client_phone: clientPhone.value,
        details: { customFields: serviceDetailsInput.value }, // Placeholder
        total_amount_kes: props.service.price_kes,
      },
    })
    orderId.value = response.id
    depositAmount.value = response.deposit_amount_kes
    nextStep() // Move to review step
  }
  catch (e: any) {
    orderCreationError.value = e.statusMessage || 'Failed to create order.'
    console.error('Order creation error:', e)
  }
  finally {
    isOrderCreating.value = false
  }
}

async function initiatePayment() {
  if (!orderId.value) {
    paymentInitiationError.value = 'Order not created yet.'
    return
  }
  if (!mpesaPhoneNumber.value) {
    paymentInitiationError.value = 'M-Pesa phone number is required.'
    return
  }

  isPaymentInitiating.value = true
  paymentInitiationError.value = null

  try {
    const response = await $fetch(`/api/orders/${orderId.value}/initiate-payment`, {
      method: 'POST',
      body: {
        phone_number: mpesaPhoneNumber.value,
      },
    })
    paymentInitiated.value = true
    checkoutRequestID.value = response.checkoutRequestID || null
    nextStep() // Move to confirmation step
  }
  catch (e: any) {
    paymentInitiationError.value = e.statusMessage || 'Failed to initiate payment.'
    console.error('Payment initiation error:', e)
  }
  finally {
    isPaymentInitiating.value = false
  }
}

// Simulate payment confirmation via webhook (for demonstration)
function simulatePaymentConfirmation() {
  setTimeout(() => {
    // eslint-disable-next-line no-console
    console.log(`Simulating payment confirmation for order ${orderId.value}`)
    // In a real app, this would be triggered by a webhook
    // For now, we manually advance to confirmation
    if (currentStep.value === 3 && paymentInitiated.value) {
      // You might want to update order status here
      // For now, just show the confirmation
      currentStep.value = 4
    }
  }, 5000) // Simulate 5 seconds for payment processing
}

watch(paymentInitiated, (newValue) => {
  if (newValue) {
    simulatePaymentConfirmation()
  }
})

defineExpose({
  open,
  close,
})
</script>

<template>
  <div v-if="isOpen" class="bg-gray-900 bg-opacity-50 flex items-center inset-0 justify-center fixed z-50 overflow-y-auto">
    <div class="mx-auto p-6 rounded-lg bg-white max-w-lg w-full shadow-xl relative">
      <h3 class="text-lg text-gray-900 leading-6 font-medium">
        Place Your Order - <span class="text-indigo-600">{{ props.service?.name }}</span> (Step {{ currentStep }} of {{ totalSteps }})
      </h3>
      <div class="mt-4">
        <!-- Step 1: Order Details Form -->
        <div v-if="currentStep === 1">
          <form class="space-y-4" @submit.prevent="createOrder">
            <div>
              <label for="client-name" class="text-sm text-gray-700 font-medium block">Your Name</label>
              <input id="client-name" v-model="clientName" type="text" required class="mt-1 border-gray-300 rounded-md w-full block shadow-sm">
            </div>
            <div>
              <label for="client-email" class="text-sm text-gray-700 font-medium block">Your Email</label>
              <input id="client-email" v-model="clientEmail" type="email" required class="mt-1 border-gray-300 rounded-md w-full block shadow-sm">
            </div>
            <div>
              <label for="client-phone" class="text-sm text-gray-700 font-medium block">Your Phone</label>
              <input id="client-phone" v-model="clientPhone" type="tel" required class="mt-1 border-gray-300 rounded-md w-full block shadow-sm">
            </div>
            <div>
              <label for="service-details" class="text-sm text-gray-700 font-medium block">Project Details (e.g., specific requirements)</label>
              <textarea id="service-details" v-model="serviceDetailsInput" rows="4" class="mt-1 border-gray-300 rounded-md w-full block shadow-sm" />
            </div>
            <!-- TODO: Add attachments input -->
            <div v-if="orderCreationError" class="text-sm text-red-500">
              {{ orderCreationError }}
            </div>
            <div class="mt-4 flex justify-end">
              <button
                type="submit"
                :disabled="isOrderCreating"
                class="text-sm text-white font-medium px-4 py-2 border border-transparent rounded-md bg-indigo-600 inline-flex justify-center hover:bg-indigo-700"
              >
                {{ isOrderCreating ? 'Creating Order...' : 'Proceed to Review' }}
              </button>
            </div>
          </form>
        </div>

        <!-- Step 2: Review Summary & Terms -->
        <div v-else-if="currentStep === 2">
          <h4 class="text-xl text-gray-900 font-semibold">
            Order Summary
          </h4>
          <dl class="text-gray-600 mt-4 space-y-2">
            <div>
              <dt class="font-medium inline">
                Service:
              </dt>
              <dd class="ml-2 inline">
                {{ props.service?.name }}
              </dd>
            </div>
            <div>
              <dt class="font-medium inline">
                Client Name:
              </dt>
              <dd class="ml-2 inline">
                {{ clientName }}
              </dd>
            </div>
            <div>
              <dt class="font-medium inline">
                Client Email:
              </dt>
              <dd class="ml-2 inline">
                {{ clientEmail }}
              </dd>
            </div>
            <div>
              <dt class="font-medium inline">
                Client Phone:
              </dt>
              <dd class="ml-2 inline">
                {{ clientPhone }}
              </dd>
            </div>
            <div v-if="serviceDetailsInput">
              <dt class="font-medium inline">
                Project Details:
              </dt>
              <dd class="ml-2 inline">
                {{ serviceDetailsInput }}
              </dd>
            </div>
            <div>
              <dt class="font-medium inline">
                Total Amount:
              </dt>
              <dd class="ml-2 inline">
                KES {{ props.service?.price_kes.toLocaleString() }}
              </dd>
            </div>
            <div>
              <dt class="text-indigo-600 font-medium inline">
                Deposit Due:
              </dt>
              <dd class="text-indigo-600 font-bold ml-2 inline">
                KES {{ depositAmount?.toLocaleString() }} (50%)
              </dd>
            </div>
          </dl>

          <div class="mt-6">
            <input id="accept-terms" v-model="acceptTerms" type="checkbox" class="text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
            <label for="accept-terms" class="text-sm text-gray-700 ml-2">
              I accept the <a href="#" class="text-indigo-600 hover:underline">contract terms</a>.
            </label>
          </div>

          <div class="mt-4 flex justify-between">
            <button
              type="button"
              class="text-sm text-gray-700 font-medium px-4 py-2 border border-gray-300 rounded-md bg-white inline-flex justify-center hover:bg-gray-50"
              @click="prevStep"
            >
              Previous
            </button>
            <button
              type="button"
              :disabled="!acceptTerms"
              class="text-sm text-white font-medium px-4 py-2 border border-transparent rounded-md bg-indigo-600 inline-flex justify-center hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              @click="nextStep"
            >
              Proceed to Payment
            </button>
          </div>
        </div>

        <!-- Step 3: Payment -->
        <div v-else-if="currentStep === 3">
          <h4 class="text-xl text-gray-900 font-semibold">
            Payment Details
          </h4>
          <p class="text-gray-600 mt-2">
            A 50% deposit of <span class="font-bold">KES {{ depositAmount?.toLocaleString() }}</span> is required to proceed.
          </p>

          <div class="mt-4 space-y-4">
            <div>
              <label for="mpesa-phone" class="text-sm text-gray-700 font-medium block">M-Pesa Phone Number (+254xxxxxxxxx)</label>
              <input id="mpesa-phone" v-model="mpesaPhoneNumber" type="tel" placeholder="+254712345678" required class="mt-1 border-gray-300 rounded-md w-full block shadow-sm">
            </div>
            <p class="text-sm text-gray-500">
              Flutterwave is available as a fallback option.
            </p>
          </div>

          <div v-if="paymentInitiationError" class="text-sm text-red-500 mt-2">
            {{ paymentInitiationError }}
          </div>

          <div class="mt-4 flex justify-between">
            <button
              type="button"
              class="text-sm text-gray-700 font-medium px-4 py-2 border border-gray-300 rounded-md bg-white inline-flex justify-center hover:bg-gray-50"
              @click="prevStep"
            >
              Previous
            </button>
            <button
              type="button"
              :disabled="isPaymentInitiating || !mpesaPhoneNumber"
              class="text-sm text-white font-medium px-4 py-2 border border-transparent rounded-md bg-green-600 inline-flex justify-center hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              @click="initiatePayment"
            >
              {{ isPaymentInitiating ? 'Initiating Payment...' : `Pay KES ${depositAmount?.toLocaleString()} Deposit` }}
            </button>
          </div>
        </div>

        <!-- Step 4: Confirmation -->
        <div v-else-if="currentStep === 4">
          <h4 class="text-xl text-gray-900 font-semibold">
            Order Confirmation
          </h4>
          <div v-if="paymentInitiated" class="mt-4 text-center">
            <p class="text-lg text-green-600 font-bold">
              Payment Initiated!
            </p>
            <p class="text-gray-700 mt-2">
              Please complete the M-Pesa STK push on your phone.
            </p>
            <p class="text-sm text-gray-500">
              Waiting for payment confirmation...
            </p>
            <p v-if="checkoutRequestID" class="text-xs text-gray-400 mt-1">
              Checkout Request ID: {{ checkoutRequestID }}
            </p>
            <!-- In a real app, this would update based on webhook -->
            <div class="mt-6">
              <button
                type="button"
                class="text-sm text-white font-medium px-4 py-2 border border-transparent rounded-md bg-indigo-600 inline-flex justify-center focus:outline-none hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                @click="close"
              >
                Close
              </button>
            </div>
          </div>
          <div v-else class="mt-4 text-center">
            <p class="text-lg text-yellow-600 font-bold">
              Payment Pending!
            </p>
            <p class="text-gray-700 mt-2">
              Your order is created, but payment is not yet confirmed.
            </p>
            <div class="mt-6">
              <button
                type="button"
                class="text-sm text-white font-medium px-4 py-2 border border-transparent rounded-md bg-indigo-600 inline-flex justify-center focus:outline-none hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                @click="close"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
