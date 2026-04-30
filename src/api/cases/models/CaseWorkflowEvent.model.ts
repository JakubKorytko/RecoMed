import type { APITypes } from '@api';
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
  actor: APITypes.User.User | null;
  createdAt: string;
}

export default CaseWorkflowEvent;
