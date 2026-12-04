import { GitHubLogoIcon, LinkedInLogoIcon } from '@radix-ui/react-icons';
import {
  ArrowUp,
  Globe,
  Home,
  Link,
  Loader2,
  Mail,
  Menu,
  Monitor,
  Moon,
  SunMedium,
} from 'lucide-react';

import { cn } from '~/lib/utils';

export const Icons = {
  sunMedium: SunMedium,
  moon: Moon,
  monitor: Monitor,
  menu: Menu,
  link: Link,
  website: Globe,
  arrowUp: ArrowUp,
  github: GitHubLogoIcon,
  linkedin: LinkedInLogoIcon,
  mail: Mail,
  loader: Loader2,
  home: Home,
} as const;

interface IconProps {
  name: keyof typeof Icons;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const IconComponent = Icons[name];
  return <IconComponent className={cn('size-5', className)} />;
}
