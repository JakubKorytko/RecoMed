import type { APITypes } from '@api';

const canAccessModerationPanel = (role?: APITypes.User.UserRole) =>
  role === 'admin' || role === 'moderator' || role === 'support_staff';

const canManageRoles = (role?: APITypes.User.UserRole) => role === 'admin';
const canBanUsers = (role?: APITypes.User.UserRole) =>
  role === 'admin' || role === 'moderator';

// The API lets only an admin ban staff.
const canBanTarget = (
  role?: APITypes.User.UserRole,
  targetRole?: APITypes.User.UserRole,
) =>
  canBanUsers(role) &&
  (role === 'admin' || (targetRole !== 'admin' && targetRole !== 'moderator'));

export { canAccessModerationPanel, canManageRoles, canBanUsers, canBanTarget };
