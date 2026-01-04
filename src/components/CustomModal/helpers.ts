import styles from "@components/CustomModal/styles";
import type { ThemeColors } from "@src/theme/colors";
import type { ModalButton } from "@components/CustomModal/types";

const getButtonStyle = (
  buttons: ModalButton[],
  button: ModalButton,
  colors: ThemeColors,
) => {
  const isCancel = button.style === "cancel";
  const isDestructive = button.style === "destructive";
  const isPrimary =
    button.primary || (!isCancel && !isDestructive && buttons.length === 1);

  return {
    container: [
      styles.button,
      {
        backgroundColor: isPrimary
          ? colors.primary[500]
          : isDestructive
            ? colors.error
            : colors.background.tertiary,
        borderWidth: isCancel ? 1 : 0,
        borderColor: isCancel ? colors.border.default : "transparent",
      },
    ],
    text: [
      styles.buttonText,
      {
        color:
          isPrimary || isDestructive
            ? "#FFFFFF"
            : isCancel
              ? colors.text.secondary
              : colors.text.primary,
      },
    ],
  };
};

export { getButtonStyle };
