import type { APITypes } from '@api';

interface DiscussionContentRevision {
  id: number;
  previousSnapshot: Record<string, unknown>;
  newSnapshot: Record<string, unknown>;
  editor: APITypes.User.User;
  createdAt: string;
}

export default DiscussionContentRevision;
