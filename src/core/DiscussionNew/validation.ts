import type { ContentPath } from '@src/content/types';

type DiscussionFieldKey = 'category' | 'title' | 'content';

type DiscussionInvalid = Record<DiscussionFieldKey, boolean>;

type DiscussionErrors = Record<DiscussionFieldKey, string | null>;

type GetVisibleErrorsArgs = {
  invalid: DiscussionInvalid;
  visible: boolean;
  translate: (path: ContentPath) => string;
};

type GetInvalidArgs = {
  title: string;
  contentText: string;
  category: string | null;
};

// Top-to-bottom order of the form, so the first invalid field is the one nearest the top.
const FIELD_ORDER: DiscussionFieldKey[] = ['category', 'title', 'content'];

const getInvalidFields = ({
  title,
  contentText,
  category,
}: GetInvalidArgs): DiscussionInvalid => ({
  category: !category,
  title: !title.trim(),
  content: !contentText.trim(),
});

const getFirstInvalidField = (invalid: DiscussionInvalid) =>
  FIELD_ORDER.find((field) => invalid[field]) ?? null;

const ERROR_KEYS = {
  category: 'discussions.new.selectCategoryRequired',
  title: 'discussions.new.enterTitle',
  content: 'discussions.new.enterContent',
} as const satisfies Record<DiscussionFieldKey, ContentPath>;

// Errors stay hidden until the first failed submit, then follow the live state.
const getVisibleErrors = ({
  invalid,
  visible,
  translate,
}: GetVisibleErrorsArgs): DiscussionErrors => {
  const errors: DiscussionErrors = {
    category: null,
    title: null,
    content: null,
  };
  FIELD_ORDER.forEach((field) => {
    if (visible && invalid[field]) errors[field] = translate(ERROR_KEYS[field]);
  });
  return errors;
};

export { getFirstInvalidField, getInvalidFields, getVisibleErrors };
export type { DiscussionErrors, DiscussionFieldKey, DiscussionInvalid };
