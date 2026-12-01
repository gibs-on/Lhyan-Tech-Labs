<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import OrderModal from './OrderModal.vue'

// Currency rates (CBK approximate)
const USD_RATE = 130

const selectedCurrency = ref<'KES' | 'USD'>('KES')
const toastMessage = ref<string | null>(null)

// ─── Project Archetypes ─────────────────────────────────────────────────────
interface Archetype {
  id: string
  name: string
  subtitle: string
  basePriceKES: number
  baseDays: number
  icon: string
  description: string
  recommendedFor: string
  baseDeliverables: string[]
  popular?: boolean
}

const archetypes: Archetype[] = [
  // ── Budget-Friendly Tiers ──
  {
    id: 'landing_page',
    name: 'Landing Page / Single Page',
    subtitle: 'Professional Web Presence',
    basePriceKES: 15000,
    baseDays: 5,
    icon: '🏠',
    description: 'A clean, modern single-page website with contact info, WhatsApp link, and mobile-responsive design. Perfect for getting online fast.',
    recommendedFor: 'Freelancers, hustlers & personal brands',
    baseDeliverables: [
      'Single-page responsive website',
      'Contact section with phone & email',
      'WhatsApp chat button',
      'Mobile-optimized design',
      'Basic SEO setup',
      'Free hosting setup (1 year)',
    ],
  },
  {
    id: 'small_business',
    name: 'Small Business Website',
    subtitle: 'Multi-Page Professional Site',
    basePriceKES: 45000,
    baseDays: 10,
    icon: '🏪',
    description: 'A complete 5–8 page website with services showcase, about us, gallery, contact forms, Google Maps, and social links.',
    recommendedFor: 'Shops, salons, clinics & local SMEs',
    popular: true,
    baseDeliverables: [
      'Multi-page website (5–8 pages)',
      'Services/products showcase',
      'About us & team section',
      'Photo gallery / portfolio',
      'Contact form with email alerts',
      'Google Maps integration',
      'Social media links',
      'Free hosting setup (1 year)',
    ],
  },
  {
    id: 'basic_store',
    name: 'Basic Online Store',
    subtitle: 'Simple E-Commerce Setup',
    basePriceKES: 75000,
    baseDays: 14,
    icon: '🛍️',
    description: 'A simple but functional online store with product catalog, M-Pesa checkout, and order notifications via SMS/WhatsApp.',
    recommendedFor: 'Small retailers & online sellers',
    baseDeliverables: [
      'Product catalog (up to 50 products)',
      'Shopping cart & checkout',
      'M-Pesa payment integration',
      'Order SMS/WhatsApp notifications',
      'Basic inventory tracking',
      'Mobile-responsive storefront',
      'Admin panel for products & orders',
    ],
  },
  // ── Mid & Premium Tiers ──
  {
    id: 'wireframe_proto',
    name: 'UI/UX Blueprint & Prototype',
    subtitle: 'Design System & Interactive Mockup',
    basePriceKES: 35000,
    baseDays: 10,
    icon: '📐',
    description: 'Complete Figma wireframes, high-fidelity prototype, and design system tokens — before a single line of code.',
    recommendedFor: 'Fundraising pitch decks & UX validation',
    baseDeliverables: [
      'User flow diagrams & sitemap',
      'Lo-fi wireframes (all screens)',
      'Hi-fi interactive Figma prototype',
      'Design system tokens (colors, fonts, spacing)',
      'Handoff-ready developer specs',
    ],
  },
  {
    id: 'mvp',
    name: 'Rapid MVP Launch',
    subtitle: 'Speed-to-Market Core Build',
    basePriceKES: 120000,
    baseDays: 21,
    icon: '⚡',
    description: 'A focused, launch-ready product with core user flows, basic authentication, and cloud deployment to validate your idea.',
    recommendedFor: 'Startups & Founders validating a product',
    popular: true,
    baseDeliverables: [
      'Core feature implementation (3–5 screens)',
      'Basic user authentication',
      'Responsive mobile-first design',
      'Cloud deployment (staging + production)',
      'Source code repository handover',
    ],
  },
  {
    id: 'fullstack',
    name: 'Full-Scale Web Platform',
    subtitle: 'Production Web Application',
    basePriceKES: 280000,
    baseDays: 42,
    icon: '🌐',
    description: 'Scalable web solution with polished UI/UX, robust database architecture, admin panel, and automated pipelines.',
    recommendedFor: 'Growing businesses ready for automated scale',
    baseDeliverables: [
      'Full frontend (10–20+ pages/views)',
      'Backend API & database architecture',
      'Admin management panel',
      'Automated testing suite',
      'CI/CD pipeline & production deployment',
      'Post-launch support (2 weeks)',
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile App (iOS & Android)',
    subtitle: 'Cross-Platform Mobile Suite',
    basePriceKES: 350000,
    baseDays: 50,
    icon: '📱',
    description: 'Cross-platform mobile application with native-feel touch UX, offline caching, push notifications, and app store submission.',
    recommendedFor: 'Consumer apps & on-the-go field teams',
    baseDeliverables: [
      'Cross-platform build (Flutter / React Native)',
      'Native UX patterns (iOS + Android)',
      'Offline-first data caching',
      'Push notification integration',
      'App Store & Play Store submission',
      'Backend API & cloud infrastructure',
    ],
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & Marketplace',
    subtitle: 'Multi-Vendor Commerce Platform',
    basePriceKES: 380000,
    baseDays: 56,
    icon: '🛒',
    description: 'Full-featured online store or multi-vendor marketplace with inventory management, M-Pesa checkout, and order tracking.',
    recommendedFor: 'Retailers, SMEs & multi-vendor marketplaces',
    baseDeliverables: [
      'Product catalog & inventory management',
      'Shopping cart & checkout flow',
      'M-Pesa + card payment integration',
      'Order tracking & notifications',
      'Vendor/seller portal (marketplace)',
      'Admin dashboard with analytics',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Custom System',
    subtitle: 'Complex Systems & Portals',
    basePriceKES: 850000,
    baseDays: 75,
    icon: '🏢',
    description: 'High-availability enterprise architecture with multi-tenant permissions, API microservices, SLAs, and custom workflows.',
    recommendedFor: 'Established companies & multi-department teams',
    baseDeliverables: [
      'Multi-tenant architecture & RBAC',
      'Microservices API layer',
      'Complex workflow automation',
      'Enterprise-grade security & audit',
      'Load-tested infrastructure',
      'SLA-backed support agreement',
      'Technical documentation & training',
    ],
  },
]

const selectedArchetypeId = ref('small_business')

// ─── Platforms ──────────────────────────────────────────────────────────────
interface PlatformOption {
  id: string
  label: string
  priceKES: number
  days: number
  icon: string
  description: string
}

const platformOptions: PlatformOption[] = [
  { id: 'web', label: 'Responsive Web App', priceKES: 0, days: 0, icon: '💻', description: 'Desktop & mobile browser' },
  { id: 'pwa', label: 'Progressive Web App (PWA)', priceKES: 20000, days: 3, icon: '📲', description: 'Installable, works offline' },
  { id: 'mobile', label: 'iOS & Android (Flutter/RN)', priceKES: 55000, days: 8, icon: '📱', description: 'Native app store apps' },
  { id: 'desktop', label: 'Desktop App (Electron/Tauri)', priceKES: 40000, days: 5, icon: '🖥️', description: 'macOS & Windows' },
  { id: 'multi', label: 'Unified Web + Mobile Suite', priceKES: 85000, days: 12, icon: '🚀', description: 'Full cross-platform' },
]

const selectedPlatformId = ref('web')

// ─── Feature Add-ons ────────────────────────────────────────────────────────
type FeatureCategory = 'core' | 'payments' | 'intelligence' | 'infra' | 'extensions'

interface FeatureAddon {
  id: string
  label: string
  description: string
  priceKES: number
  days: number
  icon: string
  category: FeatureCategory
  popular?: boolean
}

const featureCategories: { id: FeatureCategory, label: string, icon: string }[] = [
  { id: 'core', label: 'Core & Security', icon: '🔒' },
  { id: 'payments', label: 'Payments & Commerce', icon: '💰' },
  { id: 'intelligence', label: 'Intelligence & Automation', icon: '🤖' },
  { id: 'infra', label: 'Infrastructure & DevOps', icon: '☁️' },
  { id: 'extensions', label: 'Platform Extensions', icon: '🔌' },
]

const featureAddons: FeatureAddon[] = [
  // ── Core & Security ──
  {
    id: 'auth_rbac',
    label: 'User Auth & Role-Based Access',
    description: 'OAuth (Google/Apple), magic links, RBAC with admin/user/superadmin permission tiers.',
    priceKES: 18000,
    days: 3,
    icon: '🔐',
    category: 'core',
    popular: true,
  },
  {
    id: 'realtime_chat',
    label: 'Live Chat & Push Notifications',
    description: 'WebSocket real-time chat, FCM push notifications, and SMS triggers via Africa\'s Talking.',
    priceKES: 28000,
    days: 4,
    icon: '💬',
    category: 'core',
  },
  {
    id: 'admin_analytics',
    label: 'Admin Dashboard & Analytics',
    description: 'Revenue charts, user management, data CSV/PDF export, and comprehensive audit logs.',
    priceKES: 35000,
    days: 5,
    icon: '📊',
    category: 'core',
    popular: true,
  },
  {
    id: 'i18n',
    label: 'Multi-Language & Localization',
    description: 'English/Swahili + additional languages, locale switcher, and RTL layout support.',
    priceKES: 15000,
    days: 3,
    icon: '🌍',
    category: 'core',
  },
  {
    id: 'file_uploads',
    label: 'File Upload & Document Management',
    description: 'Drag-and-drop uploads, cloud storage (S3/GCS), file previews, and access controls.',
    priceKES: 18000,
    days: 3,
    icon: '📁',
    category: 'core',
  },

  // ── Payments & Commerce ──
  {
    id: 'mpesa_daraja',
    label: 'M-Pesa STK Push & Daraja API',
    description: 'Instant Lipa na M-Pesa (Buy Goods + Paybill) with automated callback reconciliation.',
    priceKES: 25000,
    days: 3,
    icon: '🇰🇪',
    category: 'payments',
    popular: true,
  },
  {
    id: 'cards_crypto',
    label: 'Multi-Currency Cards & Crypto',
    description: 'International card processing (Stripe/IntaSend) + USDT/BTC/ETH wallet checkout.',
    priceKES: 22000,
    days: 3,
    icon: '💳',
    category: 'payments',
  },
  {
    id: 'subscriptions',
    label: 'Subscription & Recurring Billing',
    description: 'Recurring M-Pesa/card billing, plan management, invoicing, and payment reminders.',
    priceKES: 20000,
    days: 3,
    icon: '🔄',
    category: 'payments',
  },

  // ── Intelligence & Automation ──
  {
    id: 'ai_rag_agent',
    label: 'Custom AI Assistant (RAG)',
    description: 'Intelligent OpenAI/Gemini chatbot trained on your company docs, FAQs, and knowledge base.',
    priceKES: 50000,
    days: 7,
    icon: '🤖',
    category: 'intelligence',
  },
  {
    id: 'email_sms_workflows',
    label: 'Automated Email & SMS Workflows',
    description: 'Transactional emails, drip campaigns, Africa\'s Talking SMS, and event-driven triggers.',
    priceKES: 15000,
    days: 3,
    icon: '📧',
    category: 'intelligence',
  },
  {
    id: 'reports_dataviz',
    label: 'Reporting & Data Visualization',
    description: 'Interactive charts, scheduled PDF reports, KPI dashboards, and data export tools.',
    priceKES: 22000,
    days: 4,
    icon: '📈',
    category: 'intelligence',
  },

  // ── Infrastructure & DevOps ──
  {
    id: 'ci_cd_infra',
    label: 'CI/CD & Production Cloud Setup',
    description: 'Docker containerization, staging/prod environments, auto-scaling, and monitoring alerts.',
    priceKES: 22000,
    days: 3,
    icon: '⚙️',
    category: 'infra',
    popular: true,
  },
  {
    id: 'cdn_performance',
    label: 'CDN & Performance Optimization',
    description: 'Cloudflare CDN, image optimization, lazy loading, caching layers, and Core Web Vitals.',
    priceKES: 12000,
    days: 2,
    icon: '⚡',
    category: 'infra',
  },
  {
    id: 'backup_recovery',
    label: 'Backup & Disaster Recovery',
    description: 'Automated daily backups, point-in-time restore, uptime monitoring, and failover setup.',
    priceKES: 10000,
    days: 2,
    icon: '🛡️',
    category: 'infra',
  },

  // ── Platform Extensions ──
  {
    id: 'whatsapp_button',
    label: 'WhatsApp Chat & Click-to-Call',
    description: 'Floating WhatsApp chat button, click-to-call, and business hours auto-reply setup.',
    priceKES: 3000,
    days: 1,
    icon: '💚',
    category: 'extensions',
    popular: true,
  },
  {
    id: 'contact_maps',
    label: 'Contact Form & Google Maps',
    description: 'Professional contact form with email notifications, spam protection, and embedded Google Maps.',
    priceKES: 5000,
    days: 1,
    icon: '📍',
    category: 'extensions',
  },
  {
    id: 'booking_system',
    label: 'Basic Booking & Appointments',
    description: 'Online appointment scheduling, availability calendar, and SMS/WhatsApp booking confirmations.',
    priceKES: 12000,
    days: 2,
    icon: '📅',
    category: 'extensions',
  },
  {
    id: 'social_feed',
    label: 'Social Media Feed & Reviews',
    description: 'Embed Instagram/Facebook feeds, Google Reviews widget, and social sharing buttons.',
    priceKES: 5000,
    days: 1,
    icon: '📸',
    category: 'extensions',
  },
  {
    id: 'seo_social',
    label: 'SEO & Social Media Integration',
    description: 'Meta tags, Open Graph, XML sitemap, Google Analytics 4, and social sharing previews.',
    priceKES: 12000,
    days: 2,
    icon: '🔍',
    category: 'extensions',
  },
  {
    id: 'third_party_apis',
    label: 'Third-Party API Integrations',
    description: 'ERP, CRM, shipping, maps, or any external service — per integration slot.',
    priceKES: 25000,
    days: 4,
    icon: '🔗',
    category: 'extensions',
  },
]

const selectedAddons = ref<string[]>(['whatsapp_button'])
const activeFeatureTab = ref<FeatureCategory>('core')

function toggleAddon(id: string) {
  if (selectedAddons.value.includes(id)) {
    selectedAddons.value = selectedAddons.value.filter(item => item !== id)
  }
  else {
    selectedAddons.value.push(id)
  }
}

function filteredFeatures(category: FeatureCategory) {
  return featureAddons.filter(f => f.category === category)
}

function categoryAddonCount(category: FeatureCategory) {
  return featureAddons.filter(f => f.category === category && selectedAddons.value.includes(f.id)).length
}

// ─── Urgency Tiers ──────────────────────────────────────────────────────────
type UrgencyTier = 'standard' | 'priority' | 'rush'

interface UrgencyOption {
  id: UrgencyTier
  label: string
  subtitle: string
  description: string
  priceMultiplier: number
  timelineFactor: number
  icon: string
  badge?: string
}

const urgencyOptions: UrgencyOption[] = [
  {
    id: 'standard',
    label: 'Standard Delivery',
    subtitle: 'Quality-First Cadence',
    description: 'Full design → build → test → polish cycle. Thorough QA at every milestone.',
    priceMultiplier: 1.0,
    timelineFactor: 1.0,
    icon: '🎯',
    badge: 'Recommended',
  },
  {
    id: 'priority',
    label: 'Priority Fast-Track',
    subtitle: '+30% Cost · ~35% Faster',
    description: 'Dedicated pair-engineers and accelerated sprint cycles. Same quality, compressed timeline.',
    priceMultiplier: 1.3,
    timelineFactor: 0.65,
    icon: '⚡',
  },
  {
    id: 'rush',
    label: 'Rush Emergency Build',
    subtitle: '+60% Cost · ~50% Faster',
    description: 'All-hands sprint including weekends. For time-critical launches with hard deadlines.',
    priceMultiplier: 1.6,
    timelineFactor: 0.5,
    icon: '🔥',
    badge: 'Premium',
  },
]

const urgency = ref<UrgencyTier>('standard')

// ─── Calculations ───────────────────────────────────────────────────────────
const selectedArchetype = computed<Archetype>(() => {
  return archetypes.find(a => a.id === selectedArchetypeId.value) || archetypes[1]!
})

const selectedPlatform = computed<PlatformOption>(() => {
  return platformOptions.find(p => p.id === selectedPlatformId.value) || platformOptions[0]!
})

const selectedUrgency = computed<UrgencyOption>(() => {
  return urgencyOptions.find(u => u.id === urgency.value) || urgencyOptions[0]!
})

const activeFeatures = computed(() => {
  return featureAddons.filter(f => selectedAddons.value.includes(f.id))
})

// Subtotal before urgency
const subtotalKES = computed(() => {
  let total = selectedArchetype.value.basePriceKES + selectedPlatform.value.priceKES
  for (const feat of activeFeatures.value) {
    total += feat.priceKES
  }
  return total
})

// Urgency surcharge
const urgencySurchargeKES = computed(() => {
  return Math.round(subtotalKES.value * (selectedUrgency.value.priceMultiplier - 1))
})

// Final total
const calculatedTotalKES = computed(() => {
  return Math.round(subtotalKES.value * selectedUrgency.value.priceMultiplier)
})

// Days calculation
const baseDays = computed(() => {
  let totalDays = selectedArchetype.value.baseDays + selectedPlatform.value.days
  for (const feat of activeFeatures.value) {
    totalDays += feat.days
  }
  return totalDays
})

const calculatedDays = computed(() => {
  const adjusted = Math.round(baseDays.value * selectedUrgency.value.timelineFactor)
  return Math.max(5, adjusted)
})

// Deposit (50%)
const calculatedDepositKES = computed(() => {
  return Math.round(calculatedTotalKES.value * 0.5)
})

// Addons total
const addonsTotalKES = computed(() => {
  let total = 0
  for (const feat of activeFeatures.value) {
    total += feat.priceKES
  }
  return total
})

const addonsTotalDays = computed(() => {
  let total = 0
  for (const feat of activeFeatures.value) {
    total += feat.days
  }
  return total
})

function formatPrice(amountKES: number) {
  if (selectedCurrency.value === 'USD') {
    const usd = Math.round(amountKES / USD_RATE)
    return `$${usd.toLocaleString()}`
  }
  return `KES ${amountKES.toLocaleString()}`
}

// ─── Animated price display ─────────────────────────────────────────────────
const displayTotal = ref(calculatedTotalKES.value)
const displayDays = ref(calculatedDays.value)

function animateValue(from: number, to: number, duration: number, callback: (v: number) => void) {
  const start = performance.now()
  const diff = to - from
  function step(time: number) {
    const elapsed = time - start
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - (1 - progress) ** 3 // ease-out cubic
    callback(Math.round(from + diff * eased))
    if (progress < 1) {
      requestAnimationFrame(step)
    }
  }
  requestAnimationFrame(step)
}

watch(calculatedTotalKES, (newVal, oldVal) => {
  animateValue(oldVal || 0, newVal, 400, v => displayTotal.value = v)
})

watch(calculatedDays, (newVal, oldVal) => {
  animateValue(oldVal || 0, newVal, 300, v => displayDays.value = v)
})

// Sync initial values
watch(calculatedTotalKES, (v) => { displayTotal.value = v }, { immediate: true })
watch(calculatedDays, (v) => { displayDays.value = v }, { immediate: true })

// ─── Scope Details Toggle ───────────────────────────────────────────────────
const showScopeBreakdown = ref(false)

// ─── Order Modal Handler ────────────────────────────────────────────────────
const orderModal = ref<InstanceType<typeof OrderModal> | null>(null)

function orderCustomScope() {
  const customServiceData = {
    id: 999,
    slug: `custom-${selectedArchetype.value.id}`,
    name: `Custom Scope: ${selectedArchetype.value.name}`,
    description: `Tailored ${selectedPlatform.value.label} build including ${activeFeatures.value.length} specialized modules (${selectedUrgency.value.label}).`,
    price_kes: calculatedTotalKES.value,
    duration_days: calculatedDays.value,
    max_active_projects: 2,
    accepting_projects: true,
    next_available_date: null,
    deliverables: [
      `Base: ${selectedArchetype.value.name} (${selectedPlatform.value.label})`,
      ...selectedArchetype.value.baseDeliverables,
      ...activeFeatures.value.map(f => `Module: ${f.label}`),
      'Complete source code repository handover',
      'Deployment to production cloud & post-launch support',
    ],
    timeline: {
      description: `Estimated completion in ${calculatedDays.value} business days.`,
    },
    faqs: [],
    portfolio: [],
    icon: 'Apps',
    category: 'software',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  const initialDetails = `Configured Scope Summary:\n- Project Type: ${selectedArchetype.value.name}\n- Platform: ${selectedPlatform.value.label}\n- Features: ${activeFeatures.value.map(f => f.label).join(', ')}\n- Delivery Speed: ${selectedUrgency.value.label}\n- Estimated Delivery: ${calculatedDays.value} business days`

  orderModal.value?.open(customServiceData, initialDetails)
}

// ─── Copy Summary ───────────────────────────────────────────────────────────
async function copyQuoteSummary() {
  const lineItems = [
    `  • ${selectedArchetype.value.name}: KES ${selectedArchetype.value.basePriceKES.toLocaleString()}`,
    selectedPlatform.value.priceKES > 0 ? `  • ${selectedPlatform.value.label}: +KES ${selectedPlatform.value.priceKES.toLocaleString()}` : null,
    ...activeFeatures.value.map(f => `  • ${f.label}: +KES ${f.priceKES.toLocaleString()}`),
    urgencySurchargeKES.value > 0 ? `  • ${selectedUrgency.value.label} Surcharge: +KES ${urgencySurchargeKES.value.toLocaleString()}` : null,
  ].filter(Boolean).join('\n')

  const summary = `=== LHYAN TECH LABS — PROJECT QUOTATION ===
Date: ${new Date().toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' })}

Project Type: ${selectedArchetype.value.name}
Platform: ${selectedPlatform.value.label}
Delivery Mode: ${selectedUrgency.value.label}

── Line-Item Breakdown ──
${lineItems}

── Totals ──
Subtotal: KES ${subtotalKES.value.toLocaleString()}${urgencySurchargeKES.value > 0 ? `\n${selectedUrgency.value.label} Surcharge: +KES ${urgencySurchargeKES.value.toLocaleString()}` : ''}
ESTIMATED TOTAL: KES ${calculatedTotalKES.value.toLocaleString()} (~$${Math.round(calculatedTotalKES.value / USD_RATE).toLocaleString()} USD)
Initial 50% Deposit: KES ${calculatedDepositKES.value.toLocaleString()}

Estimated Timeline: ${calculatedDays.value} business days

── Included Modules (${activeFeatures.value.length}) ──
${activeFeatures.value.map(f => `  ✓ ${f.label}`).join('\n')}

── Base Deliverables ──
${selectedArchetype.value.baseDeliverables.map(d => `  ✓ ${d}`).join('\n')}

─────────────────────────────
Lhyan Technologies (Dreamline Labs)
info@lhyantech.co.ke | +254 712 345 678

Note: This is an estimate. Final pricing confirmed after discovery call.
Prices valid for 30 days from date above.`

  try {
    await navigator.clipboard.writeText(summary)
    toastMessage.value = '✓ Detailed quote copied to clipboard!'
    setTimeout(() => {
      toastMessage.value = null
    }, 3500)
  }
  catch (err) {
    console.error('Failed to copy quote', err)
  }
}
</script>

<template>
  <section id="estimator" class="estimator-section">
    <div class="estimator-container">
      <!-- ─── Section Header ─────────────────────────────────────────── -->
      <div class="estimator-header">
        <div>
          <div class="estimator-label">
            Interactive Scope & Pricing Tool
          </div>
          <h2 class="estimator-title">
            COST ESTIMATOR & SCOPE BUILDER
          </h2>
          <div class="estimator-accent-bar" />
          <p class="estimator-subtitle">
            Configure your architecture, target devices, and tailored features to get real-time price & milestone estimates.
            Pricing calibrated for Kenya & East African market standards.
          </p>
        </div>

        <!-- Currency Switcher -->
        <div class="currency-switcher">
          <button
            type="button"
            class="currency-btn"
            :class="{ active: selectedCurrency === 'KES' }"
            @click="selectedCurrency = 'KES'"
          >
            KES (Ksh)
          </button>
          <button
            type="button"
            class="currency-btn"
            :class="{ active: selectedCurrency === 'USD' }"
            @click="selectedCurrency = 'USD'"
          >
            USD ($)
          </button>
        </div>
      </div>

      <!-- Toast Notification -->
      <Transition name="toast">
        <div
          v-if="toastMessage"
          class="toast-notification"
        >
          <svg class="toast-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
          </svg>
          <span>{{ toastMessage }}</span>
        </div>
      </Transition>

      <!-- ─── Main Grid ──────────────────────────────────────────────── -->
      <div class="estimator-grid">
        <!-- LEFT: Configuration Panel -->
        <div class="config-panel">
          <!-- STEP 1: Project Archetype -->
          <div class="config-card">
            <div class="config-card-header">
              <div class="step-indicator">
                <span class="step-number">1</span>
                <span class="step-label">Select Project Framework</span>
              </div>
              <span class="step-meta">Core Architecture</span>
            </div>

            <div class="archetype-grid">
              <div
                v-for="arch in archetypes"
                :key="arch.id"
                class="archetype-card"
                :class="{ selected: selectedArchetypeId === arch.id }"
                @click="selectedArchetypeId = arch.id"
              >
                <div class="archetype-card-top">
                  <div class="archetype-card-head">
                    <span class="archetype-icon">{{ arch.icon }}</span>
                    <div class="archetype-badges">
                      <span v-if="arch.popular" class="badge-popular">Popular</span>
                      <span class="archetype-price-badge">{{ formatPrice(arch.basePriceKES) }}</span>
                    </div>
                  </div>
                  <h4 class="archetype-name">
                    {{ arch.name }}
                  </h4>
                  <p class="archetype-desc">
                    {{ arch.description }}
                  </p>
                </div>
                <div class="archetype-card-footer">
                  <span class="archetype-days">⏱️ ~{{ arch.baseDays }} days</span>
                  <span class="archetype-target">{{ arch.recommendedFor }}</span>
                </div>
              </div>
            </div>

            <!-- Base Deliverables (for selected archetype) -->
            <div class="base-deliverables">
              <div class="base-deliverables-label">
                ✅ Base deliverables included with {{ selectedArchetype.name }}:
              </div>
              <div class="base-deliverables-list">
                <span
                  v-for="(item, i) in selectedArchetype.baseDeliverables"
                  :key="i"
                  class="deliverable-chip"
                >
                  {{ item }}
                </span>
              </div>
            </div>
          </div>

          <!-- STEP 2: Target Platform -->
          <div class="config-card">
            <div class="config-card-header">
              <div class="step-indicator">
                <span class="step-number">2</span>
                <span class="step-label">Target Platform & Devices</span>
              </div>
              <span class="step-meta">Deployment Target</span>
            </div>

            <div class="platform-grid">
              <button
                v-for="plat in platformOptions"
                :key="plat.id"
                type="button"
                class="platform-card"
                :class="{ selected: selectedPlatformId === plat.id }"
                @click="selectedPlatformId = plat.id"
              >
                <div class="platform-left">
                  <span class="platform-icon">{{ plat.icon }}</span>
                  <div>
                    <span class="platform-name">{{ plat.label }}</span>
                    <span class="platform-desc">{{ plat.description }}</span>
                  </div>
                </div>
                <div class="platform-price">
                  {{ plat.priceKES > 0 ? `+${formatPrice(plat.priceKES)}` : 'Included' }}
                  <span v-if="plat.days > 0" class="platform-days">+{{ plat.days }} days</span>
                </div>
              </button>
            </div>
          </div>

          <!-- STEP 3: Feature Add-ons (Tabbed) -->
          <div class="config-card">
            <div class="config-card-header">
              <div class="step-indicator">
                <span class="step-number">3</span>
                <span class="step-label">Feature Add-ons & Integrations</span>
              </div>
              <span class="step-meta">{{ activeFeatures.length }} module{{ activeFeatures.length !== 1 ? 's' : '' }} active</span>
            </div>

            <!-- Category Tabs -->
            <div class="feature-tabs">
              <button
                v-for="cat in featureCategories"
                :key="cat.id"
                type="button"
                class="feature-tab"
                :class="{ active: activeFeatureTab === cat.id }"
                @click="activeFeatureTab = cat.id"
              >
                <span class="feature-tab-icon">{{ cat.icon }}</span>
                <span class="feature-tab-label">{{ cat.label }}</span>
                <span v-if="categoryAddonCount(cat.id) > 0" class="feature-tab-count">{{ categoryAddonCount(cat.id) }}</span>
              </button>
            </div>

            <!-- Features for active tab -->
            <div class="feature-list">
              <div
                v-for="feat in filteredFeatures(activeFeatureTab)"
                :key="feat.id"
                class="feature-card"
                :class="{ selected: selectedAddons.includes(feat.id) }"
                @click="toggleAddon(feat.id)"
              >
                <div class="feature-card-left">
                  <div
                    class="feature-checkbox"
                    :class="{ checked: selectedAddons.includes(feat.id) }"
                  >
                    <svg v-if="selectedAddons.includes(feat.id)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="check-icon">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div class="feature-content">
                    <div class="feature-label-row">
                      <span class="feature-icon">{{ feat.icon }}</span>
                      <span class="feature-name">{{ feat.label }}</span>
                      <span v-if="feat.popular" class="badge-popular small">Popular</span>
                    </div>
                    <p class="feature-desc">
                      {{ feat.description }}
                    </p>
                  </div>
                </div>

                <div class="feature-pricing">
                  <span class="feature-price">+{{ formatPrice(feat.priceKES) }}</span>
                  <span class="feature-days">+{{ feat.days }} day{{ feat.days !== 1 ? 's' : '' }}</span>
                </div>
              </div>
            </div>

            <!-- Quick summary of selected across all categories -->
            <div v-if="activeFeatures.length > 0" class="selected-features-summary">
              <span class="selected-features-label">All selected modules ({{ activeFeatures.length }}):</span>
              <div class="selected-features-chips">
                <span
                  v-for="feat in activeFeatures"
                  :key="feat.id"
                  class="selected-feature-chip"
                  @click="toggleAddon(feat.id)"
                >
                  {{ feat.icon }} {{ feat.label }}
                  <span class="chip-remove">×</span>
                </span>
              </div>
            </div>
          </div>

          <!-- STEP 4: Delivery Speed / Urgency Tier -->
          <div class="config-card">
            <div class="config-card-header">
              <div class="step-indicator">
                <span class="step-number">4</span>
                <span class="step-label">Delivery Speed & Cadence</span>
              </div>
              <span class="step-meta">Timeline Factor</span>
            </div>

            <div class="urgency-grid">
              <button
                v-for="opt in urgencyOptions"
                :key="opt.id"
                type="button"
                class="urgency-card"
                :class="{ selected: urgency === opt.id, [`urgency-${opt.id}`]: true }"
                @click="urgency = opt.id"
              >
                <div class="urgency-head">
                  <div class="urgency-icon-label">
                    <span class="urgency-icon">{{ opt.icon }}</span>
                    <span class="urgency-name">{{ opt.label }}</span>
                  </div>
                  <span v-if="opt.badge" class="urgency-badge" :class="opt.id">{{ opt.badge }}</span>
                </div>
                <div class="urgency-subtitle">
                  {{ opt.subtitle }}
                </div>
                <p class="urgency-desc">
                  {{ opt.description }}
                </p>
              </button>
            </div>

            <div class="urgency-note">
              <svg class="urgency-note-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Standard delivery ensures thorough design, testing & polish cycles. Priority and rush options compress timelines — same quality, more engineering hours per day.</span>
            </div>
          </div>
        </div>

        <!-- RIGHT: Sticky Summary Card -->
        <div class="summary-column">
          <div class="summary-card">
            <div class="summary-header">
              <div>
                <span class="summary-label">Real-Time Estimate</span>
                <h3 class="summary-title">
                  Project Summary
                </h3>
              </div>
              <span class="summary-badge">Instant Quote</span>
            </div>

            <!-- Price & Timeline Hero -->
            <div class="summary-hero">
              <div class="summary-total-box">
                <div class="summary-total-label">
                  Estimated Project Total
                </div>
                <div class="summary-total-price">
                  {{ formatPrice(displayTotal) }}
                </div>
                <div v-if="urgencySurchargeKES > 0" class="summary-surcharge">
                  Includes {{ selectedUrgency.label }} surcharge of {{ formatPrice(urgencySurchargeKES) }}
                </div>
              </div>
              <div class="summary-timeline-box">
                <div class="summary-timeline-label">
                  Est. Delivery
                </div>
                <div class="summary-timeline-value">
                  ~{{ displayDays }}
                </div>
                <div class="summary-timeline-unit">
                  Business Days
                </div>
              </div>
            </div>

            <!-- Deposit Box -->
            <div class="summary-deposit">
              <span class="deposit-label">Initial 50% Milestone Deposit</span>
              <span class="deposit-value">{{ formatPrice(calculatedDepositKES) }}</span>
            </div>

            <!-- Line-Item Breakdown Toggle -->
            <div class="breakdown-section">
              <button
                type="button"
                class="breakdown-toggle"
                @click="showScopeBreakdown = !showScopeBreakdown"
              >
                <span>{{ showScopeBreakdown ? '▾' : '▸' }} Detailed Scope Breakdown</span>
                <span class="breakdown-count">{{ 1 + (selectedPlatform.priceKES > 0 ? 1 : 0) + activeFeatures.length + (urgencySurchargeKES > 0 ? 1 : 0) }} items</span>
              </button>

              <Transition name="expand">
                <div v-if="showScopeBreakdown" class="breakdown-body">
                  <!-- Architecture -->
                  <div class="breakdown-line">
                    <span class="breakdown-line-label">{{ selectedArchetype.icon }} {{ selectedArchetype.name }}</span>
                    <span class="breakdown-line-price">{{ formatPrice(selectedArchetype.basePriceKES) }}</span>
                  </div>
                  <div class="breakdown-line-meta">
                    Base · ~{{ selectedArchetype.baseDays }} days
                  </div>

                  <!-- Platform (if extra) -->
                  <div v-if="selectedPlatform.priceKES > 0" class="breakdown-line">
                    <span class="breakdown-line-label">{{ selectedPlatform.icon }} {{ selectedPlatform.label }}</span>
                    <span class="breakdown-line-price">+{{ formatPrice(selectedPlatform.priceKES) }}</span>
                  </div>
                  <div v-if="selectedPlatform.days > 0" class="breakdown-line-meta">
                    Platform · +{{ selectedPlatform.days }} days
                  </div>

                  <!-- Add-ons -->
                  <div v-for="feat in activeFeatures" :key="feat.id">
                    <div class="breakdown-line">
                      <span class="breakdown-line-label">{{ feat.icon }} {{ feat.label }}</span>
                      <span class="breakdown-line-price">+{{ formatPrice(feat.priceKES) }}</span>
                    </div>
                    <div class="breakdown-line-meta">
                      Module · +{{ feat.days }} days
                    </div>
                  </div>

                  <!-- Subtotal -->
                  <div class="breakdown-subtotal">
                    <span>Subtotal</span>
                    <span>{{ formatPrice(subtotalKES) }}</span>
                  </div>

                  <!-- Urgency surcharge -->
                  <div v-if="urgencySurchargeKES > 0" class="breakdown-line surcharge">
                    <span class="breakdown-line-label">{{ selectedUrgency.icon }} {{ selectedUrgency.label }} Surcharge</span>
                    <span class="breakdown-line-price">+{{ formatPrice(urgencySurchargeKES) }}</span>
                  </div>

                  <!-- Total -->
                  <div class="breakdown-total">
                    <span>TOTAL</span>
                    <span>{{ formatPrice(calculatedTotalKES) }}</span>
                  </div>
                </div>
              </Transition>
            </div>

            <!-- Quick Config Summary -->
            <div class="config-summary">
              <div class="config-summary-label">
                Selected Configuration
              </div>
              <div class="config-summary-body">
                <div class="config-row">
                  <span class="config-key">Architecture</span>
                  <strong class="config-value">{{ selectedArchetype.name }}</strong>
                </div>
                <div class="config-row">
                  <span class="config-key">Platform</span>
                  <strong class="config-value">{{ selectedPlatform.label }}</strong>
                </div>
                <div class="config-row">
                  <span class="config-key">Delivery Speed</span>
                  <strong class="config-value">{{ selectedUrgency.label }}</strong>
                </div>
                <div class="config-row">
                  <span class="config-key">Base Timeline</span>
                  <strong class="config-value">{{ baseDays }} days → {{ calculatedDays }} days</strong>
                </div>
                <div v-if="activeFeatures.length > 0" class="config-modules">
                  <span class="config-key">Modules ({{ activeFeatures.length }})</span>
                  <div class="config-modules-chips">
                    <span
                      v-for="feat in activeFeatures"
                      :key="feat.id"
                      class="config-module-chip"
                    >
                      {{ feat.icon }} {{ feat.label }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="summary-actions">
              <button
                type="button"
                class="btn-order"
                @click="orderCustomScope"
              >
                <span>🚀 Order This Custom Package</span>
              </button>

              <button
                type="button"
                class="btn-copy"
                @click="copyQuoteSummary"
              >
                <svg class="copy-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Detailed Quote
              </button>
            </div>

            <!-- Footer Disclaimer -->
            <div class="summary-footer">
              <p>🔒 50% deposit via M-Pesa / Crypto / Bank Transfer. Official receipt dispatched immediately.</p>
              <p class="summary-disclaimer">
                Estimates are indicative. Final pricing confirmed after a free discovery call. Quote valid for 30 days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Embedded Order Modal -->
    <OrderModal ref="orderModal" :service="null" />
  </section>
</template>

<style scoped>
/* ─── Section Container ──────────────────────────────────────────────── */
.estimator-section {
  position: relative;
  overflow: hidden;
  padding: 5rem 0;
  border-bottom: 1px solid #e2e8f0;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafb 50%, #f0f7f9 100%);
  color: #0f172a;
}

@media (min-width: 1024px) {
  .estimator-section {
    padding: 7rem 0;
  }
}

.estimator-container {
  position: relative;
  z-index: 10;
  max-width: 84rem;
  margin: 0 auto;
  padding: 0 1.5rem;
}

@media (min-width: 1024px) {
  .estimator-container {
    padding: 0 3rem;
  }
}

/* ─── Header ─────────────────────────────────────────────────────────── */
.estimator-header {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: space-between;
  margin-bottom: 3rem;
}

@media (min-width: 768px) {
  .estimator-header {
    flex-direction: row;
    align-items: flex-end;
  }
}

.estimator-label {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #0099cc;
  margin-bottom: 0.5rem;
}

.estimator-title {
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: #0f172a;
}

@media (min-width: 640px) {
  .estimator-title {
    font-size: 1.875rem;
  }
}

@media (min-width: 1024px) {
  .estimator-title {
    font-size: 2.25rem;
  }
}

.estimator-accent-bar {
  margin-top: 0.5rem;
  height: 4px;
  width: 3rem;
  border-radius: 999px;
  background: linear-gradient(90deg, #0099cc, #00d4ff);
}

.estimator-subtitle {
  font-size: 0.75rem;
  line-height: 1.6;
  color: #475569;
  margin-top: 0.75rem;
  max-width: 42rem;
}

@media (min-width: 640px) {
  .estimator-subtitle {
    font-size: 0.875rem;
  }
}

/* Currency Switcher */
.currency-switcher {
  display: flex;
  gap: 0.375rem;
  padding: 0.375rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  align-self: flex-start;
}

@media (min-width: 768px) {
  .currency-switcher {
    align-self: auto;
  }
}

.currency-btn {
  font-size: 0.75rem;
  font-weight: 800;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
  color: #475569;
  background: transparent;
}

.currency-btn:hover {
  color: #0f172a;
  background: #f1f5f9;
}

.currency-btn.active {
  color: #ffffff;
  background: #0099cc;
  box-shadow: 0 2px 6px rgba(0, 153, 204, 0.3);
}

/* ─── Toast ──────────────────────────────────────────────────────────── */
.toast-notification {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  max-width: 28rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  border: 1px solid #86efac;
  border-radius: 0.75rem;
  background: #f0fdf4;
  color: #166534;
  font-size: 0.875rem;
  font-weight: 700;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.toast-icon {
  width: 1.25rem;
  height: 1.25rem;
  color: #16a34a;
  flex-shrink: 0;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}

/* ─── Main Grid ──────────────────────────────────────────────────────── */
.estimator-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

@media (min-width: 1024px) {
  .estimator-grid {
    grid-template-columns: 7fr 5fr;
    gap: 2.5rem;
  }
}

/* ─── Config Panel ───────────────────────────────────────────────────── */
.config-panel {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* ─── Config Cards ───────────────────────────────────────────────────── */
.config-card {
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  background: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
}

.config-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.75rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid #f1f5f9;
}

.step-indicator {
  display: flex;
  align-items: center;
  gap: 0.625rem;
}

.step-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: #0099cc;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 900;
}

.step-label {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #0099cc;
}

.step-meta {
  font-size: 0.75rem;
  font-weight: 600;
  color: #94a3b8;
}

/* ─── Archetype Grid ─────────────────────────────────────────────────── */
.archetype-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .archetype-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.archetype-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  background: #fafbfc;
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;
}

.archetype-card:hover {
  border-color: #cbd5e1;
  background: #f8fafc;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.archetype-card.selected {
  border-color: #0099cc;
  background: linear-gradient(135deg, rgba(188, 229, 233, 0.3) 0%, rgba(234, 247, 249, 0.5) 100%);
  box-shadow: 0 4px 16px rgba(0, 153, 204, 0.12);
}

.archetype-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.archetype-icon {
  font-size: 1.75rem;
}

.archetype-badges {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}

.badge-popular {
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  background: linear-gradient(135deg, #f97316, #fb923c);
  color: #ffffff;
}

.badge-popular.small {
  font-size: 0.55rem;
  padding: 0.1rem 0.375rem;
}

.archetype-price-badge {
  font-size: 0.7rem;
  font-weight: 900;
  font-family: 'Courier New', monospace;
  padding: 0.2rem 0.5rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.375rem;
  background: #ffffff;
  color: #0f172a;
}

.archetype-name {
  font-size: 0.875rem;
  font-weight: 700;
  color: #0f172a;
}

@media (min-width: 640px) {
  .archetype-name {
    font-size: 0.9375rem;
  }
}

.archetype-desc {
  font-size: 0.7rem;
  line-height: 1.5;
  color: #64748b;
  margin-top: 0.25rem;
}

.archetype-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.75rem;
  padding-top: 0.5rem;
  border-top: 1px solid #e2e8f0;
  font-size: 0.65rem;
  color: #94a3b8;
}

.archetype-target {
  font-weight: 600;
  color: #64748b;
  text-align: right;
  max-width: 60%;
}

/* ─── Base Deliverables ──────────────────────────────────────────────── */
.base-deliverables {
  margin-top: 1rem;
  padding: 0.875rem;
  border: 1px solid #d1fae5;
  border-radius: 0.625rem;
  background: #f0fdf4;
}

.base-deliverables-label {
  font-size: 0.7rem;
  font-weight: 700;
  color: #166534;
  margin-bottom: 0.5rem;
}

.base-deliverables-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.deliverable-chip {
  font-size: 0.625rem;
  font-weight: 600;
  padding: 0.25rem 0.625rem;
  border-radius: 999px;
  background: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

/* ─── Platform Grid ──────────────────────────────────────────────────── */
.platform-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.625rem;
}

.platform-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.875rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  background: #fafbfc;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
}

.platform-card:hover {
  border-color: #cbd5e1;
  transform: translateY(-1px);
}

.platform-card.selected {
  border-color: #0099cc;
  background: linear-gradient(135deg, rgba(188, 229, 233, 0.3) 0%, rgba(234, 247, 249, 0.5) 100%);
}

.platform-left {
  display: flex;
  align-items: center;
  gap: 0.625rem;
}

.platform-icon {
  font-size: 1.25rem;
}

.platform-name {
  display: block;
  font-size: 0.8125rem;
  font-weight: 700;
  color: #0f172a;
}

.platform-desc {
  display: block;
  font-size: 0.65rem;
  color: #94a3b8;
  margin-top: 0.125rem;
}

.platform-price {
  font-size: 0.7rem;
  font-weight: 800;
  font-family: 'Courier New', monospace;
  color: #0f172a;
  text-align: right;
  flex-shrink: 0;
}

.platform-days {
  display: block;
  font-size: 0.6rem;
  font-weight: 500;
  font-family: inherit;
  color: #94a3b8;
  margin-top: 0.125rem;
}

/* ─── Feature Tabs ───────────────────────────────────────────────────── */
.feature-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #f1f5f9;
}

.feature-tab {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  background: #fafbfc;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.65rem;
  font-weight: 700;
  color: #64748b;
}

.feature-tab:hover {
  border-color: #cbd5e1;
  color: #0f172a;
}

.feature-tab.active {
  border-color: #0099cc;
  background: linear-gradient(135deg, rgba(0, 153, 204, 0.08) 0%, rgba(0, 212, 255, 0.06) 100%);
  color: #0099cc;
}

.feature-tab-icon {
  font-size: 0.75rem;
}

.feature-tab-label {
  display: none;
}

@media (min-width: 480px) {
  .feature-tab-label {
    display: inline;
  }
}

.feature-tab-count {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 1.125rem;
  height: 1.125rem;
  border-radius: 50%;
  background: #0099cc;
  color: #ffffff;
  font-size: 0.6rem;
  font-weight: 900;
}

/* ─── Feature Cards ──────────────────────────────────────────────────── */
.feature-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.feature-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.875rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  background: #fafbfc;
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;
}

.feature-card:hover {
  border-color: #cbd5e1;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.feature-card.selected {
  border-color: #0099cc;
  background: linear-gradient(135deg, rgba(188, 229, 233, 0.25) 0%, rgba(234, 247, 249, 0.4) 100%);
}

.feature-card-left {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
}

.feature-checkbox {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.125rem;
  border: 2px solid #cbd5e1;
  border-radius: 0.375rem;
  background: #ffffff;
  flex-shrink: 0;
  transition: all 0.2s;
}

.feature-checkbox.checked {
  border-color: #0099cc;
  background: #0099cc;
}

.check-icon {
  width: 0.75rem;
  height: 0.75rem;
  color: #ffffff;
}

.feature-label-row {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  flex-wrap: wrap;
}

.feature-icon {
  font-size: 0.875rem;
}

.feature-name {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #0f172a;
}

.feature-desc {
  font-size: 0.65rem;
  line-height: 1.5;
  color: #94a3b8;
  margin-top: 0.25rem;
}

.feature-pricing {
  text-align: right;
  flex-shrink: 0;
}

.feature-price {
  display: block;
  font-size: 0.75rem;
  font-weight: 800;
  font-family: 'Courier New', monospace;
  color: #0f172a;
}

.feature-days {
  display: block;
  font-size: 0.6rem;
  color: #94a3b8;
  margin-top: 0.125rem;
}

/* ─── Selected Features Summary ──────────────────────────────────────── */
.selected-features-summary {
  margin-top: 1rem;
  padding: 0.75rem;
  border: 1px solid #e0f2fe;
  border-radius: 0.625rem;
  background: #f0f9ff;
}

.selected-features-label {
  font-size: 0.65rem;
  font-weight: 700;
  color: #0369a1;
  margin-bottom: 0.5rem;
  display: block;
}

.selected-features-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.selected-feature-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.6rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 999px;
  background: #e0f2fe;
  color: #0369a1;
  border: 1px solid #bae6fd;
  cursor: pointer;
  transition: all 0.15s;
}

