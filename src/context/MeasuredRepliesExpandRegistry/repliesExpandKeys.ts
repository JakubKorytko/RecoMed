const caseRepliesExpandKey = (caseId: number | string, commentId: number) =>
  `case-${caseId}-${commentId}`;

const discussionRepliesExpandKey = (
  discussionId: number | string,
  replyId: number,
) => `discussion-${discussionId}-${replyId}`;

export { caseRepliesExpandKey, discussionRepliesExpandKey };
