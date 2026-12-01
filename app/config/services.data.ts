/**
 * Local fallback services catalog for Lhyan Tech Labs.
 * Used when Supabase is not configured or unreachable.
 * Covers Software Development + Device Guide Consulting.
 */

export interface LocalService {
  id: number
  slug: string
  name: string
  description: string
  price_kes: number
  duration_days: number | null
  max_active_projects: number | null
  accepting_projects: boolean
  next_available_date: string | null
  deliverables: string[]
  timeline: { description: string } | null
  faqs: { question: string, answer: string }[]
  portfolio: { src: string, alt: string }[]
  icon: string | null
  category: 'software' | 'consulting'
  created_at: string
  updated_at: string
}

export const localServices: LocalService[] = [
  // ─── Software Development Services ───
  {
    id: 1,
    slug: 'wireframes',
    name: 'Wireframes',
    description:
      'Simple visual layouts that map out the structure and flow of your app or website — like a digital blueprint. Perfect for planning before building.',
    price_kes: 10200,
    duration_days: 5,
    max_active_projects: 5,
    accepting_projects: true,
    next_available_date: null,
    deliverables: [
      'Up to 10 screen layouts',
      'User flow diagrams',
      'Information architecture map',
      'Annotated wireframe PDF',
      'One round of revisions',
    ],
    timeline: { description: 'Completed within 3–5 business days after kickoff.' },
    faqs: [
      { question: 'What tools do you use?', answer: 'We use Figma and FigJam for all wireframing work.' },
      { question: 'Can I request changes?', answer: 'Yes — one revision round is included. Extra revisions can be added.' },
      { question: 'Do I get the source files?', answer: 'Absolutely. You get full Figma access and exported PDFs.' },
    ],
    portfolio: [
      { src: '/wireframe.png', alt: 'Sample wireframe layout' },
    ],
    icon: 'Apps',
    category: 'software',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    slug: 'prototypes',
    name: 'Prototypes',
    description:
      'Interactive, clickable mockups that show how your product will actually work. Great for testing ideas, getting user feedback, and pitching to investors.',
    price_kes: 12580,
    duration_days: 7,
    max_active_projects: 4,
    accepting_projects: true,
    next_available_date: null,
    deliverables: [
      'Clickable Figma prototype (up to 15 screens)',
      'Basic UI styling and branding',
      'User interaction flows',
      'Shareable prototype link',
      'Feedback summary document',
    ],
    timeline: { description: 'Completed within 5–7 business days after kickoff.' },
    faqs: [
      { question: 'Is this a real working app?', answer: 'Not yet — it is a realistic simulation. It looks and feels like the final app but does not have a real backend.' },
      { question: 'Can I use this to pitch investors?', answer: 'Yes. Many of our clients use prototypes for investor decks and presentations.' },
      { question: 'What happens after the prototype?', answer: 'You can upgrade to an MVP or full-scale build with us.' },
    ],
    portfolio: [
      { src: '/image-project-2.png', alt: 'Beauty Cosmetics prototype' },
    ],
    icon: 'User',
    category: 'software',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 3,
    slug: 'mvp',
    name: 'MVP (Minimum Viable Product)',
    description:
      'A working version of your product with just enough features to launch, test with real users, and gather feedback. Built for speed and learning.',
    price_kes: 75700,
    duration_days: 14,
    max_active_projects: 2,
    accepting_projects: true,
    next_available_date: null,
    deliverables: [
      'Fully functional web or mobile app',
      'Core feature set (up to 5 key features)',
      'User authentication and basic dashboard',
      'Responsive design for all devices',
      'Deployed to staging or production',
      'Source code handover',
      'Two weeks post-launch support',
    ],
    timeline: { description: 'Built and delivered within 10–14 business days. Includes one feedback cycle.' },
    faqs: [
      { question: 'What tech stack do you use?', answer: 'We use modern frameworks like Nuxt/Vue, React, Node.js, and Supabase depending on project needs.' },
      { question: 'Can I add more features later?', answer: 'Yes. The MVP is built to scale. You can always upgrade to a full-scale system.' },
      { question: 'Do I own the code?', answer: 'Yes — 100%. All source code and assets are handed over to you upon delivery.' },
    ],
    portfolio: [
      { src: '/image-project-3.png', alt: 'MVP product example' },
    ],
    icon: 'Upload',
    category: 'software',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 4,
    slug: 'full-scale-systems',
    name: 'Full-Scale Systems',
    description:
      'Complete, production-ready software built for performance, security, and long-term use. Ideal for businesses ready to go big — from complex web platforms to mobile apps.',
    price_kes: 800800,
    duration_days: 60,
    max_active_projects: 1,
    accepting_projects: true,
    next_available_date: null,
    deliverables: [
      'End-to-end software architecture',
      'Full frontend and backend development',
      'Database design and optimization',
      'API integrations (payments, SMS, email, etc.)',
      'Admin dashboard and analytics',
      'Security hardening and testing',
      'Production deployment with CI/CD',
      'Three months post-launch support',
      'Documentation and training materials',
    ],
    timeline: { description: 'Timeline depends on scope — typically 6–12 weeks. We break the project into milestones.' },
    faqs: [
      { question: 'How do you manage the project?', answer: 'We use agile sprints with weekly progress updates and demos.' },
      { question: 'What about hosting?', answer: 'We can deploy to your preferred cloud (AWS, Vercel, DigitalOcean, etc.) or recommend the best option.' },
      { question: 'Is ongoing maintenance included?', answer: 'Three months of support is included. We also offer ongoing maintenance plans.' },
    ],
    portfolio: [
      { src: '/image-project-4.png', alt: 'Full-scale enterprise system' },
    ],
    icon: 'Network',
    category: 'software',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 5,
    slug: 'software-solutions',
    name: 'Software Design & Solutions',
    description:
      'Custom business tools, enterprise dashboards, ERP/CRM integrations, and API architecture. We design and build tailored software that fits your workflow and scales with your team.',
    price_kes: 150000,
    duration_days: 30,
    max_active_projects: 2,
    accepting_projects: true,
    next_available_date: null,
    deliverables: [
      'Custom software architecture and planning',
      'UI/UX design with branding',
      'Web application development',
      'Interactive demos and walkthroughs',
      'Third-party API integrations',
      'Quality assurance and testing',
      'Deployment and go-live support',
    ],
    timeline: { description: 'Typically 3–5 weeks depending on complexity. Delivered in phases.' },
    faqs: [
      { question: 'What kind of software can you build?', answer: 'Anything from internal business tools, booking systems, dashboards, to customer-facing platforms.' },
      { question: 'Do you work with existing systems?', answer: 'Yes. We can integrate with or extend your current tools and databases.' },
      { question: 'Can I see a demo before committing?', answer: 'We offer interactive demos as part of our delivery process so you can try before going live.' },
    ],
    portfolio: [
      { src: '/assets/images/software-solutions-banner.svg', alt: 'LTC Software Solutions showcase' },
    ],
    icon: 'Globe',
    category: 'software',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },

  // ─── Device Guide Consulting ───
  {
    id: 6,
    slug: 'device-guide-consulting',
    name: 'Device Guide Consulting',
    description:
      'Expert advice on choosing the right hardware for your team or project. From developer workstations and testing devices to enterprise fleet setup — we help you pick, configure, and secure the right tools.',
    price_kes: 8500,
    duration_days: 3,
    max_active_projects: 10,
    accepting_projects: true,
    next_available_date: null,
    deliverables: [
      'Personalized device recommendation report',
      'Budget-to-performance analysis',
      'Setup and configuration checklist',
      'Security best practices guide',
      'Vendor and supplier suggestions (Kenya-focused)',
      '30-minute follow-up consultation call',
    ],
    timeline: { description: 'Report delivered within 2–3 business days after intake call.' },
    faqs: [
      { question: 'Who is this for?', answer: 'Startups, developers, remote teams, schools, or anyone who needs help picking the right tech hardware.' },
      { question: 'Do you sell devices?', answer: 'No. We provide independent, unbiased advice. We can connect you with trusted vendors.' },
      { question: 'Can you help set up devices remotely?', answer: 'Yes. We offer remote setup guidance via video call or detailed step-by-step documentation.' },
      { question: 'What devices do you cover?', answer: 'Laptops, desktops, tablets, phones, monitors, peripherals, networking gear, and server hardware.' },
    ],
    portfolio: [
      { src: '/assets/images/device-consulting-banner.svg', alt: 'Device consulting service' },
    ],
    icon: 'Chat',
    category: 'consulting',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]
