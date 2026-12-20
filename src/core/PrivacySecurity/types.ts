import type { APITypes } from '@api';

type PrivacySecurityContentProps = {
  showOnlineStatus: boolean;
  allowMessages: boolean;
  sessions: APITypes.User.ActiveSession[];
  setShowOnlineStatus: (next: boolean) => void;
  setAllowMessages: (next: boolean) => void;
  openAccountSecurity: () => void;
};

type SecuritySettingsProps = Pick<
  PrivacySecurityContentProps,
  'sessions' | 'openAccountSecurity'
>;

export type { PrivacySecurityContentProps, SecuritySettingsProps };
