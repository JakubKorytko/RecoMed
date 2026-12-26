import values from '@src/values';
import type { APITypes } from '@api';

const ADMIN_ROLE = 'admin';

function hasBaseRecommendationRole(role?: string): boolean {
  if (!role) return false;
  return (values.managerRoles as Set<string>).has(role);
}

function isRecommendationManager(params: {
  role?: string;
  currentUserId?: number;
  caseData?: APITypes.Cases.MedicalCaseDetail;
}): boolean {
  const { role, currentUserId, caseData } = params;
  if (!hasBaseRecommendationRole(role) || !currentUserId || !caseData) {
    return false;
  }
  if (role === ADMIN_ROLE) return true;
  if (
    currentUserId === caseData.author.id ||
    currentUserId === caseData.owner?.id ||
    currentUserId === caseData.currentAssignee?.id ||
    currentUserId === caseData.secondOpinionAssignee?.id
  ) {
    return true;
  }
  return caseData.contributors.some((user) => user.id === currentUserId);
}

function isRecommendationApprover(params: {
  role?: string;
  currentUserId?: number;
  caseData?: APITypes.Cases.MedicalCaseDetail;
}): boolean {
  const { role, currentUserId, caseData } = params;
  if (!hasBaseRecommendationRole(role) || !currentUserId || !caseData) {
    return false;
  }
  // Approval is a second clinician signing off, so the author is left out.
  if (currentUserId === caseData.author.id) return false;
  if (role === ADMIN_ROLE) return true;
  return (
    currentUserId === caseData.currentAssignee?.id ||
    currentUserId === caseData.secondOpinionAssignee?.id
  );
}

function isApprovalBlockedByWarning(
  warningState: APITypes.Cases.RecommendationDraft['warningState'],
): boolean {
  return warningState !== 'none';
}

export {
  hasBaseRecommendationRole,
  isRecommendationManager,
  isRecommendationApprover,
  isApprovalBlockedByWarning,
};
