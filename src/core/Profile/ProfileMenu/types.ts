import type { Language } from '@src/content/types';
import type { useRouter } from 'expo-router';
import type { useTheme } from '@src/context/ThemeContext';
import type { APITypes } from '@api';

type ProfileMenuProps = {
  router: ReturnType<typeof useRouter>;
  colors: ReturnType<typeof useTheme>['colors'];
  isDarkMode: boolean;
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
};

export type { ProfileMenuProps };
