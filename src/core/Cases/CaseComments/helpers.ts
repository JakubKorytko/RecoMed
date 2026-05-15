import type { APITypes } from '@api';

function countNestedCaseReplies(replies: APITypes.Cases.CaseComment[]): number {
  return replies.reduce(
    (acc, r) => acc + 1 + countNestedCaseReplies(r.replies ?? []),
    0,
  );
}

export { countNestedCaseReplies };
