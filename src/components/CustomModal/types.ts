import type { Ionicons } from "@expo/vector-icons";

interface ModalButton {
  text: string;
  onPress?: () => void;
  style?: "default" | "cancel" | "destructive";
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

export type { CustomModalProps, ModalButton };
