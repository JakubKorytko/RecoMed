import type { UserTypes } from '@api/endpoints/user';

interface CaseContentRevision {
  id: number;
  previousSnapshot: Record<string, unknown>;
  newSnapshot: Record<string, unknown>;
  editor: UserTypes.UserCard;
  createdAt: string;
}

export default CaseContentRevision;
