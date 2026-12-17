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
      projects: 'Réalisations',
      experience: 'Expérience',
      testimonials: 'Témoignages',
      process: 'Méthode',
      faq: 'FAQ',
      contact: 'Contact',
    },
    menu: {
      open: 'Ouvrir le menu',
      close: 'Fermer le menu',
    },
    locales: {
      label: 'Changer de langue',
      fr: '🇫🇷 Français',
      en: '🇬🇧 Anglais',
    },
  },

  common: {
    backToTop: 'Retour en haut',
    privacy: 'Confidentialité',
  },

  shell: {
    navigation: 'Navigation',
    onThisPage: 'Sur cette page',
    otherProjects: 'Autres réalisations',
    copyLink: 'Copier le lien',
    linkCopied: 'Lien copié',
    copyFailed: 'Copie impossible',
  },

  theme_toggle: {
    label: 'Changer de thème',
    light: 'Clair',
    dark: 'Sombre',
    system: 'Système',
  },

  section_hero: {
    role: 'Développeur full-stack',
    experience: "6+ ans d'expérience",
    availability: 'Disponible pour des missions freelance',
    cta: 'Discutons de votre projet',
    tagline:
      "Je conçois l'architecture, je développe et je mets en production des applications web, mobiles et SaaS, pour des fondateurs comme pour des équipes techniques.",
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
    intro:
      'Chaque mission se termine par du code livré dans votre dépôt, testé et documenté. Je prends en charge une application complète, une fonctionnalité, une API ou un audit de votre code.',
    items: [
      {
        title: 'Application web, mobile & SaaS',
        description:
          "Je construis l'application complète, du modèle de données et de l'API jusqu'au déploiement, avec les paiements Stripe. L'interface est web, ou une app iOS et Android en Flutter. J'ai livré Rise of Africa, Remo et SubsCopilot, et je développe l'app mobile d'AuraTax Bookkeeping.",
        format: 'Forfait sur devis',
      },
      {
        title: "Évolution & reprise d'application",
        description:
          "J'ajoute des fonctionnalités, je reprends du code legacy, je refactorise et je corrige les bugs. Je lis l'architecture avant de toucher au code pour éviter les régressions.",
        format: 'Forfait, ou à partir de 400 €/jour',
      },
      {
        title: 'API & back-end',
        description:
          "Je conçois des API REST, GraphQL ou tRPC en Node.js, Laravel ou Spring Boot. J'intègre des services comme Stripe, Twilio ou Resend, et j'optimise les requêtes lentes. Pour Jangolo, j'ai conçu une API en microservices documentée en OpenAPI.",
        format: 'Forfait sur devis',
      },
      {
        title: 'Audit de code & lead technique',
        description:
          "Je relis votre code, j'audite l'architecture avant une montée en charge et j'accompagne votre équipe. Sur AuraTax, j'ai encadré les développeurs pendant deux ans.",
        format: 'Forfait, ou à partir de 400 €/jour',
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
      'Quatre étapes, du premier message à la mise en ligne. À chaque moment, vous savez ce qui est fait, ce qui reste et ce que ça coûte.',
    steps: [
      {
        title: 'Cadrage',
        description:
          'Vous décrivez le projet. Je reviens sous 24 heures avec mes questions : objectif, existant, contraintes, échéance.',
      },
      {
        title: 'Devis',
        description:
          'Je vous envoie le périmètre, les livrables, le planning et le prix : un forfait, ou un tarif à la journée pour un accompagnement continu. Le travail commence une fois le devis validé.',
      },
      {
        title: 'Développement',
        description:
          "Vous suivez l'avancement sur un environnement de test, à chaque livraison. Si un point bloque, je vous le signale avec les options possibles.",
      },
      {
        title: 'Mise en production',
        description:
          'Je déploie, puis je vous remets le code dans votre dépôt, avec son historique et la documentation dont votre équipe a besoin pour le reprendre.',
      },
    ] satisfies ProcessStep[],
  },

  section_faq: {
    title: 'Questions fréquentes',
    items: [
      {
        question: 'Comment travaille-t-on ensemble à distance ?',
        answer:
          "Je suis basé à Douala (GMT+1) et je travaille en français et en anglais avec des clients en France, au Canada et en Afrique. On échange sur vos outils habituels (email, Slack, Teams, WhatsApp…), avec des horaires qui se recoupent facilement avec l'Europe et des points aménagés pour l'Amérique du Nord. Si vous le souhaitez, je signe un NDA ou tout autre document avant que vous me présentiez le projet.",
      },
      {
        question: 'Combien de temps faut-il pour un projet ?',
        answer:
          "Cela dépend du périmètre. Un MVP pour valider une idée se livre en quelques jours. Un SaaS complet (authentification, paiement, une dizaine d'écrans) prend 2 à 4 semaines une fois les spécifications prêtes, tests compris. Le planning précis figure dans le devis, et je vous préviens dès qu'un imprévu le décale.",
      },
      {
        question: 'Comment se passe la facturation ?',
        answer:
          "Au forfait pour un périmètre défini, ou à la journée pour un accompagnement continu, à partir de 400 € par jour. Au forfait, un acompte d'au moins 50 % est demandé à la commande, et la livraison finale se fait à réception du solde. Vous réglez par virement bancaire, par Mobile Money ou via ComeUp, qui sécurise le paiement jusqu'à la livraison. Je facture en tant qu'entrepreneur individuel enregistré au Cameroun, sous le NIU P090017370300K. Les montants sont facturés en euros, et les frais bancaires sont à la charge du client.",
      },
      {
        question: 'Pouvez-vous reprendre un projet existant ?',
        answer:
          "Oui, c'est une grande partie de mon travail. Je commence par lire l'architecture et identifier les risques, puis je propose les corrections et évolutions par ordre de priorité.",
      },
      {
        question: 'Avec quelles technologies travaillez-vous ?',
        answer:
          "Principalement TypeScript : React, Next.js, TanStack Start, Node.js (NestJS, Express), avec PostgreSQL, MongoDB et Redis. J'interviens aussi sur Laravel, Symfony et Spring Boot, et sur Flutter ou React Native pour les applications mobiles iOS et Android.",
      },
      {
        question: 'Que se passe-t-il après la livraison ?',
        answer:
          "Le code vous appartient : il est livré dans votre dépôt, avec son historique et la documentation nécessaire pour le faire évoluer sans moi. Je reste disponible pour corriger ce qui relève de ma livraison et pour faire évoluer l'application, ponctuellement ou dans le cadre d'un accompagnement régulier.",
      },
    ] satisfies FaqItem[],
  },

  section_jobs: {
    seeAll: 'Voir tout',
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
    kinds: { client: 'Client', product: 'Produit', employer: 'En interne' },
    title: 'Réalisations',
    eyebrow: 'Projets',
    description:
      'Sélection d’applications en production et d’outils open source que j’ai conçus et développés.',
    showProjects: 'Voir tout',
    visitWebsite: 'Visiter le site',
    defaultRole: 'Créateur',
    since: 'Depuis',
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
      'Décrivez votre projet en quelques lignes : contexte, objectif, échéance. Une question technique ponctuelle est aussi la bienvenue.',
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
        message: 'Lien vers l’existant, maquettes, budget envisagé…',
      },
      projectTypes: {
        'web-app': 'Application web / SaaS sur mesure',
        evolution: 'Évolution ou reprise d’application',
        api: 'API / intégration',
        audit: 'Audit de code / lead technique',
        other: 'Autre',
      } satisfies Record<ProjectType, string>,
      note: 'Réponse sous 24h.',
      privacy: {
        text: 'Vos informations servent uniquement à vous répondre.',
        link: 'Politique de confidentialité',
      },
      messages: {
        success: {
          title: 'Message envoyé',
          description:
            'Merci, je vous réponds sous 24 heures à l’adresse indiquée.',
          again: 'Envoyer un autre message',
        },
        error:
          'Une erreur s’est produite lors de l’envoi de votre message. Veuillez réessayer.',
      },
    },
  },

  notFound: {
    title: 'Page introuvable',
    eyebrow: 'Erreur 404',
    message:
      'Cette adresse ne mène à aucune page. Elle a peut-être changé, ou le lien contient une erreur.',
    suggestions: 'Vous cherchiez peut-être :',
  },

  breadcrumb: {
    label: 'Fil d’Ariane',
    home: 'Accueil',
    jobs: 'Expérience',
    projects: 'Réalisations',
    privacy: 'Confidentialité',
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

  privacy: {
    title: 'Politique de confidentialité',
    description:
      'Quelles données alfredmouelle.com collecte, pourquoi, qui les reçoit, combien de temps elles sont conservées et comment exercer vos droits.',
    updated: 'Mise à jour le 7 décembre 2026',
    sections: [
      {
        title: 'Responsable du traitement',
        content: [
          'Alfred Mouelle, entrepreneur individuel basé à Douala (Cameroun), NIU P090017370300K, est responsable des données collectées sur alfredmouelle.com. Pour toute question : contact@alfredmouelle.com.',
        ],
      },
      {
        title: 'Données collectées',
        content: [
          [
            'Formulaire de contact : votre nom, votre adresse email, le type de projet et votre message.',
            'Journaux techniques : adresse IP, navigateur, page demandée, date et heure. L’hébergeur et le réseau de diffusion les enregistrent à chaque visite.',
            'Préférence de thème : enregistrée dans le stockage local de votre navigateur. Elle ne quitte pas votre appareil.',
          ],
          'Le site n’utilise aucun cookie, aucun traceur publicitaire et aucun outil de suivi tiers.',
        ],
      },
      {
        title: 'Finalités et bases légales',
        content: [
          [
            'Répondre à votre demande et préparer un devis. Base légale : mesures précontractuelles prises à votre demande (article 6.1.b du RGPD).',
            'Assurer la sécurité du site et mesurer sa fréquentation de façon agrégée. Base légale : intérêt légitime (article 6.1.f du RGPD).',
          ],
          'Vos données ne sont ni vendues, ni utilisées pour de la prospection, ni ajoutées à une liste de diffusion.',
        ],
      },
      {
        title: 'Destinataires',
        content: [
          'Seul Alfred Mouelle lit vos messages. Ces prestataires traitent les données pour son compte :',
          [
            'Vercel : hébergement du site.',
            'Cloudflare : diffusion du site, protection contre les attaques et statistiques de visite agrégées, sans cookie.',
            'Resend : envoi des messages du formulaire.',
            'Google (Gmail) : réception et stockage des messages.',
          ],
          'Ces prestataires sont établis aux États-Unis. Les transferts reposent sur le cadre de protection des données UE-États-Unis (Data Privacy Framework) ou sur les clauses contractuelles types de la Commission européenne.',
        ],
      },
      {
        title: 'Durées de conservation',
        content: [
          [
            'Messages du formulaire : 3 ans après le dernier échange si aucune mission n’est conclue. Si une mission est conclue, pendant la mission, puis le temps imposé par les obligations comptables et fiscales.',
            'Journaux techniques : durée limitée fixée par Vercel et Cloudflare pour leurs besoins de sécurité.',
          ],
        ],
      },
      {
        title: 'Vos droits',
        content: [
          'Vous pouvez accéder à vos données, les rectifier, les effacer, en limiter le traitement, vous opposer à leur traitement ou en demander une copie dans un format réutilisable. Écrivez à contact@alfredmouelle.com : je réponds sous un mois.',
          'Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir l’autorité de protection des données de votre pays, par exemple la CNIL en France (cnil.fr).',
        ],
      },
      {
        title: 'Liens externes',
        content: [
          'Les liens vers ComeUp, GitHub et LinkedIn mènent à des sites qui appliquent leur propre politique de confidentialité.',
        ],
      },
    ] satisfies PolicySection[],
  },
} as const;
