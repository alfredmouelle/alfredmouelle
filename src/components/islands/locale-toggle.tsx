import { Button } from '~/components/ui/button';

import { LOCALES, type Locale } from '~/locales';

const LOCALE_PREFIX_RE = new RegExp(`^/(${LOCALES.join('|')})(/|$)`);

interface Labels {
  label: string;
  fr: string;
  en: string;
}

const swapLocale = (target: Locale) => {
  const { pathname, search, hash } = window.location;
  const next = LOCALE_PREFIX_RE.test(pathname)
    ? pathname.replace(LOCALE_PREFIX_RE, `/${target}$2`)
    : `/${target}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
  const bar = document.getElementById('nav-progress');
  if (bar) bar.dataset.state = 'loading';
  window.location.assign(next + search + hash);
};

export const LocaleToggle = ({
  labels,
  currentLocale,
}: {
  labels: Labels;
  currentLocale: Locale;
}) => {
  const target =
    LOCALES[(LOCALES.indexOf(currentLocale) + 1) % LOCALES.length] ?? 'fr';

  return (
    <Button
      variant="ghost"
      size="icon"
      className="font-medium text-xs uppercase tracking-wide"
      onClick={() => swapLocale(target)}
    >
      {currentLocale}
      <span className="sr-only">
        {labels.label} ({labels[target]})
      </span>
    </Button>
  );
};
