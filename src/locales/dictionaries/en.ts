import type { ProjectType } from '~/schemas/contact.schema';

import type {
  FaqItem,
  PolicySection,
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
    menu: {
      open: 'Open menu',
      close: 'Close menu',
    },
    locales: {
      label: 'Change Language',
      fr: '🇫🇷 French',
      en: '🇬🇧 English',
    },
  },

  common: {
    backToTop: 'Back to top',
    privacy: 'Privacy',
  },

  shell: {
    navigation: 'Navigation',
    onThisPage: 'On this page',
    otherProjects: 'Other projects',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    copyFailed: 'Could not copy',
  },

  theme_toggle: {
    label: 'Change theme',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },

  section_hero: {
    role: 'Full-stack developer',
    experience: '6+ years of exp.',
    availability: 'Available for freelance projects',
    cta: "Let's discuss your project",
    tagline:
      'I design the architecture, then build and ship web apps, mobile apps and SaaS products, for founders and engineering teams alike.',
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
    intro:
      'Every engagement ends with code delivered to your repository, tested and documented. I take on a complete application, a feature, an API, or an audit of your code.',
    items: [
      {
        title: 'Web, mobile & SaaS apps',
        description:
          'I build the complete application, from the data model and API to deployment, with Stripe payments. The interface is a web app, or an iOS and Android app in Flutter. I delivered Rise of Africa, Remo and SubsCopilot, and I am building the AuraTax Bookkeeping mobile app.',
        format: 'Fixed price, quoted per project',
      },
      {
        title: 'Feature work & app takeover',
        description:
          'I add features, take over legacy code, refactor and fix bugs. I read the architecture before touching the code to avoid regressions.',
        format: 'Fixed price, or from €400/day',
      },
      {
        title: 'APIs & back end',
        description:
          'I design REST, GraphQL or tRPC APIs in Node.js, Laravel or Spring Boot. I integrate services such as Stripe, Twilio or Resend, and I speed up slow queries. For Jangolo, I designed a microservices API documented with OpenAPI.',
        format: 'Fixed price, quoted per project',
      },
      {
        title: 'Code audit & technical leadership',
        description:
          'I review your code, audit the architecture before you scale, and support your team. On AuraTax, I led the developers for two years.',
        format: 'Fixed price, or from €400/day',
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
      'Four steps from first message to launch. At every point, you know what is done, what is left and what it costs.',
    steps: [
      {
        title: 'Scoping',
        description:
          'You describe the project. Within 24 hours, I come back with my questions: goal, existing system, constraints, deadline.',
      },
      {
        title: 'Quote',
        description:
          'I send the scope, deliverables, schedule and price: a fixed price, or a day rate for ongoing work. Work starts once you approve it.',
      },
      {
        title: 'Development',
        description:
          'You follow progress on a test environment with each delivery. If something blocks, I tell you and lay out the options.',
      },
      {
        title: 'Launch',
        description:
          'I deploy, then hand over the code in your repository, with its history and the documentation your team needs to take it over.',
      },
    ] satisfies ProcessStep[],
  },

  section_faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: 'How do we work together remotely?',
        answer:
          'I am based in Douala (GMT+1) and work in French and English with clients in France, Canada and Africa. We use the tools you already have (email, Slack, Teams, WhatsApp…), with working hours that overlap easily with Europe and calls arranged for North America. If you wish, I sign an NDA or any other document before you share the project.',
      },
      {
        question: 'How long does a project take?',
        answer:
          'It depends on the scope. An MVP to validate an idea ships in a few days. A complete SaaS (authentication, payments, around ten screens) takes 2 to 4 weeks once the specifications are ready, testing included. The exact schedule is in the quote, and I let you know as soon as something unexpected shifts it.',
      },
      {
        question: 'How does billing work?',
        answer:
          'Fixed price for a defined scope, or a day rate for ongoing work, from €400 per day. For fixed-price projects, a deposit of at least 50% is due upfront, and final delivery happens once the balance is paid. You can pay by bank transfer, by Mobile Money or through ComeUp, which holds the payment until delivery. I invoice as a sole proprietor registered in Cameroon, under tax ID (NIU) P090017370300K. Amounts are invoiced in euros, and bank fees are paid by the client.',
      },
      {
        question: 'Can you take over an existing project?',
        answer:
          'Yes, it is a large part of my work. I start by reading the architecture and identifying the risks, then propose fixes and improvements in order of priority.',
      },
      {
        question: 'Which technologies do you use?',
        answer:
          'Mostly TypeScript: React, Next.js, TanStack Start, Node.js (NestJS, Express), with PostgreSQL, MongoDB and Redis. I also work with Laravel, Symfony and Spring Boot, and with Flutter or React Native for iOS and Android apps.',
      },
      {
        question: 'What happens after delivery?',
        answer:
          'The code is yours: it is delivered to your repository, with its history and the documentation needed to keep evolving it without me. I stay available to fix anything related to my delivery and to keep improving the application, on demand or as ongoing support.',
      },
    ] satisfies FaqItem[],
  },

  section_jobs: {
    seeAll: 'See all',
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
    kinds: { client: 'Client', product: 'Product', employer: 'In-house' },
    title: 'Projects',
    eyebrow: 'Work',
    description:
      'A selection of production apps and open-source tools I designed and built.',
    showProjects: 'See all',
    visitWebsite: 'Visit website',
    defaultRole: 'Creator',
    since: 'Since',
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
      'Describe your project in a few lines: context, goal, deadline. A one-off technical question is welcome too.',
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
        message: 'Link to the existing product, mockups, expected budget…',
      },
      projectTypes: {
        'web-app': 'Custom web app / SaaS',
        evolution: 'App evolution or takeover',
        api: 'API / integration',
        audit: 'Code audit / technical lead',
        other: 'Other',
      } satisfies Record<ProjectType, string>,
      note: 'Replies within 24 hours.',
      privacy: {
        text: 'Your details are only used to reply to you.',
        link: 'Privacy policy',
      },
      messages: {
        success: {
          title: 'Message sent',
          description:
            'Thanks, I will reply within 24 hours at the address you provided.',
          again: 'Send another message',
        },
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
    title: 'Page not found',
    eyebrow: 'Error 404',
    message:
      'This address does not lead to any page. It may have changed, or the link contains a typo.',
    suggestions: 'You may be looking for:',
  },

  breadcrumb: {
    label: 'Breadcrumb',
    home: 'Home',
    jobs: 'Experience',
    projects: 'Projects',
    privacy: 'Privacy',
  },

  privacy: {
    title: 'Privacy policy',
    description:
      'What data alfredmouelle.com collects, why, who receives it, how long it is kept and how to exercise your rights.',
    updated: 'Updated on December 7, 2026',
    sections: [
      {
        title: 'Data controller',
        content: [
          'Alfred Mouelle, a sole proprietor based in Douala (Cameroon), tax ID (NIU) P090017370300K, is responsible for the data collected on alfredmouelle.com. For any question: contact@alfredmouelle.com.',
        ],
      },
      {
        title: 'Data collected',
        content: [
          [
            'Contact form: your name, email address, project type and message.',
            'Technical logs: IP address, browser, requested page, date and time. The host and the delivery network record them on every visit.',
            'Theme preference: saved in your browser’s local storage. It never leaves your device.',
          ],
          'The site uses no cookies, no advertising trackers and no third-party tracking tools.',
        ],
      },
      {
        title: 'Purposes and legal bases',
        content: [
          [
            'Answering your request and preparing a quote. Legal basis: pre-contractual steps taken at your request (Article 6(1)(b) GDPR).',
            'Keeping the site secure and measuring traffic in aggregate. Legal basis: legitimate interest (Article 6(1)(f) GDPR).',
          ],
          'Your data is never sold, used for marketing or added to a mailing list.',
        ],
      },
      {
        title: 'Recipients',
        content: [
          'Only Alfred Mouelle reads your messages. These providers process data on his behalf:',
          [
            'Vercel: hosting.',
            'Cloudflare: content delivery, attack protection and aggregate visit statistics, without cookies.',
            'Resend: sending contact form messages.',
            'Google (Gmail): receiving and storing messages.',
          ],
          'These providers are based in the United States. Transfers rely on the EU-US Data Privacy Framework or on the European Commission’s standard contractual clauses.',
        ],
      },
      {
        title: 'Retention periods',
        content: [
          [
            'Contact form messages: 3 years after the last exchange if no engagement follows. If an engagement follows, for its duration, then as long as accounting and tax obligations require.',
            'Technical logs: a limited period set by Vercel and Cloudflare for their security needs.',
          ],
        ],
      },
      {
        title: 'Your rights',
        content: [
          'You can access, correct or delete your data, restrict or object to its processing, or request a copy in a reusable format. Write to contact@alfredmouelle.com: I reply within one month.',
          'If you believe your rights are not respected, you can lodge a complaint with the data protection authority of your country, such as the CNIL in France (cnil.fr).',
        ],
      },
      {
        title: 'External links',
        content: [
          'Links to ComeUp, GitHub and LinkedIn lead to sites that apply their own privacy policies.',
        ],
      },
    ] satisfies PolicySection[],
  },
} as const;