.selected-feature-chip:hover {
  background: #fecaca;
  color: #991b1b;
  border-color: #fca5a5;
}

.chip-remove {
  font-weight: 900;
  font-size: 0.75rem;
  margin-left: 0.125rem;
}

/* ─── Urgency Grid ───────────────────────────────────────────────────── */
.urgency-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.625rem;
}

@media (min-width: 640px) {
  .urgency-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.urgency-card {
  padding: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  background: #fafbfc;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.urgency-card:hover {
  border-color: #cbd5e1;
  transform: translateY(-1px);
}

.urgency-card.selected {
  border-color: #0099cc;
  background: linear-gradient(135deg, rgba(188, 229, 233, 0.3) 0%, rgba(234, 247, 249, 0.5) 100%);
  box-shadow: 0 4px 12px rgba(0, 153, 204, 0.1);
}

.urgency-card.selected.urgency-rush {
  border-color: #ef4444;
  background: linear-gradient(135deg, rgba(254, 226, 226, 0.5) 0%, rgba(255, 241, 242, 0.5) 100%);
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.1);
}

.urgency-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.25rem;
}

.urgency-icon-label {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}

.urgency-icon {
  font-size: 1rem;
}

.urgency-name {
  font-size: 0.8125rem;
  font-weight: 800;
  color: #0f172a;
}

