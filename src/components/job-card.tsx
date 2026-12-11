import type { JobEntry } from '~/lib/jobs';
import { cn } from '~/lib/utils';
import type { Locale } from '~/locales';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';

interface JobCardProps {
  job: JobEntry['data'];
  locale: Locale;
  labels: {
    current: string;
    visitWebsite: string;
    elapsed: string;
    from: string;
    to: string;
  };
}

export const JobCard = ({ job, locale, labels }: JobCardProps) => {
  const stacks = job.stacks;

  const isCurrent = !job.endDate || new Date(job.endDate) > new Date();

  return (
    <Card
      className={cn(
        'flex h-full flex-col rounded border border-border/70 bg-card shadow-soft',
        isCurrent && 'border-primary/40'
      )}
    >
      <CardHeader className="grow p-5 pb-3">
        <div className="flex items-center justify-between gap-x-2">
          <div className="flex items-center gap-3">
            {job.logo ? (
              <img
                src={job.logo.src}
                alt=""
                width={32}
                height={32}
                className="size-8 shrink-0 rounded object-contain"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded bg-muted font-display text-sm font-bold text-foreground"
              >
                {job.company.charAt(0)}
              </span>
            )}
            <CardTitle className="font-display text-base font-bold text-foreground">
              {job.company}
            </CardTitle>
          </div>
          {isCurrent ? (
            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {labels.current}
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          {job.position}
        </p>
        <CardDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {job.description}
        </CardDescription>
      </CardHeader>

      {stacks.length > 0 ? (
        <CardContent className="flex flex-wrap items-center gap-1.5 px-5 py-2">
          {stacks.map((stack) => (
            <span
              key={stack}
              className="shrink-0 rounded border border-border/70 bg-muted/40 px-2 py-0.5 font-mono text-xs text-muted-foreground"
            >
              {stack}
            </span>
          ))}
        </CardContent>
      ) : null}

      <CardFooter className="flex flex-wrap items-center justify-between gap-2 p-5 pt-2 text-xs tabular-nums text-muted-foreground">
        <JobDate
          startDate={job.startDate}
          endDate={job.endDate}
          locale={locale}
          labels={labels}
        />
        <a
          href={job.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline decoration-primary/40 underline-offset-4 transition hover:decoration-current"
        >
          {labels.visitWebsite}
        </a>
      </CardFooter>
    </Card>
  );
};

interface JobDateProps {
  startDate: Date;
  endDate?: Date | null;
  locale: Locale;
  labels: { elapsed: string; from: string; to: string };
}

const monthYearFormatters: Partial<Record<Locale, Intl.DateTimeFormat>> = {};

const getFormatter = (locale: Locale): Intl.DateTimeFormat => {
  if (!monthYearFormatters[locale]) {
    monthYearFormatters[locale] = new Intl.DateTimeFormat(locale, {
      month: 'short',
      year: 'numeric',
    });
  }
  return monthYearFormatters[locale]!;
};

export const JobDate = ({
  startDate,
  endDate,
  locale,
  labels,
}: JobDateProps) => {
  const f = (date: Date) => {
    const d = getFormatter(locale).format(date);
    return (d.charAt(0).toUpperCase() + d.slice(1)).replace('.', '');
  };

  if (!endDate)
    return (
      <span>
        {labels.elapsed}{' '}
        <span className="font-semibold text-foreground">{f(startDate)}</span>
      </span>
    );

  return (
    <span>
      {labels.from}{' '}
      <span className="font-semibold text-foreground">{f(startDate)}</span>{' '}
      {labels.to}{' '}
      <span className="font-semibold text-foreground">{f(endDate)}</span>
    </span>
  );
};
