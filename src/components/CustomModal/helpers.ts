import styles from '@components/CustomModal/styles';
import withAlpha from '@src/theme/withAlpha';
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

  const accent = isDestructive ? colors.error : colors.primary[500];
  const isTinted = isPrimary || isDestructive;

  let textColor: string;
  if (isTinted) {
    textColor = accent;
  } else if (isCancel) {
    textColor = colors.text.secondary;
  } else {
    textColor = colors.text.primary;
  }

  return {
    container: [
      styles.button,
      {
        backgroundColor: isTinted
          ? withAlpha(accent, 'subtle')
          : colors.background.tertiary,
        borderWidth: 1,
        borderColor: isTinted ? accent : colors.border.default,
      },
    ],
    hover: {
      backgroundColor: isTinted
        ? withAlpha(accent, 'soft')
        : colors.background.secondary,
    },
    text: [
      styles.buttonText,
      {
        color: textColor,
      },
    ],
  };
};

export { getButtonStyle };
