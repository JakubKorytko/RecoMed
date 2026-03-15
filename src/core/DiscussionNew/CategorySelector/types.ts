import type { APITypes } from '@api';
import type { DiscussionCategoryItem } from '#app/DiscussionNew/types';

type CategorySelectorProps = {
  label: string;
  hint: string;
  categories: DiscussionCategoryItem[];
  selected: APITypes.Discussions.DiscussionCategory | null;
  onSelect: (category: APITypes.Discussions.DiscussionCategory) => void;
};

export type { CategorySelectorProps };
