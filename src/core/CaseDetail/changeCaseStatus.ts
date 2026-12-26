import { callAPI } from '@api';
import type { APITypes } from '@api';

// Escalating to a named second opinion goes through its own endpoint, which notifies them.
const changeCaseStatus = (
  caseId: string,
  toState: APITypes.Cases.CaseStatus,
  secondOpinionAssigneeId?: number,
) =>
  secondOpinionAssigneeId
    ? callAPI('cases$escalateCase', {
        params: { caseId },
        body: { secondOpinionAssigneeId },
      })
    : callAPI('cases$changeCaseState', {
        params: { caseId },
        body: { toState },
      });

export default changeCaseStatus;
