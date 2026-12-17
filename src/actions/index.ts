import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro/zod';

import { CONTACT_LIMITS, PROJECT_TYPES } from '~/schemas/contact.schema';

import { ContactEmail } from '~/emails/contact.email';
import { getResend } from '~/lib/resend';
import { getDictionary } from '~/locales';

const ContactInput = z.object({
  name: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.name.min)
    .max(CONTACT_LIMITS.name.max),
  email: z.email().max(CONTACT_LIMITS.email.max),
  projectType: z.enum(PROJECT_TYPES),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.message.min)
    .max(CONTACT_LIMITS.message.max),
  website: z.string().optional(),
});

const PROJECT_TYPE_LABELS =
  getDictionary('fr').section_contact.form.projectTypes;

export const server = {
  contact: defineAction({
    accept: 'form',
    input: ContactInput,
    handler: async ({ website, ...input }) => {
      if (website) return { success: true as const };

      const projectType = PROJECT_TYPE_LABELS[input.projectType];

      try {
        const resend = getResend();
        const { error } = await resend.emails.send({
          to: 'alfredmouelle@gmail.com',
          replyTo: input.email,
          react: ContactEmail({ ...input, projectType }),
          from: 'Mon Portfolio <infos@resend.dev>',
          subject: `[Portfolio] ${projectType} · ${input.name}`,
        });
        if (error) throw error;
        return { success: true as const };
      } catch (error) {
        console.error(error);
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to send email',
        });
      }
    },
  }),
};
