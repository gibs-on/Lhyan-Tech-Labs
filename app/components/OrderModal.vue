<script setup lang="ts">
import type { CryptoWallet } from '~/config/payment.config'
import type { LocalService } from '~/config/services.data'
import { computed, ref, watch } from 'vue'
import {
  bankConfig,

  cryptoWallets,
  DEPOSIT_PERCENTAGE,
  mpesaConfig,
  paymentMethods,
} from '~/config/payment.config'

const props = defineProps<{
  service: LocalService | any | null
}>()

const isOpen = ref(false)
// Steps: 1: Requirements & Info, 2: Review & Scope, 3: Payment Options, 4: Enter Ref & Receipt Email, 5: Confirmation / Receipt
const currentStep = ref(1)
const totalSteps = 4

// Form fields
const clientName = ref('')
const clientEmail = ref('')
const clientPhone = ref('')
const receiptEmail = ref('')
const projectDetails = ref('')
const acceptTerms = ref(false)

// Payment selection
const selectedPaymentMethod = ref<'mpesa' | 'crypto' | 'bank'>('mpesa')
const selectedCryptoId = ref('usdt-trc20')
const paymentReferenceCode = ref('')
const copySuccessMessage = ref<string | null>(null)

// Submission state
const isSubmitting = ref(false)
const submissionError = ref<string | null>(null)
const receiptData = ref<any | null>(null)
const customService = ref<any>(null)
const activeService = computed(() => customService.value || props.service)

const depositAmount = computed(() => {
  if (!activeService.value?.price_kes)
    return 0
  return Math.round(activeService.value.price_kes * DEPOSIT_PERCENTAGE)
})

const selectedCrypto = computed<CryptoWallet>(() => {
  return cryptoWallets.find(w => w.id === selectedCryptoId.value) || cryptoWallets[0]!
})

function open(customServiceData?: any, initialDetails?: string) {
  isOpen.value = true
  currentStep.value = 1
  resetForm()
  if (customServiceData) {
    customService.value = customServiceData
  }
  if (initialDetails) {
    projectDetails.value = initialDetails
  }
}

function close() {
  isOpen.value = false
  customService.value = null
  resetForm()
}

function resetForm() {
  clientName.value = ''
  clientEmail.value = ''
  clientPhone.value = ''
  receiptEmail.value = ''
  projectDetails.value = ''
  acceptTerms.value = false
  selectedPaymentMethod.value = 'mpesa'
  selectedCryptoId.value = 'usdt-trc20'
  paymentReferenceCode.value = ''
  submissionError.value = null
  isSubmitting.value = false
  receiptData.value = null
  copySuccessMessage.value = null
}

function nextStep() {
  submissionError.value = null
  if (currentStep.value === 1) {
    if (!clientName.value.trim() || !clientEmail.value.trim() || !clientPhone.value.trim()) {
      submissionError.value = 'Please fill in your name, email, and phone number to continue.'
      return
    }
    if (!receiptEmail.value) {
      receiptEmail.value = clientEmail.value
    }
  }
  if (currentStep.value === 2) {
    if (!acceptTerms.value) {
      submissionError.value = 'Please accept the milestone terms to proceed to payment.'
      return
    }
  }
  if (currentStep.value < totalSteps) {
    currentStep.value++
  }
}

function prevStep() {
  submissionError.value = null
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

async function copyToClipboard(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text)
    copySuccessMessage.value = `✓ Copied ${label} to clipboard!`
    setTimeout(() => {
      copySuccessMessage.value = null
    }, 3000)
  }
  catch (err) {
    console.error('Clipboard copy failed:', err)
  }
}

