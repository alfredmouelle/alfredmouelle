import { useEffect, useState } from 'react';

import { Icon } from '~/components/icons';
import { Button } from '~/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '~/components/ui/sheet';

import type { HomeSectionId } from '~/lib/home-sections';
import { cn, scrollBehavior } from '~/lib/utils';

interface NavLinkProps {
  text: string;
  anchor: string;
  homePath: string;
  closeMenu?: () => void;
}

const ANCHOR_CHANGE_EVENT = 'app:anchor-change';

const readAnchor = (): string | null => {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('anchor');
};

const jumpToAnchor = (anchor: string, homePath: string) => {
  const element = document.getElementById(anchor);
  const currentParams = new URLSearchParams(window.location.search);
  currentParams.set('anchor', anchor);
  const qs = currentParams.toString();
  const targetUrl = qs ? `${homePath}?${qs}` : homePath;

  if (!element) {
    window.location.assign(targetUrl);
    return;
  }
  const navbarHeight = window.innerWidth < 1024 ? 80 : 0;
  const top =
    element.getBoundingClientRect().top + window.scrollY - navbarHeight;
  window.scrollTo({ top, behavior: scrollBehavior() });
  window.history.replaceState(null, '', targetUrl);
  window.dispatchEvent(new Event(ANCHOR_CHANGE_EVENT));
};

const NavLink = ({ text, anchor, homePath, closeMenu }: NavLinkProps) => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const sync = () => setActive(readAnchor() === anchor);
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener(ANCHOR_CHANGE_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(ANCHOR_CHANGE_EVENT, sync);
    };
  }, [anchor]);

  return (
    <li>
      <button
        type="button"
        onClick={() => {
          closeMenu?.();
          jumpToAnchor(anchor, homePath);
        }}
        aria-current={active ? 'true' : undefined}
        className={cn(
          'flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm font-medium outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted/60',
          active ? 'text-foreground' : 'text-muted-foreground'
        )}
      >
        {text}
        {active && (
          <span className="size-1.5 rounded-full bg-primary" aria-hidden />
        )}
      </button>
    </li>
  );
};

interface MobileNavProps {
  labels: Record<HomeSectionId, string> & {
    open: string;
    close: string;
    availability: string;
    cta: string;
  };
  homePath: string;
  logoSrc: string;
  anchors: HomeSectionId[];
  cvHref: string;
}

const LINK_CLASS =
  'underline decoration-muted-foreground/40 underline-offset-4 transition hover:text-foreground hover:decoration-current';

export const MobileNav = ({
  labels,
  homePath,
  logoSrc,
  anchors,
  cvHref,
}: MobileNavProps) => {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Icon name="menu" />
          <span className="sr-only">{labels.open}</span>
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        closeLabel={labels.close}
        onSwipeDismiss={closeMenu}
        aria-describedby={undefined}
        className="flex w-full flex-col gap-0 p-0 sm:max-w-sm"
      >
        <SheetHeader className="h-16 flex-row items-center space-y-0 px-4 sm:px-6">
          <SheetTitle className="flex items-center gap-x-2 text-base font-semibold">
            <img src={logoSrc} alt="" width={28} height={28} />
            Alfred Mouelle
          </SheetTitle>
        </SheetHeader>

        <nav className="flex-1 overflow-y-auto px-4 pt-4 sm:px-6">
          <ul className="divide-y divide-border/70 overflow-hidden rounded border border-border/70 bg-card">
            {anchors.map((anchor) => (
              <NavLink
                key={anchor}
                text={labels[anchor]}
                anchor={anchor}
                homePath={homePath}
                closeMenu={closeMenu}
              />
            ))}
          </ul>
        </nav>

        <div className="space-y-4 border-t border-border/60 px-4 py-5 sm:px-6">
          <p className="flex items-center gap-1.5 text-xs font-medium text-foreground">
            <span
              className="size-2 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            {labels.availability}
          </p>
          <Button
            className="w-full"
            onClick={() => {
              closeMenu();
              jumpToAnchor('contact', homePath);
            }}
          >
            {labels.cta}
          </Button>
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-muted-foreground">
            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              CV
            </a>
            <span aria-hidden="true">&middot;</span>
            <a
              href="https://github.com/alfredmouelle"
              target="_blank"
              rel="noreferrer"
              className={LINK_CLASS}
            >
              GitHub
            </a>
            <span aria-hidden="true">&middot;</span>
            <a
              href="https://www.linkedin.com/in/alfredmouelle"
              target="_blank"
              rel="noreferrer"
              className={LINK_CLASS}
            >
              LinkedIn
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="mailto:contact@alfredmouelle.com" className={LINK_CLASS}>
              Email
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
