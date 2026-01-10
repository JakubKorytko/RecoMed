import { Alert, Platform } from 'react-native';

interface AlertButton {
  text: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
}

/**
 * Cross-platform alert that works on iOS, Android, and Web
 */
const showAlert = (
  title: string,
  message?: string,
  buttons?: AlertButton[],
) => {
  if (Platform.OS === 'web') {
    // Web implementation
    if (!buttons || buttons.length === 0) {
      window.alert(`${title}${message ? `\n\n${message}` : ''}`);
      return;
    }

    if (buttons.length === 1) {
      window.alert(`${title}${message ? `\n\n${message}` : ''}`);
      buttons[0].onPress?.();
      return;
    }

    // For multiple buttons, use confirm for 2 buttons or a series of confirms
    const cancelButton = buttons.find((b) => b.style === 'cancel');
    const actionButtons = buttons.filter((b) => b.style !== 'cancel');

    if (actionButtons.length === 1) {
      // Simple confirm dialog
      const confirmed = window.confirm(
        `${title}${message ? `\n\n${message}` : ''}`,
      );
      if (confirmed) {
        actionButtons[0].onPress?.();
      } else {
        cancelButton?.onPress?.();
      }
    } else {
      // Multiple action buttons - show them sequentially
      const fullMessage = `${title}${message ? `\n\n${message}` : ''}\n\nOptions:\n${actionButtons.map((b, i) => `${i + 1}. ${b.text}`).join('\n')}`;
      const choice = window.prompt(fullMessage, '1');

      if (choice === null) {
        cancelButton?.onPress?.();
      } else {
        const index = parseInt(choice, 10) - 1;
        if (index >= 0 && index < actionButtons.length) {
          actionButtons[index].onPress?.();
        }
      }
    }
  } else {
    // Native implementation
    Alert.alert(title, message, buttons);
  }
};

/**
 * Simple alert with just OK button
 */
const showSimpleAlert = (
  title: string,
  message?: string,
  onOk?: () => void,
) => {
  showAlert(title, message, [{ text: 'OK', onPress: onOk }]);
};

/**
 * Confirmation dialog with Cancel and Confirm buttons
 */
const showConfirm = ({
  title,
  message,
  confirmText,
  onConfirm,
  isDestructive,
}: {
  title: string;
  message: string;
  confirmText?: string;
  onConfirm: () => void;
  isDestructive: boolean;
}) => {
  showAlert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    {
      text: confirmText ?? 'Confirm',
      onPress: onConfirm,
      style: isDestructive ? 'destructive' : 'default',
    },
  ]);
};

export { showConfirm, showAlert, showSimpleAlert };