.urgency-badge {
  font-size: 0.55rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
}

.urgency-badge.standard {
  background: #dcfce7;
  color: #166534;
}

.urgency-badge.rush {
  background: #fee2e2;
  color: #991b1b;
}

.urgency-subtitle {
  font-size: 0.65rem;
  font-weight: 700;
  color: #0099cc;
  font-family: 'Courier New', monospace;
  margin-bottom: 0.375rem;
}

.urgency-desc {
  font-size: 0.65rem;
  line-height: 1.5;
  color: #64748b;
  margin: 0;
}

.urgency-note {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin-top: 0.75rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  font-size: 0.65rem;
  line-height: 1.5;
  color: #64748b;
}

.urgency-note-icon {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  color: #94a3b8;
  margin-top: 0.0625rem;
}

/* ─── Sticky Summary Card ────────────────────────────────────────────── */
.summary-column {
  position: relative;
}

@media (min-width: 1024px) {
  .summary-column {
    position: sticky;
    top: 6rem;
  }
}

.summary-card {
  padding: 1.5rem;
  border: 2px solid #b5e5ec;
  border-radius: 1.25rem;
  background: linear-gradient(135deg, #ffffff 0%, #f0f9fb 50%, #eaf7f9 100%);
  box-shadow: 0 8px 32px rgba(0, 153, 204, 0.08);
}

@media (min-width: 640px) {
  .summary-card {
    padding: 2rem;
  }
}

.summary-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding-bottom: 1rem;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid #e2e8f0;
}

