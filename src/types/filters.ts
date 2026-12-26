import type { Refs } from '@src/refs';
import type { APITypes } from '@api';

type DiscussionCategoryFilter =
  | Refs['discussion']['mine']
  | APITypes.Discussions.DiscussionCategory
  | Refs['discussion']['all'];

type DiscussionSortFilter = Refs['sort']['discussion'];

type ConversationFilter = Refs['filter']['conversation'];

type SortFilter = Refs['sort']['case'];

export type {
  DiscussionSortFilter,
  DiscussionCategoryFilter,
  ConversationFilter,
  SortFilter,
};
