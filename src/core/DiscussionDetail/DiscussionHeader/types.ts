import type { APITypes } from '@api';

type DiscussionCategoryStyle = {
  bg: string;
  text: string;
  label: string;
};

type DiscussionCategoryStyleMap = Record<
  APITypes.Discussions.DiscussionCategory,
  DiscussionCategoryStyle
>;

type DiscussionHeaderProps = {
  category: APITypes.Discussions.DiscussionCategory;
  isPinned: boolean;
};

export type {
  DiscussionCategoryStyle,
  DiscussionCategoryStyleMap,
  DiscussionHeaderProps,
};
