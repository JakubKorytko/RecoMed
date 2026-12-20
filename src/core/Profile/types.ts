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
    selectedLanguage: Language;
    isDarkMode: boolean;
    onDarkModeToggle: () => void;
    onLanguageSelect: () => void;
  };
  actions: {
    onEditAvatar: () => void;
    onEditBio: () => void;
    onVerification: () => void;
    onSignOut: () => void;
  };
  footer: ReactNode;
  isWideLayout: boolean;
};
