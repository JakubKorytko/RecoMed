import type { ThreadedReply } from '#app/DiscussionDetail/types';

function countNestedReplyBranches(replies: ThreadedReply[]): number {
  return replies.reduce(
    (acc, r) => acc + 1 + countNestedReplyBranches(r.children),
    0,
  );
}

export { countNestedReplyBranches };
