import type { ModalConfig } from '@src/context/types';
import type { ThemeColors } from '@src/theme/colors';
import type { ContentFunction } from '@src/content/types';

type CreateSignOutModalArgs = {
  showModal: (config: ModalConfig) => void;
  colors: ThemeColors;
  content: ContentFunction;
  onConfirmSignOut: () => void;
};

export type { CreateSignOutModalArgs };
