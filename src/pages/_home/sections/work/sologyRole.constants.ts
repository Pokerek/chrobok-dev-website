import type { StackTier } from './sologyRole.types';

export const STACK_TIERS: StackTier[] = [
  {
    id: 'sology-stack-core',
    caption: 'Core',
    variant: 'solid',
    items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'CSS', 'Jest'],
  },
  {
    id: 'sology-stack-supporting',
    caption: 'Supporting',
    variant: 'dashed',
    items: ['Node.js', 'Playwright', 'Radix UI', 'Storybook', 'AWS', 'Sentry', 'Ruby on Rails'],
  },
];