async function submitPaymentConfirmation() {
  if (!paymentReferenceCode.value.trim()) {
    submissionError.value = 'Please enter your payment reference code or transaction ID.'
    return
  }
  if (!receiptEmail.value.trim()) {
    submissionError.value = 'Please enter an email address to receive your confirmation receipt.'
    return
  }

  isSubmitting.value = true
  submissionError.value = null

  try {
    const payload = {
      service_name: activeService.value?.name || 'Software Development Service',
      service_slug: activeService.value?.slug || 'custom-service',
      client_name: clientName.value,
      client_email: clientEmail.value,
      client_phone: clientPhone.value,
      receipt_email: receiptEmail.value,
      payment_method: selectedPaymentMethod.value,
      payment_reference: paymentReferenceCode.value.trim(),
      total_amount_kes: activeService.value?.price_kes || 0,
      deposit_amount_kes: depositAmount.value,
      project_details: projectDetails.value,
    }

    const response = await $fetch('/api/orders/confirm-payment', {
      method: 'POST',
      body: payload,
    })

    receiptData.value = response
    currentStep.value = 5 // Confirmation step
  }
  catch (err: any) {
    submissionError.value = err?.data?.statusMessage || err?.statusMessage || 'Failed to submit payment confirmation. Please try again.'
  }
  finally {
    isSubmitting.value = false
  }
}

function printReceipt() {
  window.print()
}

defineExpose({
  open,
  close,
})
</script>

