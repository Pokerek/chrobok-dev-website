import type { SkillCategory, Tier, TierLegendEntry } from './skills.types';
import type { TagVariant } from 'ui/base/tag/tag.types';

export const TIER_VARIANT: Record<Tier, TagVariant> = {
  core: 'solid',
  supporting: 'dashed',
};

export const TIER_LEGEND: TierLegendEntry[] = [
  { tier: 'core', label: 'Core', meaning: 'used daily, and defensible in a technical interview' },
  { tier: 'supporting', label: 'Supporting', meaning: 'really used, but not my daily craft' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'skills-languages',
    caption: 'Languages',
    items: [
      { name: 'TypeScript', tier: 'core' },
      { name: 'JavaScript', tier: 'core' },
      { name: 'HTML', tier: 'core' },
      { name: 'CSS', tier: 'core' },
    ],
  },
  {
    id: 'skills-frameworks',
    caption: 'Frameworks & UI',
    items: [
      { name: 'React 19', tier: 'core' },
      { name: 'Next.js 14', tier: 'core' },
      { name: 'Astro', tier: 'core' },
      { name: 'Tailwind CSS', tier: 'core' },
      { name: 'Radix UI', tier: 'supporting' },
      { name: 'Sass', tier: 'supporting' },
    ],
  },
  {
    id: 'skills-testing',
    caption: 'Testing & docs',
    items: [
      { name: 'Jest', tier: 'core' },
      { name: 'Testing Library', tier: 'core' },
      { name: 'Playwright', tier: 'supporting' },
      { name: 'Storybook', tier: 'supporting' },
    ],
  },
  {
    id: 'skills-backend',
    caption: 'Backend & data',
    items: [
      { name: 'REST APIs', tier: 'core' },
      { name: 'Node.js', tier: 'supporting' },
      { name: 'next-auth', tier: 'supporting' },
      { name: 'Ruby on Rails', tier: 'supporting' },
    ],
  },
  {
    id: 'skills-i18n',
    caption: 'i18n & experimentation',
    items: [
      { name: 'Lingui', tier: 'core' },
      { name: 'GrowthBook', tier: 'core' },
    ],
  },
  {
    id: 'skills-infra',
    caption: 'Infrastructure',
    items: [
      { name: 'AWS', tier: 'supporting' },
      { name: 'Sentry', tier: 'supporting' },
    ],
  },
  {
    id: 'skills-tooling',
    caption: 'Tooling',
    items: [
      { name: 'Git', tier: 'core' },
      { name: 'GitHub', tier: 'core' },
    ],
  },
  {
    id: 'skills-ai',
    caption: 'AI-assisted development',
    items: [
      { name: 'Claude Code', tier: 'core' },
      { name: 'Cursor', tier: 'core' },
    ],
  },
];
