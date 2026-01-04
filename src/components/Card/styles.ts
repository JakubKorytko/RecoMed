import { StyleSheet } from "react-native";
import Sizes from "@src/theme/sizes";
import type { ThemeColors } from "@src/theme/colors";

const getVariantStyle = ({
  colors,
  variant,
}: {
  colors: ThemeColors;
  variant: "default" | "elevated" | "outlined";
}) => {
  switch (variant) {
    case "elevated":
      return { ...Sizes.shadows.md, borderWidth: 0 };
    case "outlined":
      return {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: colors.border.light,
      };
    default:
      return { borderWidth: 1, borderColor: colors.border.default };
  }
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
});

export default styles;
export { getVariantStyle };
