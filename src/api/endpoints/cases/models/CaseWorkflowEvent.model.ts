import type { UserTypes } from '@api/endpoints/user';
import type { CaseStatus } from './types';

interface CaseWorkflowEvent {
  id: number;
  action:
    | 'created'
    | 'assigned'
    | 'state_changed'
    | 'escalated'
    | 'clarification_requested'
    | 'approved'
    | 'closed'
    | 'reopened';
  fromState: CaseStatus | '';
  toState: CaseStatus | '';
  reason: string;
  actor: UserTypes.UserCard | null;
  createdAt: string;
}

export default CaseWorkflowEvent;
