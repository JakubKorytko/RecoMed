import type { APITypes } from '@api';

const MANAGER_ROLES = new Set(['physician', 'specialist', 'resident', 'admin']);

function canManageRecommendations(role?: string): boolean {
  if (!role) return false;
  return MANAGER_ROLES.has(role);
}

function isApprovalBlockedByWarning(
  warningState: APITypes.Cases.RecommendationDraft['warningState'],
): boolean {
  return warningState !== 'none';
}

export { canManageRecommendations, isApprovalBlockedByWarning };
