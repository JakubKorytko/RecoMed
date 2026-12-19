import type { APITypes } from '@api';
import type { DiscussionCategoryItem } from '#app/DiscussionNew/types';

type CategorySelectorProps = {
  label: string;
  categories: DiscussionCategoryItem[];
  selected: APITypes.Discussions.DiscussionCategory | null;
  error?: string | null;
  onSelect: (category: APITypes.Discussions.DiscussionCategory) => void;
};

export type { CategorySelectorProps };