.summary-label {
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #0099cc;
}

.summary-title {
  font-size: 1.25rem;
  font-weight: 900;
  color: #0f172a;
  margin: 0.25rem 0 0;
}

.summary-badge {
  font-size: 0.65rem;
  font-weight: 700;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  border: 1px solid #86efac;
  background: #f0fdf4;
  color: #166534;
  flex-shrink: 0;
}

/* ─── Summary Hero ───────────────────────────────────────────────────── */
.summary-hero {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.summary-total-box {
  flex: 1;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.summary-total-label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #94a3b8;
}

.summary-total-price {
  font-size: 1.75rem;
  font-weight: 900;
  font-family: 'Courier New', monospace;
  color: #0f172a;
  margin-top: 0.25rem;
  letter-spacing: -0.02em;
  transition: color 0.3s;
}

@media (min-width: 640px) {
  .summary-total-price {
    font-size: 2.125rem;
  }
}

.summary-surcharge {
  font-size: 0.6rem;
  color: #f97316;
  font-weight: 600;
  margin-top: 0.25rem;
}

.summary-timeline-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  background: #ffffff;
  min-width: 5.5rem;
}

.summary-timeline-label {
  font-size: 0.6rem;
  font-weight: 600;
  color: #94a3b8;
}

.summary-timeline-value {
  font-size: 1.5rem;
  font-weight: 900;
  font-family: 'Courier New', monospace;
  color: #0099cc;
  margin: 0.125rem 0;
}

