import * as v from 'valibot';

export const PROJECT_TYPES = [
  'web-app',
  'evolution',
  'api',
  'audit',
  'other',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
} as const;

export const CONTACT_SCHEMA = v.object({
  name: v.pipe(
    v.string(),
    v.trim(),
    v.minLength(CONTACT_LIMITS.name.min),
    v.maxLength(CONTACT_LIMITS.name.max)
  ),
  email: v.pipe(
    v.string(),
    v.trim(),
    v.email(),
    v.maxLength(CONTACT_LIMITS.email.max)
  ),
  projectType: v.picklist(PROJECT_TYPES),
  message: v.pipe(
    v.string(),
    v.trim(),
    v.minLength(CONTACT_LIMITS.message.min),
    v.maxLength(CONTACT_LIMITS.message.max)
  ),
});

export type ContactRequest = v.InferOutput<typeof CONTACT_SCHEMA>;
