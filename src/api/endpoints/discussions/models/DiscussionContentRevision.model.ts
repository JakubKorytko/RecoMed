import type { UserTypes } from '@api/endpoints/user';

interface DiscussionContentRevision {
  id: number;
  previousSnapshot: Record<string, unknown>;
  newSnapshot: Record<string, unknown>;
  editor: UserTypes.UserCard;
  createdAt: string;
}

export default DiscussionContentRevision;