.summary-timeline-unit {
  font-size: 0.55rem;
  font-weight: 600;
  color: #94a3b8;
  text-align: center;
}

/* ─── Deposit Box ────────────────────────────────────────────────────── */
.summary-deposit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.875rem 1rem;
  border: 1px solid #b5e5ec;
  border-radius: 0.75rem;
  background: linear-gradient(135deg, #eaf7f9, #f0fdff);
  margin-bottom: 1rem;
}

.deposit-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #0f172a;
}

.deposit-value {
  font-size: 1.125rem;
  font-weight: 900;
  font-family: 'Courier New', monospace;
  color: #0099cc;
}

/* ─── Breakdown Section ──────────────────────────────────────────────── */
.breakdown-section {
  margin-bottom: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  overflow: hidden;
  background: #ffffff;
}

.breakdown-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.75rem 1rem;
  border: none;
  background: #fafbfc;
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 700;
  color: #0f172a;
  transition: background 0.15s;
}

.breakdown-toggle:hover {
  background: #f1f5f9;
}

.breakdown-count {
  font-size: 0.65rem;
  font-weight: 600;
  color: #94a3b8;
}

.breakdown-body {
  padding: 0.75rem 1rem 1rem;
  border-top: 1px solid #f1f5f9;
}

.breakdown-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.375rem 0;
}

