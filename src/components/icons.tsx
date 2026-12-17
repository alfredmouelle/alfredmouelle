import { GitHubLogoIcon, LinkedInLogoIcon } from '@radix-ui/react-icons';
import {
  ArrowUp,
  Briefcase,
  CircleCheck,
  FileText,
  Globe,
  Home,
  Link,
  Loader2,
  Mail,
  Monitor,
  Moon,
  SunMedium,
  TextAlignEnd,
} from 'lucide-react';

import { cn } from '~/lib/utils';

export const Icons = {
  sunMedium: SunMedium,
  moon: Moon,
  monitor: Monitor,
  menu: TextAlignEnd,
  link: Link,
  website: Globe,
  arrowUp: ArrowUp,
  github: GitHubLogoIcon,
  linkedin: LinkedInLogoIcon,
  mail: Mail,
  briefcase: Briefcase,
  file: FileText,
  loader: Loader2,
  home: Home,
  circleCheck: CircleCheck,
} as const;

interface IconProps {
  name: keyof typeof Icons;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const IconComponent = Icons[name];
  return <IconComponent className={cn('size-5', className)} />;
}
