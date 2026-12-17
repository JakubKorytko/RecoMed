import { canAccessModerationPanel, canManageRoles } from './moderationAccess';

it('lets staff roles into the moderation panel', () => {
  expect(canAccessModerationPanel('admin')).toBe(true);
  expect(canAccessModerationPanel('moderator')).toBe(true);
  expect(canAccessModerationPanel('support_staff')).toBe(true);
  expect(canAccessModerationPanel('physician')).toBe(false);
});

it('lets only admins manage roles', () => {
  expect(canManageRoles('admin')).toBe(true);
  expect(canManageRoles('moderator')).toBe(false);
});
