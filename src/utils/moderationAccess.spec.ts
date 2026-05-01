import { canAccessModerationPanel, canManageRoles } from './moderationAccess';

const assertEqual = (actual: boolean, expected: boolean) => {
  if (actual !== expected) {
    throw new Error(`Expected ${expected}, got ${actual}`);
  }
};

assertEqual(canAccessModerationPanel('admin'), true);
assertEqual(canAccessModerationPanel('moderator'), true);
assertEqual(canAccessModerationPanel('support_staff'), true);
assertEqual(canAccessModerationPanel('physician'), false);

assertEqual(canManageRoles('admin'), true);
assertEqual(canManageRoles('moderator'), false);
