import type { APITypes } from '@api';

const appendDiscussionReply = (
  replies: APITypes.Discussions.DiscussionReply[],
  created: APITypes.Discussions.DiscussionReply,
): APITypes.Discussions.DiscussionReply[] => [...replies, created];

export { appendDiscussionReply };
