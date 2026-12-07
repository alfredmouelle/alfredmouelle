import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
