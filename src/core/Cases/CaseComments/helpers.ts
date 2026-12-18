import type { APITypes } from '@api';

const appendCaseComment = (
  comments: APITypes.Cases.CaseComment[],
  created: APITypes.Cases.CaseComment,
): APITypes.Cases.CaseComment[] => {
  const parentId = created.parent ?? null;
  const normalized = { ...created, replies: created.replies ?? [] };

  if (parentId === null) {
    return [...comments, normalized];
  }

  return comments.map((comment) => {
    if (comment.id === parentId) {
      return {
        ...comment,
        replies: [...(comment.replies ?? []), normalized],
      };
    }
    if (comment.replies?.length) {
      return {
        ...comment,
        replies: appendCaseComment(comment.replies, created),
      };
    }
    return comment;
  });
};

function countNestedCaseReplies(replies: APITypes.Cases.CaseComment[]): number {
  return replies.reduce(
    (acc, r) => acc + 1 + countNestedCaseReplies(r.replies ?? []),
    0,
  );
}

export { appendCaseComment, countNestedCaseReplies };
