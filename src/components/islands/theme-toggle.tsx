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

const cycleTheme = () => {
  const current = document.documentElement.dataset.theme;
  const index = isTheme(current) ? THEMES.indexOf(current) : -1;
  applyTheme(THEMES[(index + 1) % THEMES.length] ?? 'system');
};

interface Labels {
  label: string;
  light: string;
  dark: string;
  system: string;
}

export const ThemeToggle = ({ labels }: { labels: Labels }) => (
  <Button variant="ghost" size="icon" onClick={cycleTheme}>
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
