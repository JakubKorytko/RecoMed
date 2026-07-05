import type { UserTypes } from '@api/endpoints/user';

interface AuditEvent {
  id: number;
  eventType: string;
  actor: UserTypes.UserCard | null;
  targetType: string;
  targetId: string;
  details: Record<string, unknown>;
  createdAt: string;
}

export default AuditEvent;