<template>
  <div v-if="isOpen" class="p-3 bg-slate-950/80 flex items-center inset-0 justify-center fixed z-50 overflow-y-auto backdrop-blur-md lg:p-8 sm:p-6">
    <!-- Large, Custom-Styled Modal Container matching the Lhyan Tech Card design -->
    <div class="border-2 border-white/60 rounded-[32px] bg-white flex flex-col max-h-[92vh] max-w-4xl w-full shadow-2xl relative overflow-hidden sm:rounded-[40px]">
      <!-- Modal Header matching Hero gradient & typography -->
      <div class="text-white px-6 py-6 border-b border-white/10 flex items-center justify-between from-slate-900 to-[#0099cc] via-slate-800 bg-gradient-to-r sm:px-10">
        <div class="space-y-1">
          <div class="flex gap-2 items-center">
            <span class="rounded-full bg-cyan-400 h-3 w-3 inline-block animate-pulse" />
            <span class="text-xs text-cyan-200 tracking-widest font-extrabold uppercase sm:text-sm">Service Checkout</span>
          </div>
          <h3 class="text-2xl text-white tracking-tight font-black sm:text-3xl">
            {{ activeService?.name || 'Order Service' }}
          </h3>
        </div>

        <button
          type="button"
          aria-label="Close Order Modal"
          class="text-lg text-gray-300 font-bold p-2.5 rounded-full transition hover:text-white hover:bg-white/15"
          @click="close"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Step Progress Bar (Steps 1 to 4) with Large Visible Typography -->
      <div v-if="currentStep <= 4" class="px-6 py-4 border-b border-slate-200 bg-slate-50 sm:px-10">
        <div class="text-xs text-gray-500 font-bold mb-2.5 text-center gap-2 grid grid-cols-4 sm:text-sm sm:text-left sm:gap-4">
          <span :class="currentStep >= 1 ? 'text-[#0099cc] font-black' : ''">1. Your Details</span>
          <span :class="currentStep >= 2 ? 'text-[#0099cc] font-black' : ''">2. Scope & Review</span>
          <span :class="currentStep >= 3 ? 'text-[#0099cc] font-black' : ''">3. Pay Deposit</span>
          <span :class="currentStep >= 4 ? 'text-[#0099cc] font-black' : ''">4. Confirmation</span>
        </div>
        <div class="rounded-full bg-slate-200 h-2 w-full overflow-hidden">
          <div
            class="rounded-full bg-[#0099cc] h-full transition-all duration-300"
            :style="{ width: `${(currentStep / totalSteps) * 100}%` }"
          />
        </div>
      </div>

      <!-- Modal Body with Large Form Inputs & Clear Layout -->
      <div class="text-slate-800 p-6 flex-1 overflow-y-auto space-y-7 sm:p-10">
        <!-- Error Alert -->
        <div v-if="submissionError" class="text-sm text-rose-700 font-semibold p-4 border-2 border-rose-200 rounded-2xl bg-rose-50 flex gap-3 items-start sm:text-base sm:p-5">
          <svg class="text-rose-500 shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>{{ submissionError }}</div>
        </div>

        <!-- Copy Success Notification -->
        <div v-if="copySuccessMessage" class="text-sm text-emerald-800 font-bold p-4 border-2 border-emerald-200 rounded-2xl bg-emerald-50 flex gap-2.5 shadow-sm items-center sm:text-base">
          <svg class="text-emerald-600 shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
          </svg>
          {{ copySuccessMessage }}
        </div>

        <!-- STEP 1: Project Details & Client Contact Info -->
        <div v-if="currentStep === 1" class="space-y-6">
          <!-- Package Overview Card -->
          <div class="p-5 border-2 border-[#b5e5ec] rounded-2xl flex flex-col gap-4 items-start justify-between from-[#eaf7f9] to-[#d3f0f4] bg-gradient-to-br sm:p-6 sm:flex-row sm:items-center">
            <div>
              <span class="text-xs text-[#0099cc] tracking-wider font-extrabold block uppercase sm:text-sm">Selected Service Package</span>
              <h4 class="text-2xl text-slate-900 font-black mt-0.5 sm:text-3xl">
                {{ activeService?.name }}
              </h4>
              <p class="text-xs text-slate-600 mt-1 max-w-lg sm:text-sm">
                {{ activeService?.description }}
              </p>
            </div>
            <div class="px-4 py-2.5 border border-white/60 rounded-xl bg-white/80 shrink-0 sm:text-right">
              <span class="text-xs text-slate-500 tracking-wider font-bold block uppercase">Package Total</span>
              <span class="text-2xl text-slate-900 font-black font-mono sm:text-3xl">KES {{ activeService?.price_kes?.toLocaleString() }}</span>
            </div>
          </div>

          <div class="gap-5 grid grid-cols-1 sm:grid-cols-2">
            <div>
              <label for="client-name" class="text-sm text-slate-900 font-bold mb-2 block sm:text-base">
                Your Full Name <span class="text-rose-500">*</span>
              </label>
              <input
                id="client-name"
                v-model="clientName"
                type="text"
                required
                placeholder="e.g. Alex Kimani"
                class="text-base text-slate-900 font-medium px-5 py-3.5 outline-none border-2 border-slate-200 rounded-xl w-full transition focus:border-[#0099cc] focus:ring-4 focus:ring-[#0099cc]/15"
              >
            </div>
            <div>
              <label for="client-phone" class="text-sm text-slate-900 font-bold mb-2 block sm:text-base">
                Phone / WhatsApp <span class="text-rose-500">*</span>
              </label>
              <input
                id="client-phone"
                v-model="clientPhone"
                type="tel"
                required
                placeholder="e.g. +254 712 345 678"
                class="text-base text-slate-900 font-medium px-5 py-3.5 outline-none border-2 border-slate-200 rounded-xl w-full transition focus:border-[#0099cc] focus:ring-4 focus:ring-[#0099cc]/15"
              >
            </div>
          </div>

          <div>
            <label for="client-email" class="text-sm text-slate-900 font-bold mb-2 block sm:text-base">
              Your Email Address <span class="text-rose-500">*</span>
            </label>
            <input
              id="client-email"
              v-model="clientEmail"
              type="email"
              required
              placeholder="e.g. alex@example.com"
              class="text-base text-slate-900 font-medium px-5 py-3.5 outline-none border-2 border-slate-200 rounded-xl w-full transition focus:border-[#0099cc] focus:ring-4 focus:ring-[#0099cc]/15"
            >
          </div>

          <div>
            <label for="project-details" class="text-sm text-slate-900 font-bold mb-2 block sm:text-base">
              Project Requirements & Notes (Optional)
            </label>
            <textarea
              id="project-details"
              v-model="projectDetails"
              rows="3"
              placeholder="Tell us about your project, target audience, specific features, or timeline preferences..."
              class="text-base text-slate-900 font-medium px-5 py-3.5 outline-none border-2 border-slate-200 rounded-xl w-full resize-none transition focus:border-[#0099cc] focus:ring-4 focus:ring-[#0099cc]/15"
            />
          </div>
        </div>

        <!-- STEP 2: Review Order, Deliverables & Deposit -->
        <div v-else-if="currentStep === 2" class="space-y-6">
          <div class="p-6 border-2 border-slate-200 rounded-2xl bg-slate-50 sm:p-7">
            <h4 class="text-xs text-slate-500 tracking-wider font-extrabold mb-4 uppercase sm:text-sm">
              Order Summary & Scope
            </h4>
            <dl class="text-sm space-y-3.5 sm:text-base">
              <div class="py-2 border-b border-slate-200 flex justify-between">
                <dt class="text-slate-600 font-medium">
                  Selected Package
                </dt>
                <dd class="text-slate-900 font-extrabold">
                  {{ activeService?.name }}
                </dd>
              </div>
              <div class="py-2 border-b border-slate-200 flex justify-between">
                <dt class="text-slate-600 font-medium">
                  Client Name
                </dt>
                <dd class="text-slate-900 font-semibold">
                  {{ clientName }}
                </dd>
              </div>
              <div class="py-2 border-b border-slate-200 flex justify-between">
                <dt class="text-slate-600 font-medium">
                  Contact Details
                </dt>
                <dd class="text-slate-900 font-semibold">
                  {{ clientEmail }} • {{ clientPhone }}
                </dd>
              </div>
              <div class="py-2 border-b border-slate-200 flex justify-between">
                <dt class="text-slate-600 font-medium">
                  Estimated Delivery
                </dt>
                <dd class="text-slate-900 font-semibold">
                  {{ activeService?.duration_days || '5–14' }} business days
                </dd>
              </div>
              <div class="py-2 border-b border-slate-200 flex justify-between">
                <dt class="text-slate-600 font-medium">
                  Total Package Value
                </dt>
                <dd class="text-lg text-slate-900 font-black font-mono">
                  KES {{ activeService?.price_kes?.toLocaleString() }}
                </dd>
              </div>
              <div class="mt-3 px-6 py-3.5 border-2 border-[#b5e5ec] rounded-xl bg-[#eaf7f9] flex justify-between -mx-6 sm:px-7 sm:-mx-7">
                <dt class="text-base text-slate-900 font-black sm:text-lg">
                  Initial Kickoff Deposit (50%)
                </dt>
                <dd class="text-xl text-[#0099cc] font-black font-mono sm:text-2xl">
                  KES {{ depositAmount.toLocaleString() }}
                </dd>
              </div>
            </dl>
          </div>

          <!-- Included Deliverables Checklist -->
          <div v-if="activeService?.deliverables?.length" class="space-y-3">
            <h5 class="text-xs text-slate-500 tracking-wider font-extrabold uppercase sm:text-sm">
              Deliverables Included in this Package:
            </h5>
            <div class="gap-3 grid grid-cols-1 sm:grid-cols-2">
              <div
                v-for="(item, idx) in activeService.deliverables"
                :key="idx"
                class="text-sm text-slate-800 font-semibold p-3.5 border border-slate-200 rounded-xl bg-slate-50 flex gap-3 items-center"
              >
                <span class="text-xs text-emerald-700 font-black rounded-full bg-emerald-100 flex shrink-0 h-6 w-6 items-center justify-center">
                  ✓
                </span>
                <span>{{ item }}</span>
              </div>
            </div>
          </div>

          <!-- Terms Checkbox -->
          <div class="pt-3">
            <label class="p-4 border border-slate-200 rounded-xl bg-slate-50 flex gap-3.5 cursor-pointer select-none transition items-start hover:bg-slate-100">
              <input
                v-model="acceptTerms"
                type="checkbox"
                class="text-[#0099cc] mt-1 border-slate-300 rounded h-5 w-5 focus:ring-[#0099cc]"
              >
              <span class="text-sm text-slate-700 leading-relaxed font-medium">
                I accept the project scope and agree to pay the <strong class="text-slate-900">50% milestone deposit</strong> to initiate work. The remaining 50% balance will be payable upon final testing, review, and handover.
              </span>
            </label>
          </div>
        </div>

        <!-- STEP 3: Payment Options & Information -->
        <div v-else-if="currentStep === 3" class="space-y-6">
          <div class="p-6 py-2 text-center border-2 border-[#b5e5ec] rounded-2xl from-[#eaf7f9] to-[#d3f0f4] bg-gradient-to-br">
            <span class="text-xs text-[#0099cc] tracking-widest font-extrabold block uppercase sm:text-sm">Required Milestone Deposit (50%)</span>
            <div class="text-4xl text-slate-900 font-black font-mono mt-1 sm:text-5xl">
              KES {{ depositAmount.toLocaleString() }}
            </div>
            <p class="text-sm text-slate-600 font-medium mt-1">
              Select your preferred payment option below to transfer your deposit.
            </p>
          </div>

          <!-- Large Payment Method Selector Tabs -->
          <div class="p-1.5 border border-slate-200 rounded-2xl bg-slate-100 gap-3 grid grid-cols-3">
            <button
              v-for="method in paymentMethods"
              :key="method.id"
              type="button"
              class="text-sm font-bold px-4 py-3.5 rounded-xl flex flex-col gap-1.5 transition items-center sm:text-base"
              :class="selectedPaymentMethod === method.id
                ? 'bg-white text-[#0099cc] shadow-md border-2 border-[#0099cc]'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'"
              @click="selectedPaymentMethod = method.id as any"
            >
              <span class="text-2xl">{{ method.icon }}</span>
              <span>{{ method.label.split(' ')[0] }}</span>
            </button>
          </div>

          <!-- METHOD 1: M-Pesa Buy Goods / Till Number -->
          <div v-if="selectedPaymentMethod === 'mpesa'" class="p-6 border-2 border-emerald-200 rounded-2xl bg-emerald-50/70 space-y-5 sm:p-7">
            <div class="flex items-center justify-between">
              <div class="flex gap-3 items-center">
                <span class="text-3xl">📱</span>
                <div>
                  <h4 class="text-lg text-slate-900 font-extrabold sm:text-xl">
                    M-Pesa Buy Goods Till
                  </h4>
                  <div class="text-sm text-emerald-800 font-bold">
                    {{ mpesaConfig.storeName }}
                  </div>
                </div>
              </div>
              <span class="text-xs text-emerald-900 font-black px-3 py-1 rounded-lg bg-emerald-200 sm:text-sm">Instant Verification</span>
            </div>

            <!-- Large Till Number Display Box -->
            <div class="p-6 border-2 border-emerald-300 rounded-2xl bg-white flex flex-col gap-4 shadow-sm items-center justify-between sm:flex-row">
              <div class="text-center sm:text-left">
                <span class="text-xs text-slate-500 tracking-wider font-bold block uppercase sm:text-sm">Till Number (Buy Goods)</span>
                <span class="text-4xl text-emerald-700 tracking-widest font-black font-mono mt-1 block sm:text-5xl">{{ mpesaConfig.tillNumber }}</span>
              </div>
              <button
                type="button"
                class="text-sm text-white font-bold px-6 py-3.5 rounded-xl bg-emerald-600 flex gap-2 w-full shadow-md transition items-center justify-center hover:bg-emerald-700 sm:w-auto"
                @click="copyToClipboard(mpesaConfig.tillNumber, 'Till Number')"
              >
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Till Number
              </button>
            </div>

            <!-- Step by step instructions -->
            <div class="text-sm text-slate-700 p-4 border border-emerald-200 rounded-xl bg-white/70 space-y-2">
              <div class="text-base text-slate-900 font-bold mb-1">
                M-Pesa Payment Instructions:
              </div>
              <ol class="text-slate-700 leading-relaxed font-medium list-decimal list-inside space-y-1.5">
                <li v-for="(inst, i) in mpesaConfig.instructions" :key="i">
                  {{ inst }}
                </li>
              </ol>
            </div>
          </div>

          <!-- METHOD 2: Crypto Wallet (USDT / BTC / ETH / SOL) -->
          <div v-else-if="selectedPaymentMethod === 'crypto'" class="p-6 border-2 border-slate-200 rounded-2xl bg-slate-50 space-y-5 sm:p-7">
            <div class="flex items-center justify-between">
              <div class="flex gap-3 items-center">
                <span class="text-3xl">🪙</span>
                <div>
                  <h4 class="text-lg text-slate-900 font-extrabold sm:text-xl">
                    Crypto Wallet Transfer
                  </h4>
                  <div class="text-sm text-slate-500 font-medium">
                    Send equivalent amount in USDT, Bitcoin, or Ethereum
                  </div>
                </div>
              </div>
            </div>

            <!-- Crypto Token Pills -->
            <div class="flex flex-wrap gap-2.5">
              <button
                v-for="wallet in cryptoWallets"
                :key="wallet.id"
                type="button"
                class="text-sm font-bold px-4 py-2 border-2 rounded-xl flex gap-2 transition items-center"
                :class="selectedCryptoId === wallet.id
                  ? 'bg-[#0099cc] text-white border-[#0099cc] shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'"
                @click="selectedCryptoId = wallet.id"
              >
                <span>{{ wallet.icon }}</span>
                <span>{{ wallet.label }}</span>
              </button>
            </div>

            <!-- Wallet Address Display Box -->
            <div class="p-6 border-2 border-slate-300 rounded-2xl bg-white shadow-sm space-y-3">
              <div class="text-sm font-semibold flex items-center justify-between">
                <span class="text-slate-600">Network: <strong class="text-[#0099cc] font-bold">{{ selectedCrypto.network }}</strong></span>
                <span class="text-xs text-amber-700 font-bold px-2 py-1 rounded bg-amber-50">Send only via {{ selectedCrypto.network }}</span>
              </div>
              <div class="text-sm text-slate-900 font-bold font-mono p-3.5 border border-slate-200 rounded-xl bg-slate-50 select-all break-all sm:text-base">
                {{ selectedCrypto.address }}
              </div>
              <button
                type="button"
                class="text-sm text-white font-bold py-3.5 rounded-xl bg-[#0099cc] flex gap-2 w-full shadow-md transition items-center justify-center sm:text-base hover:bg-[#0088b8]"
                @click="copyToClipboard(selectedCrypto.address, `${selectedCrypto.label} wallet address`)"
              >
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy {{ selectedCrypto.label }} Address
              </button>
            </div>
          </div>

          <!-- METHOD 3: Bank Transfer -->
          <div v-else class="p-6 border-2 border-slate-200 rounded-2xl bg-slate-50 space-y-5 sm:p-7">
            <div class="flex gap-3 items-center">
              <span class="text-3xl">🏦</span>
              <div>
                <h4 class="text-lg text-slate-900 font-extrabold sm:text-xl">
                  Direct Bank Wire / Card
                </h4>
                <div class="text-sm text-slate-500 font-medium">
                  Bank transfers clear within 1 business day
                </div>
              </div>
            </div>

            <div class="text-sm text-slate-700 p-5 border-2 border-slate-200 rounded-2xl bg-white shadow-sm space-y-3 sm:text-base sm:p-6">
              <div class="py-2 border-b border-slate-100 flex justify-between">
                <span class="text-slate-500 font-medium">Bank Name</span>
                <span class="text-slate-900 font-extrabold">{{ bankConfig.bankName }}</span>
              </div>
              <div class="py-2 border-b border-slate-100 flex justify-between">
                <span class="text-slate-500 font-medium">Account Name</span>
                <span class="text-slate-900 font-extrabold">{{ bankConfig.accountName }}</span>
              </div>
              <div class="py-2 border-b border-slate-100 flex justify-between">
                <span class="text-slate-500 font-medium">Account Number</span>
                <span class="text-lg text-slate-900 font-black font-mono">{{ bankConfig.accountNumber }}</span>
              </div>
              <div class="py-2 flex justify-between">
                <span class="text-slate-500 font-medium">SWIFT Code</span>
                <span class="text-slate-900 font-black font-mono">{{ bankConfig.swiftCode }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- STEP 4: Enter Reference Code & Attach Receipt Email -->
        <div v-else-if="currentStep === 4" class="space-y-6">
          <div class="p-5 border-2 border-[#b5e5ec] rounded-2xl from-[#eaf7f9] to-[#d3f0f4] bg-gradient-to-br sm:p-6">
            <span class="text-xs text-[#0099cc] tracking-wide font-extrabold block uppercase sm:text-sm">Final Step</span>
            <h4 class="text-xl text-slate-900 font-black mt-1 sm:text-2xl">
              Submit Your Payment Reference
            </h4>
            <p class="text-sm text-slate-700 font-medium mt-1 sm:text-base">
              After sending the deposit via M-Pesa or Crypto, paste the transaction code below. We will instantly issue your official receipt and project ticket.
            </p>
          </div>

          <div>
            <label for="payment-ref" class="text-sm text-slate-900 font-bold mb-2 block sm:text-base">
              Payment Reference Code / M-Pesa Code / Tx Hash <span class="text-rose-500">*</span>
            </label>
            <input
              id="payment-ref"
              v-model="paymentReferenceCode"
              type="text"
              required
              placeholder="e.g. SJK7Y8Z2RW (M-Pesa SMS Code) or Crypto Tx Hash"
              class="text-base text-slate-900 font-bold font-mono px-5 py-3.5 outline-none border-2 border-slate-200 rounded-xl w-full transition sm:text-lg focus:border-[#0099cc] focus:ring-4 focus:ring-[#0099cc]/15"
            >
            <p class="text-xs text-slate-500 mt-1.5 sm:text-sm">
              You can find this in your Safaricom SMS or crypto wallet transaction history.
            </p>
          </div>

          <div>
            <label for="receipt-email" class="text-sm text-slate-900 font-bold mb-2 block sm:text-base">
              Email to Receive Official Invoice & Receipt <span class="text-rose-500">*</span>
            </label>
            <input
              id="receipt-email"
              v-model="receiptEmail"
              type="email"
              required
              placeholder="e.g. alex@example.com"
              class="text-base text-slate-900 font-medium px-5 py-3.5 outline-none border-2 border-slate-200 rounded-xl w-full transition focus:border-[#0099cc] focus:ring-4 focus:ring-[#0099cc]/15"
            >
          </div>

          <div class="text-xs text-slate-700 font-medium p-4 border border-slate-200 rounded-2xl bg-slate-50 space-y-1.5 sm:text-sm sm:p-5">
            <div class="text-sm text-slate-900 font-bold sm:text-base">
              What happens next?
            </div>
            <p>1. Our engineering team receives your project details immediately.</p>
            <p>2. A verified receipt and kickoff documentation are sent to <strong>{{ receiptEmail || 'your email' }}</strong>.</p>
            <p>3. We will connect with you via WhatsApp/Email within 24 hours to schedule the kickoff call.</p>
          </div>
        </div>

        <!-- STEP 5: Instant Confirmation & Dispatched Receipt -->
        <div v-else-if="currentStep === 5 && receiptData" class="py-4 text-center space-y-6">
          <div class="text-4xl text-emerald-600 font-black mx-auto rounded-full bg-emerald-100 flex h-20 w-20 shadow-inner items-center justify-center">
            ✓
          </div>

          <div>
            <span class="text-xs text-emerald-600 tracking-widest font-extrabold block uppercase sm:text-sm">Payment Submitted Successfully</span>
            <h4 class="text-3xl text-slate-900 font-black mt-1 sm:text-4xl">
              Order Confirmed!
            </h4>
            <p class="text-sm text-slate-600 mt-1 sm:text-base">
              Your official receipt and onboarding package have been dispatched to <strong class="text-slate-900">{{ receiptData.receiptEmail }}</strong>.
            </p>
          </div>

          <!-- Printable Receipt Card -->
          <div id="receipt-card" class="text-sm mx-auto p-6 text-left border-2 border-slate-200 rounded-3xl bg-slate-50 max-w-2xl shadow-sm space-y-3.5 sm:text-base sm:p-8">
            <div class="pb-3 border-b-2 border-slate-200 flex items-center justify-between">
              <span class="text-lg text-slate-900 font-black">Lhyan Tech Labs Receipt</span>
              <span class="text-xs text-emerald-800 font-black font-mono px-3 py-1 rounded-lg bg-emerald-100 sm:text-sm">REF: {{ receiptData.orderReference }}</span>
            </div>
            <div class="py-1.5 border-b border-slate-200 flex justify-between">
              <span class="text-slate-500">Service</span>
              <span class="text-slate-900 font-bold">{{ receiptData.service }}</span>
            </div>
            <div class="py-1.5 border-b border-slate-200 flex justify-between">
              <span class="text-slate-500">Client</span>
              <span class="text-slate-900 font-semibold">{{ receiptData.clientName }}</span>
            </div>
            <div class="py-1.5 border-b border-slate-200 flex justify-between">
              <span class="text-slate-500">Payment Reference</span>
              <span class="text-base text-[#0099cc] font-black font-mono">{{ receiptData.paymentReference }}</span>
            </div>
            <div class="py-1.5 border-b border-slate-200 flex justify-between">
              <span class="text-slate-500">Payment Method</span>
              <span class="text-slate-900 font-bold uppercase">{{ receiptData.paymentMethod }}</span>
            </div>
            <div class="px-4 py-2 border-b border-slate-200 rounded-xl bg-[#eaf7f9] flex justify-between -mx-4">
              <span class="text-slate-900 font-bold">Milestone Deposit Paid</span>
              <span class="text-lg text-emerald-700 font-black font-mono">KES {{ receiptData.depositAmount?.toLocaleString() }}</span>
            </div>
            <div class="py-1 flex justify-between">
              <span class="text-slate-500">Total Contract Value</span>
              <span class="text-slate-900 font-black font-mono">KES {{ receiptData.totalAmount?.toLocaleString() }}</span>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="mx-auto pt-4 flex flex-col gap-4 max-w-2xl sm:flex-row">
            <button
              type="button"
              class="text-sm text-slate-800 font-bold px-6 py-3.5 border-2 border-slate-300 rounded-xl flex flex-1 gap-2 transition items-center justify-center sm:text-base hover:bg-slate-50"
              @click="printReceipt"
            >
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print / Save Receipt
            </button>
            <a
              href="https://wa.me/254712345678?text=Hello%20Lhyan%20Tech%20Labs%2C%20I%20have%20just%20placed%20an%20order"
              target="_blank"
              class="text-sm text-white font-bold px-6 py-3.5 rounded-xl bg-emerald-600 flex flex-1 gap-2 shadow-lg transition items-center justify-center sm:text-base hover:bg-emerald-700"
            >
              <span>💬</span>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <!-- Modal Footer Controls with Large, Clear Action Buttons -->
      <div class="px-6 py-5 border-t border-slate-200 bg-slate-50 flex items-center justify-between sm:px-10">
        <button
          v-if="currentStep > 1 && currentStep <= 4"
          type="button"
          class="text-sm text-slate-700 font-bold px-5 py-3 border-2 border-slate-300 rounded-xl transition hover:text-slate-900 hover:bg-white"
          @click="prevStep"
        >
          ← Back
        </button>
        <span v-else class="text-xs text-slate-400 font-bold sm:text-sm">Step {{ currentStep <= 4 ? currentStep : 4 }} of {{ totalSteps }}</span>

        <!-- Step 1 & 2 Next button -->
        <button
          v-if="currentStep < 3"
          type="button"
          class="text-sm text-white font-black px-8 py-3.5 rounded-xl bg-[#0099cc] flex gap-1.5 shadow-lg transition items-center sm:text-base hover:bg-[#0088b8]"
          @click="nextStep"
        >
          Continue to Review →
        </button>

        <!-- Step 3 (Payment Info) -> Move to Reference input -->
        <button
          v-else-if="currentStep === 3"
          type="button"
          class="text-sm text-white font-black px-8 py-3.5 rounded-xl bg-emerald-600 flex gap-1.5 shadow-lg transition items-center sm:text-base hover:bg-emerald-700"
          @click="nextStep"
        >
          I've Sent Payment / Submit Reference →
        </button>

        <!-- Step 4 (Confirm Submission) -->
        <button
          v-else-if="currentStep === 4"
          type="button"
          :disabled="isSubmitting || !paymentReferenceCode || !receiptEmail"
          class="text-sm text-white font-black px-8 py-3.5 rounded-xl bg-[#0099cc] flex gap-2 shadow-lg transition items-center sm:text-base hover:bg-[#0088b8] disabled:opacity-50 disabled:cursor-not-allowed"
          @click="submitPaymentConfirmation"
        >
          <span v-if="isSubmitting" class="border-2 border-white border-t-transparent rounded-full h-4 w-4 inline-block animate-spin" />
          <span>{{ isSubmitting ? 'Confirming...' : 'Submit & Receive Receipt' }}</span>
        </button>

        <!-- Step 5 Close button -->
        <button
          v-else-if="currentStep === 5"
          type="button"
          class="text-sm text-white font-black px-8 py-3.5 rounded-xl bg-slate-900 shadow-lg transition sm:text-base hover:bg-slate-800"
          @click="close"
        >
          Done / Close
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
@media print {
  body * {
    visibility: hidden;
  }
  #receipt-card,
  #receipt-card * {
    visibility: visible;
  }
  #receipt-card {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
  }
}
</style>
