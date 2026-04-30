import type { APITypes } from '@api';

interface AuditEvent {
  id: number;
  eventType: string;
  actor: APITypes.User.User | null;
  targetType: string;
  targetId: string;
  details: Record<string, unknown>;
  createdAt: string;
}

export default AuditEvent;
