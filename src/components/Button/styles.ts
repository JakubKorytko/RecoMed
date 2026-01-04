import { StyleSheet, type TextStyle, type ViewStyle } from "react-native";
import Sizes from "@src/theme/sizes";
import type { SizeVariants } from "@src/theme/types";
import type { ThemeColors } from "@src/theme/colors";
import type { ButtonProps } from "@components/Button/types";

const buttonSizes = {
  sm: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    fontSize: 12,
  },
  md: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.md,
    fontSize: 14,
  },
  lg: {
    paddingHorizontal: Sizes.spacing.xl,
    paddingVertical: Sizes.spacing.lg,
    fontSize: 16,
  },
} as const satisfies SizeVariants;

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Sizes.borderRadius.md,
  },
  fullWidth: {
    width: "100%",
  },
  text: {
    fontWeight: "600",
  },
  textWithLeftIcon: {
    marginLeft: Sizes.spacing.sm,
  },
  textWithRightIcon: {
    marginRight: Sizes.spacing.sm,
  },
});

const getVariantStyles = ({
  disabled,
  colors,
  variant,
}: {
  disabled: boolean;
  colors: ThemeColors;
  variant: ButtonProps["variant"];
}): { container: ViewStyle; text: TextStyle } => {
  switch (variant) {
    case "primary":
      return {
        container: {
          backgroundColor: disabled ? colors.primary[800] : colors.primary[500],
        },
        text: { color: "#FFFFFF" },
      };
    case "secondary":
      return {
        container: {
          backgroundColor: disabled
            ? colors.secondary[800]
            : colors.secondary[500],
        },
        text: { color: "#FFFFFF" },
      };
    case "outline":
      return {
        container: {
          backgroundColor: "transparent",
          borderWidth: 1.5,
          borderColor: disabled ? colors.neutral[600] : colors.primary[500],
        },
        text: { color: disabled ? colors.neutral[600] : colors.primary[500] },
      };
    case "ghost":
      return {
        container: { backgroundColor: "transparent" },
        text: { color: disabled ? colors.neutral[600] : colors.primary[500] },
      };
    default:
      return {
        container: {},
        text: {},
      };
  }
};

export default styles;
export { buttonSizes, getVariantStyles };
