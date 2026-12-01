# Lhyan Tech Labs

Web platform for **Lhyan Tech Labs** (Lhyan Technologies) — a software development and device guide consulting studio based in Nairobi, Kenya. Built with **Nuxt 4**, **UnoCSS**, **Pinia**, and **Supabase**.

## Features

- **Services Catalog**: Browse software development packages (*Wireframes*, *Prototypes*, *MVP*, *Full-Scale Systems*, *Software Design & Solutions*) and *Device Guide Consulting*, powered by Supabase with a local fallback catalog (`app/config/services.data.ts`).
- **Interactive Cost Estimator**: Estimate project scope and pricing directly on the landing page (`CostEstimatorSection.vue`).
- **Project Portfolio & Case Studies**: Showcase of completed work with detailed case study modals and client testimonials.
- **Order & Deposit Checkout**: End-to-end service ordering with 50% deposit calculation and payment confirmation for M-Pesa (Till Number), Crypto (USDT, BTC, SOL), and Bank Transfer (`app/config/payment.config.ts`).
- **Waitlist & Contact Flows**: Modal workflows for joining service waitlists and submitting inquiries.
- **PWA & Modern DX**: Nuxt 4 (`compatibilityVersion: 4`), TypeScript, UnoCSS, VueUse, Color Mode, GSAP animations, and VitePWA support.

## Tech Stack

- **Framework**: [Nuxt 4](https://nuxt.com/) + [Vue](https://vuejs.org/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [UnoCSS](https://unocss.dev/)
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **Database & Auth**: [Supabase](https://supabase.com/) (`@nuxtjs/supabase`)
- **Validation**: [Zod](https://zod.dev/)
- **Animations**: [GSAP](https://gsap.com/)
- **Linting**: ESLint (`@nuxt/eslint`, `@antfu/eslint-config`)

## Project Structure

```text
app/
├── assets/css/          # Global & hero animations CSS
├── components/          # UI sections, modals, icons, and shared UI primitives
├── composables/         # Vue composables
├── config/              # Payment, PWA, and fallback services configuration
├── constants/           # App metadata constants
├── layouts/             # Nuxt layout templates
├── pages/               # File-based routes (index, [...all], etc.)
├── stores/              # Pinia stores (ui.ts)
└── types/               # TypeScript definitions (database.types.ts)
server/
└── api/                 # Nitro API routes (services, orders, waitlist, pageview)
supabase/
└── migrations/          # SQL migrations for tables & RLS policies
```

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended)
- **pnpm** (`10.24.0` specified in `package.json`)
- **Supabase CLI** (optional, for local database development)

### Installation

```bash
pnpm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Configured variables in `.env.example`:

- **Supabase**: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- **M-Pesa Daraja**: `DARJA_CONSUMER_KEY`, `DARJA_CONSUMER_SECRET`, `DARJA_SHORTCODE`, `DARJA_PASSKEY`
- **Flutterwave**: `FLUTTERWAVE_PUBLIC_KEY`, `FLUTTERWAVE_SECRET_KEY`
- **Notifications**: `SENDGRID_API_KEY`, `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`

> **Note**: When Supabase is not configured or unreachable, the services catalog and order endpoints fall back gracefully to local data so the frontend flow remains testable.

### Development

```bash
# Start development server
pnpm dev

# Start development server with PWA enabled
pnpm dev:pwa
```

### Database (Supabase)

```bash
pnpm db:start   # Start local Supabase instance
pnpm db:reset   # Reset local database and apply migrations
pnpm db:push    # Push migrations to linked remote project
pnpm db:link    # Link local project to a Supabase project
```

### Build & Production

```bash
pnpm build          # Build for production
pnpm preview        # Preview production build
pnpm start          # Run built Nitro server (node .output/server/index.mjs)
pnpm generate       # Generate static site
pnpm start:generate # Serve static output
```

### Linting & Typechecking

```bash
pnpm lint       # Run ESLint
pnpm typecheck  # Run Nuxt TypeScript checks
```

## API Endpoints

- `GET /api/services` — List all available services
- `GET /api/services/:id` — Get details for a specific service
- `POST /api/orders` — Create a new service order
- `POST /api/orders/:id/initiate-payment` — Initiate payment for an order
- `POST /api/orders/confirm-payment` — Submit payment reference and generate a receipt
- `POST /api/waitlist` — Join the waitlist for a service
- `GET /api/pageview` — Track page views

## Deployment

Includes configuration for:

- **Netlify**: `netlify.toml`
- **Docker**: `Dockerfile`
