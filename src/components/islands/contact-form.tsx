import { actions } from 'astro:actions';
import {
  type BaseSyntheticEvent,
  type ReactElement,
  useRef,
  useState,
} from 'react';
import { valibotResolver } from '@hookform/resolvers/valibot';
import { flushSync } from 'react-dom';
import {
  type ControllerRenderProps,
  type FieldPath,
  useForm,
  useFormContext,
} from 'react-hook-form';
import { toast } from 'sonner';

import {
  CONTACT_SCHEMA,
  type ContactRequest,
  PROJECT_TYPES,
  type ProjectType,
} from '~/schemas/contact.schema';

import { Icon } from '~/components/icons';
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
    projectType: string;
    message: string;
    submit: string;
  };
  errors: {
    name: string;
    email: string;
    projectType: string;
    message: string;
  };
  placeholders: { projectType: string; message: string };
  projectTypes: Record<ProjectType, string>;
  note?: string;
  privacy: { text: string; link: string; href: string };
  messages: {
    success: { title: string; description: string; again: string };
    error: string;
  };
}

const FIELD_CLASS =
  'rounded border-border/70 bg-card/50 placeholder:text-muted-foreground/50 focus:bg-background focus:not-aria-[invalid=true]:border-primary aria-[invalid=true]:border-destructive';

const CHEVRON_ICON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2371717a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`;

const SELECT_CLASS =
  'flex h-11 w-full cursor-pointer items-center appearance-none border supports-[appearance:base-select]:[appearance:base-select] bg-position-[right_0.875rem_center] bg-no-repeat py-2 pr-10 pl-3.5 text-base transition-colors hover:border-ring/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 invalid:text-muted-foreground/50 md:text-sm';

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
  const [sent, setSent] = useState(false);
  const confirmationRef = useRef<HTMLHeadingElement>(null);
  const form = useForm<ContactRequest>({
    resolver: valibotResolver(CONTACT_SCHEMA),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', message: '' },
  });

  const isCraft = variant === 'craft';

  const onSubmit = async (
    values: ContactRequest,
    event?: BaseSyntheticEvent
  ) => {
    setSubmitting(true);
    const fd = new FormData();
    fd.set('name', values.name);
    fd.set('email', values.email);
    fd.set('projectType', values.projectType);
    fd.set('message', values.message);
    if (event?.target instanceof HTMLFormElement) {
      fd.set(
        'website',
        String(new FormData(event.target).get('website') ?? '')
      );
    }

    try {
      const { error } = await actions.contact(fd);
      if (error) {
        toast.error(labels.messages.error);
        return;
      }
      form.reset();
      flushSync(() => setSent(true));
      confirmationRef.current?.focus();
    } catch (err) {
      console.error(err);
      toast.error(labels.messages.error);
    } finally {
      setSubmitting(false);
    }
  };

  const sendAnother = () => {
    flushSync(() => setSent(false));
    form.setFocus('name');
  };

  if (sent) {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-y-4 rounded border border-border/70 bg-card/50 p-6"
      >
        <Icon name="circleCheck" className="size-6 text-primary" />
        <div className="space-y-1.5">
          <h3
            ref={confirmationRef}
            tabIndex={-1}
            className="font-display text-lg font-semibold text-foreground outline-none"
          >
            {labels.messages.success.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {labels.messages.success.description}
          </p>
        </div>
        <Button variant="outline" onClick={sendAnother}>
          {labels.messages.success.again}
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        id="contact-form"
        noValidate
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
          name="projectType"
          label={labels.fields.projectType}
          error={labels.errors.projectType}
        >
          {({ className, value, ...field }) => (
            <select
              {...field}
              value={value ?? ''}
              required
              className={cn(SELECT_CLASS, className)}
              style={{ backgroundImage: CHEVRON_ICON }}
            >
              <option value="" disabled>
                {labels.placeholders.projectType}
              </option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type} className="text-foreground">
                  {labels.projectTypes[type]}
                </option>
              ))}
            </select>
          )}
        </ContactField>

        <ContactField
          name="message"
          label={labels.fields.message}
          error={labels.errors.message}
        >
          {(field) => (
            <Textarea
              placeholder={labels.placeholders.message}
              rows={4}
              {...field}
            />
          )}
        </ContactField>

        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] size-px opacity-0"
        />

        <p className="text-xs leading-relaxed text-muted-foreground">
          {labels.privacy.text}{' '}
          <a
            href={labels.privacy.href}
            className="underline decoration-muted-foreground/40 underline-offset-4 transition hover:text-foreground hover:decoration-current"
          >
            {labels.privacy.link}
          </a>
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          {labels.note ? (
            <p className="text-xs text-muted-foreground">{labels.note}</p>
          ) : (
            <span />
          )}
          <Button
            type="submit"
            isLoading={submitting}
            className="self-end sm:self-auto"
          >
            {labels.fields.submit}
          </Button>
        </div>
      </form>
    </Form>
  );
}