.breakdown-line.surcharge {
  color: #f97316;
}

.breakdown-line-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: #334155;
}

.breakdown-line.surcharge .breakdown-line-label {
  color: #ea580c;
}

.breakdown-line-price {
  font-size: 0.7rem;
  font-weight: 800;
  font-family: 'Courier New', monospace;
  color: #0f172a;
}

.breakdown-line.surcharge .breakdown-line-price {
  color: #ea580c;
}

.breakdown-line-meta {
  font-size: 0.6rem;
  color: #94a3b8;
  margin-bottom: 0.25rem;
  padding-left: 0.25rem;
}

.breakdown-subtotal {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  margin-top: 0.375rem;
  border-top: 1px dashed #e2e8f0;
  font-size: 0.7rem;
  font-weight: 700;
  color: #475569;
}

.breakdown-total {
  display: flex;
  justify-content: space-between;
  padding: 0.625rem 0 0;
  margin-top: 0.375rem;
  border-top: 2px solid #0f172a;
  font-size: 0.8125rem;
  font-weight: 900;
  color: #0f172a;
  font-family: 'Courier New', monospace;
}

.expand-enter-active,
.expand-leave-active {
  transition: all 0.25s ease;
  max-height: 50rem;
  overflow: hidden;
}
.expand-enter-from,
.expand-leave-to {
  max-height: 0;
  opacity: 0;
  padding-top: 0;
  padding-bottom: 0;
}

