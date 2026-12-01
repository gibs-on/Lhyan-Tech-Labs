/**
 * Services endpoint for Lhyan Tech Labs
 * Returns full service catalog (Software Development + Device Consulting)
 * Provides instant response with zero blocking.
 */
const servicesCatalog = [
  {
    id: 1,
    slug: 'wireframes',
    name: 'Wireframes',
    description: 'Simple visual layouts that map out the structure and flow of your app or website — like a digital blueprint. Perfect for planning before building.',
    price_kes: 10200,
    duration_days: 5,
    max_active_projects: 5,
    accepting_projects: true,
    next_available_date: null,
    deliverables: ['Up to 10 screen layouts', 'User flow diagrams', 'Information architecture map', 'Annotated wireframe PDF', 'One round of revisions'],
    timeline: { description: 'Completed within 3–5 business days after kickoff.' },
    faqs: [
      { question: 'What tools do you use?', answer: 'We use Figma and FigJam for all wireframing work.' },
      { question: 'Can I request changes?', answer: 'Yes — one revision round is included. Extra revisions can be added.' },
      { question: 'Do I get the source files?', answer: 'Absolutely. You get full Figma access and exported PDFs.' },
    ],
    portfolio: [{ src: '/wireframe.png', alt: 'Sample wireframe layout' }],
    icon: 'Apps',
    category: 'software',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 2,
    slug: 'prototypes',
    name: 'Prototypes',
    description: 'Interactive, clickable mockups that show how your product will actually work. Great for testing ideas, getting user feedback, and pitching to investors.',
    price_kes: 12580,
    duration_days: 7,
    max_active_projects: 4,
    accepting_projects: true,
    next_available_date: null,
    deliverables: ['Clickable Figma prototype (up to 15 screens)', 'Basic UI styling and branding', 'User interaction flows', 'Shareable prototype link', 'Feedback summary document'],
    timeline: { description: 'Completed within 5–7 business days after kickoff.' },
    faqs: [
      { question: 'Is this a real working app?', answer: 'Not yet — it is a realistic simulation that looks and feels like the final app but has no real backend.' },
      { question: 'Can I use this to pitch investors?', answer: 'Yes. Many of our clients use prototypes for investor decks and presentations.' },
    ],
    portfolio: [{ src: '/image-project-2.png', alt: 'Beauty Cosmetics prototype' }],
    icon: 'User',
    category: 'software',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 3,
    slug: 'mvp',
    name: 'MVP (Minimum Viable Product)',
    description: 'A working version of your product with just enough features to launch, test with real users, and gather feedback. Built for speed and learning.',
    price_kes: 75700,
    duration_days: 14,
    max_active_projects: 2,
    accepting_projects: true,
    next_available_date: null,
    deliverables: ['Fully functional web or mobile app', 'Core feature set (up to 5 key features)', 'User authentication and basic dashboard', 'Responsive design', 'Deployed to staging or production', 'Source code handover', 'Two weeks post-launch support'],
    timeline: { description: 'Built and delivered within 10–14 business days.' },
    faqs: [
      { question: 'What tech stack do you use?', answer: 'Modern frameworks like Nuxt/Vue, React, Node.js, and Supabase depending on project needs.' },
      { question: 'Do I own the code?', answer: 'Yes — 100%. All source code and assets are handed over to you.' },
    ],
    portfolio: [{ src: '/image-project-3.png', alt: 'MVP product example' }],
    icon: 'Upload',
    category: 'software',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 4,
    slug: 'full-scale-systems',
    name: 'Full-Scale Systems',
    description: 'Complete, production-ready software built for performance, security, and long-term use. From complex web platforms to mobile apps.',
    price_kes: 800800,
    duration_days: 60,
    max_active_projects: 1,
    accepting_projects: true,
    next_available_date: null,
    deliverables: ['End-to-end software architecture', 'Full frontend and backend development', 'Database design and optimization', 'API integrations', 'Admin dashboard and analytics', 'Security hardening', 'Production deployment with CI/CD', 'Three months post-launch support', 'Documentation and training'],
    timeline: { description: 'Typically 6–12 weeks, broken into milestones.' },
    faqs: [
      { question: 'How do you manage the project?', answer: 'We use agile sprints with weekly progress updates and demos.' },
      { question: 'Is ongoing maintenance included?', answer: 'Three months of support is included. We also offer maintenance plans.' },
    ],
    portfolio: [{ src: '/image-project-4.png', alt: 'Full-scale enterprise system' }],
    icon: 'Network',
    category: 'software',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 5,
    slug: 'software-solutions',
    name: 'Software Design & Solutions',
    description: 'Custom business tools, enterprise dashboards, ERP/CRM integrations, and API architecture. Tailored software that fits your workflow and scales with your team.',
    price_kes: 150000,
    duration_days: 30,
    max_active_projects: 2,
    accepting_projects: true,
    next_available_date: null,
    deliverables: ['Custom software architecture', 'UI/UX design with branding', 'Web application development', 'Interactive demos', 'Third-party API integrations', 'QA and testing', 'Deployment and go-live support'],
    timeline: { description: 'Typically 3–5 weeks depending on complexity.' },
    faqs: [
      { question: 'What kind of software can you build?', answer: 'Internal business tools, booking systems, dashboards, and customer-facing platforms.' },
      { question: 'Do you work with existing systems?', answer: 'Yes. We can integrate with or extend your current tools and databases.' },
    ],
    portfolio: [{ src: '/assets/images/software-solutions-banner.svg', alt: 'LTC Software Solutions showcase' }],
    icon: 'Globe',
    category: 'software',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 6,
    slug: 'device-guide-consulting',
    name: 'Device Guide Consulting',
    description: 'Expert advice on choosing the right hardware for your team or project. From developer workstations and testing devices to enterprise fleet setup.',
    price_kes: 8500,
    duration_days: 3,
    max_active_projects: 10,
    accepting_projects: true,
    next_available_date: null,
    deliverables: ['Personalized device recommendation report', 'Budget-to-performance analysis', 'Setup and configuration checklist', 'Security best practices guide', 'Vendor suggestions (Kenya-focused)', '30-minute follow-up call'],
    timeline: { description: 'Report delivered within 2–3 business days after intake call.' },
    faqs: [
      { question: 'Who is this for?', answer: 'Startups, developers, remote teams, schools, or anyone who needs help picking the right tech hardware.' },
      { question: 'Do you sell devices?', answer: 'No. We provide independent, unbiased advice and connect you with trusted vendors.' },
    ],
    portfolio: [{ src: '/assets/images/device-consulting-banner.svg', alt: 'Device consulting service' }],
    icon: 'Chat',
    category: 'consulting',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
];

export default defineEventHandler(async (event) => {
  // Check if Supabase client is available with a strict 1.5s timeout
  try {
    const { serverSupabaseClient } = await import('#supabase/server');
    const clientPromise = serverSupabaseClient(event);
    
    // Timeout promise to avoid hanging Vite dev server
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Supabase request timeout')), 1500)
    );

    const client: any = await Promise.race([clientPromise, timeoutPromise]);
    if (client) {
      const { data, error } = await Promise.race([
        client.from('services').select('*').order('name'),
        timeoutPromise,
      ]) as any;

      if (!error && data && data.length > 0) {
        return data;
      }
    }
  } catch (err: any) {
    // Graceful silent fallback to instant local catalog
  }

  return servicesCatalog;
});
