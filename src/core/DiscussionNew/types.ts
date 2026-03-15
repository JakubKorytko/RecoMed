import type { Ionicons } from '@expo/vector-icons';
import type { APITypes } from '@api';

type DiscussionCategoryItem = {
  key: APITypes.Discussions.DiscussionCategory;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

export type { DiscussionCategoryItem };
