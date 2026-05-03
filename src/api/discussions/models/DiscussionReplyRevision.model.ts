import type { APITypes } from '@api';

interface DiscussionReplyRevision {
  id: number;
  previousContent: string;
  newContent: string;
  editor: APITypes.User.User;
  createdAt: string;
}

export default DiscussionReplyRevision;
