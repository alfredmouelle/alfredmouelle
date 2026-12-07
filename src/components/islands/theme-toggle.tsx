import { type MouseEvent, useEffect, useState } from 'react';

import { Icon } from '~/components/icons';
import { Button } from '~/components/ui/button';

const THEMES = ['light', 'dark', 'system'] as const;

type Theme = (typeof THEMES)[number];

const isTheme = (value: unknown): value is Theme =>
  THEMES.some((theme) => theme === value);

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = theme;
  root.classList.toggle(
    'dark',
    theme === 'dark' || (theme === 'system' && prefersDark)
  );
  if (theme === 'system') localStorage.removeItem('theme');
  else localStorage.setItem('theme', theme);
};

const nextTheme = (): Theme => {
  const current = document.documentElement.dataset.theme;
  const index = isTheme(current) ? THEMES.indexOf(current) : -1;
  return THEMES[(index + 1) % THEMES.length] ?? 'system';
};

const cycleTheme = (event: MouseEvent<HTMLButtonElement>) => {
  const root = document.documentElement;
  if (!document.startViewTransition) {
    applyTheme(nextTheme());
    return;
  }

  const reveal = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.dataset.themeSwitch = reveal ? 'reveal' : 'fade';
  const transition = document.startViewTransition(() =>
    applyTheme(nextTheme())
  );
  transition.finished.finally(() => delete root.dataset.themeSwitch);

  if (!reveal) {
    transition.ready.catch(() => {});
    return;
  }

  const { top, left, width, height } =
    event.currentTarget.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
  transition.ready
    .then(() =>
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 400,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      )
    )
    .catch(() => {});
};

interface Labels {
  label: string;
  light: string;
  dark: string;
  system: string;
}

export const ThemeToggle = ({ labels }: { labels: Labels }) => {
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      const current = root.dataset.theme;
      setTheme(isTheme(current) ? current : 'system');
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <Button
      variant="ghost"
      size="icon"
      title={`${labels.label} (${labels[theme]})`}
      onClick={cycleTheme}
    >
      <Icon
        name="sunMedium"
        className="hidden text-yellow-500 in-data-[theme=light]:block"
      />
      <Icon
        name="moon"
        className="hidden text-blue-500 in-data-[theme=dark]:block"
      />
      <Icon name="monitor" className="hidden in-data-[theme=system]:block" />
      <span className="sr-only">
        {labels.label}
        <span className="hidden in-data-[theme=light]:inline">
          {' '}
          ({labels.light})
        </span>
        <span className="hidden in-data-[theme=dark]:inline">
          {' '}
          ({labels.dark})
        </span>
        <span className="hidden in-data-[theme=system]:inline">
          {' '}
          ({labels.system})
        </span>
      </span>
    </Button>
  );
};
