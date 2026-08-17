import { Advantage, ProcessStep, Project, Service, ExperienceItem, SkillCategory, Testimonial } from '../types';

export const PERSONAL_INFO = {
  name: 'Mangesh Sawant',
  title: 'Senior UI & Frontend Developer',
  tagline: 'building modern digital experiences.',
  heroBio: 'I turn ideas, designs and business requirements into responsive, high-quality websites and web applications. With 15+ years of experience in UI and frontend development, I help businesses turn designs and ideas into fast, responsive and user-friendly digital experiences.',
  availability: 'Available for freelance projects',
  email: 'sawantmangesh3@gmail.com',
  location: 'Mumbai, IN',
  timezone: 'Asia/Kolkata (IST)',
  socials: {
    linkedin: 'https://www.linkedin.com/in/mangesh-sawant-a568b665/',
    github: 'https://github.com/mangesh03',
    whatsapp: 'https://wa.me/917738554085',
    email: 'mailto:sawantmangesh3@gmail.com'
  },
  stats: [
    { label: 'Years Experience', value: '15+' },
    { label: 'Projects Completed', value: '68+' },
    { label: 'Client Satisfaction', value: '99.8%' },
    { label: 'Avg Performance Score', value: '98/100' }
  ]
};

export const TECH_PILLS = [
  'HTML5',
  'CSS3',
  'SCSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Vue.js',
  'Node.js',
  'REST APIs',
  'Figma to Code',
  'Web Performance'
];

