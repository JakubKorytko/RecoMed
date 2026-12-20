import type { ReportTarget } from '#app/Moderation/shared.types';
import type { Ionicons } from '@expo/vector-icons';
import type { APITypes } from '@api';
import type { DiscussionErrors, DiscussionFieldKey } from './validation';

type DiscussionCategoryItem = {
  key: APITypes.Discussions.DiscussionCategory;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

type TagPicker = {
  selected: string[];
  setSelected: (tags: string[]) => void;
  suggestions: string[];
  customTag: string;
  setCustomTag: (value: string) => void;
  toggle: (tag: string) => void;
  addCustom: () => void;
  max: number;
};

type NewDiscussionForm = {
  isEditMode: boolean;
  categories: DiscussionCategoryItem[];
  title: string;
  setTitle: (value: string) => void;
  contentText: string;
  setContentText: (value: string) => void;
  category: APITypes.Discussions.DiscussionCategory | null;
  setCategory: (category: APITypes.Discussions.DiscussionCategory) => void;
  tagPicker: TagPicker;
  submitting: boolean;
  submitFocus: { field: DiscussionFieldKey; id: number } | null;
  errors: DiscussionErrors;
  handleSubmit: () => Promise<void>;
  goBack: () => void;
};

type UseDiscussionHeaderActions = {
  discussion: APITypes.Discussions.DiscussionDetail | null;
  id: string;
  setReportTarget: (report: ReportTarget) => void;
};

export type {
  DiscussionCategoryItem,
  NewDiscussionForm,
  TagPicker,
  UseDiscussionHeaderActions,
};
