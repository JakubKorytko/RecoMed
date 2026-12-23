import { merge, squash } from '@src/content/helpers';
import formatDateAndTime from '@src/utils/formatDateAndTime';
import values from '@src/values';
import meta from './meta';
import type { APITypes } from '@api';

const { _ } = squash;

const privacyAndSecurity = {
  privacy: 'Privacy',
  security: 'Security',
  dataManagement: 'Data Management',
  deleteAccount: 'Delete Account',
  activeSessions: 'Active Sessions',
  yourDataIsProtected: 'Your Data is Protected',
  yourDataIsProtectedMessage:
    'Your password is stored hashed and is never shown to anyone. You can delete your account at any time from this page.',
  showOnlineStatusMessage:
    'Others see you as online while you use the app. Turn off to appear offline.',
  allowMessagesMessage:
    'When off, other physicians cannot start a conversation or send you messages.',
  activeSessionsDescription: 'Devices that used your account recently',
  sessionDescription: ({
    time,
    isCurrentSession,
  }: Pick<APITypes.User.ActiveSession, 'time' | 'isCurrentSession'>) =>
    isCurrentSession
      ? 'This device, active now'
      : `Last active ${formatDateAndTime(time, 'relativeDateLong', meta.locale)}`,
  changePassword: 'Change Password',
  changePasswordCurrentPasswordRequired: 'Current password is required.',
  changePasswordNewPasswordRequired: 'A new password is required.',
  changePasswordConfirmPasswordRequired: 'Please confirm your new password.',
  changePasswordPasswordsDoNotMatch: 'Passwords do not match.',
  changePasswordFailed: 'Could not change the password. Please try again.',
  allowMessages: 'Allow Messages',
  deleteAccountMessage: 'Permanently delete your account and all data',
  pageTitle: 'Privacy & Security',
  showOnlineStatus: 'Show Online Status',
  changePasswordDescription: 'Update your account password',
  activeSessionsValue: (count: number) =>
    `${count} ${count === 1 ? 'device' : 'devices'}`,
  deleteAccountTitle: 'Delete Account',
  deleteAccountConfirmationMessage: squash(
    'This action cannot be undone. All your data will be permanently deleted including:',
    _,
    '- Your profile',
    _,
    '- All cases and discussions',
    _,
    '- Messages and comments',
    _,
    '- Reputation and contributions',
  ),
  deleteAccountConfirmationTitle: 'Confirmation Required',
  deleteAccountConfirmationContact: `Please contact ${values.email.support} to complete account deletion.`,
  cancel: 'Cancel',
  ok: 'OK',
  auditAndRetentionTitle: 'Audit and Retention',
  auditAndRetentionMessage: merge(
    'Clinical case actions are recorded in structured audit events (who, what, when, and changes).',
    'Case deletion uses a soft-delete flow so audit history remains available, and legal-hold records are excluded from retention deletion.',
  ),
  consentAndDeidentificationMessage: merge(
    'Case records include consent-to-share and de-identification flags for compliance review and controlled sharing.',
    'Admin/compliance users can export case-level compliance reports when permitted.',
  ),
} as const;

export default privacyAndSecurity;
