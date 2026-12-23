import type { Language } from '@src/content/types';
import type { APITypes } from '@api';

type ProfileMenuProps = {
  selectedLanguage: Language;
  currentUserRole?: APITypes.User.UserRole;
  onDarkModeToggle: () => void;
  onLanguageSelect: () => void;
  onSignOut: () => void;
  signOutArmed?: boolean;
  isWideLayout?: boolean;
  showFooter?: boolean;
};

export type { ProfileMenuProps };
