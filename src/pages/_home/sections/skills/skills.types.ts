export type Tier = 'core' | 'supporting';

export type TierLegendEntry = { tier: Tier; label: string; meaning: string };

export type Skill = { name: string; tier: Tier };

export type SkillCategory = { id: string; caption: string; items: Skill[] };
