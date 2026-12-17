import type { ReactNode } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type { Language } from '@src/content/types';

export type ProfileScreenData = {
  account: {
    user: APITypes.User.UserProfile | null;
    status: APIStatusValue;
    stats: APITypes.User.UserStats | null;
    statsStatus: APIStatusValue;
    onRetryStats: () => void;
    onRetry: () => void;
    showExtendedProfile: boolean;
  };
  settings: {
    notificationsEnabled: boolean;
    selectedLanguage: Language;
    isDarkMode: boolean;
    onNotificationsToggle: (value: boolean) => void;
    onDarkModeToggle: () => void;
    onLanguageSelect: () => void;
  };
  actions: {
    onEditAvatar: () => void;
    onEditBio: () => void;
    onVerification: () => void;
    onChangePassword: () => void;
    onDeleteAccount: () => void;
    onDataProtectionInfo: () => void;
    onSignOut: () => void;
  };
  footer: ReactNode;
  isWideLayout: boolean;
};
