import type { Ionicons } from '@expo/vector-icons';

type ButtonType = 'default' | 'cancel' | 'destructive';

interface ModalButton {
  text: string;
  onPress?: () => void;
  style?: ButtonType;
  primary?: boolean;
}

interface CustomModalProps {
  visible: boolean;
  title: string;
  message?: string;
  buttons?: ModalButton[];
  onClose: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
}

export type { CustomModalProps, ModalButton, ButtonType };
