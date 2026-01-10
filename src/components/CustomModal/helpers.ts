import styles from '@components/CustomModal/styles';
import type { ThemeColors } from '@src/theme/colors';
import type { ModalButton } from '@components/CustomModal/types';

const getButtonStyle = (
  buttons: ModalButton[],
  button: ModalButton,
  colors: ThemeColors,
) => {
  const isCancel = button.style === 'cancel';
  const isDestructive = button.style === 'destructive';
  const isPrimary =
    button.primary || (!isCancel && !isDestructive && buttons.length === 1);

  let backgroundColor: string;
  if (isPrimary) {
    backgroundColor = colors.primary[500];
  } else if (isDestructive) {
    backgroundColor = colors.error;
  } else {
    backgroundColor = colors.background.tertiary;
  }

  let textColor: string;
  if (isPrimary || isDestructive) {
    textColor = '#FFFFFF';
  } else if (isCancel) {
    textColor = colors.text.secondary;
  } else {
    textColor = colors.text.primary;
  }

  return {
    container: [
      styles.button,
      {
        backgroundColor,
        borderWidth: isCancel ? 1 : 0,
        borderColor: isCancel ? colors.border.default : 'transparent',
      },
    ],
    text: [
      styles.buttonText,
      {
        color: textColor,
      },
    ],
  };
};

export { getButtonStyle };
