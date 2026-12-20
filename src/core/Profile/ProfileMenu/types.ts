import type { Language } from '@src/content/types';
import type { APITypes } from '@api';

type ProfileMenuProps = {
  selectedLanguage: Language;
  currentUserRole?: APITypes.User.UserRole;
  onDarkModeToggle: () => void;
  onLanguageSelect: () => void;
  onVerification: () => void;
  onSignOut: () => void;
  isWideLayout?: boolean;
  showFooter?: boolean;
};

export type { ProfileMenuProps };
