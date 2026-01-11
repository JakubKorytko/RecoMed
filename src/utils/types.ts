import type { ButtonType } from '@components/CustomModal/types';

interface AlertButton {
  text: string;
  onPress?: () => void;
  style?: ButtonType;
}

type CustomAlert = {
  title: string;
  message?: string;
  buttons: AlertButton[];
};

type SimpleAlert = {
  title: string;
  message?: string;
  onOk?: () => void;
};

type ConfirmButton = {
  title: string;
  message: string;
  confirmText?: string;
  onConfirm: () => void;
  isDestructive: boolean;
};

export type { AlertButton, ConfirmButton, CustomAlert, SimpleAlert };
