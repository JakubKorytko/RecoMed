import type { APITypes } from '@api';

const canAccessModerationPanel = (role?: APITypes.User.UserRole) =>
  role === 'admin' || role === 'moderator' || role === 'support_staff';

const canManageRoles = (role?: APITypes.User.UserRole) => role === 'admin';
const canBanUsers = (role?: APITypes.User.UserRole) =>
  role === 'admin' || role === 'moderator';

export { canAccessModerationPanel, canManageRoles, canBanUsers };
