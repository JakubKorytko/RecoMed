import type { APITypes } from '@api';

const MANAGER_ROLES = new Set(['physician', 'specialist', 'resident', 'admin']);
const ADMIN_ROLE = 'admin';

function hasBaseRecommendationRole(role?: string): boolean {
  if (!role) return false;
  return MANAGER_ROLES.has(role);
}

function isRecommendationManager(params: {
  role?: string;
  currentUserId?: number;
  caseData?: APITypes.Cases.MedicalCase;
}): boolean {
  const { role, currentUserId, caseData } = params;
  if (!hasBaseRecommendationRole(role) || !currentUserId || !caseData) {
    return false;
  }
  if (role === ADMIN_ROLE) return true;
  if (
    currentUserId === caseData.owner?.id ||
    currentUserId === caseData.currentAssignee?.id
  ) {
    return true;
  }
  return (caseData.contributors ?? []).some(
    (user) => user.id === currentUserId,
  );
}

function isRecommendationApprover(params: {
  role?: string;
  currentUserId?: number;
  caseData?: APITypes.Cases.MedicalCase;
}): boolean {
  const { role, currentUserId, caseData } = params;
  if (!hasBaseRecommendationRole(role) || !currentUserId || !caseData) {
    return false;
  }
  if (role === ADMIN_ROLE) return true;
  return (
    currentUserId === caseData.owner?.id ||
    currentUserId === caseData.currentAssignee?.id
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
