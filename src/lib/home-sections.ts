import { getJobs } from '~/lib/jobs';
import { getProjects } from '~/lib/projects';
import { getDictionary, type Locale } from '~/locales';

export const HOME_SECTION_IDS = [
  'services',
  'projects',
  'experience',
  'testimonials',
  'process',
  'faq',
  'contact',
] as const;

export type HomeSectionId = (typeof HOME_SECTION_IDS)[number];

export const getHomeSectionIds = async (
  locale: Locale
): Promise<HomeSectionId[]> => {
  const dict = getDictionary(locale);
  const [projects, jobs] = await Promise.all([
    getProjects(locale),
    getJobs(locale),
  ]);

  const visible: Record<HomeSectionId, boolean> = {
    services: true,
    projects: projects.length > 0,
    experience: jobs.length > 0,
    testimonials: dict.section_testimonials.testimonials.length > 0,
    process: true,
    faq: dict.section_faq.items.length > 0 || import.meta.env.DEV,
    contact: true,
  };

  return HOME_SECTION_IDS.filter((id) => visible[id]);
};
