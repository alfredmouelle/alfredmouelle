import type { ProjectType } from '~/schemas/contact.schema';

import type {
  FaqItem,
  ProcessStep,
  Service,
  Testimonial,
} from '~/locales/sections';

export default {
  navbar: {
    links: {
      services: 'Services',
      projects: 'Projects',
      experience: 'Experience',
      testimonials: 'Testimonials',
      process: 'Process',
      faq: 'FAQ',
      contact: 'Contact',
    },
    locales: {
      label: 'Change Language',
      fr: '🇫🇷 French',
      en: '🇬🇧 English',
    },
  },

  theme_toggle: {
    label: 'Change theme',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },

  section_hero: {
    experience: '6+ years of exp.',
    cta: "Let's discuss your project",
    tagline:
      'Helping founders and engineering teams build reliable web applications and scalable SaaS products, from database schemas to polished interfaces.',
    description:
      'Full-stack developer with over six years of experience building web applications and SaaS products. I work with founders and engineering teams to turn ideas into reliable, production-ready software with clean data models and maintainable code.',
    downloadCvBtn: 'Download Resume',
    comeup: {
      badge: 'Top-rated on ComeUp',
      reviews: 'reviews',
      positive: 'positive',
      viewProfile: 'View Alfred Mouelle profile on ComeUp',
    },
  },

  section_services: {
    title: 'Services',
    items: [
      {
        title: 'Custom web apps & SaaS',
        description:
          'From idea to production: data model, API, interface, Stripe payments and deployment. It is what I delivered for Rise of Africa, and for my own products Remo and SubsCopilot.',
        format: 'Fixed price, on quote',
      },
      {
        title: 'Feature work & app takeover',
        description:
          'New features, legacy code takeover, targeted refactoring and bug fixing. I read the architecture before touching the code, so nothing regresses.',
        format: 'Fixed price or time and materials',
      },
      {
        title: 'APIs & back end',
        description:
          'REST, GraphQL or tRPC APIs in Node.js, Laravel or Spring Boot, third-party integrations (Stripe, Twilio, Resend) and slow query optimization.',
        format: 'Fixed price, on quote',
      },
      {
        title: 'Code audit & technical leadership',
        description:
          'Code reviews, architecture audits before scaling, and support for your team, as on AuraTax, where I led the developers for two years.',
        format: 'Fixed-price audit, ongoing support by the day',
      },
    ] satisfies Service[],
  },

  section_testimonials: {
    title: 'Testimonials',
    reviews: 'ComeUp reviews',
    testimonials: [
      {
        quote:
          'Very professional work! Alfred listens, seeks to understand the needs, and is committed and proactive. It is hard to find a provider of this quality. I recommend him 100%.',
        author: 'Atelierpro145',
        context: 'SaaS development · June 2026 · translated from French',
      },
      {
        quote:
          'Alfred was attentive, serious, meticulous, rigorous and professional. He did not hesitate to go beyond the service ordered, looking for what was best for the project.',
        author: 'Emeline12mb',
        context: 'API development · May 2026 · translated from French',
      },
      {
        quote:
          'A migration that was far from easy, but you showed sound advice and perseverance, and we got it done in the end. Thank you for your help.',
        author: 'Humanissimum',
        context:
          'App migration · repeat client · October 2023 · translated from French',
      },
      {
        quote: 'Thanks to Alfred for the API integration. I recommend him.',
        author: 'Edgar69',
        context: 'API integration · February 2024 · translated from French',
      },
      {
        quote:
          'Second time working with him, and it is always a real pleasure: very responsive, with careful, professional work. I highly recommend him.',
        author: 'morpheus67',
        context: 'API development · November 2023 · translated from French',
      },
      {
        quote:
          "Extremely satisfied with Alfred's work. Fast delivery, exceptional quality and outstanding customer service.",
        author: 'AzerFradi',
        context: 'API development · December 2023 · translated from French',
      },
    ] satisfies Testimonial[],
  },

  section_process: {
    title: 'Process',
    intro:
      'I focus on strict data modeling, responsive interfaces, and maintainable code that your team can operate and scale without surprises.',
    steps: [
      {
        title: 'Discovery',
        description:
          'You describe what you need, and I ask the questions that matter: goals, existing system, constraints, timeline. Reply within 24 hours.',
      },
      {
        title: 'Proposal & quote',
        description:
          'I come back with a clear scope, deliverables, a schedule and a price agreed before work starts. No surprises along the way.',
      },
      {
        title: 'Iterative development',
        description:
          'Regular deliveries on a preview environment. I flag blockers as soon as I spot them, with concrete solutions.',
      },
      {
        title: 'Release & handover',
        description:
          'Automated deployment, cleanly versioned code and concise documentation, so you or your team can take over without friction.',
      },
    ] satisfies ProcessStep[],
  },

  section_faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: 'Do you work with clients abroad?',
        answer:
          'Yes. Based in Douala (GMT+1), I work in French and English with clients in France, Canada and Africa. Working hours overlap easily with Europe, and I make room for calls with North America.',
      },
      {
        question: 'How does billing work?',
        answer:
          'Fixed price for a defined scope, or time and materials for ongoing work. You can also go through ComeUp, which holds the payment until delivery.',
      },
      {
        question: 'Can you take over an existing project?',
        answer:
          'Yes, it is a large part of my work. I start by reading the architecture and identifying the risks, then propose fixes and improvements in order of priority.',
      },
      {
        question: 'Who owns the code?',
        answer:
          'You do. The code is delivered to your repository, with its commit history and the documentation needed to keep evolving it without me.',
      },
      {
        question: 'Which technologies do you use?',
        answer:
          'Mostly TypeScript: React, Next.js, TanStack Start, Node.js (NestJS, Express), with PostgreSQL, MongoDB and Redis. I also work with Laravel, Symfony and Spring Boot.',
      },
      {
        question: 'What happens after delivery?',
        answer:
          'I stay available to fix anything related to my delivery and to keep improving the application, on demand or as ongoing support.',
      },
    ] satisfies FaqItem[],
  },

  section_jobs: {
    seeAll: 'See full experience',
    present: 'Present',
    title: 'Experience',
    eyebrow: 'Career',
    description: 'Companies and products I have worked on over the years.',
    callout: {
      title: 'Hiring or contract?',
      description: 'Available for freelance contracts and engineering roles.',
      cta: 'Get in touch',
    },
  },

  section_projects: {
    kinds: { client: 'Client', product: 'Product' },
    title: 'Projects',
    eyebrow: 'Work',
    description:
      'A selection of production apps and open-source tools I designed and built.',
    showProjects: 'See all',
    visitWebsite: 'Visit website',
    defaultRole: 'Creator',
    callout: {
      title: 'Have a project in mind?',
      description: 'Available to design and build your web or mobile product.',
      cta: 'Get in touch',
    },
  },

  section_contact: {
    title: "Let's work together",
    eyebrow: 'Contact',
    description:
      'Have a project in mind or want to talk shop? Drop a note below and I will reply within 24 hours.',
    form: {
      fields: {
        email: 'Your email address',
        message: 'Your message',
        name: 'Your full name',
        projectType: 'Project type',
        submit: 'Send message',
      },
      errors: {
        email: 'Please enter a valid email address.',
        name: 'Your name must be between 2 and 100 characters long.',
        projectType: 'Please choose a project type.',
        message: 'Your message must be between 10 and 5,000 characters long.',
      },
      placeholders: {
        projectType: 'Choose…',
        message:
          'Context, goal, desired timeline, link to the existing product if any.',
      },
      projectTypes: {
        'web-app': 'Custom web app / SaaS',
        evolution: 'App evolution or takeover',
        api: 'API / integration',
        audit: 'Code audit / technical lead',
        other: 'Other',
      } satisfies Record<ProjectType, string>,
      note: 'Replies within 24 hours.',
      messages: {
        success: 'Message sent. I will get back to you shortly.',
        error:
          'An error occurred while sending your message. Please try again.',
      },
    },
  },

  job: {
    visitWebsite: 'Visit website',
    current: 'Current',
    period: {
      elapsed: 'Since',
      from: 'From',
      to: 'to',
    },
  },

  notFound: {
    title: '404 - Page Not Found',
    message: 'The page you are looking for does not exist.',
    backHome: 'Back to Home',
  },

  breadcrumb: {
    home: 'Home',
    jobs: 'Experience',
    projects: 'Projects',
  },

  footer: {
    text: 'Built by Alfred Mouelle. All rights reserved.',
    tagline: 'Full-stack developer building reliable web and mobile products.',
    navTitle: 'Navigation',
    socialTitle: 'Social',
  },
} as const;
