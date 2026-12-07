'use client';

import * as React from 'react';
import * as SheetPrimitive from '@radix-ui/react-dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';

import { cn } from '~/lib/utils';

const Sheet = SheetPrimitive.Root;

const SheetTrigger = SheetPrimitive.Trigger;

const SheetClose = SheetPrimitive.Close;

const SheetPortal = SheetPrimitive.Portal;

const SheetOverlay = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      'fixed inset-0 z-50 bg-background/70 backdrop-blur-sm [@media(prefers-reduced-transparency:reduce)]:bg-background/95 [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className
    )}
    {...props}
    ref={ref}
  />
));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;

const sheetVariants = cva(
  'fixed z-50 gap-4 bg-background p-6 shadow-lg ease-[cubic-bezier(0.22,1,0.36,1)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-250 data-[state=open]:duration-300 motion-reduce:[--tw-enter-translate-x:0] motion-reduce:[--tw-enter-translate-y:0] motion-reduce:[--tw-exit-translate-x:0] motion-reduce:[--tw-exit-translate-y:0] motion-reduce:data-[state=closed]:fade-out-0 motion-reduce:data-[state=open]:fade-in-0',
  {
    variants: {
      side: {
        top: 'inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
        bottom:
          'inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
        left: 'inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm',
        right:
          'inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  }
);

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {
  closeLabel?: string;
  onSwipeDismiss?: () => void;
}

type Side = NonNullable<SheetContentProps['side']>;

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  base: number;
  active: boolean;
  samples: { x: number; t: number }[];
}

const SETTLE_TRANSITION = 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)';
const DECELERATION_RATE = 0.998;

const projectMomentum = (velocity: number) =>
  ((velocity / 1000) * DECELERATION_RATE) / (1 - DECELERATION_RATE);

const rubberband = (overshoot: number, dimension: number) =>
  (overshoot * dimension * 0.55) / (dimension + 0.55 * overshoot);

const readTranslateX = (el: HTMLElement) =>
  new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;

function useSwipeDismiss(side: Side, onDismiss?: () => void) {
  const drag = React.useRef<DragState | null>(null);
  const direction = side === 'right' ? 1 : side === 'left' ? -1 : 0;
  const enabled = direction !== 0 && onDismiss != null;

  const settle = (el: HTMLElement) => {
    el.style.transition = SETTLE_TRANSITION;
    el.style.transform = '';
  };

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (!enabled || !event.isPrimary || event.button !== 0) return;
    const el = event.currentTarget;
    const base = readTranslateX(el);
    el.style.transition = 'none';
    el.style.transform = base ? `translateX(${base}px)` : '';
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      base,
      active: false,
      samples: [{ x: event.clientX, t: event.timeStamp }],
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (!state || event.pointerId !== state.pointerId) return;
    const el = event.currentTarget;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;

    if (!state.active) {
      if (Math.hypot(dx, dy) < 10) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.current = null;
        settle(el);
        return;
      }
      state.active = true;
      el.setPointerCapture(event.pointerId);
    }

    state.samples = [
      ...state.samples.filter((s) => event.timeStamp - s.t < 100),
      { x: event.clientX, t: event.timeStamp },
    ];
    const offset = (state.base + dx) * direction;
    const x = offset >= 0 ? offset : -rubberband(-offset, el.offsetWidth);
    el.style.transform = `translateX(${x * direction}px)`;
  };

  const onPointerEnd = (event: React.PointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (!state || event.pointerId !== state.pointerId) return;
    drag.current = null;
    const el = event.currentTarget;
    if (!state.active || event.type === 'pointercancel') {
      settle(el);
      return;
    }

    const recent = state.samples.filter((s) => event.timeStamp - s.t < 100);
    const first = recent[0];
    const last = recent[recent.length - 1];
    const elapsed = first && last ? last.t - first.t : 0;
    const velocity =
      first && last && elapsed > 0
        ? ((last.x - first.x) / elapsed) * 1000 * direction
        : 0;
    const position = readTranslateX(el) * direction;
    const width = el.offsetWidth;

    if (position + projectMomentum(velocity) > width / 2) {
      const remaining = width - position;
      const seconds =
        velocity > 0
          ? Math.min(Math.max(remaining / velocity, 0.12), 0.25)
          : 0.25;
      el.style.animationDuration = `${seconds}s`;
      el.style.animationTimingFunction = 'cubic-bezier(0.22, 1, 0.36, 1)';
      onDismiss?.();
      return;
    }
    settle(el);
  };

  if (!enabled) return {};
  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
  };
}

const SheetContent = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(
  (
    {
      side = 'right',
      className,
      children,
      closeLabel = 'Close',
      onSwipeDismiss,
      ...props
    },
    ref
  ) => {
    const swipeHandlers = useSwipeDismiss(side ?? 'right', onSwipeDismiss);

    return (
      <SheetPortal>
        <SheetOverlay />
        <SheetPrimitive.Content
          ref={ref}
          className={cn(
            sheetVariants({ side }),
            onSwipeDismiss && 'touch-pan-y',
            className
          )}
          {...swipeHandlers}
          {...props}
        >
          {children}
          <SheetPrimitive.Close className="absolute right-4 top-3.5 inline-flex size-9 cursor-pointer items-center justify-center rounded border border-border/70 bg-card text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40 sm:right-6">
            <X className="size-4" />
            <span className="sr-only">{closeLabel}</span>
          </SheetPrimitive.Close>
        </SheetPrimitive.Content>
      </SheetPortal>
    );
  }
);
SheetContent.displayName = SheetPrimitive.Content.displayName;

const SheetHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col space-y-2 text-center sm:text-left',
      className
    )}
    {...props}
  />
);
SheetHeader.displayName = 'SheetHeader';

const SheetFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2',
      className
    )}
    {...props}
  />
);
SheetFooter.displayName = 'SheetFooter';

const SheetTitle = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    className={cn('text-lg font-semibold text-foreground', className)}
    {...props}
  />
));
SheetTitle.displayName = SheetPrimitive.Title.displayName;

const SheetDescription = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
));
SheetDescription.displayName = SheetPrimitive.Description.displayName;

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
};
