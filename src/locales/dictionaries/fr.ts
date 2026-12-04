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
      projects: 'Réalisations',
      experience: 'Expérience',
      testimonials: 'Témoignages',
      process: 'Méthode',
      faq: 'FAQ',
      contact: 'Contact',
    },
    locales: {
      label: 'Changer de langue',
      fr: '🇫🇷 Français',
      en: '🇬🇧 Anglais',
    },
  },

  theme_toggle: {
    label: 'Changer de thème',
    light: 'Clair',
    dark: 'Sombre',
    system: 'Système',
  },

  section_hero: {
    experience: "6+ ans d'expérience",
    cta: 'Discutons de votre projet',
    tagline:
      "J'aide les porteurs de projet et les équipes techniques à concevoir des applications web durables et des SaaS évolutifs, du modèle de données jusqu'à l'interface.",
    description:
      'Développeur full-stack freelance avec plus de 6 ans d’expérience dans la création d’applications web et de SaaS. J’aide les porteurs de projet et les équipes techniques à concevoir des systèmes fiables, du modèle de données aux interfaces, avec un code maintenable et sans dette cachée.',
    downloadCvBtn: 'Télécharger mon CV',
    comeup: {
      badge: 'Top vendeur ComeUp',
      reviews: 'avis',
      positive: 'positifs',
      viewProfile: "Voir le profil d'Alfred Mouelle sur ComeUp",
    },
  },

  section_services: {
    title: 'Services',
    items: [
      {
        title: 'Application web & SaaS sur mesure',
        description:
          "De l'idée à la mise en production : modèle de données, API, interface, paiements Stripe et déploiement. C'est ce que j'ai livré pour Rise of Africa, et pour mes propres produits Remo et SubsCopilot.",
        format: 'Forfait sur devis',
      },
      {
        title: "Évolution & reprise d'application",
        description:
          "Nouvelles fonctionnalités, reprise de code legacy, refactorisation ciblée et correction de bugs. Je lis l'architecture avant de toucher au code pour éviter les régressions.",
        format: 'Forfait ou régie',
      },
      {
        title: 'API & back-end',
        description:
          "Conception d'API REST, GraphQL ou tRPC en Node.js, Laravel ou Spring Boot, intégrations tierces (Stripe, Twilio, Resend) et optimisation des requêtes lentes.",
        format: 'Forfait sur devis',
      },
      {
        title: 'Audit de code & lead technique',
        description:
          "Revue de code, audit d'architecture avant montée en charge et accompagnement de votre équipe, comme sur AuraTax où j'ai encadré les développeurs pendant deux ans.",
        format: 'Audit au forfait, accompagnement en régie',
      },
    ] satisfies Service[],
  },

  section_testimonials: {
    title: 'Témoignages',
    reviews: 'avis ComeUp',
    testimonials: [
      {
        quote:
          "Un travail très professionnel ! Alfred est à l'écoute, cherche à comprendre les besoins, est impliqué et proactif. Il est difficile de trouver un prestataire d'une telle qualité. Je recommande à 100 %.",
        author: 'Atelierpro145',
        context: "Création d'application SaaS · juin 2026",
      },
      {
        quote:
          "Alfred s'est montré à l'écoute, sérieux, méticuleux, rigoureux, professionnel. Il n'a pas hésité à aller au-delà de la prestation commandée, en recherchant le meilleur pour le projet.",
        author: 'Emeline12mb',
        context: "Développement d'API · mai 2026",
      },
      {
        quote:
          "Une prestation de migration qui n'était pas aisée, mais vous avez su faire preuve de conseil et de persévérance, et nous avons fini par la réussir. Merci pour votre aide.",
        author: 'Humanissimum',
        context: "Migration d'application · client récurrent · octobre 2023",
      },
      {
        quote: "Merci à Alfred pour l'intégration des API. Je recommande.",
        author: 'Edgar69',
        context: "Intégration d'API · février 2024",
      },
      {
        quote:
          "Deuxième fois que je travaille avec lui, et c'est toujours un réel plaisir : très réactif, le travail est soigné et fait avec professionnalisme. Je vous le recommande vivement.",
        author: 'morpheus67',
        context: "Développement d'API · novembre 2023",
      },
      {
        quote:
          'Extrêmement satisfait du travail réalisé par Alfred. Une livraison rapide, une qualité exceptionnelle et un service client hors pair.',
        author: 'AzerFradi',
        context: "Développement d'API · décembre 2023",
      },
    ] satisfies Testimonial[],
  },

  section_process: {
    title: 'Méthode',
    intro:
      'Je privilégie des schémas de données stricts, des interfaces directes et un code sans dette cachée, conçu pour être facilement repris et maintenu par vos équipes.',
    steps: [
      {
        title: 'Échange de cadrage',
        description:
          'Vous décrivez votre besoin, je pose les questions qui comptent : objectifs, existant, contraintes, délais. Réponse sous 24 heures.',
      },
      {
        title: 'Proposition & devis',
        description:
          'Je reviens avec un périmètre clair, les livrables, un planning et un prix fixé avant de commencer. Pas de surprise en cours de route.',
      },
      {
        title: 'Développement itératif',
        description:
          'Livraisons régulières sur un environnement de démonstration. Je remonte les points de blocage dès leur détection, avec des solutions concrètes.',
      },
      {
        title: 'Mise en production & passation',
        description:
          'Déploiement automatisé, code versionné proprement et documentation concise, pour que vous ou votre équipe puissiez reprendre la main sans friction.',
      },
    ] satisfies ProcessStep[],
  },

  section_faq: {
    title: 'Questions fréquentes',
    items: [
      {
        question: "Travaillez-vous avec des clients à l'étranger ?",
        answer:
          "Oui. Basé à Douala (GMT+1), je travaille en français et en anglais avec des clients en France, au Canada et en Afrique. Les horaires se recoupent facilement avec l'Europe, et je m'organise pour les points avec l'Amérique du Nord.",
      },
      {
        question: 'Comment se passe la facturation ?',
        answer:
          "Au forfait pour un périmètre défini, ou en régie pour un accompagnement continu. Vous pouvez aussi passer par ComeUp, qui sécurise le paiement jusqu'à la livraison.",
      },
      {
        question: 'Pouvez-vous reprendre un projet existant ?',
        answer:
          "Oui, c'est une grande partie de mon travail. Je commence par lire l'architecture et identifier les risques, puis je propose les corrections et évolutions par ordre de priorité.",
      },
      {
        question: 'À qui appartient le code ?',
        answer:
          'À vous. Le code est livré dans votre dépôt, avec son historique de commits et la documentation nécessaire pour le faire évoluer sans moi.',
      },
      {
        question: 'Avec quelles technologies travaillez-vous ?',
        answer:
          "Principalement TypeScript : React, Next.js, TanStack Start, Node.js (NestJS, Express), avec PostgreSQL, MongoDB et Redis. J'interviens aussi sur Laravel, Symfony et Spring Boot.",
      },
      {
        question: 'Et après la livraison ?',
        answer:
          "Je reste disponible pour corriger ce qui relève de ma livraison et pour faire évoluer l'application, ponctuellement ou dans le cadre d'un accompagnement régulier.",
      },
    ] satisfies FaqItem[],
  },

  section_jobs: {
    seeAll: 'Voir tout le parcours',
    present: "Aujourd'hui",
    title: 'Expérience',
    eyebrow: 'Parcours',
    description:
      'Entreprises et produits sur lesquels j’ai travaillé ces dernières années.',
    callout: {
      title: 'Recrutement ou mission ?',
      description:
        "Disponible pour des missions freelance ou des opportunités d'ingénierie logicielle.",
      cta: 'Me contacter',
    },
  },

  section_projects: {
    kinds: { client: 'Client', product: 'Produit' },
    title: 'Réalisations',
    eyebrow: 'Projets',
    description:
      'Sélection d’applications en production et d’outils open source que j’ai conçus et développés.',
    showProjects: 'Voir tout',
    visitWebsite: 'Visiter le site',
    defaultRole: 'Créateur',
    callout: {
      title: 'Un projet en tête ?',
      description:
        'Disponible pour concevoir et développer votre application web ou mobile.',
      cta: 'Me contacter',
    },
  },

  section_contact: {
    title: 'Travaillons ensemble',
    eyebrow: 'Contact',
    description:
      'Un projet en tête ou une question technique ? Envoyez-moi un message via le formulaire, je réponds sous 24 heures.',
    form: {
      fields: {
        email: 'Adresse email',
        message: 'Votre message',
        name: 'Nom complet',
        projectType: 'Type de projet',
        submit: 'Envoyer le message',
      },
      errors: {
        email: 'Veuillez saisir une adresse email valide.',
        name: 'Le nom doit contenir entre 2 et 100 caractères.',
        message: 'Le message doit contenir entre 10 et 5 000 caractères.',
        projectType: 'Choisissez un type de projet.',
      },
      placeholders: {
        projectType: 'Choisir…',
        message:
          'Contexte, objectif, délai souhaité, lien vers l’existant si besoin.',
      },
      projectTypes: {
        'web-app': 'Application web / SaaS sur mesure',
        evolution: 'Évolution ou reprise d’application',
        api: 'API / intégration',
        audit: 'Audit de code / lead technique',
        other: 'Autre',
      } satisfies Record<ProjectType, string>,
      note: 'Réponse sous 24h.',
      messages: {
        success: 'Message envoyé. Je vous réponds dans les plus brefs délais.',
        error:
          'Une erreur s’est produite lors de l’envoi de votre message. Veuillez réessayer.',
      },
    },
  },

  notFound: {
    title: '404 - Page non trouvée',
    message: "La page que vous recherchez n'existe pas.",
    backHome: "Retour à l'accueil",
  },

  breadcrumb: {
    home: 'Accueil',
    jobs: 'Expérience',
    projects: 'Réalisations',
  },

  job: {
    visitWebsite: 'Visiter le site',
    current: 'Poste actuel',
    period: {
      elapsed: 'Depuis',
      from: 'De',
      to: 'à',
    },
  },

  footer: {
    text: 'Conçu et développé par Alfred Mouelle. Tous droits réservés.',
    tagline:
      'Développeur full-stack freelance. Je conçois des applications web et mobiles fiables et performantes.',
    navTitle: 'Navigation',
    socialTitle: 'Réseaux',
  },
} as const;
