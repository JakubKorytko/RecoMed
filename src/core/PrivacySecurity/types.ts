type HandleToggle = (
  setting: string,
  value: boolean,
  setter: (next: boolean) => void,
) => void;

type SecuritySettingsProps = {
  handleToggle: HandleToggle;
};

type PrivacySecurityContentProps = {
  showOnlineStatus: boolean;
  allowMessages: boolean;
  showActivity: boolean;
  handleToggle: HandleToggle;
  setShowOnlineStatus: (next: boolean) => void;
  setAllowMessages: (next: boolean) => void;
  setShowActivity: (next: boolean) => void;
  handleDeleteAccount: () => void;
};

export type {
  HandleToggle,
  SecuritySettingsProps,
  PrivacySecurityContentProps,
};
