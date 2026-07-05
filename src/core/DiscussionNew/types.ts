import type { ReportTarget } from '#app/Moderation/shared.types';
import type { Ionicons } from '@expo/vector-icons';
import type { APITypes } from '@api';

type DiscussionCategoryItem = {
  key: APITypes.Discussions.DiscussionCategory;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

type UseDiscussionHeaderActions = {
  discussion: APITypes.Discussions.DiscussionDetail | null;
  id: string;
  setReportTarget: (report: ReportTarget) => void;
};

export type { DiscussionCategoryItem, UseDiscussionHeaderActions };
