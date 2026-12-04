import { actions } from 'astro:actions';
import { type ReactElement, useState } from 'react';
import { valibotResolver } from '@hookform/resolvers/valibot';
import {
  type ControllerRenderProps,
  type FieldPath,
  useForm,
  useFormContext,
} from 'react-hook-form';
import { toast } from 'sonner';

import { CONTACT_SCHEMA, type ContactRequest } from '~/schemas/contact.schema';

import { Button } from '~/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '~/components/ui/form';
import { Input } from '~/components/ui/input';
import { Textarea } from '~/components/ui/textarea';

import { cn } from '~/lib/utils';

interface Labels {
  fields: {
    name: string;
    email: string;
    subject: string;
    message: string;
    submit: string;
  };
  errors: { name: string; email: string; subject: string; message: string };
  placeholders: { subject: string; message?: string };
  note?: string;
  messages: { success: string; error: string };
}

const FIELD_CLASS =
  'rounded border-border/70 bg-card/50 placeholder:text-muted-foreground/50 focus:bg-background focus:not-aria-[invalid=true]:border-primary aria-[invalid=true]:border-destructive';

function ContactField<TName extends FieldPath<ContactRequest>>({
  name,
  label,
  error,
  children,
}: {
  name: TName;
  label: string;
  error: string;
  children: (
    field: ControllerRenderProps<ContactRequest, TName> & { className: string }
  ) => ReactElement;
}) {
  const { control } = useFormContext<ContactRequest>();

  return (
    <FormField
      name={name}
      control={control}
      render={({ field }) => (
        <FormItem className="flex flex-col items-start justify-start gap-y-1.5">
          <FormLabel className="text-xs font-medium text-foreground">
            {label}
          </FormLabel>
          <FormControl>
            {children({ ...field, className: FIELD_CLASS })}
          </FormControl>
          <FormMessage className="text-[0.8rem]">{error}</FormMessage>
        </FormItem>
      )}
    />
  );
}

interface ContactFormProps {
  labels: Labels;
  variant?: 'default' | 'craft';
}

export function ContactForm({ labels, variant = 'default' }: ContactFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const form = useForm<ContactRequest>({
    resolver: valibotResolver(CONTACT_SCHEMA),
    defaultValues: { name: '', email: '', message: '', subject: '' },
  });

  const isCraft = variant === 'craft';

  const onSubmit = async (values: ContactRequest) => {
    setSubmitting(true);
    const fd = new FormData();
    fd.set('name', values.name);
    fd.set('email', values.email);
    fd.set('subject', values.subject);
    fd.set('message', values.message);

    try {
      const { error } = await actions.contact(fd);
      if (error) {
        toast.error(labels.messages.error);
        return;
      }
      form.reset();
      toast.success(labels.messages.success);
    } catch (err) {
      console.error(err);
      toast.error(labels.messages.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form
        id="contact-form"
        className={cn('flex flex-col', isCraft ? 'gap-y-5' : 'gap-y-6')}
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="grid gap-x-4 gap-y-4 md:grid-cols-2">
          <ContactField
            name="name"
            label={labels.fields.name}
            error={labels.errors.name}
          >
            {(field) => <Input autoComplete="name" {...field} />}
          </ContactField>

          <ContactField
            name="email"
            label={labels.fields.email}
            error={labels.errors.email}
          >
            {(field) => <Input type="email" autoComplete="email" {...field} />}
          </ContactField>
        </div>

        <ContactField
          name="subject"
          label={labels.fields.subject}
          error={labels.errors.subject}
        >
          {(field) => (
            <Input placeholder={labels.placeholders.subject} {...field} />
          )}
        </ContactField>

        <ContactField
          name="message"
          label={labels.fields.message}
          error={labels.errors.message}
        >
          {(field) => (
            <Textarea
              placeholder={labels.placeholders.message || '...'}
              rows={4}
              {...field}
            />
          )}
        </ContactField>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          {labels.note ? (
            <p className="font-mono text-xs text-muted-foreground">
              {labels.note}
            </p>
          ) : (
            <span />
          )}
          <Button
            type="submit"
            isLoading={submitting}
            className="border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary font-mono text-xs font-semibold px-5 py-2.5 shadow-xs self-end sm:self-auto"
          >
            {labels.fields.submit}
          </Button>
        </div>
      </form>
    </Form>
  );
}
