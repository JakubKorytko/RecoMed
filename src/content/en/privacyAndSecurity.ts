import { merge, squash } from '@src/content/helpers';
import formatDateAndTime from '@src/utils/formatDateAndTime';
import values from '@src/values';
import { shouldShowBoldStatements } from '@src/utils/featureFlags';
import meta from './meta';
import type { APITypes } from '@api';

const { _, guard } = squash;

const privacyAndSecurity = {
  privacy: 'Privacy',
  security: 'Security',
  dataManagement: 'Data Management',
  deleteAccount: 'Delete Account',
  twoFactorAuthentication: 'Two-Factor Authentication',
  activeSessions: 'Active Sessions',
  yourDataIsProtected: 'Your Data is Protected',
  yourDataIsProtectedMessage: merge(
    `${values.appName} uses industry-standard encryption and security practices to protect your data. We`,
    guard('are HIPAA-compliant and', shouldShowBoldStatements('hipaa')),
    'never sell your personal information.',
  ),
  changePassword: 'Change Password',
  changePasswordMessage:
    'A password reset link will be sent to your email address.',
  changePasswordCurrentPasswordRequired: 'Current password is required.',
  changePasswordNewPasswordRequired: 'A new password is required.',
  changePasswordConfirmPasswordRequired: 'Please confirm your new password.',
  changePasswordPasswordsDoNotMatch: 'Passwords do not match.',
  changePasswordFailed: 'Could not change the password. Please try again.',
  emailSent: 'Email Sent',
  emailSentMessage: 'Check your inbox for the password reset link.',
  activeSessionsHeader: 'You are currently logged in on:',
  activeSessionsItem: ({
    device,
    location,
    time,
    isCurrentSession,
  }: APITypes.User.ActiveSession) =>
    merge(
      `${device}`,
      `• ${isCurrentSession ? 'Current session' : formatDateAndTime(time, 'relativeDateLong', meta.locale)}`,
      `• ${location}`,
    ),
  sessionsEnded: 'Sessions Ended',
  sessionsEndedMessage: 'All other sessions have been signed out.',
  biometricLoginMessage: 'Use Face ID or fingerprint to sign in',
  allowMessages: 'Allow Messages',
  allowMessagesMessage: 'Receive direct messages from any physician',
  showActivity: 'Show Activity',
  showActivityMessage: 'Display your cases and discussions publicly',
  deleteAccountMessage: 'Permanently delete your account and all data',
  pageTitle: 'Privacy & Security',
  showOnlineStatus: 'Show Online Status',
  showOnlineStatusMessage: "Let others see when you're online",
  onlineStatusVisibility: 'Online status visibility',
  directMessages: 'Direct messages',
  publicActivity: 'Public activity',
  changePasswordDescription: 'Update your account password',
  biometricLogin: 'Biometric Login',
  biometricLoginToggle: 'Biometric login',
  twoFactorAuthenticationToggle: 'Two-factor authentication',
  activeSessionsDescription: "Manage devices where you're signed in",
  activeSessionsValue: (count: number) =>
    `${count} ${count === 1 ? 'device' : 'devices'}`,
  deleteAccountTitle: 'Delete Account',
  deleteAccountConfirmationMessage: squash(
    'This action cannot be undone. All your data will be permanently deleted including:',
    _,
    '• Your profile',
    _,
    '• All cases and discussions',
    _,
    '• Messages and comments',
    _,
    '• Reputation and contributions',
  ),
  deleteAccountConfirmationTitle: 'Confirmation Required',
  deleteAccountConfirmationContact: `Please contact ${values.email.support} to complete account deletion.`,
  settingUpdated: 'Setting Updated',
  settingUpdatedMessage: (setting: string, enabled: boolean) =>
    `${setting} has been ${enabled ? 'enabled' : 'disabled'}.`,
  cancel: 'Cancel',
  sendLink: 'Send Link',
  ok: 'OK',
  signOutAll: 'Sign Out All',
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
