import type { APITypes } from '@api';

const canAccessModerationPanel = (role?: APITypes.User.UserRole) =>
  role === 'admin' || role === 'moderator' || role === 'support_staff';

const canManageRoles = (role?: APITypes.User.UserRole) => role === 'admin';

export { canAccessModerationPanel, canManageRoles };
