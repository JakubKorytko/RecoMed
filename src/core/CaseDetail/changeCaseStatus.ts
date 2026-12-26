import { callAPI } from '@api';
import type { APITypes } from '@api';

// Escalating to a named second opinion goes through its own endpoint, which notifies them.
const changeCaseStatus = (
  target: { id: string; editedAt?: string | null },
  toState: APITypes.Cases.CaseStatus,
  secondOpinionAssigneeId?: number,
) =>
  secondOpinionAssigneeId
    ? callAPI('cases$escalateCase', {
        params: { caseId: target.id },
        body: { secondOpinionAssigneeId },
      })
    : callAPI('cases$changeCaseState', {
        params: { caseId: target.id },
        body: { toState, seenEditedAt: target.editedAt },
      });

export default changeCaseStatus;
