import type { Ionicons } from '@expo/vector-icons';
import type { APITypes } from '@api';

type DiscussionCategoryItem = {
  key: APITypes.Discussions.DiscussionCategory;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

type UseDiscussionHeaderActions = {
  discussion: APITypes.Discussions.Discussion | null;
  id: string;
  setReportTarget: (
    report: {
      targetType: APITypes.Reports.ReportTargetType;
      targetId: number;
      targetAuthorId?: number;
    } | null,
  ) => void;
};

export type { DiscussionCategoryItem, UseDiscussionHeaderActions };
