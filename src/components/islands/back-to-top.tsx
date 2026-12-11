import { useEffect, useState } from 'react';

import { Icon } from '~/components/icons';
import { Button } from '~/components/ui/button';

import { cn, scrollBehavior } from '~/lib/utils';

export const BackToTop = ({ label }: { label: string }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setIsVisible(window.scrollY > 300);
    window.addEventListener('scroll', toggle, { passive: true });
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  return (
    <Button
      variant="outline"
      data-back-to-top
      onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
      className={cn(
        'fixed bottom-4 right-4 z-40 size-11 rounded-full bg-card/80 p-0 shadow-float backdrop-blur-xl transition-[opacity,translate] duration-200 ease-out md:bottom-8 md:right-8 [@media(prefers-reduced-transparency:reduce)]:bg-card [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none',
        isVisible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-2 opacity-0'
      )}
    >
      <Icon name="arrowUp" className="size-5" />
      <span className="sr-only">{label}</span>
    </Button>
  );
};
