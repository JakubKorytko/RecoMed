import type { APITypes } from '@api';

interface CaseContentRevision {
  id: number;
  previousSnapshot: Record<string, unknown>;
  newSnapshot: Record<string, unknown>;
  editor: APITypes.User.User;
  createdAt: string;
}

export default CaseContentRevision;
