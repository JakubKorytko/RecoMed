import type { ColorValue, StyleProp, ViewStyle } from 'react-native';
import type { Ionicons } from '@expo/vector-icons';

type ButtonType = 'default' | 'cancel' | 'destructive';

interface ModalButton {
  text: string;
  onPress?: () => void;
  style?: ButtonType;
  primary?: boolean;
}

interface ModalSwitch {
  label: string;
  initialValue: boolean;
  onSwitch?: (value: boolean) => void;
  style?: ButtonType;
  thumbColor?: ColorValue;
}

type SwitchesState = Record<string, boolean>;

interface CustomModalProps {
  visible: boolean;
  title: string;
  message?: string;
  buttons?: ModalButton[];
  onClose: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  switches?: ModalSwitch[];
  showVerticalScroll?: boolean;
  scrollViewStyles?: StyleProp<ViewStyle>;
}

export type {
  CustomModalProps,
  ModalButton,
  ModalSwitch,
  ButtonType,
  SwitchesState,
};
