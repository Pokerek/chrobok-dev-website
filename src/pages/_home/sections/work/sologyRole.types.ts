import type { TagVariant } from 'ui/base/tag/tag.types';

export type StackTier = {
  id: string;
  caption: string;
  variant: TagVariant;
  items: string[];
};
