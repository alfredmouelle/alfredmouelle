import type { Locale } from '~/locales';
import { getDomain } from '~/utils/domain';

const domain = getDomain();

export interface SiteMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  ogType: 'website' | 'article';
  canonical: string;
  twitter: {
    creator: string;
    creatorId: string;
    site: string;
  };
  robots: { index: boolean; follow: boolean };
  googleVerification: string;
  manifest: string;
  icons: {
    favicon: string;
    apple: string;
    svg: string;
  };
}

const metadata: Record<Locale, SiteMetadata> = {
  fr: {
    title: 'Alfred Mouelle - Développeur full-stack freelance',
    description:
      'Alfred Mouelle, développeur full-stack freelance : applications web et SaaS sur mesure, reprise de code existant, API et audit technique.',
    keywords: [
      'portfolio développeur full-stack',
      'Alfred Mouelle',
      'développeur web freelance',
      'développeur mobile freelance',
      'React',
      'Node.js',
      'TypeScript',
      'Astro',
      'React Native',
      'JavaScript',
      'développeur frontend',
      'développeur backend',
      'développement web sur mesure',
      'optimisation des performances web',
      'développement responsive',
      'SEO technique',
      'freelance full-stack',
    ],
    ogImage: '/assets/images/og.webp',
    ogType: 'website',
    canonical: `${domain}/fr`,
    twitter: {
      creator: 'Alfred Mouelle',
      creatorId: '@alfredmouelle',
      site: domain,
    },
    robots: { index: true, follow: true },
    googleVerification: '1UkBQgE4Mk9e9-dhGk1NiHAzu5d80bPt3NKUaqoUyDM',
    manifest: '/manifest.webmanifest',
    icons: {
      favicon: '/favicon.ico',
      apple: '/apple-touch-icon.webp',
      svg: '/assets/logo.svg',
    },
  },
  en: {
    title: 'Alfred Mouelle - Freelance Full-Stack Developer',
    description:
      'Alfred Mouelle, freelance full-stack developer: custom web apps and SaaS, legacy code takeover, APIs, and technical audits.',
    keywords: [
      'full-stack developer portfolio',
      'Alfred Mouelle',
      'freelance web developer',
      'freelance mobile developer',
      'React',
      'Node.js',
      'TypeScript',
      'Astro',
      'React Native',
      'JavaScript',
      'frontend developer',
      'backend developer',
      'custom web development',
      'web performance optimization',
      'responsive development',
      'technical SEO',
      'full-stack freelance',
    ],
    ogImage: '/assets/images/og.webp',
    ogType: 'website',
    canonical: `${domain}/en`,
    twitter: {
      creator: 'Alfred Mouelle',
      creatorId: '@alfredmouelle',
      site: domain,
    },
    robots: { index: true, follow: true },
    googleVerification: '1UkBQgE4Mk9e9-dhGk1NiHAzu5d80bPt3NKUaqoUyDM',
    manifest: '/manifest.webmanifest',
    icons: {
      favicon: '/favicon.ico',
      apple: '/apple-touch-icon.webp',
      svg: '/assets/logo.svg',
    },
  },
};

export const AppConfig = {
  defaultMetadataLocale: 'fr' as Locale,
  domain,
  siteName: 'Portfolio Alfred Mouelle',
  author: {
    name: 'Alfred Mouelle',
    url: domain,
    jobTitle: {
      fr: 'Développeur full-stack freelance',
      en: 'Freelance Full-Stack Developer',
    } as Record<Locale, string>,
    email: 'contact@alfredmouelle.com',
    image: '/assets/images/og.webp',
    sameAs: [
      'https://github.com/alfredmouelle',
      'https://www.linkedin.com/in/alfredmouelle',
      'https://comeup.com/@alfredmouelle',
    ],
  },
  metadata,
} as const;