/* ─── Config Summary ─────────────────────────────────────────────────── */
.config-summary {
  margin-bottom: 1rem;
}

.config-summary-label {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #0f172a;
  margin-bottom: 0.5rem;
}

.config-summary-body {
  padding: 0.875rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.625rem;
  background: #ffffff;
}

.config-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.375rem 0;
  border-bottom: 1px solid #f8fafc;
  font-size: 0.7rem;
}

.config-row:last-child {
  border-bottom: none;
}

.config-key {
  color: #94a3b8;
  font-weight: 500;
}

.config-value {
  color: #0f172a;
  font-weight: 700;
  text-align: right;
  max-width: 60%;
}

.config-modules {
  padding-top: 0.5rem;
  margin-top: 0.25rem;
  border-top: 1px solid #f1f5f9;
}

.config-modules .config-key {
  font-size: 0.65rem;
  margin-bottom: 0.375rem;
  display: block;
}

.config-modules-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.config-module-chip {
  font-size: 0.6rem;
  font-weight: 700;
  padding: 0.2rem 0.5rem;
  border-radius: 0.375rem;
  background: #f1f5f9;
  color: #334155;
  border: 1px solid #e2e8f0;
}

/* ─── Action Buttons ─────────────────────────────────────────────────── */
.summary-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.btn-order {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 1rem 1.5rem;
  border: none;
  border-radius: 0.75rem;
  background: linear-gradient(135deg, #0099cc, #0088b8);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 900;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 16px rgba(0, 153, 204, 0.25);
}

.btn-order:hover {
  background: linear-gradient(135deg, #0088b8, #0077a3);
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(0, 153, 204, 0.35);
}

.btn-order:active {
  transform: translateY(0);
}

.btn-copy {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  background: #ffffff;
  color: #475569;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.btn-copy:hover {
  background: #f8fafc;
  border-color: #94a3b8;
}

.copy-icon {
  width: 1rem;
  height: 1rem;
  color: #94a3b8;
}

/* ─── Footer ─────────────────────────────────────────────────────────── */
.summary-footer {
  text-align: center;
}

.summary-footer p {
  font-size: 0.65rem;
  color: #64748b;
  font-weight: 600;
  margin: 0;
}

.summary-disclaimer {
  margin-top: 0.375rem !important;
  font-weight: 500 !important;
  color: #94a3b8 !important;
  font-style: italic;
}
</style>
