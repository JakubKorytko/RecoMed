import type { ReactNode } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type { Language } from '@src/content/types';

export type ProfileScreenData = {
  safeUser: APITypes.User.UserProfile | null;
  userStatus: APIStatusValue;
  stats: APITypes.User.UserStats | null;
  statsStatus: APIStatusValue;
  notificationsEnabled: boolean;
  selectedLanguage: Language;
  isDarkMode: boolean;
  showExtendedProfile: boolean;
  onEditAvatar: () => void;
  onEditBio: () => void;
  onNotificationsToggle: (value: boolean) => void;
  onDarkModeToggle: () => void;
  onLanguageSelect: () => void;
  onVerification: () => void;
  onChangePassword: () => void;
  onDeleteAccount: () => void;
  onDataProtectionInfo: () => void;
  onSignOut: () => void;
  footer: ReactNode;
  isWideLayout: boolean;
};
