export type Tier = 'core' | 'supporting';

export type TierLegendEntry = {
  tier: Tier;
  label: string;
  meaning: string;
};

export type SkillItem = {
  name: string;
  tier: Tier;
};

export type SkillCategory = {
  id: string;
  caption: string;
  items: SkillItem[];
};
