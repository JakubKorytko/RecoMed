type DiscussionFieldKey = 'category' | 'title' | 'content';

type DiscussionInvalid = Record<DiscussionFieldKey, boolean>;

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

export { getFirstInvalidField, getInvalidFields };
export type { DiscussionFieldKey, DiscussionInvalid };