export const ADVANTAGES: Advantage[] = [
  {
    id: 'performance',
    title: 'Performance Focused',
    description: 'Every line of code is optimized for speed, ensuring your application loads instantly and runs smoothly across all devices.',
    iconName: 'Zap'
  },
  {
    id: 'pixel-perfect',
    title: 'Pixel Perfect',
    description: 'Rigorous attention to detail translates design mockups into flawless, responsive UI components that look great on any screen size.',
    iconName: 'MonitorSmartphone'
  },
  {
    id: 'integration',
    title: 'Seamless Integration',
    description: 'Expertise in connecting frontend interfaces with backend REST APIs, ensuring robust data flow and dynamic user experiences.',
    iconName: 'Boxes'
  }
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discovery & Planning',
    description: 'Understanding your business goals, target audience, and technical requirements to create a solid foundation for the project.',
    details: [
      'Scope definition and architecture outline',
      'Design asset inspection (Figma/Sketch/XD)',
      'Tech stack and dependencies selection',
      'Sprint milestones and timeline breakdown'
    ]
  },
  {
    stepNumber: '02',
    title: 'Prototyping & Design',
    description: 'Translating ideas into wireframes and interactive prototypes to validate user flows and visual direction before coding begins.',
    details: [
      'Interactive design tokens setup',
      'Design system synchronization',
      'Micro-interaction and motion planning',
      'Accessibility (WCAG AA) pre-check'
    ]
  },
  {
    stepNumber: '03',
    title: 'Development & Integration',
    description: 'Writing clean, modular, and performant code using modern frameworks, integrating with necessary APIs and third-party services.',
    details: [
      'Component-driven frontend architecture',
      'Type-safe state management',
      'API integration with error boundary guards',
      'Responsive testing on mobile, tablet & desktop'
    ]
  },
  {
    stepNumber: '04',
    title: 'Testing & Launch',
    description: 'Rigorous cross-browser testing and performance optimization to ensure a flawless launch and smooth user experience.',
    details: [
      'Lighthouse 95+ performance optimization',
      'Cross-browser compatibility validation',
      'Production deployment and CDN setup',
      'Post-launch handoff & documentation'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'apex-analytics',
    title: 'Apex Financial Intelligence Dashboard',
    category: 'Dashboards',
    description: 'Real-time multi-asset financial trading terminal with customizable widgets, sub-second latency data feeds, and dark theme UI.',
    longDescription: 'Engineered a next-generation high-density financial analytics suite serving institutional traders. Rebuilt the frontend using React 19, TypeScript, and high-frequency WebSocket data caching to render 10,000+ data points per second with zero frame drops.',
    client: 'Apex Global Capital',
    year: '2024',
    role: 'Lead Frontend Architect',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    metrics: [
      { label: 'Page Load Speed', value: '0.6s' },
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Active Daily Users', value: '45K+' }
    ],
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'Recharts', 'Zustand'],
    features: [
      'Sub-50ms live orderbook chart rendering',
      'Draggable customizable grid workspace',
      'Dark mode engineered for low eye fatigue',
      'Offline caching with IndexedDB integration'
    ]
  },
  {
    id: 'lumina-ecommerce',
    title: 'Lumina Luxury Commerce Experience',
    category: 'E-Commerce',
    description: 'Ultra-fast headless commerce platform with 3D product previews, instant faceted filtering, and streamlined checkout.',
    longDescription: 'Created a bespoke luxury goods shopping experience featuring smooth micro-interactions, headless Shopify Storefront API integration, and optimistic cart updates that boosted mobile conversion rates by 42%.',
    client: 'Lumina Maison Paris',
    year: '2024',
    role: 'Senior UI Developer',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    metrics: [
      { label: 'Conversion Boost', value: '+42%' },
      { label: 'Mobile Bounce Rate', value: '-28%' },
      { label: 'Core Web Vitals', value: 'All Green' }
    ],
    tags: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Shopify API', 'Motion', 'Stripe'],
    features: [
      'Instant instant-search with fuzzy search indexing',
      'Seamless multi-currency and localization support',
      'Custom cart drawer with 1-click checkout flow',
      'Responsive touch gestures on mobile viewports'
    ]
  },
  {
    id: 'nexus-saas',
    title: 'Nexus Cloud DevOps Management Platform',
    category: 'Web Apps',
    description: 'Enterprise cloud infrastructure control plane with automated CI/CD pipeline monitors and role-based permissions.',
    longDescription: 'Led frontend development for a multi-tenant cloud orchestration tool. Designed and implemented an atomic component library, dynamic workflow node graphs, and real-time container log visualizers.',
    client: 'Nexus Cloud Inc.',
    year: '2023',
    role: 'Principal Frontend Engineer',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
    metrics: [
      { label: 'Dev Deployment Time', value: '-65%' },
      { label: 'Accessibility Rating', value: '100% WCAG' },
      { label: 'Design System Adoption', value: '100%' }
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Storybook', 'Vite'],
    features: [
      'Accessible keyboard-navigable command palette (Cmd+K)',
      'Real-time streaming terminal with colored log syntax',
      'Granular enterprise role-based access UI',
      'Comprehensive design token synchronization'
    ]
  },
  {
    id: 'pulse-health',
    title: 'Pulse Telehealth Patient Portal & Mobile UI',
    category: 'Mobile UI',
    description: 'HIPAA-compliant mobile-first teleconsultation web app with video calling, prescription tracking, and appointment booking.',
    longDescription: 'Engineered a clean, empathetic healthcare portal for patient-doctor virtual consultations with WebRTC video, calendar sync, and encrypted medical document uploads.',
    client: 'Pulse Medical Network',
    year: '2023',
    role: 'Senior Frontend Consultant',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    metrics: [
      { label: 'User Rating', value: '4.9/5' },
      { label: 'Consultations/Month', value: '120K+' },
      { label: 'Load Time on 3G', value: '1.2s' }
    ],
    tags: ['React', 'TypeScript', 'WebRTC', 'Tailwind CSS', 'PWA', 'Formik'],
    features: [
      'Smooth native-feeling PWA offline capabilities',
      'Integrated video call overlay with chat and notes',
      'Accessible high-contrast typography and buttons',
      'Instant SMS and push notification hooks'
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 'frontend-development',
    title: 'Custom Frontend Development',
    shortDesc: 'Modern, high-performance web applications built with React, Next.js, and TypeScript.',
    description: 'End-to-end development of robust, accessible, and scalable web interfaces tailored to your business goals. Clean code architecture ensuring seamless long-term maintenance.',
    iconName: 'Code2',
    estimatedTimeline: '2 - 4 Weeks',
    popular: true,
    deliverables: [
      'Fully responsive, accessible UI for all devices',
      'Type-safe TypeScript codebase with clean modular components',
      'Optimized asset pipeline with instant page loads',
      'Complete documentation & automated test setup'
    ],
    technologies: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite']
  },
  {
    id: 'figma-to-code',
    title: 'Figma to Pixel-Perfect Code',
    shortDesc: 'Flawless translation of UI/UX designs into responsive, production-ready frontend code.',
    description: 'Transform your Figma or Adobe XD designs into clean, accessible, and pixel-perfect HTML/CSS/React components with identical typography, spacing, and micro-interactions.',
    iconName: 'LayoutTemplate',
    estimatedTimeline: '1 - 2 Weeks',
    deliverables: [
      '100% pixel-matching design execution',
      'Fluid responsiveness from mobile (320px) to 4K displays',
      'Smooth CSS/Motion animations and hover states',
      'Clean semantic HTML5 structure with ARIA accessibility'
    ],
    technologies: ['Figma', 'HTML5', 'CSS3/SCSS', 'Tailwind CSS', 'Motion']
  },
  // {
  //   id: 'perf-optimization',
  //   title: 'Performance & Core Web Vitals',
  //   shortDesc: 'Speed audits, bundle reduction, and optimization for top Google Lighthouse scores.',
  //   description: 'Turn slow, sluggish websites into lightning-fast experiences. Thorough profiling, code splitting, lazy loading, and critical CSS inlining to achieve green Core Web Vitals.',
  //   iconName: 'Gauge',
  //   estimatedTimeline: '3 - 7 Days',
  //   startingPrice: '$1,200',
  //   deliverables: [
  //     'Comprehensive performance & Core Web Vitals audit',
  //     'Bundle size reduction & tree-shaking optimization',
  //     'Image & font loading optimization with zero layout shifts (CLS)',
  //     'Guaranteed 90+ Google Lighthouse performance score'
  //   ],
  //   technologies: ['Chrome DevTools', 'Lighthouse', 'Vite', 'Webpack', 'CDN']
  // },
  // {
  //   id: 'design-systems',
  //   title: 'Design Systems & Component Libraries',
  //   shortDesc: 'Reusable, documented, and accessible component libraries that scale your product.',
  //   description: 'Establish a unified design language across your entire product ecosystem with reusable tokens, customizable components, and interactive documentation.',
  //   iconName: 'Layers',
  //   estimatedTimeline: '3 - 5 Weeks',
  //   startingPrice: '$3,200',
  //   deliverables: [
  //     'Atomic component architecture (Buttons, Modals, Forms, etc.)',
  //     'Design token integration (Colors, Typography, Spacing)',
  //     'Storybook interactive documentation catalogue',
  //     'NPM package setup for internal team distribution'
  //   ],
  //   technologies: ['Storybook', 'Tailwind CSS', 'TypeScript', 'Radix UI', 'Rollup']
  // },
  // {
  //   id: 'api-integration',
  //   title: 'REST / GraphQL API Integration',
  //   shortDesc: 'Connecting frontend interfaces with robust backend APIs, state management, and error guards.',
  //   description: 'Seamlessly bind your UI to backend data sources, external SaaS APIs, authentication providers, and payment gateways with rock-solid error handling.',
  //   iconName: 'DatabaseZap',
  //   estimatedTimeline: '1 - 3 Weeks',
  //   startingPrice: '$1,500',
  //   deliverables: [
  //     'Type-safe API clients with Axios or TanStack Query',
  //     'Optimistic UI updates and resilient offline caching',
  //     'Auth flows (JWT, OAuth, Firebase, Supabase)',
  //     'Comprehensive error boundaries and toast feedback'
  //   ],
  //   technologies: ['REST APIs', 'GraphQL', 'TanStack Query', 'Axios', 'Zustand']
  // },
  {
    id: 'facebook-ads',
    title: 'Facebook & Instagram Ads Management',
    shortDesc: 'End-to-end Meta ad campaigns, pixel tracking, retargeting funnels, and ROAS optimization.',
    description: 'Full-funnel Facebook and Instagram advertising services to generate qualified leads and drive revenue. Includes campaign strategy, audience targeting, ad creatives guidance, Meta Pixel & Conversions API (CAPI) setup, and daily budget scaling.',
    iconName: 'Megaphone',
    estimatedTimeline: 'Ongoing / 1 - 2 Weeks Setup',
    popular: true,
    deliverables: [
      'Meta Business Manager & Ad Account full setup',
      'Meta Pixel + Conversions API (CAPI) server-side tracking',
      'Audience segmentation, Custom & Lookalike audiences',
      'High-converting ad copy & creative variation A/B testing',
      'Weekly performance reporting with ROAS and CAC optimization'
    ],
    technologies: ['Meta Ads Manager', 'Facebook Pixel', 'Conversions API (CAPI)', 'Instagram Ads', 'Audience Insights']
  },
  {
    id: 'google-ads',
    title: 'Google Ads ',
    shortDesc: 'High-intent Google Search, Display, YouTube, and Performance Max (PMax) campaigns.',
    description: 'Drive high-converting buyer traffic directly from Google search. Comprehensive keyword research, negative keywords filtering, responsive search ads, Google Tag Manager (GTM) conversion tracking, and continuous Quality Score optimization.',
    iconName: 'TrendingUp',
    estimatedTimeline: 'Ongoing / 1 - 2 Weeks Setup',
    popular: true,
    deliverables: [
      'Search, Display, Shopping & Performance Max (PMax) campaign setup',
      'In-depth competitor analysis & high-intent keyword research',
      'Google Tag Manager (GTM) & GA4 conversion tracking integration',
      'Negative keyword list optimization & Quality Score boosting',
      'Ad copywriting, extensions setup, and bi-weekly ROI reviews'
    ],
    technologies: ['Google Ads', 'Performance Max (PMax)', 'Google Tag Manager', 'GA4 Analytics', 'Search Console']
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2019 — Present',
    role: 'Lead UI & Frontend Consultant',
    company: 'Independent / Freelance',
    location: 'Mumbai, IN',
    description: 'Partnering with startups, SaaS companies, and digital agencies across US, Europe, and India to deliver modern high-performance web applications.',
    highlights: [
      'Delivered 40+ production web applications with 100% on-time completion record',
      'Engineered design systems adopted by multi-disciplinary product teams',
      'Achieved an average Lighthouse score of 98/100 across client deliverables'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Motion']
  },
  {
    period: '2015 — 2019',
    role: 'Senior Frontend Architect',
    company: 'TechMatrix Digital Solutions',
    location: 'Mumbai, IN',
    description: 'Led a team of 8 frontend engineers developing high-traffic enterprise portals and banking dashboards.',
    highlights: [
      'Migrated legacy monolithic frontend codebase to modular React/TypeScript architecture',
      'Reduced average customer onboarding drop-off by 35% with streamlined UI flows',
      'Mentored junior and mid-level developers on performance and accessibility standards'
    ],
    technologies: ['React', 'Redux', 'SCSS', 'Webpack', 'REST APIs', 'Jest']
  },
  {
    period: '2010 — 2015',
    role: 'UI/UX Developer',
    company: 'PixelCraft Interactive',
    location: 'Mumbai, IN',
    description: 'Designed and developed responsive websites, interactive campaign microsites, and custom WordPress/JavaScript themes.',
    highlights: [
      'Built 50+ bespoke brand websites with rich responsive animations',
      'Standardized cross-browser testing workflows across IE9+, Chrome, Firefox, and Safari',
      'Authored reusable CSS/SASS grid frameworks'
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'SCSS', 'jQuery', 'Bootstrap']
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Core Frontend',
    skills: [
      { name: 'JavaScript (ES6+)', level: 98, experience: '15+ yrs' },
      { name: 'TypeScript', level: 95, experience: '7+ yrs' },
      { name: 'React.js / Next.js', level: 96, experience: '9+ yrs' },
      { name: 'HTML5 & Semantic Markup', level: 99, experience: '15+ yrs' },
      { name: 'CSS3 / SCSS / PostCSS', level: 98, experience: '15+ yrs' },
      { name: 'Tailwind CSS', level: 97, experience: '5+ yrs' }
    ]
  },
  // {
  //   category: 'Architecture & State',
  //   skills: [
  //     { name: 'Zustand / Redux Toolkit', level: 94, experience: '8+ yrs' },
  //     { name: 'REST & GraphQL APIs', level: 95, experience: '10+ yrs' },
  //     { name: 'TanStack Query (React Query)', level: 92, experience: '4+ yrs' },
  //     { name: 'Design Systems & Tokens', level: 96, experience: '8+ yrs' },
  //     { name: 'Web Performance Optimization', level: 97, experience: '12+ yrs' },
  //     { name: 'Accessibility (WCAG 2.1 AA)', level: 92, experience: '6+ yrs' }
  //   ]
  // },
  {
    category: 'Tools & Workflow',
    skills: [
      { name: 'Figma to Code', level: 98, experience: '7+ yrs' },
      { name: 'Git / GitHub Workflow', level: 95, experience: '12+ yrs' },
      { name: 'Vite / Webpack / Esbuild', level: 93, experience: '8+ yrs' },
      { name: 'Motion / CSS Animations', level: 90, experience: '6+ yrs' },
      { name: 'Responsive Web Design', level: 99, experience: '15+ yrs' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'Mangesh is that rare senior developer who truly understands design nuance while writing exceptionally clean, lightning-fast code. He turned our complex Figma designs into a blazing fast dashboard ahead of schedule.',
    author: 'Vikram Mehta',
    role: 'VP of Product',
    company: 'Apex Global Capital',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    project: 'Apex Financial Intelligence'
  },
  {
    id: 't2',
    quote: 'Working with Mangesh was seamless. His attention to pixel perfection and Core Web Vitals gave our luxury store the smoothest mobile experience we could ask for. Conversions went up noticeably.',
    author: 'Elena Rousseau',
    role: 'Creative Director',
    company: 'Lumina Maison',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
    project: 'Lumina Commerce'
  },
  {
    id: 't3',
    quote: 'With 15+ years under his belt, Mangesh anticipates edge cases before they happen. His communication, architectural foresight, and responsiveness make him my go-to frontend partner.',
    author: 'Arun Dave',
    role: 'CTO & Co-founder',
    company: 'Nexus Cloud',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    project: 'Nexus DevOps Platform'
  }
];
