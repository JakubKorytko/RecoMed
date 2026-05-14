import type { ModalConfig } from '@src/context/types';
import type { ThemeColors } from '@src/theme/colors';
import type { ContentFunction } from '@src/content/types';
import type { APITypes } from '@api';

type CreateHandleVerificationModalArgs = {
  showModal: (config: ModalConfig) => void;
  colors: ThemeColors;
  content: ContentFunction;
  verificationStatus: APITypes.User.VerificationStatus;
};

type CreateSignOutModalArgs = {
  showModal: (config: ModalConfig) => void;
  colors: ThemeColors;
  content: ContentFunction;
  onConfirmSignOut: () => void;
};

export type { CreateHandleVerificationModalArgs, CreateSignOutModalArgs };
