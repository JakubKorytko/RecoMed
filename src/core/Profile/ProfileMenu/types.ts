import type { Language } from '@src/content/types';
import type { APITypes } from '@api';

type ProfileMenuProps = {
  notificationsEnabled: boolean;
  selectedLanguage: Language;
  currentUserRole?: APITypes.User.UserRole;
  onNotificationsToggle: (value: boolean) => void;
  onDarkModeToggle: () => void;
  onLanguageSelect: () => void;
  onVerification: () => void;
  onChangePassword: () => void;
  onDeleteAccount: () => void;
  onDataProtectionInfo: () => void;
  onSignOut: () => void;
  isWideLayout?: boolean;
  showFooter?: boolean;
};

export type { ProfileMenuProps };
