import type { NewDiscussionForm } from '#app/DiscussionNew/types';

type PrimaryColumnProps = {
  form: NewDiscussionForm;
  cascadeKey: string;
  contentLines: number;
};

export type { PrimaryColumnProps };
